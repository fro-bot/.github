/**
 * The run a dispatch starts in its target. The first block characterizes the dispatch, confirm and track paths as they
 * stood before the dispatcher recorded a run, and held before and after that change; the rest is what recording adds.
 */

import type {
  CrossRepoDispatchOctokitClient,
  DispatchItem,
  DispatchOctokitClient,
  GateEntry,
  GoalState,
} from './dispatch-model.ts'
import {describe, expect, it, vi} from 'vitest'

import {FRO_BOT_POLICY} from '../fixtures/fro-bot-policy.ts'
import {dispatchWorkflow, getRunConclusion} from './dispatch-github.ts'
import {buildMarkerComment, computeApprovalFingerprint, extractMarker, selectStateMarker} from './dispatch-marker.ts'
import {RECEIPT_SLA_MS} from './dispatch-model.ts'
import {buildResultMarker, hashNonce, parseDecomposition, settleItem} from './dispatch-receipts.ts'
import {runDispatch, runTrack, type OpenGoalIssue, type RunDispatchInput, type RunTrackInput} from './dispatch-run.ts'

const REPO = {owner: 'fro-bot', repo: '.github'}
const TARGET = {owner: 'fro-bot', name: 'agent'}

/** The pull request a `success` receipt links: without one on the target it never completes an item. */
const DELIVERED_PR = 'https://github.com/fro-bot/agent/pull/1'
const DECOMPOSITION = '- [ ] fro-bot/agent: do the thing'

interface Comment {
  id: number
  body: string
  login: string
}

/** A client over an in-memory comment list: the marker write path of both executors, with every write kept. */
function fakeOctokit(comments: Comment[], actions: Record<string, unknown> = {}) {
  const written: string[] = []
  const octokit = {
    rest: {
      issues: {
        // The approver added the approval label.
        listEvents: async () => ({
          data: [
            {
              event: 'labeled',
              created_at: '2027-01-02T00:00:00Z',
              actor: {login: FRO_BOT_POLICY.approver},
              label: {name: 'dispatch-approved'},
            },
          ],
        }),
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
      actions,
    },
  } as unknown as DispatchOctokitClient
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
      {id: 1, body: DECOMPOSITION, login: 'fro-bot'},
      {id: 2, body: buildMarkerComment(state), login: 'fro-bot'},
    ],
    items,
  }
}

function latestItems(comments: Comment[]): DispatchItem[] {
  const marker = selectStateMarker(
    comments.map(comment => ({author: {login: comment.login}, body: comment.body})),
    FRO_BOT_POLICY.stateAuthors,
  )
  return marker?.state.items ?? []
}

function writtenItem(body: string): DispatchItem {
  const item = extractMarker(body)?.state.items[0]
  if (item === undefined) throw new TypeError('the write carries no marker item')
  return item
}

/** The diagnostic read of a recorded run: the only run lookup left, and one `runTrack` needs. */
const lookups = {getRunConclusion: async () => undefined}

