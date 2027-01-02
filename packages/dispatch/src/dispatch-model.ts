/**
 * The types, constants and type guards of a cross-repo coordination goal, which every other `dispatch-*` module builds on.
 * A leaf: it imports nothing from the package.
 */

export type ItemStatus =
  'pending' | 'intent' | 'dispatched' | 'completed' | 'failed' | 'blocked' | 'deferred' | 'needs-attention'

export interface DispatchTarget {
  owner: string
  name: string
}

export interface DispatchItem {
  id: string
  target: DispatchTarget
  promptHash: string
  status: ItemStatus
  correlationId?: string
  epoch?: number
  /**
   * When the intent write for this item was made (ms since the epoch), before the dispatch was sent. Operator-facing
   * evidence of how long an attempt has sat at `intent`; nothing reads it to change a state, and an `intent` item stays
   * `intent` (and keeps holding its target) at any age. Absent on a marker written before the field existed.
   */
  intentAt?: number
  /**
   * The target's workflow run ID, exactly as GitHub returned it for the accepted dispatch (the dispatch asks for run
   * details). Never found by listing runs: a run listed by time can be a manual dispatch. Unset when the dispatch
   * answered with no ID (204) or the item was dispatched before the field existed. Only the no-receipt diagnostic and
   * the trace audit read it; it never decides a state.
   */
  runId?: number
  /**
   * Full SHA-256 hex digest of a CSPRNG-minted raw per-item nonce (R6). The
   * raw nonce itself is NEVER persisted here or anywhere in the public
   * marker — it is delivered only via the dispatch prompt. Set at
   * confirmed-dispatch time (and, defensively, at the preceding intent
   * write) alongside `correlationId`; never derived from `hashState`
   * (64-bit truncation) or `Date.now()/Math.random()`.
   */
  nonceHash?: string
  /**
   * Set only when `status === 'needs-attention'` (R9/R9a): why no terminal
   * receipt has resolved this item yet. `no-receipt` = no authentic receipt
   * seen and the item is past the SLA; `unparseable-receipt` = a receipt author's
   * receipt marker is present but failed strict field validation. Cleared
   * the moment a later authentic well-formed receipt resolves the item.
   */
  needsAttentionReason?: 'no-receipt' | 'unparseable-receipt'
  /**
   * Diagnostic-only annotation, set ONLY when `needsAttentionReason ===
   * 'no-receipt'`: what the coordinator can actually prove about a missing
   * receipt. `dispatch-accepted-no-receipt` is the conservative default —
   * dispatch was accepted but no accepted coordination receipt has arrived;
   * it never claims the worker never ran. `run-observed-no-receipt` upgrades
   * that default only when the (non-authoritative) read of the recorded `runId`
   * finds a completed run with still no accepted receipt. NEVER
   * influences terminal/non-terminal state — receipts (R7), the SLA (R9),
   * and the registry gate are the only state drivers. Purely forensic
   * signal for the operator (R8: no PR polling for completion; run-lookup
   * is diagnostic, not authoritative, and a missing/failed lookup is never
   * read as proof the worker never ran).
   */
  noReceiptDiagnostic?: 'dispatch-accepted-no-receipt' | 'run-observed-no-receipt'
  /**
   * Snapshot of the target's operator-declared receipt contract capability at
   * the moment this item was dispatched — set from `classifyReceiptCapability`
   * just before the confirmed-dispatch marker write. NEVER re-derived from
   * current metadata after dispatch:
   * later `metadata/repos.yaml` drift must not retroactively change whether
   * an already-seeded item expected a receipt. Absent on legacy markers
   * (pre-Unit-2 or never confirmed) — those track under legacy/best-effort
   * semantics identically to an explicit `legacy-best-effort` value.
   */
  receiptContract?: ReceiptCapability
  /**
   * Set only when a worker's authentic `declined` or `countered` receipt made this item `blocked`. A gate-blocked
   * item carries none. Optional so a marker written before the field existed still loads.
   */
  blockedReason?: BlockedReason
  /**
   * Set only when the dispatch gate itself blocked this item for good because its domain brief could not vouch for
   * the target: the reference or the brief is unusable, or the target's registry row is not the repository the
   * program names. Optional so a
   * marker written before the field existed still loads. It never means a worker answered.
   */
  gateReason?: GateReason
  /**
   * Set only when the registry gate or a missing target token blocked this item: why it was refused. Optional so a
   * marker written before the field existed still loads.
   */
  refusalReason?: RefusalReason
  /**
   * Set while a domain item is held pending because a read it needs before dispatch failed (the brief at its pinned
   * commit, or the live repository behind its name). Not terminal: the item is neither dispatched nor blocked, and
   * nothing re-dispatches it by itself, so the operator removes and reapplies `dispatch-approved`
   * (see `HELD_MESSAGE`). Cleared when a run dispatches or blocks the item.
   */
  hold?: 'brief-read-failed'
}

