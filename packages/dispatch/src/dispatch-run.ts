/** The executors: `runDispatch` on an approval and `runTrack` on a schedule, with the compare-and-swap marker writes they share. */

import type {DispatchPolicy, TrackPolicy} from './dispatch-policy.ts'
import process from 'node:process'
import {retry} from '@fro-bot/core/retry'
import {
  buildMarkerComment,
  computeApprovalFingerprint,
  extractMarker,
  selectStateMarker,
  serializeMarker,
} from './dispatch-marker.ts'
import {
  CAS_MAX_RETRIES,
  RECEIPT_SLA_MS,
  TERMINAL_STATUSES,
  type CrossRepoDispatchOctokitClient,
  type DecompositionResult,
  type DispatchItem,
  type DispatchOctokitClient,
  type DispatchTarget,
  type GateEntry,
  type GateReason,
  type GoalState,
  type IssueEvent,
  type ItemStatus,
  type MarkerData,
  type ReceiptCapability,
  type SnapshotSignals,
  type TrackerComment,
} from './dispatch-model.ts'
import {
  buildDispatchPrompt,
  checkBriefIdentity,
  classifyReceiptCapability,
  gateTarget,
  isPromptSafe,
  parseBriefDomain,
  parseBriefReference,
  planDispatch,
  planSnapshot,
} from './dispatch-plan.ts'
import {
  computeCorrelationId,
  extractItemPrompts,
  hashNonce,
  itemOutcomeForReceipt,
  parseDecomposition,
  resolveReceipts,
  withReceiptDeadline,
} from './dispatch-receipts.ts'

/**
 * Compare-and-swap a marker comment write. Re-reads the latest state marker
 * immediately before writing; aborts+retries on hash mismatch against the
 * caller's expected prior hash. Bounded retries; persistent mismatch defers
 * (returns `ok:false`) rather than clobbering (single-writer discipline).
 */
export interface CasWriteInput {
  octokit: CrossRepoDispatchOctokitClient
  owner: string
  repo: string
  issueNumber: number
  expectedPriorHash: string | undefined
  nextState: GoalState
  stateAuthors: ReadonlySet<string>
}

export interface CasWriteResult {
  ok: boolean
  reason?: 'mismatch'
}

const COMMENTS_PAGE_SIZE = 100

/**
 * Every comment of an issue, oldest first. GitHub returns 30 comments a page unless asked for more, so one call misses a
 * receipt, a checklist or a marker written after the first page: the tracker preflight reads the goal's comments in full
 * (`gh api --paginate`), and the two readers must derive the same state from the same comments. Pages of 100 are read
 * until one comes back short.
 */
async function listAllComments(
  octokit: CrossRepoDispatchOctokitClient,
  repo: RepoRepository,
  issueNumber: number,
): Promise<{id: number; body?: string | null; user: {login: string} | null}[]> {
  const all: {id: number; body?: string | null; user: {login: string} | null}[] = []
  for (let page = 1; ; page += 1) {
    const response = await octokit.rest.issues.listComments({
      owner: repo.owner,
      repo: repo.repo,
      issue_number: issueNumber,
      per_page: COMMENTS_PAGE_SIZE,
      page,
    })
    all.push(...response.data)
    if (response.data.length < COMMENTS_PAGE_SIZE) return all
  }
}

/**
 * Read the latest state author's marker comment, including its comment id, so
 * callers can update that same comment in place rather than appending a new
 * one on every state transition (single-comment marker discipline).
 */
export async function readLatestMarkerComment(
  octokit: CrossRepoDispatchOctokitClient,
  repo: RepoRepository,
  issueNumber: number,
  stateAuthors: ReadonlySet<string>,
): Promise<{marker: MarkerData; commentId: number; comments: TrackerComment[]} | null> {
  const listed = await listAllComments(octokit, repo, issueNumber)
  const commentId = listed.findLast(
    comment => stateAuthors.has(comment.user?.login ?? '') && extractMarker(comment.body ?? '') !== null,
  )?.id
  if (commentId === undefined) return null

  const comments: TrackerComment[] = listed.map(comment => ({
    author: {login: comment.user?.login ?? ''},
    body: comment.body ?? '',
  }))
  const marker = selectStateMarker(comments, stateAuthors)
  if (marker === null) return null
  return {marker, commentId, comments}
}

export async function readLatestMarker(
  octokit: CrossRepoDispatchOctokitClient,
  repo: RepoRepository,
  issueNumber: number,
  stateAuthors: ReadonlySet<string>,
): Promise<MarkerData | null> {
  const found = await readLatestMarkerComment(octokit, repo, issueNumber, stateAuthors)
  return found?.marker ?? null
}

