/**
 * The run a dispatch starts in its target. The first block characterizes the dispatch, confirm and track paths as they
 * stood before the dispatcher recorded a run, and holds before and after that change; the rest is what recording adds.
 */

import type {CrossRepoDispatchOctokitClient, DispatchItem, GateEntry, GoalState} from './dispatch-model.ts'
import {describe, expect, it, vi} from 'vitest'

import {buildMarkerComment, computeApprovalFingerprint, extractMarker, selectStateMarker} from './dispatch-marker.ts'
import {RECEIPT_SLA_MS, REQUIRED_APPROVER} from './dispatch-model.ts'
import {parseDecomposition, settleItem} from './dispatch-receipts.ts'
import {runDispatch, runTrack, type OpenGoalIssue, type RunDispatchInput, type RunTrackInput} from './dispatch-run.ts'

const REPO = {owner: 'fro-bot', repo: '.github'}
const TARGET = {owner: 'fro-bot', name: 'agent'}
const DECOMPOSITION = '- [ ] fro-bot/agent: do the thing'

interface Comment {
  id: number
  body: string
  login: string
}

/** A client over an in-memory comment list: the marker write path of both executors, with every write kept. */
function fakeOctokit(comments: Comment[]) {
  const written: string[] = []
  const octokit = {
    rest: {
      issues: {
        listComments: async (params: {per_page?: number; page?: number}) => {
          const perPage = params.per_page ?? 30
          const page = params.page ?? 1
          return {
            data: comments
              .slice((page - 1) * perPage, page * perPage)
              .map(comment => ({id: comment.id, body: comment.body, user: {login: comment.login}})),
          }
        },
        createComment: async (params: {body: string}) => {
          const comment = {id: comments.length + 1, body: params.body, login: 'fro-bot'}
          comments.push(comment)
          written.push(params.body)
          return {data: {id: comment.id}}
        },
        updateComment: async (params: {comment_id: number; body: string}) => {
          const existing = comments.find(comment => comment.id === params.comment_id)
          if (existing !== undefined) existing.body = params.body
          written.push(params.body)
          return {}
        },
        update: async () => ({data: {}}),
        removeLabel: async () => ({}),
        listForRepo: async () => ({data: []}),
      },
    },
  } as unknown as CrossRepoDispatchOctokitClient
  return {octokit, written}
}

function gateEntry(): GateEntry {
  return {owner: TARGET.owner, name: TARGET.name, has_fro_bot_workflow: true, private: false}
}

function pendingItem(): DispatchItem {
  const item = parseDecomposition(DECOMPOSITION).items[0]
  if (item === undefined) throw new TypeError('the fixture checklist did not parse')
  return item
}

/** One approved pending item on the target, as `runDispatch` finds it after the label event. */
function approvedGoal(): {comments: Comment[]; items: DispatchItem[]} {
  const items = [pendingItem()]
  const state: GoalState = {
    goal: 'goal-1',
    items,
    approvalFingerprint: computeApprovalFingerprint(items),
    markerHash: '',
  }
  return {
    comments: [
      {id: 1, body: DECOMPOSITION, login: 'marcusrbrown'},
      {id: 2, body: buildMarkerComment(state), login: 'fro-bot'},
    ],
    items,
  }
}

function latestItems(comments: Comment[]): DispatchItem[] {
  const marker = selectStateMarker(comments.map(comment => ({author: {login: comment.login}, body: comment.body})))
  return marker?.state.items ?? []
}

function writtenItem(body: string): DispatchItem {
  const item = extractMarker(body)?.state.items[0]
  if (item === undefined) throw new TypeError('the write carries no marker item')
  return item
}

/**
 * Both generations of run lookup, so the characterization below compiles and runs before the lookup moved from a
 * correlation id to a time and after it: the executors read the names they know and ignore the others.
 */
const lookups = {
  findRunByCorrelationId: async () => false,
  findDispatchedRun: async () => undefined,
  findRunConclusion: async () => undefined,
  getRunConclusion: async () => undefined,
}

function dispatchInput(
  octokit: CrossRepoDispatchOctokitClient,
  createWorkflowDispatch: RunDispatchInput['createWorkflowDispatch'],
): RunDispatchInput {
  return {
    octokit,
    event: {label: {name: 'dispatch-approved'}, sender: {login: REQUIRED_APPROVER}, issue: {number: 42}},
    repo: REPO,
    approveLabel: 'dispatch-approved',
    loadRegistry: async () => [gateEntry()],
    loadOtherOpenGoalMarkers: async () => [],
    createWorkflowDispatch,
    nonceSource: () => 'nonce-1',
    ...lookups,
  }
}