export interface GoalState {
  goal: string
  items: DispatchItem[]
  approvalFingerprint?: string
  markerHash: string
}

export interface MarkerData {
  hash: string
  state: Omit<GoalState, 'markerHash'>
}

export interface TrackerComment {
  author: {login: string}
  body: string
}

export interface DecompositionResult {
  ok: boolean
  items: DispatchItem[]
  error?: string
  /** Machine-checkable failure discriminant, set only when `ok` is false. */
  reason?: 'too-many-items' | 'no-items' | 'malformed'
}

/**
 * Worker-reported outcome vocabulary for a receipt. `blocked` is the pre-dispatch gate outcome, never a worker
 * status. `declined` (the worker will not do the ask) and `countered` (it proposes a different change) end the
 * dispatch attempt without completing it: the tracker maps both to a terminal `blocked` item.
 */
export type ResultStatus = 'success' | 'noop' | 'failed' | 'declined' | 'countered'

/** Why an item is `blocked` by a worker's answer rather than by the registry gate. */
export type BlockedReason = 'declined' | 'countered'

/** What a run says, on stderr and in the job summary, about an item held for a failed read. A fixed text. */
export const HELD_MESSAGE = 'brief read failed; remove and reapply dispatch-approved to retry'

/**
 * Why the gate blocked, for good, an item whose prompt names a domain brief. A closed vocabulary, never free text,
 * and every value is a fact that a retry cannot change: the prompt's reference is malformed or not the only one
 * (`brief-reference-invalid`), the file at the pinned commit is no usable brief for the domain
 * (`brief-content-invalid`), the target is not the repository the program names, by name or by node ID
 * (`brief-identity-mismatch`), or its name or node ID resolves to more than one registry row
 * (`brief-identity-ambiguous`), or the repository is confirmed not public right now (`target-not-public`). A read that
 * fails, or a visibility that is missing or unrecognized, is none of these: it leaves the item pending.
 */
export type GateReason =
  | 'brief-reference-invalid'
  | 'brief-content-invalid'
  | 'brief-identity-mismatch'
  | 'brief-identity-ambiguous'
  | 'target-not-public'

/**
 * Completion receipt posted by a worker to the coordination issue. `nonce`
 * is the RAW per-item nonce as posted by the worker — the parser never
 * hashes it or compares it against a stored `nonceHash` (that gate lives in
 * track's resolver).
 */
export interface CrossRepoResult {
  correlationId: string
  nonce: string
  status: ResultStatus
  summary: string
  pr?: string
}

/**
 * Outcome of parsing a receipt comment body. `absent` = no receipt marker
 * present at all; `malformed` = a receipt marker was found but failed
 * strict field validation — the two are distinct outcomes (mirrors
 * `parseDecomposition`'s "checklist-shaped but invalid" vs "no checklist").
 */
export interface ParseResultOutcome {
  ok: boolean
  result?: CrossRepoResult
  reason?: 'absent' | 'malformed'
}

export type GateResult = 'ok' | 'blocked-not-onboarded' | 'blocked-ineligible' | 'blocked-archived'

/** Why a part was refused: the registry gate's answer, or no dispatch token for the target's owner. */
export type RefusalReason = Exclude<GateResult, 'ok'> | 'no-target-token'

/**
 * Operator-declared receipt contract classification for a target. Sourced only from the
 * data-branch `metadata/repos.yaml` field `cross_repo_receipts` (see `metadata/README.md`).
 * This is an administrative routing gate, not proof of runtime compliance — a target's own
 * workflow still owns whether it actually posts a coordination receipt.
 *
 * - `receipt-accountable` — the operator has declared this target supports the coordination
 *   receipt protocol (`cross_repo_receipts: 'coordination-issue-v1'`).
 * - `legacy-best-effort` — no capability declared (or no registry entry). Dispatchable under
 *   today's best-effort semantics; a missing receipt here must never be read as evidence the
 *   worker did not run or as `completed`.
 */
export type ReceiptCapability = 'receipt-accountable' | 'legacy-best-effort'