async function casWriteMarker(input: CasWriteInput): Promise<CasWriteResult> {
  return retry(
    async (): Promise<CasWriteResult> => {
      const found = await readLatestMarkerComment(
        input.octokit,
        {owner: input.owner, repo: input.repo},
        input.issueNumber,
        input.stateAuthors,
      )
      const currentHash = found?.marker.hash

      if (currentHash !== input.expectedPriorHash) {
        // Someone else wrote since we last read. Retry against the latest state
        // only if our nextState was derived from a state that's still coherent;
        // callers that cannot re-derive a plan safely should treat this as defer.
        return {ok: false, reason: 'mismatch'}
      }

      const body = buildMarkerComment(input.nextState)
      if (found === null) {
        // Cold start: no state marker comment exists yet.
        const {data} = await input.octokit.rest.issues.createComment({
          owner: input.owner,
          repo: input.repo,
          issue_number: input.issueNumber,
          body,
        })
        // No later read sees a marker by another login. The throw is not retried, so no second comment follows.
        const login = data.user?.login
        if (login !== undefined && login !== '' && !input.stateAuthors.has(login)) {
          throw new Error(`cross-repo-dispatch: the state comment was created by ${login}, which is not a state author`)
        }
      } else {
        // Update the existing marker comment in place — never append a new one.
        await input.octokit.rest.issues.updateComment({
          owner: input.owner,
          repo: input.repo,
          comment_id: found.commentId,
          body,
        })
      }
      return {ok: true}
    },
    {attempts: CAS_MAX_RETRIES, retryResult: result => !result.ok},
  )
}

export interface LabeledEventPayload {
  label: {name: string}
  sender: {login: string}
  issue: {number: number}
}

export interface RepoRepository {
  owner: string
  repo: string
}

export interface RunDispatchInput {
  octokit: DispatchOctokitClient
  policy: DispatchPolicy
  event: LabeledEventPayload
  repo: RepoRepository
  approveLabel: string
  loadRegistry: () => Promise<GateEntry[]>
  /**
   * The text of `program-domains.json` of `repo` at `commit`, for an item whose prompt names a domain brief. Without
   * it, or when it throws, such an item is blocked as `brief-unreadable`; an item that names no brief never calls it.
   */
  loadBriefFile?: (repo: RepoRepository, commit: string) => Promise<string>
  /**
   * The repository that `target` names right now (node ID and visibility), read once for a domain item after its brief
   * identity check passes and before any intent is written. Without it, or when it throws or answers no node ID or no
   * recognized visibility, the item is held.
   */
  loadLiveRepository?: (target: DispatchTarget) => Promise<{nodeId: string; visibility: string | null}>
  loadOtherOpenGoalMarkers: () => Promise<GoalState[]>
  /**
   * Sends the dispatch. `return_run_details: true` is a top-level request field: GitHub answers 200 with the run it
   * started, or 204 without one. The answer's `runId` is recorded on the confirmed item as it is; the dispatcher never
   * lists runs to find one, because a listing cannot tell this dispatch's run from a manual one. A throw is a refused
   * dispatch.
   */
  createWorkflowDispatch: (params: {
    owner: string
    repo: string
    workflow_id: string
    ref: string
    return_run_details: true
    inputs: {prompt: string}
  }) => Promise<{runId?: number} | void>
  nonceSource: () => string
  /** The clock for `intentAt` and the confirm `epoch`; defaults to `Date.now`. Tests inject a fixed value. */
  now?: () => number
  resultPath?: string
  /**
   * Owner-aware credential check. Each owner is its own App installation,
   * so a target's owner needs its OWN minted token — one
   * token can't span two. When omitted, every owner is assumed reachable
   * (single-client legacy wiring). Returning false fails an eligible target
   * closed (counted `blocked`) instead of dispatching with the wrong owner's
   * token and eating a 403.
   */
  hasTargetToken?: (owner: string) => boolean
}

export interface RunDispatchCounts {
  refused: number
  dispatched: number
  deferred: number
  blocked: number
  /** Always 0: nothing resumes an `intent` item by itself now. Kept because the workflow job summary reads it. */
  reconciled: number
  skippedUnsafePrompt: number
  casDeferred: number
  seedRejected: number
  dispatchError: number
  /** Items left pending because a read they need before dispatch failed; each needs the operator to reapply the label. */
  held: number
}

export interface RunDispatchResult {
  counts: RunDispatchCounts
}

function emptyDispatchCounts(): RunDispatchCounts {
  return {
    refused: 0,
    dispatched: 0,
    deferred: 0,
    blocked: 0,
    reconciled: 0,
    skippedUnsafePrompt: 0,
    casDeferred: 0,
    seedRejected: 0,
    dispatchError: 0,
    held: 0,
  }
}

const EVENTS_PAGE_SIZE = 100
/** The most pages of issue events one approval check reads. */
const EVENTS_PAGE_LIMIT = 10

/**
 * Whether the approval on the issue is still the approver's: the newest `labeled` or `unlabeled` event for the approval
 * label is the approver adding it. The newest is by `created_at`, and of two at the same time the later in the response.
 * Every page is read before that is decided, and a history that fills the page limit throws.
 */