function dispatchInput(
  octokit: DispatchOctokitClient,
  createWorkflowDispatch: RunDispatchInput['createWorkflowDispatch'],
): RunDispatchInput {
  return {
    octokit,
    policy: FRO_BOT_POLICY,
    event: {label: {name: 'dispatch-approved'}, sender: {login: FRO_BOT_POLICY.approver}, issue: {number: 42}},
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
    policy: FRO_BOT_POLICY,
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

    expect(settleItem(intent, [], Number.MAX_SAFE_INTEGER, FRO_BOT_POLICY.receiptAuthors)).toBe(intent)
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

type DispatchParams = Parameters<RunDispatchInput['createWorkflowDispatch']>[0]

/** Dispatches the one approved item with `createWorkflowDispatch` answering `answer`, and returns what was written. */
async function dispatchWith(answer: unknown) {
  const {comments} = approvedGoal()
  const {octokit, written} = fakeOctokit(comments)
  const createWorkflowDispatch = vi.fn(async (_params: DispatchParams) => answer as {runId?: number})
  const startedAt = Date.now()
  const result = await runDispatch(dispatchInput(octokit, createWorkflowDispatch))
  const [intentWrite, confirmWrite] = written.slice(-2)
  return {
    result,
    createWorkflowDispatch,
    startedAt,
    intent: writtenItem(intentWrite ?? ''),
    confirmed: writtenItem(confirmWrite ?? ''),
  }
}

describe('runDispatch records the run GitHub returns for the dispatch', () => {
  it('asks for run details at the top level, beside prompt-only inputs, and records the returned run ID on the confirmed item', async () => {
    const {result, createWorkflowDispatch, startedAt, intent, confirmed} = await dispatchWith({runId: 29_803_635_501})

    expect(result.counts).toMatchObject({dispatched: 1, dispatchError: 0, casDeferred: 0})
    const params = createWorkflowDispatch.mock.calls[0]?.[0]
    expect(params).toMatchObject({workflow_id: 'fro-bot.yaml', ref: 'main', return_run_details: true})
    expect(Object.keys(params?.inputs ?? {})).toStrictEqual(['prompt'])
    expect(confirmed).toMatchObject({status: 'dispatched', runId: 29_803_635_501})
    expect(confirmed.epoch).toBeGreaterThanOrEqual(startedAt)
    expect(intent.status).toBe('intent')
    expect(intent).not.toHaveProperty('runId')
  })

  it('stamps the intent write with the time it was written, before the dispatch', async () => {
    const {startedAt, intent, confirmed} = await dispatchWith({runId: 1})

    expect(intent.intentAt).toBeGreaterThanOrEqual(startedAt)
    expect(intent.intentAt).toBeLessThanOrEqual(confirmed.epoch ?? 0)
    expect(intent.epoch).toBeUndefined()
  })

  it('keeps intentAt on the confirmed item, with the run ID: the trace step tells new items from legacy ones by it', async () => {
    const {intent, confirmed} = await dispatchWith({runId: 4242})

    expect(intent.intentAt).toBeTypeOf('number')
    expect(confirmed.intentAt).toBe(intent.intentAt)
    expect(confirmed.runId).toBe(4242)
  })

  it('keeps intentAt on a confirmed item that has no run ID (a 204)', async () => {
    const {intent, confirmed} = await dispatchWith(undefined)

    expect(confirmed.intentAt).toBe(intent.intentAt)
  })

  it.each([
    ['an accepted dispatch that returns nothing (204)', undefined],
    ['an answer with no run ID', {}],
    ['a run ID of zero', {runId: 0}],
    ['a negative run ID', {runId: -5}],
    ['a fractional run ID', {runId: 1.5}],
    ['a run ID that is not a number', {runId: '29803635501'}],
    ['a run ID that is not finite', {runId: Number.POSITIVE_INFINITY}],
    ['a run ID past the safe integers', {runId: Number.MAX_SAFE_INTEGER + 1}],
  ])('confirms the item without a run ID for %s', async (_name, answer) => {
    const {result, confirmed} = await dispatchWith(answer)

    expect(result.counts.dispatched).toBe(1)
    expect(confirmed.status).toBe('dispatched')
    expect(confirmed.epoch).toBeTypeOf('number')
    expect(confirmed).not.toHaveProperty('runId')
  })

  it('never lists or reads runs to find one: the dispatcher records only what the dispatch returned', async () => {
    const {comments} = approvedGoal()
    const lookup = vi.fn(async () => undefined)
    const {octokit} = fakeOctokit(comments, {listWorkflowRunsForRepo: lookup, listWorkflowRuns: lookup})

    await runDispatch(dispatchInput(octokit, async () => ({})))

    expect(lookup).not.toHaveBeenCalled()
    expect(latestItems(comments)[0]).not.toHaveProperty('runId')
  })

  it('keeps the intent write and drops no run ID when the dispatch is refused', async () => {
    const {comments} = approvedGoal()
    const {octokit} = fakeOctokit(comments)

    await runDispatch(
      dispatchInput(octokit, async () => {
        throw new Error('403')
      }),
    )

    const [item] = latestItems(comments)
    expect(item).toMatchObject({status: 'intent'})
    expect(item?.intentAt).toBeTypeOf('number')
    expect(item).not.toHaveProperty('runId')
  })
})

describe('an intent item stays intent and keeps holding its target', () => {
  const ANCIENT = 1_000
  const intent: DispatchItem = {
    ...pendingItem(),
    status: 'intent',
    correlationId: 'c0'.repeat(10),
    nonceHash: 'a'.repeat(64),
    intentAt: ANCIENT,
  }

  it('is not resumed by a dispatch run: nothing is looked up, dispatched or flipped by time', async () => {
    const items = [intent]
    const state: GoalState = {
      goal: 'goal-1',
      items,
      approvalFingerprint: computeApprovalFingerprint(items),
      markerHash: '',
    }
    const comments: Comment[] = [
      {id: 1, body: DECOMPOSITION, login: 'fro-bot'},
      {id: 2, body: buildMarkerComment(state), login: 'fro-bot'},
    ]
    const {octokit, written} = fakeOctokit(comments)
    const createWorkflowDispatch = vi.fn(async () => ({runId: 9}))

    const result = await runDispatch(dispatchInput(octokit, createWorkflowDispatch))

    expect(result.counts.reconciled).toBe(0)
    expect(createWorkflowDispatch).not.toHaveBeenCalled()
    expect(written).toStrictEqual([])
    expect(latestItems(comments)[0]).toStrictEqual(intent)
  })

  it.each([
    ['an hour', 60 * 60 * 1000],
    ['a day', RECEIPT_SLA_MS],
    ['ten days', RECEIPT_SLA_MS * 10],
  ])('track leaves it intent after %s, with no write and no run read', async (_name, age) => {
    const {goalIssue, comments} = openGoal([intent])
    const {octokit, written} = fakeOctokit(comments)
    const getRunConclusionSpy = vi.fn(async () => 'success' as const)

    const result = await runTrack({
      ...trackInput(octokit, goalIssue, ANCIENT + age + 1),
      getRunConclusion: getRunConclusionSpy,
    })

    expect(result.counts).toMatchObject({idempotentNoop: 1, itemsNeedsAttention: 0})
    expect(written).toStrictEqual([])
    expect(getRunConclusionSpy).not.toHaveBeenCalled()
    expect(latestItems(comments)[0]).toStrictEqual(intent)
  })

  it('is settled as intent by the tracker overlay and the same-target guard, however late', () => {
    expect(settleItem(intent, [], Number.MAX_SAFE_INTEGER, FRO_BOT_POLICY.receiptAuthors)).toBe(intent)
  })

  describe('a receipt that matches its correlation ID does not move it', () => {
    const NONCE = 'n'.repeat(43)
    const CORRELATION = 'c0'.repeat(10)
    const withNonce: DispatchItem = {...intent, nonceHash: hashNonce(NONCE)}
    const malformed = `<!-- fro-bot:cross-repo-result {"correlation_id":"${CORRELATION}","nonce":"x"} -->`
    const authentic = buildResultMarker({
      correlationId: CORRELATION,
      nonce: NONCE,
      status: 'success',
      summary: 'Done.',
      pr: DELIVERED_PR,
    })

    it.each([
      ['a malformed receipt', withNonce, malformed],
      ['an authentic receipt', withNonce, authentic],
      ['an authentic receipt, on an item that also has an epoch', {...withNonce, epoch: ANCIENT}, authentic],
      ['a malformed receipt, on an item that also has an epoch', {...withNonce, epoch: ANCIENT}, malformed],
    ])('track leaves it intent for %s, with no write', async (_name, item, receipt) => {
      const {goalIssue, comments} = openGoal([item])
      comments.push({id: 2, body: receipt, login: 'fro-bot'})
      const {octokit, written} = fakeOctokit(comments)

      const result = await runTrack(trackInput(octokit, goalIssue, ANCIENT + RECEIPT_SLA_MS * 10))

      expect(result.counts).toMatchObject({idempotentNoop: 1, itemsNeedsAttention: 0, itemsCompleted: 0})
      expect(written).toStrictEqual([])
      expect(latestItems(comments)[0]).toStrictEqual(item)
    })

    it.each([
      ['a malformed receipt', malformed],
      ['an authentic receipt', authentic],
    ])(
      'the tracker overlay and the guard read it as intent for %s, and a second goal is still deferred',
      async (_name, receipt) => {
        const settled = settleItem(
          {...withNonce, epoch: ANCIENT},
          [{author: {login: 'fro-bot'}, body: receipt}],
          ANCIENT + RECEIPT_SLA_MS * 10,
          FRO_BOT_POLICY.receiptAuthors,
        )
        expect(settled.status).toBe('intent')

        const {comments} = approvedGoal()
        const {octokit} = fakeOctokit(comments)
        const createWorkflowDispatch = vi.fn(async () => ({runId: 9}))
        const result = await runDispatch({
          ...dispatchInput(octokit, createWorkflowDispatch),
          loadOtherOpenGoalMarkers: async () => [{goal: 'goal-0', items: [settled], markerHash: ''}],
        })

        expect(result.counts).toMatchObject({deferred: 1, dispatched: 0})
        expect(createWorkflowDispatch).not.toHaveBeenCalled()
      },
    )
  })

  it('still defers a second goal for the same target, at any age of the first attempt', async () => {
    const otherGoal: GoalState = {
      goal: 'goal-0',
      items: [settleItem(intent, [], Number.MAX_SAFE_INTEGER, FRO_BOT_POLICY.receiptAuthors)],
      markerHash: '',
    }
    const {comments} = approvedGoal()
    const {octokit} = fakeOctokit(comments)
    const createWorkflowDispatch = vi.fn(async () => ({runId: 9}))

    const result = await runDispatch({
      ...dispatchInput(octokit, createWorkflowDispatch),
      loadOtherOpenGoalMarkers: async () => [otherGoal],
    })

    expect(result.counts).toMatchObject({deferred: 1, dispatched: 0})
    expect(createWorkflowDispatch).not.toHaveBeenCalled()
  })
})

describe('the no-receipt diagnostic reads the recorded run', () => {
  const dispatched: DispatchItem = {
    ...pendingItem(),
    status: 'dispatched',
    correlationId: 'c0'.repeat(10),
    nonceHash: 'a'.repeat(64),
    epoch: 0,
  }

  async function diagnose(item: DispatchItem, conclusion: () => Promise<'success' | 'failure' | undefined>) {
    const {goalIssue, comments} = openGoal([item])
    const {octokit} = fakeOctokit(comments)
    const read = vi.fn(conclusion)
    const result = await runTrack({
      ...trackInput(octokit, goalIssue, RECEIPT_SLA_MS + 1),
      getRunConclusion: read,
    })
    return {result, read, item: latestItems(comments)[0]}
  }

  it('annotates run-observed-no-receipt when the recorded run completed, reading it by its ID', async () => {
    const {read, item} = await diagnose({...dispatched, runId: 4242}, async () => 'success')

    expect(read).toHaveBeenCalledExactlyOnceWith(TARGET, 4242)
    expect(item).toMatchObject({
      status: 'needs-attention',
      needsAttentionReason: 'no-receipt',
      noReceiptDiagnostic: 'run-observed-no-receipt',
      runId: 4242,
    })
  })

  it('keeps the conservative default when the recorded run has not completed', async () => {
    const {item} = await diagnose({...dispatched, runId: 4242}, async () => undefined)

    expect(item).toMatchObject({noReceiptDiagnostic: 'dispatch-accepted-no-receipt'})
  })

  it('keeps the conservative default, and finishes, when the read of the run fails', async () => {
    const {result, item} = await diagnose({...dispatched, runId: 4242}, async () => {
      throw new Error('404')
    })

    expect(result.counts.itemsNeedsAttention).toBe(1)
    expect(item).toMatchObject({status: 'needs-attention', noReceiptDiagnostic: 'dispatch-accepted-no-receipt'})
  })

  it('reads no run for an item that recorded none', async () => {
    const {read, item} = await diagnose(dispatched, async () => 'success')

    expect(read).not.toHaveBeenCalled()
    expect(item).toMatchObject({status: 'needs-attention', noReceiptDiagnostic: 'dispatch-accepted-no-receipt'})
  })
})

describe('a diagnostic that observed the run is kept', () => {
  const flagged: DispatchItem = {
    ...pendingItem(),
    status: 'needs-attention',
    needsAttentionReason: 'no-receipt',
    noReceiptDiagnostic: 'run-observed-no-receipt',
    correlationId: 'c0'.repeat(10),
    nonceHash: 'a'.repeat(64),
    epoch: 0,
    runId: 4242,
  }

  it.each([
    ['times out', async () => Promise.reject(new Error('timeout'))],
    ['is not found', async () => Promise.reject(new Error('404'))],
    ['reads as unfinished', async () => undefined],
  ])('skips every further run read, so a run that later %s cannot overwrite it', async (_name, conclusion) => {
    const {goalIssue, comments} = openGoal([flagged])
    const {octokit, written} = fakeOctokit(comments)
    const read = vi.fn(conclusion)

    const result = await runTrack({
      ...trackInput(octokit, goalIssue, RECEIPT_SLA_MS * 5),
      getRunConclusion: read,
    })

    expect(read).not.toHaveBeenCalled()
    expect(result.counts.idempotentNoop).toBe(1)
    expect(written).toStrictEqual([])
    expect(latestItems(comments)[0]).toStrictEqual(flagged)
  })

  it('still upgrades the conservative default once the recorded run is observed', async () => {
    const waiting: DispatchItem = {...flagged, noReceiptDiagnostic: 'dispatch-accepted-no-receipt'}
    const {goalIssue, comments} = openGoal([waiting])
    const {octokit} = fakeOctokit(comments)
    const read = vi.fn(async () => 'success' as const)

    await runTrack({
      ...trackInput(octokit, goalIssue, RECEIPT_SLA_MS * 5),
      getRunConclusion: read,
    })

    expect(read).toHaveBeenCalledExactlyOnceWith(TARGET, 4242)
    expect(latestItems(comments)[0]).toMatchObject({noReceiptDiagnostic: 'run-observed-no-receipt'})
  })
})

describe('a confirm write that loses its compare-and-swap after GitHub returned a run', () => {
  it('leaves the persisted item at intent with no run ID and no epoch, counts casDeferred and sends no second dispatch', async () => {
    const {comments} = approvedGoal()
    const {octokit} = fakeOctokit(comments)
    const createWorkflowDispatch = vi.fn(async (_params: DispatchParams) => {
      // Another writer edits the marker between the intent write and the confirm write.
      const latest = selectStateMarker(
        comments.map(c => ({author: {login: c.login}, body: c.body})),
        FRO_BOT_POLICY.stateAuthors,
      )
      if (latest === null) throw new TypeError('the intent write left no marker')
      const marker = comments.find(c => c.id === 2)
      if (marker !== undefined)
        marker.body = buildMarkerComment({...latest.state, goal: 'goal-1-edited', markerHash: ''})
      return {runId: 4242}
    })

    const result = await runDispatch(dispatchInput(octokit, createWorkflowDispatch))

    expect(result.counts).toMatchObject({dispatched: 0, casDeferred: 1})
    expect(createWorkflowDispatch).toHaveBeenCalledTimes(1)
    const [item] = latestItems(comments)
    expect(item).toMatchObject({status: 'intent'})
    expect(item?.intentAt).toBeTypeOf('number')
    expect(item).not.toHaveProperty('runId')
    expect(item).not.toHaveProperty('epoch')
  })
})

describe('track keeps intentAt and runId on every state it writes', () => {
  const NONCE = 'n'.repeat(43)
  const CORRELATION = 'c0'.repeat(10)
  const confirmed: DispatchItem = {
    ...pendingItem(),
    status: 'dispatched',
    correlationId: CORRELATION,
    nonceHash: hashNonce(NONCE),
    epoch: 10,
    intentAt: 5,
    runId: 4242,
  }

  it.each([
    ['success', 'completed'],
    ['failed', 'failed'],
    ['declined', 'blocked'],
  ] as const)('a %s receipt leaves the %s item with both', async (status, expected) => {
    const {goalIssue, comments} = openGoal([confirmed])
    comments.push({
      id: 2,
      body: buildResultMarker({correlationId: CORRELATION, nonce: NONCE, status, summary: 'Done.', pr: DELIVERED_PR}),
      login: 'fro-bot',
    })
    const {octokit} = fakeOctokit(comments)

    await runTrack(trackInput(octokit, goalIssue, 20))

    expect(latestItems(comments)[0]).toMatchObject({status: expected, intentAt: 5, runId: 4242})
  })

  it('a missed receipt deadline leaves the needs-attention item with both', async () => {
    const {goalIssue, comments} = openGoal([confirmed])
    const {octokit} = fakeOctokit(comments)

    await runTrack(trackInput(octokit, goalIssue, RECEIPT_SLA_MS + 11))

    expect(latestItems(comments)[0]).toMatchObject({status: 'needs-attention', intentAt: 5, runId: 4242})
  })

  it('settleItem leaves both on a settled item', () => {
    const receipt = buildResultMarker({
      correlationId: CORRELATION,
      nonce: NONCE,
      status: 'success',
      summary: 'Done.',
      pr: DELIVERED_PR,
    })

    expect(
      settleItem(confirmed, [{author: {login: 'fro-bot'}, body: receipt}], 20, FRO_BOT_POLICY.receiptAuthors),
    ).toMatchObject({
      status: 'completed',
      intentAt: 5,
      runId: 4242,
    })
  })
})

describe('the marker items carry an optional run ID and intent time', () => {
  const base: DispatchItem = {...pendingItem(), status: 'dispatched', epoch: 5}

  function parsesWith(extra: Record<string, unknown>) {
    const state = {goal: 'g', items: [{...base, ...extra}], markerHash: ''}
    return extractMarker(buildMarkerComment(state)) !== null
  }

  it('reads both back, and reads a marker without them as before', () => {
    const state: GoalState = {goal: 'g', items: [{...base, runId: 7, intentAt: 3}], markerHash: ''}

    expect(extractMarker(buildMarkerComment(state))?.state.items[0]).toMatchObject({runId: 7, intentAt: 3})
    expect(parsesWith({})).toBe(true)
  })

  it.each([
    ['a string run ID', {runId: '7'}],
    ['a string intent time', {intentAt: '3'}],
  ])('rejects %s', (_name, extra) => {
    expect(parsesWith(extra)).toBe(false)
  })
})

function clientWith(actions: Record<string, unknown>): CrossRepoDispatchOctokitClient {
  return {rest: {actions}} as unknown as CrossRepoDispatchOctokitClient
}

describe('the run adapters', () => {
  const params: DispatchParams = {
    owner: 'fro-bot',
    repo: 'agent',
    workflow_id: 'fro-bot.yaml',
    ref: 'main',
    return_run_details: true,
    inputs: {prompt: 'p'},
  }

  it('dispatchWorkflow sends the params as they are and returns the run ID of a 200', async () => {
    const createWorkflowDispatch = vi.fn(async () => ({status: 200, data: {workflow_run_id: 29_803_635_501}}))

    const answer = await dispatchWorkflow(clientWith({createWorkflowDispatch}))(params)

    expect(createWorkflowDispatch).toHaveBeenCalledExactlyOnceWith(params)
    expect(answer).toStrictEqual({runId: 29_803_635_501})
  })

  it.each([
    ['a 204', {status: 204, data: undefined}],
    ['an empty body', {status: 200, data: ''}],
    ['a body with no run ID', {status: 200, data: {html_url: 'x'}}],
    ['a run ID that is a string', {status: 200, data: {workflow_run_id: '1'}}],
    ['a run ID of zero', {status: 200, data: {workflow_run_id: 0}}],
  ])('dispatchWorkflow returns no run ID for %s', async (_name, response) => {
    const answer = await dispatchWorkflow(clientWith({createWorkflowDispatch: async () => response}))(params)

    expect(answer).toStrictEqual({})
  })

  it('dispatchWorkflow lets a refused dispatch throw, so the caller counts it', async () => {
    const refused = clientWith({
      createWorkflowDispatch: async () => {
        throw new Error('403')
      },
    })

    await expect(dispatchWorkflow(refused)(params)).rejects.toThrow('403')
  })

  it.each([
    ['a completed success', {status: 'completed', conclusion: 'success'}, 'success'],
    ['a completed failure', {status: 'completed', conclusion: 'failure'}, 'failure'],
    ['a cancelled run', {status: 'completed', conclusion: 'cancelled'}, 'failure'],
    ['a run still going', {status: 'in_progress', conclusion: null}, undefined],
  ])('getRunConclusion reads the run by ID: %s', async (_name, run, expected) => {
    const getWorkflowRun = vi.fn(async () => ({data: run}))

    const conclusion = await getRunConclusion(clientWith({getWorkflowRun}))(TARGET, 4242)

    expect(getWorkflowRun).toHaveBeenCalledExactlyOnceWith({owner: 'fro-bot', repo: 'agent', run_id: 4242})
    expect(conclusion).toBe(expected)
  })
})