/** Minimal shape of a registry entry needed for the gate — mirrors `RepoEntry`. */
export interface GateEntry {
  owner: string
  name: string
  has_fro_bot_workflow: boolean
  private?: boolean
  /** The repository's GraphQL node ID. A goal whose items name a domain brief is dispatched only when it matches the brief's. */
  node_id?: string
  /** The row's `onboarding_status`. `archived` blocks the target; any other value, or none, does not. */
  onboarding_status?: string
  /**
   * Optional operator-declared receipt contract capability. Only the data-branch
   * `metadata/repos.yaml` sole-writer path may set this — it is not a prompt-delivered or
   * target self-reported value. See `metadata/README.md` for the field's authority boundary.
   */
  cross_repo_receipts?: string
}

export interface DispatchPlanInput {
  state: GoalState
  fingerprint: string
  otherOpenGoalMarkers: GoalState[]
}

export interface DispatchPlanResult {
  toDispatch: DispatchItem[]
  deferred: DispatchItem[]
  blocked: DispatchItem[]
  toDispatchCount: number
  deferredCount: number
  blockedCount: number
}

/**
 * Registry-gate signal only: the run/PR terminal-resolution
 * precedence table is gone — receipts and the SLA are applied
 * directly by `runTrack` before `planSnapshot` runs. The gate is the only
 * remaining out-of-band signal `planSnapshot` still resolves, because it can
 * flip an item to `blocked` independent of any receipt.
 */
export interface SnapshotSignals {
  [itemId: string]: {gateBlocked?: boolean; refusalReason?: RefusalReason}
}

export interface SnapshotPlanInput {
  state: GoalState
  signals: SnapshotSignals
}

export interface SnapshotPlanResult {
  state: GoalState
  allTerminal: boolean
  shouldWrite: boolean
}

/** HTML marker prefix embedded in coordination-issue comments. */
export const MARKER_PREFIX = 'cross-repo-dispatch:'

/** Hard cap on items per goal, keeping the serialized marker well under GitHub's comment limit. */
export const MAX_ITEMS_PER_GOAL = 20

const ITEM_STATUSES: ReadonlySet<ItemStatus> = new Set([
  'pending',
  'intent',
  'dispatched',
  'completed',
  'failed',
  'blocked',
  'deferred',
  'needs-attention',
])

/** 24h SLA (R9), named tunable: wall-age from confirm-time `epoch` before a no-receipt item surfaces `needs-attention`. */
export const RECEIPT_SLA_MS = 24 * 60 * 60 * 1000

export const TERMINAL_STATUSES: ReadonlySet<ItemStatus> = new Set(['completed', 'failed', 'blocked'])

export const IN_FLIGHT_STATUSES: ReadonlySet<ItemStatus> = new Set(['intent', 'dispatched'])

const GATE_REASONS: ReadonlySet<GateReason> = new Set([
  'brief-reference-invalid',
  'brief-content-invalid',
  'brief-identity-mismatch',
  'brief-identity-ambiguous',
  'target-not-public',
])

const REFUSAL_REASONS: ReadonlySet<RefusalReason> = new Set([
  'blocked-not-onboarded',
  'blocked-ineligible',
  'blocked-archived',
  'no-target-token',
])

function isDispatchTarget(value: unknown): value is DispatchTarget {
  return (
    value !== null &&
    typeof value === 'object' &&
    typeof (value as Record<string, unknown>).owner === 'string' &&
    typeof (value as Record<string, unknown>).name === 'string'
  )
}

function isDispatchItem(value: unknown): value is DispatchItem {
  if (value === null || typeof value !== 'object') return false
  const record = value as Record<string, unknown>
  if (typeof record.id !== 'string') return false
  if (!isDispatchTarget(record.target)) return false
  if (typeof record.promptHash !== 'string') return false
  if (typeof record.status !== 'string' || !ITEM_STATUSES.has(record.status as ItemStatus)) return false
  if (record.correlationId !== undefined && typeof record.correlationId !== 'string') return false
  if (record.epoch !== undefined && typeof record.epoch !== 'number') return false
  if (record.intentAt !== undefined && typeof record.intentAt !== 'number') return false
  if (record.runId !== undefined && typeof record.runId !== 'number') return false
  if (record.nonceHash !== undefined && typeof record.nonceHash !== 'string') return false
  if (
    record.needsAttentionReason !== undefined &&
    record.needsAttentionReason !== 'no-receipt' &&
    record.needsAttentionReason !== 'unparseable-receipt'
  ) {
    return false
  }
  if (
    record.noReceiptDiagnostic !== undefined &&
    record.noReceiptDiagnostic !== 'dispatch-accepted-no-receipt' &&
    record.noReceiptDiagnostic !== 'run-observed-no-receipt'
  ) {
    return false
  }
  if (
    record.receiptContract !== undefined &&
    record.receiptContract !== 'receipt-accountable' &&
    record.receiptContract !== 'legacy-best-effort'
  ) {
    return false
  }
  if (
    record.blockedReason !== undefined &&
    record.blockedReason !== 'declined' &&
    record.blockedReason !== 'countered'
  ) {
    return false
  }
  if (record.gateReason !== undefined && !GATE_REASONS.has(record.gateReason as GateReason)) return false
  if (record.refusalReason !== undefined && !REFUSAL_REASONS.has(record.refusalReason as RefusalReason)) return false
  if (record.hold !== undefined && record.hold !== 'brief-read-failed') return false
  return true
}