async function isApprovalCurrent(input: RunDispatchInput): Promise<boolean> {
  let newest: IssueEvent | undefined
  for (let page = 1; page <= EVENTS_PAGE_LIMIT; page += 1) {
    const {data} = await input.octokit.rest.issues.listEvents({
      owner: input.repo.owner,
      repo: input.repo.repo,
      issue_number: input.event.issue.number,
      per_page: EVENTS_PAGE_SIZE,
      page,
    })
    for (const event of data) {
      if (event.event !== 'labeled' && event.event !== 'unlabeled') continue
      if (event.label?.name !== input.approveLabel) continue
      if (newest === undefined || Date.parse(event.created_at) >= Date.parse(newest.created_at)) newest = event
    }
    if (data.length < EVENTS_PAGE_SIZE) {
      return newest?.event === 'labeled' && newest.actor?.login === input.policy.approver
    }
  }
  throw new Error(
    `cross-repo-dispatch: the goal issue has ${EVENTS_PAGE_SIZE * EVENTS_PAGE_LIMIT} events or more; nothing dispatched`,
  )
}

/**
 * Dispatch shell: executes an approved goal on the `issues.labeled` event.
 * Script-side actor gate, a check of the approval label's events, fingerprint CAS approval record, two-phase
 * (intent → confirm) sequential per-item dispatch. An item left at `intent`
 * (a crash, a refused dispatch) is not resumed: nothing flips it to `dispatched`
 * without an accepted dispatch, and it keeps holding its target until the operator
 * acts.
 */