function trackInput(octokit: CrossRepoDispatchOctokitClient, goalIssue: OpenGoalIssue, now: number): RunTrackInput {
  return {
    octokit,
    repo: REPO,
    loadOpenGoalIssues: async () => [goalIssue],
    loadRegistry: async () => [gateEntry()],
    now: () => now,
    ...lookups,
  }
}

function openGoal(items: DispatchItem[]): {goalIssue: OpenGoalIssue; comments: Comment[]} {
  const state: GoalState = {goal: 'goal-1', items, markerHash: ''}
  const body = buildMarkerComment(state)
  const marker = extractMarker(body)
  if (marker === null) throw new TypeError('the fixture marker did not parse')
  return {
    goalIssue: {issueNumber: 7, marker: {hash: marker.hash, state: marker.state}},
    comments: [{id: 1, body, login: 'fro-bot'}],
  }
}

describe('dispatch, confirm and track as they stand (characterization)', () => {
  it('writes intent with no epoch, then dispatched with an epoch and the receipt-contract snapshot, around one prompt-only dispatch', async () => {
    const {comments} = approvedGoal()
    const {octokit, written} = fakeOctokit(comments)
    const createWorkflowDispatch = vi.fn(
      async (_params: Parameters<RunDispatchInput['createWorkflowDispatch']>[0]) => {},
    )
    const startedAt = Date.now()

    const result = await runDispatch(
      dispatchInput(octokit, async params => {
        await createWorkflowDispatch(params)
      }),
    )

    expect(result.counts).toMatchObject({dispatched: 1, dispatchError: 0, casDeferred: 0})
    expect(createWorkflowDispatch).toHaveBeenCalledTimes(1)
    expect(Object.keys(createWorkflowDispatch.mock.calls[0]?.[0].inputs ?? {})).toStrictEqual(['prompt'])

    const [intentWrite, confirmWrite] = written.slice(-2)
    const intent = writtenItem(intentWrite ?? '')
    expect(intent.status).toBe('intent')
    expect(intent.epoch).toBeUndefined()
    expect(intent.correlationId).toMatch(/^[0-9a-f]{20}$/u)
    expect(intent.nonceHash).toMatch(/^[0-9a-f]{64}$/u)

    const confirmed = writtenItem(confirmWrite ?? '')
    expect(confirmed).toMatchObject({
      status: 'dispatched',
      correlationId: intent.correlationId,
      nonceHash: intent.nonceHash,
      receiptContract: 'legacy-best-effort',
    })
    expect(confirmed.epoch).toBeGreaterThanOrEqual(startedAt)
    expect(confirmed.epoch).toBeLessThanOrEqual(Date.now())
  })

  it('leaves the item at intent when the dispatch is refused, counts dispatchError and calls the dispatch once', async () => {
    const {comments} = approvedGoal()
    const {octokit} = fakeOctokit(comments)
    const createWorkflowDispatch = vi.fn(async () => {
      throw new Error('403')
    })

    const result = await runDispatch(dispatchInput(octokit, createWorkflowDispatch))

    expect(result.counts).toMatchObject({dispatched: 0, dispatchError: 1})
    expect(createWorkflowDispatch).toHaveBeenCalledTimes(1)
    expect(latestItems(comments)[0]).toMatchObject({status: 'intent'})
    expect(latestItems(comments)[0]?.epoch).toBeUndefined()
  })

  it('track writes nothing for an intent item that carries no timestamp, however old the goal is', async () => {
    const intent: DispatchItem = {
      ...pendingItem(),
      status: 'intent',
      correlationId: 'c0'.repeat(10),
      nonceHash: 'a'.repeat(64),
    }
    const {goalIssue, comments} = openGoal([intent])
    const {octokit, written} = fakeOctokit(comments)

    const result = await runTrack(trackInput(octokit, goalIssue, RECEIPT_SLA_MS * 1000))

    expect(result.counts).toMatchObject({idempotentNoop: 1, itemsNeedsAttention: 0})
    expect(written).toStrictEqual([])
    expect(latestItems(comments)[0]).toStrictEqual(intent)
  })

  it('settles an intent item that carries no timestamp as it stands, however late', () => {
    const intent: DispatchItem = {...pendingItem(), status: 'intent', correlationId: 'c0'.repeat(10)}

    expect(settleItem(intent, [], Number.MAX_SAFE_INTEGER)).toBe(intent)
  })

  it('reads a marker written with only today\u2019s fields back unchanged', () => {
    const item: DispatchItem = {
      ...pendingItem(),
      status: 'dispatched',
      correlationId: 'c0'.repeat(10),
      nonceHash: 'a'.repeat(64),
      epoch: 1_700_000_000_000,
      receiptContract: 'receipt-accountable',
    }
    const state: GoalState = {goal: 'goal-1', items: [item], markerHash: ''}

    expect(extractMarker(buildMarkerComment(state))?.state.items).toStrictEqual([item])
  })
})
