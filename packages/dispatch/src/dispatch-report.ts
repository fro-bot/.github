/**
 * The read-only report behind the trace audit's Dispatches section: the goal items of this repository as the
 * dispatcher itself reads them. A goal's state is `selectStateMarker` over its comments and an item's state is
 * `settleItem` over the same comments, so the audit never re-derives either from prose. The rows carry identifiers,
 * states and times and nothing recorded: no receipt summary, nonce, hash, prompt or comment text. A read that fails
 * gives a fixed status, never a guess.
 */

import {Buffer} from 'node:buffer'
import {writeGithubOutputs} from '@fro-bot/core/output'
import {selectStateMarker} from './dispatch-marker.ts'
import {
  CROSS_REPO_GOAL_LABEL,
  type BlockedReason,
  type DispatchItem,
  type ItemStatus,
  type TrackerComment,
} from './dispatch-model.ts'
import {readDispatchPolicy, type DispatchAuthors} from './dispatch-policy.ts'
import {settleItem} from './dispatch-receipts.ts'

/** Closed goals keep an item only this far back from `now`; the goals read are the open ones and those updated in it. */
export const REPORT_WINDOW_MS = 24 * 60 * 60 * 1000

/** The most rows one report carries, so the handoff stays under the publisher's size cap. */
export const MAX_REPORT_ROWS = 40

/** The most bytes the serialized report may take; the oldest rows go first. */
export const MAX_REPORT_BYTES = 16 * 1024

const PAGE_SIZE = 100

/** Every request is bounded, so a hung read cannot hold the step. */
const REQUEST_TIMEOUT_MS = 15_000

/** The states an item with an `epoch` is listed in. An item in `intent` is listed too, and no other state is. */
const CONFIRMED_STATES: ReadonlySet<ItemStatus> = new Set([
  'dispatched',
  'completed',
  'failed',
  'blocked',
  'needs-attention',
])

export interface ReportGoalIssue {
  readonly number: number
  readonly state: 'open' | 'closed'
}

/** What the report reads: the goal issues of one repository and the comments of one issue, every page of each. */
export interface DispatchReportClient {
  readonly listGoalIssues: (query: {state: 'open' | 'all'; since?: string}) => Promise<readonly ReportGoalIssue[]>
  readonly listComments: (issueNumber: number) => Promise<readonly TrackerComment[]>
  /** Whether the token reads `owner/name` as a public repository right now. A read that fails is not public. */
  readonly isPublicRepository: (target: {readonly owner: string; readonly name: string}) => Promise<boolean>
}

export interface DispatchReportRow {
  readonly goal: string
  readonly item: string
  readonly target: string
  readonly status: ItemStatus
  readonly blockedReason?: BlockedReason
  readonly needsAttentionReason?: 'no-receipt' | 'unparseable-receipt'
  readonly runId?: number
  readonly epoch?: number
  readonly intentAt?: number
}

export interface DispatchReport {
  /** `complete`, `partial` (a goal's comments could not be read; its rows are absent) or `failed` (no goal list). */
  readonly status: 'complete' | 'partial' | 'failed'
  readonly generatedAt: number
  /** More rows qualified than the report carries. */
  readonly truncated: boolean
  /** Goals whose comments could not be read. */
  readonly unreadGoals: number
  readonly rows: readonly DispatchReportRow[]
}

export interface ReportRepository {
  readonly owner: string
  readonly repo: string
}

interface Candidate {
  readonly row: DispatchReportRow
  readonly at: number
  readonly goalNumber: number
  readonly order: number
}

function isPlainName(value: string): boolean {
  return /^[\w.-]+$/u.test(value)
}

function isItemId(value: string): boolean {
  return /^item-\d+$/u.test(value)
}

/** The row of an item settled over its goal's comments, or undefined when the item is not listed. */
function rowOf(settled: DispatchItem, goal: string): DispatchReportRow | undefined {
  if (!isItemId(settled.id) || !isPlainName(settled.target.owner) || !isPlainName(settled.target.name)) return undefined
  const listed = settled.status === 'intent' || (settled.epoch !== undefined && CONFIRMED_STATES.has(settled.status))
  if (!listed) return undefined
  return {
    goal,
    item: settled.id,
    target: `${settled.target.owner}/${settled.target.name}`,
    status: settled.status,
    ...(settled.blockedReason === undefined ? {} : {blockedReason: settled.blockedReason}),
    ...(settled.needsAttentionReason === undefined ? {} : {needsAttentionReason: settled.needsAttentionReason}),
    ...(settled.runId === undefined ? {} : {runId: settled.runId}),
    ...(settled.epoch === undefined ? {} : {epoch: settled.epoch}),
    ...(settled.intentAt === undefined ? {} : {intentAt: settled.intentAt}),
  }
}