export async function runDispatch(input: RunDispatchInput): Promise<RunDispatchResult> {
  const counts = emptyDispatchCounts()
  const now = input.now ?? Date.now

  const issueNumber = input.event.issue.number
  const refuse = async (): Promise<RunDispatchResult> => {
    counts.refused = 1
    await writeResult(input.resultPath, {counts})
    return {counts}
  }

  // 1. Script-side actor gate, independent of the workflow gate. Any other label is left as it is, with no request.
  if (input.event.label.name !== input.approveLabel) return refuse()
  if (input.event.sender.login !== input.policy.approver) {
    try {
      await input.octokit.rest.issues.removeLabel({
        owner: input.repo.owner,
        repo: input.repo.repo,
        issue_number: issueNumber,
        name: input.approveLabel,
      })
    } catch {
      // Label removal is best-effort; the refusal is still counted.
    }
    return refuse()
  }

  // The event is a snapshot: a run can wait in the queue, and the approval can be withdrawn while it does, or the label
  // added again by another account. A failed read throws, so nothing is dispatched on an approval nothing confirms.
  if (!(await isApprovalCurrent(input))) {
    process.stderr.write("cross-repo-dispatch: the approval label is no longer the approver's; nothing dispatched\n")
    return refuse()
  }

  // 2. Read the issue's state marker.
  const listedComments = await listAllComments(input.octokit, input.repo, issueNumber)
  const comments: TrackerComment[] = listedComments.map(comment => ({
    author: {login: comment.user?.login ?? ''},
    body: comment.body ?? '',
  }))
  let marker = selectStateMarker(comments, input.policy.stateAuthors)
  const latestChecklist = findLatestChecklist(comments, input.policy.stateAuthors)
  // The registry is read before the first marker write, so one that cannot be read throws with nothing written.
  let registry: GateEntry[] | undefined
  if (marker === null) {
    // Cold start: no state marker exists yet. Seed one from the latest state author's checklist so approving a goal dispatches it.
    if (latestChecklist.kind === 'rejected') {
      counts.seedRejected = 1
      await writeResult(input.resultPath, {counts})
      return {counts}
    }
    if (latestChecklist.kind === 'none') {
      await writeResult(input.resultPath, {counts})
      return {counts}
    }
    registry = await input.loadRegistry()
    const seedState: GoalState = {
      goal: `issue-${issueNumber}`,
      items: latestChecklist.items,
      markerHash: '',
    }
    const serializedSeed = serializeMarker(seedState)
    const seededState: GoalState = {...seedState, markerHash: serializedSeed.hash}
    const seedCas = await casWriteMarker({
      octokit: input.octokit,
      owner: input.repo.owner,
      repo: input.repo.repo,
      issueNumber,
      expectedPriorHash: undefined,
      nextState: seededState,
      stateAuthors: input.policy.stateAuthors,
    })
    if (!seedCas.ok) {
      counts.casDeferred = 1
      await writeResult(input.resultPath, {counts})
      return {counts}
    }
    marker = serializedSeed
  }

  const promptFor = currentPromptLookup(latestChecklist)

  registry ??= await input.loadRegistry()
  const registryByKey = new Map<string, GateEntry>()
  for (const entry of registry) {
    registryByKey.set(`${entry.owner}/${entry.name}`, entry)
  }

  // Apply the registry gate up front — items whose target is ineligible move
  // to 'blocked' before dispatch planning, distinct from a not-onboarded gate.
  // Also classify the receipt capability here, before any dispatch side effect:
  // an unrecognized `cross_repo_receipts` value must fail closed at this point,
  // not later at confirmed-dispatch time after `createWorkflowDispatch` already ran.
  let state: GoalState = {...marker.state, markerHash: marker.hash}
  const held = new Set<string>()
  const briefFiles = new Map<string, Promise<string>>()
  const briefFile = async (commit: string): Promise<string> => {
    const loaded = briefFiles.get(commit) ?? loadBrief(input, commit)
    briefFiles.set(commit, loaded)
    return loaded
  }
  const gateItem = async (item: DispatchItem): Promise<DispatchItem> => {
    if (item.status !== 'pending') return item
    // An item the latest checklist no longer holds is stale: leave it untouched, neither gated nor dispatched.
    if (promptFor(item) === undefined) return item
    const registryEntry = registryByKey.get(`${item.target.owner}/${item.target.name}`)
    classifyReceiptCapability(registryEntry)
    const gate = gateTarget(registryEntry, input.policy.eligibleOwners)
    if (gate !== 'ok') return {...withoutHold(item), status: 'blocked', refusalReason: gate}
    // An eligible target owner missing a minted dispatch token is an ops
    // misconfiguration (App-installation mint didn't cover this owner) —
    // fail this item closed rather than dispatch with the wrong token.
    if (input.hasTargetToken !== undefined && !input.hasTargetToken(item.target.owner)) {
      return {...withoutHold(item), status: 'blocked', refusalReason: 'no-target-token'}
    }
    // A domain item names a brief, and dispatch checks for itself that the target is the repository that brief
    // names. It does not take the checklist author's word for it, or the preflight's, or the registry's: after the
    // brief says the name is right, the repository behind the name is read live. A read that fails holds the item
    // pending and marks it, so the operator is told; nothing retries it by itself, and the operator reapplies the
    // label. Every other failure is a fact about the prompt, the commit or the repository, and blocks for good.
    const reason = await briefGateReason(item, promptFor(item), registry, briefFile, input.loadLiveRepository)
    if (reason === 'retry') {
      held.add(item.id)
      return {...item, hold: 'brief-read-failed'}
    }
    if (reason !== null) return {...withoutHold(item), status: 'blocked', gateReason: reason}
    return withoutHold(item)
  }
  const gatedItems: DispatchItem[] = []
  for (const item of state.items) {
    gatedItems.push(await gateItem(item))
  }
  state = {...state, items: gatedItems}

  // 3. Compute current approval fingerprint; store as approval record via CAS.
  const fingerprint = computeApprovalFingerprint(state.items)
  const priorHash = marker.hash
  // With an unchanged fingerprint, only the items whose refusal, brief block or hold this run's gate changed are
  // rewritten in the marker.
  const learned = state.items.filter(item => {
    const stored = marker.state.items.find(candidate => candidate.id === item.id)
    return (
      item.refusalReason !== stored?.refusalReason ||
      item.gateReason !== stored?.gateReason ||
      item.hold !== stored?.hold
    )
  })
  if (state.approvalFingerprint !== fingerprint || learned.length > 0) {
    const approved = state.approvalFingerprint !== fingerprint
    const persisted = approved
      ? state.items
      : marker.state.items.map(stored => learned.find(item => item.id === stored.id) ?? stored)
    const withApproval: GoalState = {...state, items: persisted, approvalFingerprint: fingerprint}
    const serialized = serializeMarker(withApproval)
    const approvalState: GoalState = {...withApproval, markerHash: serialized.hash}
    const cas = await casWriteMarker({
      octokit: input.octokit,
      owner: input.repo.owner,
      repo: input.repo.repo,
      issueNumber,
      expectedPriorHash: priorHash,
      nextState: approvalState,
      stateAuthors: input.policy.stateAuthors,
    })
    if (!cas.ok) {
      counts.casDeferred = 1
      await writeResult(input.resultPath, {counts})
      return {counts}
    }
    state = {...approvalState, items: state.items}
  }

  const otherOpenGoalMarkers = await input.loadOtherOpenGoalMarkers()
  const plan = planDispatch({state, fingerprint, otherOpenGoalMarkers})
  // An item held for a read that failed is neither blocked nor dispatched: nothing about it is final, and it is counted
  // on its own so the job can say so. The count is every item the gate held this run, not only the planner's
  // candidates: an item the planner defers for another goal in flight on the same target is still held in the marker,
  // and nothing retries it, so the run must still go red. Such an item is counted in `deferred` too.
  const dispatchable = plan.toDispatch.filter(item => !held.has(item.id))
  counts.held = held.size
  counts.deferred = plan.deferredCount
  counts.blocked = plan.blockedCount

  // 5/6. Sequential per-item dispatch with re-read+re-compare before each item.
  for (const item of dispatchable) {
    // Re-read + re-compare fingerprint before each item — halt on mismatch.
    const latestMarker = await readLatestMarker(input.octokit, input.repo, issueNumber, input.policy.stateAuthors)
    if (latestMarker === null || latestMarker.state.approvalFingerprint !== fingerprint) {
      break
    }

    const currentItem = latestMarker.state.items.find(candidate => candidate.id === item.id)
    if (currentItem === undefined) continue
    if (currentItem.status !== 'pending') continue

    const prompt = promptFor(currentItem)
    if (prompt === undefined || !isPromptSafe(prompt)) {
      counts.skippedUnsafePrompt += 1
      continue
    }

    // Mint the RAW nonce fresh, in-memory only, via a CSPRNG (input.nonceSource
    // is the injectable CSPRNG collaborator — see runDispatchCli's default,
    // which uses node:crypto randomBytes, never Date.now()/Math.random()).
    // Only its full SHA-256 hash is ever persisted to the (public) marker;
    // the raw value is never stored in `currentItem` — a re-dispatch of a
    // still-pending item always mints a fresh nonce.
    const rawNonce = input.nonceSource()
    const nonceHash = hashNonce(rawNonce)
    const correlationId = currentItem.correlationId ?? computeCorrelationId(state.goal, currentItem.id, rawNonce)

    // Write 'intent' before dispatching (two-phase persistence). Only the
    // hash is persisted here; `epoch` is set only on confirmed dispatch below.
    // `intentAt` says when the attempt began, for the operator reading a stuck one.
    const intentState = flipItemStatus(latestMarker, currentItem.id, 'intent', undefined, {
      correlationId,
      nonceHash,
      intentAt: now(),
    })
    const intentCas = await casWriteMarker({
      octokit: input.octokit,
      owner: input.repo.owner,
      repo: input.repo.repo,
      issueNumber,
      expectedPriorHash: latestMarker.hash,
      nextState: intentState,
      stateAuthors: input.policy.stateAuthors,
    })
    if (!intentCas.ok) {
      counts.casDeferred += 1
      continue
    }

    const dispatchPrompt = buildDispatchPrompt({
      itemPrompt: prompt,
      correlationId,
      rawNonce,
      coordinationIssue: {owner: input.repo.owner, repo: input.repo.repo, number: issueNumber},
    })

    let runId: number | undefined
    try {
      const answer = await input.createWorkflowDispatch({
        owner: currentItem.target.owner,
        repo: currentItem.target.name,
        workflow_id: input.policy.targetWorkflow,
        ref: input.policy.targetRef,
        return_run_details: true,
        // Prompt-only input: target repos' fro-bot.yaml universally declares
        // only `prompt` via workflow_dispatch. A `correlation_id` input 422s
        // ("Unexpected inputs provided") against that schema — the correlation
        // id and nonce ride inside dispatchPrompt instead (see buildDispatchPrompt).
        inputs: {prompt: dispatchPrompt},
      })
      runId = recordableRunId(answer)
    } catch {
      // Transient dispatch failure (403/network) on this target must not
      // abort the whole cohort. The item is already persisted as 'intent'
      // (crash-safe), where it stays and keeps holding its target until the
      // operator acts. Counts-only outcome — no error detail is logged,
      // since it could leak transport/token context.
      counts.dispatchError += 1
      continue
    }

    // Flip to 'dispatched' + epoch via CAS. Snapshot the target's current
    // receipt-contract capability onto the item HERE, at confirmed-dispatch
    // time — never re-derived later from current metadata.
    const receiptContract = classifyReceiptCapability(
      registryByKey.get(`${currentItem.target.owner}/${currentItem.target.name}`),
    )
    const dispatchedState = flipItemStatus(
      {hash: intentState.markerHash, state: intentState},
      currentItem.id,
      'dispatched',
      now(),
      {receiptContract, runId},
    )
    const confirmCas = await casWriteMarker({
      octokit: input.octokit,
      owner: input.repo.owner,
      repo: input.repo.repo,
      issueNumber,
      expectedPriorHash: intentState.markerHash,
      nextState: dispatchedState,
      stateAuthors: input.policy.stateAuthors,
    })
    if (confirmCas.ok) {
      counts.dispatched += 1
    } else {
      // Crash-after-confirm-write-failure: item stays 'intent', which keeps
      // holding its target; the operator decides.
      counts.casDeferred += 1
    }
  }

  await writeResult(input.resultPath, {counts})
  return {counts}
}