export function isGoalStateBody(value: unknown): value is Omit<GoalState, 'markerHash'> {
  if (value === null || typeof value !== 'object') return false
  const record = value as Record<string, unknown>
  if (typeof record.goal !== 'string') return false
  if (!Array.isArray(record.items) || !record.items.every(isDispatchItem)) return false
  if (record.approvalFingerprint !== undefined && typeof record.approvalFingerprint !== 'string') return false
  return true
}

/** Minimal Octokit-like client shared by both shells. Injected for testability. */
export interface CrossRepoDispatchOctokitClient {
  readonly rest: {
    readonly issues: {
      readonly listComments: (params: {
        owner: string
        repo: string
        issue_number: number
        per_page?: number
        page?: number
      }) => Promise<{data: {id: number; body?: string | null; user: {login: string} | null}[]}>
      readonly createComment: (params: {
        owner: string
        repo: string
        issue_number: number
        body: string
      }) => Promise<{data: {id: number; user?: {login: string} | null}}>
      readonly updateComment: (params: {
        owner: string
        repo: string
        comment_id: number
        body: string
      }) => Promise<unknown>
      readonly update: (params: {
        owner: string
        repo: string
        issue_number: number
        state?: 'open' | 'closed'
        labels?: string[]
      }) => Promise<unknown>
      readonly removeLabel: (params: {
        owner: string
        repo: string
        issue_number: number
        name: string
      }) => Promise<unknown>
      readonly listForRepo: (params: {
        owner: string
        repo: string
        labels?: string
        state?: 'open' | 'closed' | 'all'
        per_page?: number
      }) => Promise<{data: {number: number}[]}>
    }
    /** The contents read behind a domain brief. Absent on a client that cannot make it, which blocks such an item. */
    readonly repos?: {
      /** The repository itself, for the node ID behind a name. */
      readonly get?: (params: {owner: string; repo: string}) => Promise<{data: unknown}>
      readonly getContent: (params: {
        owner: string
        repo: string
        path: string
        ref?: string
      }) => Promise<{data: unknown}>
    }
    readonly actions: {
      readonly createWorkflowDispatch: (params: {
        owner: string
        repo: string
        workflow_id: string
        ref: string
        inputs?: Record<string, string>
        /** Top-level body field: with `true` GitHub answers 200 with `workflow_run_id`; without it, 204. */
        return_run_details?: boolean
      }) => Promise<unknown>
      /** One run by ID: the diagnostic read of the run a dispatch recorded. */
      readonly getWorkflowRun: (params: {
        owner: string
        repo: string
        run_id: number
      }) => Promise<{data: {status: string | null; conclusion: string | null}}>
    }
  }
}

/** One event of an issue. Only a label event carries `label`, and `actor` can be absent. */
export interface IssueEvent {
  event: string
  created_at: string
  actor?: {login: string} | null
  label?: {name?: string | null} | null
}

/** The client `runDispatch` takes. Only it reads an issue's events, so tracking and the report need no such read. */
export type DispatchOctokitClient = CrossRepoDispatchOctokitClient & {
  readonly rest: {
    readonly issues: {
      readonly listEvents: (params: {
        owner: string
        repo: string
        issue_number: number
        per_page?: number
        page?: number
      }) => Promise<{data: IssueEvent[]}>
    }
  }
}

/** Bounded retry count for compare-and-swap marker writes. */
export const CAS_MAX_RETRIES = 3

/** Upper bound on item-prompt length accepted by the safety policy. */
export const MAX_PROMPT_LENGTH = 4000

/** Label marking a coordination issue as a cross-repo goal tracker. */
export const CROSS_REPO_GOAL_LABEL = 'cross-repo-goal'