/** The goal's candidates: every settled item that is listed, and in the window when the goal is closed. */
function candidatesOf(
  repo: ReportRepository,
  goal: ReportGoalIssue,
  comments: readonly TrackerComment[],
  now: number,
  authors: DispatchAuthors,
): Candidate[] {
  const marker = selectStateMarker([...comments], authors.stateAuthors)
  if (marker === null) return []
  const url = `https://github.com/${repo.owner}/${repo.repo}/issues/${goal.number}`
  const found: Candidate[] = []
  marker.state.items.forEach((item, order) => {
    const settled = settleItem(item, [...comments], now, authors.receiptAuthors)
    const row = rowOf(settled, url)
    if (row === undefined) return
    const at = row.epoch ?? row.intentAt
    if (goal.state === 'closed' && (at === undefined || at < now - REPORT_WINDOW_MS)) return
    found.push({row, at: at ?? 0, goalNumber: goal.number, order})
  })
  return found
}

function newestFirst(a: Candidate, b: Candidate): number {
  return b.at - a.at || a.goalNumber - b.goalNumber || a.order - b.order
}

function failed(now: number): DispatchReport {
  return {status: 'failed', generatedAt: now, truncated: false, unreadGoals: 0, rows: []}
}

/**
 * The report at `now`. The goals read are the open `cross-repo-goal` issues and those updated in the 24 hours before
 * `now`. A closed goal keeps only the items whose `epoch` (or `intentAt`, with no `epoch`) is inside that window; an
 * open goal keeps all its items. The window applies before the cap of 40 rows, newest first.
 */
export async function buildDispatchReport(
  client: DispatchReportClient,
  repo: ReportRepository,
  now: number,
  authors: DispatchAuthors,
): Promise<DispatchReport> {
  let listed: readonly ReportGoalIssue[]
  try {
    const open = await client.listGoalIssues({state: 'open'})
    const recent = await client.listGoalIssues({state: 'all', since: new Date(now - REPORT_WINDOW_MS).toISOString()})
    const byNumber = new Map<number, ReportGoalIssue>()
    for (const goal of [...open, ...recent]) if (!byNumber.has(goal.number)) byNumber.set(goal.number, goal)
    listed = [...byNumber.values()].toSorted((a, b) => a.number - b.number)
  } catch {
    return failed(now)
  }

  const candidates: Candidate[] = []
  let unreadGoals = 0
  for (const goal of listed) {
    try {
      candidates.push(...candidatesOf(repo, goal, await client.listComments(goal.number), now, authors))
    } catch {
      unreadGoals += 1
    }
  }

  // Only a target the token reads as public now is a row. The check runs before the cap, so a dropped row never takes a
  // slot or sets `truncated`, and it leaves no name or count behind.
  const visible = await keepPublicTargets(client, candidates)
  const ordered = visible.toSorted(newestFirst)
  return {
    status: unreadGoals === 0 ? 'complete' : 'partial',
    generatedAt: now,
    truncated: ordered.length > MAX_REPORT_ROWS,
    unreadGoals,
    rows: ordered.slice(0, MAX_REPORT_ROWS).map(candidate => candidate.row),
  }
}

/** The candidates whose target is public now, one read per distinct target; a read that fails drops its rows. */
async function keepPublicTargets(client: DispatchReportClient, candidates: readonly Candidate[]): Promise<Candidate[]> {
  const reads = new Map<string, Promise<boolean>>()
  const publicNow = async (target: string): Promise<boolean> => {
    const known = reads.get(target)
    if (known !== undefined) return known
    const [owner = '', name = ''] = target.split('/')
    const read = client.isPublicRepository({owner, name}).catch(() => false)
    reads.set(target, read)
    return read
  }
  const kept: Candidate[] = []
  for (const candidate of candidates) {
    if (await publicNow(candidate.row.target)) kept.push(candidate)
  }
  return kept
}

/** The report as one line of JSON. Past `maxBytes` the oldest rows are dropped and `truncated` is set. */
export function serializeReport(report: DispatchReport, maxBytes: number = MAX_REPORT_BYTES): string {
  let rows = report.rows
  let truncated = report.truncated
  for (;;) {
    const text = JSON.stringify({
      status: report.status,
      generatedAt: report.generatedAt,
      truncated,
      unreadGoals: report.unreadGoals,
      rows,
    })
    if (Buffer.byteLength(text) <= maxBytes || rows.length === 0) return text
    rows = rows.slice(0, -1)
    truncated = true
  }
}