type LatestChecklist =
  | {kind: 'found'; body: string; items: DispatchItem[]}
  /** The latest checklist-shaped comment of a state author failed the grammar or the item cap. */
  | {kind: 'rejected'}
  | {kind: 'none'}

/** The latest state author's comment holding a valid checklist: the one source of both the cold-start seed and item prompts. */
function findLatestChecklist(comments: readonly TrackerComment[], stateAuthors: ReadonlySet<string>): LatestChecklist {
  for (let i = comments.length - 1; i >= 0; i -= 1) {
    const comment = comments[i]
    if (comment === undefined || !stateAuthors.has(comment.author.login)) continue
    const parsed: DecompositionResult = parseDecomposition(comment.body)
    if (parsed.ok && parsed.items.length > 0) return {kind: 'found', body: comment.body, items: parsed.items}
    // These two reasons mean a rejected checklist, not a reason to fall through to older comments.
    if (parsed.reason === 'too-many-items' || parsed.reason === 'malformed') return {kind: 'rejected'}
  }
  return {kind: 'none'}
}

/** The prompt of a marker item, only while the latest checklist holds an item with the same target and hash. */
function currentPromptLookup(checklist: LatestChecklist): (item: DispatchItem) => string | undefined {
  const current = new Map<string, string>()
  if (checklist.kind === 'found') {
    const byHash = extractItemPrompts(checklist.body)
    for (const item of checklist.items) {
      const prompt = byHash.get(item.promptHash)
      if (prompt !== undefined) current.set(currentKey(item), prompt)
    }
  }
  return item => current.get(currentKey(item))
}

function currentKey(item: DispatchItem): string {
  return `${item.target.owner}/${item.target.name}#${item.promptHash}`
}