/** The part of Octokit the report calls, so a test supplies a fake and the real client fits as it is. */
export interface ReportOctokit {
  readonly rest: {
    readonly repos: {
      readonly get: (params: {owner: string; repo: string}) => Promise<{data: unknown}>
    }
    readonly issues: {
      readonly listForRepo: (params: {
        owner: string
        repo: string
        labels: string
        state: 'open' | 'all'
        since?: string
        per_page: number
        page: number
      }) => Promise<{data: readonly {number: number; state: string; pull_request?: unknown}[]}>
      readonly listComments: (params: {
        owner: string
        repo: string
        issue_number: number
        per_page: number
        page: number
      }) => Promise<{data: readonly {body?: string | null; user: {login: string} | null}[]}>
    }
  }
}

/** The client over Octokit: pages of 100 until a short page, and pull requests are not goals. */
export function createReportClient(octokit: ReportOctokit, repo: ReportRepository): DispatchReportClient {
  return {
    isPublicRepository: async target => {
      try {
        const {data} = await octokit.rest.repos.get({owner: target.owner, repo: target.name})
        if (data === null || typeof data !== 'object') return false
        const answer = data as Record<string, unknown>
        return answer.private === false && (answer.visibility === undefined || answer.visibility === 'public')
      } catch {
        return false
      }
    },
    listGoalIssues: async query => {
      const goals: ReportGoalIssue[] = []
      for (let page = 1; ; page += 1) {
        const {data} = await octokit.rest.issues.listForRepo({
          owner: repo.owner,
          repo: repo.repo,
          labels: CROSS_REPO_GOAL_LABEL,
          state: query.state,
          ...(query.since === undefined ? {} : {since: query.since}),
          per_page: PAGE_SIZE,
          page,
        })
        for (const issue of data) {
          if (issue.pull_request !== undefined) continue
          goals.push({number: issue.number, state: issue.state === 'open' ? 'open' : 'closed'})
        }
        if (data.length < PAGE_SIZE) return goals
      }
    },
    listComments: async issueNumber => {
      const comments: TrackerComment[] = []
      for (let page = 1; ; page += 1) {
        const {data} = await octokit.rest.issues.listComments({
          owner: repo.owner,
          repo: repo.repo,
          issue_number: issueNumber,
          per_page: PAGE_SIZE,
          page,
        })
        for (const comment of data)
          comments.push({author: {login: comment.user?.login ?? ''}, body: comment.body ?? ''})
        if (data.length < PAGE_SIZE) return comments
      }
    },
  }
}

export interface DispatchReportIo {
  readonly stdout: (text: string) => void
}

export interface DispatchReportDeps {
  /** Replaces the client built from `GITHUB_TOKEN`. */
  readonly client?: DispatchReportClient
  readonly now?: () => number
  /** Replaces the append to `$GITHUB_OUTPUT`. */
  readonly append?: (path: string, content: string) => void
}

function parseRepository(raw: string | undefined): ReportRepository | undefined {
  const [owner, repo, ...rest] = (raw ?? '').split('/')
  if (owner === undefined || repo === undefined || owner === '' || repo === '' || rest.length > 0) return undefined
  return {owner, repo}
}

function statusLine(report: DispatchReport): string {
  const count = report.rows.length
  return `dispatch-report: ${report.status}, ${count} ${count === 1 ? 'row' : 'rows'}${report.truncated ? ' (truncated)' : ''}\n`
}

async function defaultClient(token: string, repo: ReportRepository): Promise<DispatchReportClient> {
  const {createOctokit, noopLog} = await import('@fro-bot/core/github')
  // Octokit logs a failed request with its URL to stderr, and the step log is public: a repository the token cannot read
  // is dropped without a trace, so the log stays silent. Every request is bounded.
  return createReportClient(await createOctokit(token, {log: noopLog(), timeoutMs: REQUEST_TIMEOUT_MS}), repo)
}

/**
 * Builds the report from this repository's goals, writes it as the `rows` output and prints one status line. The step
 * is fail-soft: a missing token or repository, or a read that fails, is a `failed` report, and the step still exits 0,
 * because the audit reports the status and carries on. A missing or empty policy setting is the exception: it throws
 * before any client exists.
 */
export async function runDispatchReportCli(
  env: Readonly<Record<string, string | undefined>>,
  io: DispatchReportIo,
  deps: DispatchReportDeps = {},
): Promise<void> {
  const policy = readDispatchPolicy(env)
  const now = (deps.now ?? Date.now)()
  const repo = parseRepository(env.GITHUB_REPOSITORY)
  const token = env.GITHUB_TOKEN
  let report: DispatchReport
  try {
    if (repo === undefined || token === undefined || token === '') {
      report = failed(now)
    } else {
      report = await buildDispatchReport(deps.client ?? (await defaultClient(token, repo)), repo, now, policy)
    }
  } catch {
    report = failed(now)
  }
  writeGithubOutputs(
    {rows: serializeReport(report)},
    {onMissing: 'skip', env, ...(deps.append === undefined ? {} : {append: deps.append})},
  )
  io.stdout(statusLine(report))
}