/** One read of a pinned brief; a rejected read is kept, so every item that names the commit is blocked by it. */
async function loadBrief(input: RunDispatchInput, commit: string): Promise<string> {
  if (input.loadBriefFile === undefined) throw new Error('no way to read a domain brief')
  return input.loadBriefFile(input.repo, commit)
}

/** An item without its hold mark: a run that dispatches or blocks it has nothing left to say about a failed read. */
function withoutHold(item: DispatchItem): DispatchItem {
  const rest = {...item}
  delete rest.hold
  return rest
}

/**
 * What the gate does with an item whose prompt names a domain brief: `null` when the prompt names none or the target
 * is the repository the brief names; a reason that blocks the item for good; or `'retry'` when a read it needs failed
 * this run (the brief at its commit, or the repository behind the name), which holds the item pending. A read that
 * fails carries no detail.
 */
async function briefGateReason(
  item: DispatchItem,
  prompt: string | undefined,
  registry: readonly GateEntry[],
  readBrief: (commit: string) => Promise<string>,
  readLiveRepository: ((target: DispatchTarget) => Promise<{nodeId: string; visibility: string | null}>) | undefined,
): Promise<GateReason | 'retry' | null> {
  if (prompt === undefined) return null
  const reference = parseBriefReference(prompt)
  if (reference === null) return null
  if (reference === 'malformed') return 'brief-reference-invalid'
  let text: string
  try {
    text = await readBrief(reference.commit)
  } catch {
    return 'retry'
  }
  let programIds: ReadonlyMap<string, string>
  try {
    programIds = parseBriefDomain(text, reference.domain)
  } catch {
    return 'brief-content-invalid'
  }
  const identity = checkBriefIdentity({registry, target: item.target, programIds})
  if (identity !== null) return identity
  // The registry says the name is right; the repository behind it now must say so too, and be public: a visibility
  // change does not change the node ID.
  const programId = programIds.get(`${item.target.owner}/${item.target.name}`.toLowerCase())
  let live: {nodeId: string; visibility: string | null}
  try {
    if (readLiveRepository === undefined) return 'retry'
    live = await readLiveRepository(item.target)
  } catch {
    return 'retry'
  }
  if (live.nodeId === '') return 'retry'
  if (live.nodeId !== programId) return 'brief-identity-mismatch'
  if (live.visibility === 'public') return null
  return live.visibility === 'private' || live.visibility === 'internal' ? 'target-not-public' : 'retry'
}

/** The run ID of a dispatch's answer when it is a positive safe integer; anything else is no ID. */
function recordableRunId(answer: {runId?: number} | void): number | undefined {
  const runId = answer?.runId
  return typeof runId === 'number' && Number.isSafeInteger(runId) && runId > 0 ? runId : undefined
}

function flipItemStatus(
  marker: MarkerData,
  itemId: string,
  status: ItemStatus,
  epoch: number | undefined,
  extra: {
    correlationId?: string
    nonceHash?: string
    receiptContract?: ReceiptCapability
    intentAt?: number
    runId?: number
  } = {},
): GoalState {
  const items = marker.state.items.map(item => {
    if (item.id !== itemId) return item
    return {
      ...item,
      status,
      ...(epoch === undefined ? {} : {epoch}),
      ...(extra.correlationId === undefined ? {} : {correlationId: extra.correlationId}),
      ...(extra.nonceHash === undefined ? {} : {nonceHash: extra.nonceHash}),
      ...(extra.receiptContract === undefined ? {} : {receiptContract: extra.receiptContract}),
      ...(extra.intentAt === undefined ? {} : {intentAt: extra.intentAt}),
      ...(extra.runId === undefined ? {} : {runId: extra.runId}),
    }
  })
  const nextState: GoalState = {...marker.state, items, markerHash: ''}
  const serialized = serializeMarker(nextState)
  return {...nextState, markerHash: serialized.hash}
}

export interface OpenGoalIssue {
  issueNumber: number
  marker: MarkerData
}

export interface RunTrackInput {
  octokit: CrossRepoDispatchOctokitClient
  policy: TrackPolicy
  repo: RepoRepository
  loadOpenGoalIssues: () => Promise<OpenGoalIssue[]>
  loadRegistry: () => Promise<GateEntry[]>
  /**
   * Demoted to a NON-AUTHORITATIVE diagnostic: consulted
   * ONLY to annotate an already-`needs-attention`/`no-receipt` item that
   * recorded a `runId`, by reading that run, with run-observed vs not-observed
   * context. Its return value never changes
   * any item's terminal/non-terminal state — receipts are the sole
   * completion oracle and the SLA is the sole `needs-attention` driver.
   * A throw is a failed read and keeps the conservative default.
   */
  getRunConclusion: (target: DispatchTarget, runId: number) => Promise<'success' | 'failure' | undefined>
  resultPath?: string
  /** Same owner-aware credential check as `RunDispatchInput.hasTargetToken`. */
  hasTargetToken?: (owner: string) => boolean
  /** Injectable clock for the SLA check (R9) — defaults to `Date.now`. Tests inject a fixed value. */
  now?: () => number
  /** Overrides the default `RECEIPT_SLA_MS` tunable — test-only escape hatch. */
  slaMs?: number
}

export interface RunTrackCounts {
  goalsProcessed: number
  itemsCompleted: number
  itemsFailed: number
  itemsBlocked: number
  itemsNeedsAttention: number
  itemsStillOpen: number
  goalsClosed: number
  idempotentNoop: number
  casDeferred: number
  /** Pending items marked as held for a failed read; each needs the operator to reapply the label. */
  itemsHeld: number
}

export interface RunTrackResult {
  counts: RunTrackCounts
}

function emptyTrackCounts(): RunTrackCounts {
  return {
    goalsProcessed: 0,
    itemsCompleted: 0,
    itemsFailed: 0,
    itemsBlocked: 0,
    itemsNeedsAttention: 0,
    itemsStillOpen: 0,
    goalsClosed: 0,
    idempotentNoop: 0,
    casDeferred: 0,
    itemsHeld: 0,
  }
}

/**
 * Tracking shell: resolves each dispatched (or `needs-attention`) item's
 * terminal state SOLELY from AUTHENTIC completion receipts plus the
 * 24h SLA and the registry gate — the receipt is the sole completion
 * oracle. Run-lookup is demoted to a NON-AUTHORITATIVE diagnostic: for an item that ends
 * up `needs-attention`/`no-receipt`, it annotates whether the worker's run
 * was observed as concluded or not observed — this
 * NEVER changes terminal/non-terminal state, only the diagnostic detail
 * surfaced to the operator. Closes the coordination issue when every item is
 * terminal (`completed`/`failed`/`blocked`) — `needs-attention` and
 * `pending`/`dispatched` keep it open (R11). Reopen is handled by the
 * workflow's `issues.reopened` step, not here.
 */
export async function runTrack(input: RunTrackInput): Promise<RunTrackResult> {
  const counts = emptyTrackCounts()

  const registry = await input.loadRegistry()
  const registryByKey = new Map<string, GateEntry>()
  for (const entry of registry) {
    registryByKey.set(`${entry.owner}/${entry.name}`, entry)
  }

  const openGoals = await input.loadOpenGoalIssues()
  const now = input.now?.() ?? Date.now()
  const slaMs = input.slaMs ?? RECEIPT_SLA_MS

  for (const goalIssue of openGoals) {
    counts.goalsProcessed += 1
    const state: GoalState = {...goalIssue.marker.state, markerHash: goalIssue.marker.hash}

    const listedComments = await listAllComments(input.octokit, input.repo, goalIssue.issueNumber)
    const comments: TrackerComment[] = listedComments.map(comment => ({
      author: {login: comment.user?.login ?? ''},
      body: comment.body ?? '',
    }))

    // Receipts are the sole completion oracle (R7): resolve every eligible
    // item (dispatched or already needs-attention — reversible per R9a) from
    // its earliest authentic receipt (R6c) before falling back to the
    // legacy run-lookup/PR-search signal path below for anything a receipt
    // did not resolve.
    const receiptResolutions = resolveReceipts(state.items, comments, input.policy.receiptAuthors)

    const preItems = state.items.map<DispatchItem>(item => {
      if (TERMINAL_STATUSES.has(item.status)) return item
      // Track never moves an `intent` item, whatever receipt matches its correlation ID: only an accepted dispatch
      // makes it `dispatched`, and until the operator acts it keeps holding its target.
      if (item.status === 'intent') return item

      const resolution = receiptResolutions.get(item.id)
      if (resolution?.terminal !== undefined) {
        const outcome = itemOutcomeForReceipt({status: resolution.terminal, pr: resolution.pr}, item.target)
        return {
          ...item,
          status: outcome.status,
          needsAttentionReason: undefined,
          noReceiptDiagnostic: undefined,
          ...(outcome.blockedReason === undefined ? {} : {blockedReason: outcome.blockedReason}),
        }
      }
      if (resolution?.attentionReason !== undefined) {
        return {
          ...item,
          status: 'needs-attention',
          needsAttentionReason: resolution.attentionReason,
          ...(resolution.attentionReason === 'unparseable-receipt' ? {noReceiptDiagnostic: undefined} : {}),
        }
      }
      return item
    })

    // Registry-gate signal only: the run/PR terminal-resolution precedence
    // table is gone (R8) — a gate-block is the only remaining out-of-band
    // driver `planSnapshot` still applies to a non-terminal item.
    // The gate is decided before the deadline and the run read, because a refused target is not read with a token.
    const signals: SnapshotSignals = {}
    const refused = new Set<string>()
    for (const item of preItems) {
      if (item.status !== 'dispatched' && item.status !== 'needs-attention') continue

      const gate = gateTarget(
        registryByKey.get(`${item.target.owner}/${item.target.name}`),
        input.policy.eligibleOwners,
      )
      // Invariant: this token-gap branch is only safe because the workflow's per-owner
      // mint steps are NOT continue-on-error — a failed mint fails the whole job, so by
      // the time this script runs the token map is always fully populated for every
      // eligible owner. If continue-on-error is ever re-added to the mints (or an owner
      // is dropped from the mint set while remaining an eligible owner), an
      // already-dispatched item could be silently re-marked blocked on the next track
      // pass, overwriting a real completed/failed conclusion. Do not soften the mints
      // without addressing this.
      const tokenGap = input.hasTargetToken !== undefined && !input.hasTargetToken(item.target.owner)
      if (gate === 'ok' && !tokenGap) continue
      refused.add(item.id)
      // Only a `dispatched` item is blocked. A `needs-attention` one keeps its status, so a late receipt resolves it.
      if (item.status !== 'dispatched') continue
      signals[item.id] = {gateBlocked: true, refusalReason: gate === 'ok' ? 'no-target-token' : gate}
    }

    // Apply the SLA needs-attention flag directly (R9). No authentic receipt
    // and past the confirm-time SLA -> needs-attention/no-receipt. An item
    // never confirmed (`epoch` unset) is never SLA-aged (a pre-confirm crash
    // is a dispatch failure, not an SLA miss). An item about to be blocked is not aged.
    const preItemsWithSla = preItems.map<DispatchItem>(item =>
      refused.has(item.id) ? item : withReceiptDeadline(item, now, slaMs),
    )

    // Diagnostic-only annotation (R1/R3/R4): the recorded run is read ONLY for
    // an item that just became `needs-attention`/`no-receipt` and has a
    // `runId`, and only to upgrade the conservative default when that run is
    // observed completed; once observed it is kept and the run is not read again.
    // This NEVER changes terminal/non-terminal state — the item
    // stays `needs-attention` either way — and a missing/failed lookup is
    // never read as proof the worker never ran; it keeps the conservative
    // default instead.
    const preItemsWithDiagnostic = await Promise.all(
      preItemsWithSla.map(async item => {
        if (item.status !== 'needs-attention' || item.needsAttentionReason !== 'no-receipt') return item
        if (item.correlationId === undefined) return item
        // A run already observed stays observed: a later timeout or 404 must not overwrite it with the default.
        if (item.noReceiptDiagnostic === 'run-observed-no-receipt') return item

        // An item that recorded no run (a 204, or dispatched before the field) has none to read: the conservative default.
        const runConclusion =
          item.runId === undefined || refused.has(item.id)
            ? undefined
            : await input.getRunConclusion(item.target, item.runId).catch(() => undefined)
        const noReceiptDiagnostic: NonNullable<DispatchItem['noReceiptDiagnostic']> =
          runConclusion === undefined ? 'dispatch-accepted-no-receipt' : 'run-observed-no-receipt'
        return {...item, noReceiptDiagnostic}
      }),
    )

    const snapshot = planSnapshot({state: {...state, items: preItemsWithDiagnostic}, signals})

    for (const item of snapshot.state.items) {
      const previous = state.items.find(candidate => candidate.id === item.id)
      if (previous === undefined || previous.status === item.status) continue
      if (item.status === 'completed') counts.itemsCompleted += 1
      else if (item.status === 'failed') counts.itemsFailed += 1
      else if (item.status === 'blocked') counts.itemsBlocked += 1
      else if (item.status === 'needs-attention') counts.itemsNeedsAttention += 1
    }
    counts.itemsHeld += snapshot.state.items.filter(
      item => item.status === 'pending' && item.hold === 'brief-read-failed',
    ).length
    counts.itemsStillOpen += snapshot.state.items.filter(
      item => item.status === 'dispatched' || item.status === 'needs-attention',
    ).length

    if (!snapshot.shouldWrite) {
      counts.idempotentNoop += 1
      continue
    }

    const cas = await casWriteMarker({
      octokit: input.octokit,
      owner: input.repo.owner,
      repo: input.repo.repo,
      issueNumber: goalIssue.issueNumber,
      expectedPriorHash: goalIssue.marker.hash,
      nextState: snapshot.state,
      stateAuthors: input.policy.stateAuthors,
    })
    if (!cas.ok) {
      counts.casDeferred += 1
      continue
    }

    if (snapshot.allTerminal) {
      const completed = snapshot.state.items.filter(item => item.status === 'completed').length
      const failed = snapshot.state.items.filter(item => item.status === 'failed').length
      const blocked = snapshot.state.items.filter(item => item.status === 'blocked').length
      await input.octokit.rest.issues.createComment({
        owner: input.repo.owner,
        repo: input.repo.repo,
        issue_number: goalIssue.issueNumber,
        body: `Goal complete. completed=${completed} failed=${failed} blocked=${blocked}`,
      })
      await input.octokit.rest.issues.update({
        owner: input.repo.owner,
        repo: input.repo.repo,
        issue_number: goalIssue.issueNumber,
        state: 'closed',
      })
      counts.goalsClosed += 1
    }
  }

  await writeResult(input.resultPath, {counts})
  return {counts}
}

async function writeResult(resultPath: string | undefined, result: unknown): Promise<void> {
  const json = `${JSON.stringify(result)}\n`
  process.stdout.write(json)
  if (resultPath === undefined || resultPath === '') return
  const {writeFile} = await import('node:fs/promises')
  try {
    await writeFile(resultPath, json, {flag: 'w'})
  } catch {
    process.stderr.write('cross-repo-dispatch: could not write result: error-class=write-failure\n')
  }
}
