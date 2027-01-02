/** GitHub adapters: the dispatch call, the run read by ID, goal-issue lookups, the per-owner token map and the per-owner client resolver. */

import type {DispatchAuthors} from './dispatch-policy.ts'
import {Buffer} from 'node:buffer'
import {createOctokit} from '@fro-bot/core/github'
import {
  CROSS_REPO_GOAL_LABEL,
  type CrossRepoDispatchOctokitClient,
  type DispatchTarget,
  type GoalState,
} from './dispatch-model.ts'
import {settleItem} from './dispatch-receipts.ts'
import {readLatestMarker, readLatestMarkerComment, type OpenGoalIssue, type RepoRepository} from './dispatch-run.ts'

/** What one live read of a repository says about it: the identity behind the name, and whether it is public now. */
export interface LiveRepository {
  readonly nodeId: string
  /**
   * The API's `visibility` as written (`public`, `private` or `internal`), or null when the answer has none, has one
   * that is not a non-empty string, or says `public` while `private` is true: a guess is never a visibility.
   */
  readonly visibility: string | null
}

/**
 * The repository that `target` names right now, through the target owner's client: its node ID and its visibility,
 * from the same response. A name can be reused by another repository before the registry refreshes, and a visibility
 * change does not change the node ID, so a domain item is dispatched only to the repository its brief names while
 * that repository is public. A client with no repository API, a failed read or an answer with no node ID fails with
 * one fixed message that names nothing of the failure.
 */
export async function loadLiveRepository(
  octokit: CrossRepoDispatchOctokitClient,
  target: DispatchTarget,
): Promise<LiveRepository> {
  const failure = new Error('the repository cannot be read')
  if (octokit.rest.repos?.get === undefined) throw failure
  let data: unknown
  try {
    data = (await octokit.rest.repos.get({owner: target.owner, repo: target.name})).data
  } catch {
    throw failure
  }
  const answer = data !== null && typeof data === 'object' ? (data as Record<string, unknown>) : {}
  const nodeId = answer.node_id
  if (typeof nodeId !== 'string' || nodeId === '') throw failure
  const visibility =
    typeof answer.visibility === 'string' && answer.visibility !== ''
      ? answer.visibility === 'public' && answer.private === true
        ? null
        : answer.visibility
      : null
  return {nodeId, visibility}
}

/**
 * The text of `program-domains.json` of `repo` at `commit`, through the contents API. The commit is a full SHA a
 * checklist line carries, so what is read is what the operator's approval covers. A client with no contents API, a
 * failed read, a directory, a symlink or content that is not base64 fails with one fixed message that names nothing
 * of the failure.
 */
export async function loadBriefFile(
  octokit: CrossRepoDispatchOctokitClient,
  repo: RepoRepository,
  commit: string,
): Promise<string> {
  const failure = new Error('the domain brief cannot be read')
  if (octokit.rest.repos === undefined) throw failure
  let data: unknown
  try {
    data = (
      await octokit.rest.repos.getContent({
        owner: repo.owner,
        repo: repo.repo,
        path: 'program-domains.json',
        ref: commit,
      })
    ).data
  } catch {
    throw failure
  }
  if (data === null || typeof data !== 'object' || Array.isArray(data)) throw failure
  const file = data as Record<string, unknown>
  if (file.type !== 'file' || file.encoding !== 'base64' || typeof file.content !== 'string') throw failure
  return Buffer.from(file.content, 'base64').toString('utf8')
}

/** What the dispatch call hands back: the run GitHub says it started, when it says so. */
export interface DispatchedRun {
  readonly runId?: number
}

/**
 * The run ID of an accepted dispatch's answer: `workflow_run_id` of a 200 (what `return_run_details: true` asks for),
 * and nothing for a 204, an empty body, or an ID that is not a positive safe integer. A guess is never an ID.
 */
function dispatchedRunId(response: unknown): number | undefined {
  if (response === null || typeof response !== 'object') return undefined
  const data = (response as Record<string, unknown>).data
  if (data === null || typeof data !== 'object') return undefined
  const id = (data as Record<string, unknown>).workflow_run_id
  return typeof id === 'number' && Number.isSafeInteger(id) && id > 0 ? id : undefined
}

/**
 * Factory: `createWorkflowDispatch` collaborator. Sends the params as they are (the caller asks for run details) and
 * returns the run ID GitHub answered with, if any. A refused dispatch throws, for the caller to count; the run is
 * never looked up by listing runs, because a listing cannot tell this dispatch's run from a manual one.
 */
export function dispatchWorkflow(
  octokit: CrossRepoDispatchOctokitClient,
): (
  params: Parameters<CrossRepoDispatchOctokitClient['rest']['actions']['createWorkflowDispatch']>[0],
) => Promise<DispatchedRun> {
  return async params => {
    const runId = dispatchedRunId(await octokit.rest.actions.createWorkflowDispatch(params))
    return runId === undefined ? {} : {runId}
  }
}

/** Factory: `getRunConclusion` collaborator, the run read by its ID: a conclusion only once the run has completed. */
export function getRunConclusion(
  octokit: CrossRepoDispatchOctokitClient,
): (target: DispatchTarget, runId: number) => Promise<'success' | 'failure' | undefined> {
  return async (target, runId) => {
    const {data: run} = await octokit.rest.actions.getWorkflowRun({
      owner: target.owner,
      repo: target.name,
      run_id: runId,
    })
    if (run.status !== 'completed') return undefined
    return run.conclusion === 'success' ? 'success' : 'failure'
  }
}

/**
 * Enumerate this repo's OPEN `cross-repo-goal`-labeled issues and resolve
 * each one's latest state marker by a state author. Issues without a readable
 * marker are skipped (nothing to track yet).
 */
export async function loadOpenGoalIssues(
  octokit: CrossRepoDispatchOctokitClient,
  repo: RepoRepository,
  stateAuthors: ReadonlySet<string>,
): Promise<OpenGoalIssue[]> {
  const issuesResponse = await octokit.rest.issues.listForRepo({
    owner: repo.owner,
    repo: repo.repo,
    labels: CROSS_REPO_GOAL_LABEL,
    state: 'open',
    per_page: 100,
  })

  const results: OpenGoalIssue[] = []
  for (const issue of issuesResponse.data) {
    const marker = await readLatestMarker(octokit, repo, issue.number, stateAuthors)
    if (marker === null) continue
    results.push({issueNumber: issue.number, marker})
  }
  return results
}

/**
 * Enumerate OTHER open `cross-repo-goal` issues' marker states (excluding
 * `currentIssueNumber`) for same-target in-flight serialization in
 * `planDispatch`. Each item is read as the tracker reads it (`settleItem`, over the
 * comments the marker read already fetched): a marker that lags an authentic receipt or a missed
 * receipt deadline must not hold a target that is no longer in flight, because
 * nothing retries an approved item the guard deferred. Nothing is written back to the other goal.
 */
export async function loadOtherOpenGoalMarkers(
  octokit: CrossRepoDispatchOctokitClient,
  repo: RepoRepository,
  currentIssueNumber: number,
  authors: DispatchAuthors,
  now: () => number = Date.now,
): Promise<GoalState[]> {
  const issuesResponse = await octokit.rest.issues.listForRepo({
    owner: repo.owner,
    repo: repo.repo,
    labels: CROSS_REPO_GOAL_LABEL,
    state: 'open',
    per_page: 100,
  })

  const clock = now()
  const results: GoalState[] = []
  for (const issue of issuesResponse.data) {
    if (issue.number === currentIssueNumber) continue
    const found = await readLatestMarkerComment(octokit, repo, issue.number, authors.stateAuthors)
    if (found === null) continue
    const items = found.marker.state.items.map(item => settleItem(item, found.comments, clock, authors.receiptAuthors))
    results.push({...found.marker.state, items, markerHash: found.marker.hash})
  }
  return results
}

export const REQUEST_TIMEOUT_MS = 15_000

async function createOctokitForToken(token: string): Promise<CrossRepoDispatchOctokitClient> {
  return createOctokit(token, {timeoutMs: REQUEST_TIMEOUT_MS})
}

/**
 * Parse the owner→token JSON map. The App private key never enters this
 * script — only already-minted per-owner tokens, one per eligible owner
 * (each owner is its own App installation; one token can't
 * span two). Malformed/absent input yields an empty map (fail-closed: every
 * target owner is then treated as missing a token). A blank token is no token.
 */
export function parseTargetTokens(raw: string | undefined): Record<string, string> {
  if (raw === undefined || raw === '') return {}
  try {
    const parsed: unknown = JSON.parse(raw)
    if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) return {}
    const result: Record<string, string> = {}
    for (const [owner, token] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof token === 'string' && token.trim() !== '') result[owner] = token
    }
    return result
  } catch {
    return {}
  }
}

/**
 * Per-owner target-repo client resolver. Each owner is its own App
 * installation — a token minted for one owner 403s against
 * another's repos, so every target-repo operation (dispatch,
 * run-lookup, PR search) must go through the client for THAT target's
 * owner, never the control-plane client.
 */
export interface TargetClientResolver {
  targetClientFor: (owner: string) => CrossRepoDispatchOctokitClient
  hasTargetToken: (owner: string) => boolean
}

/** Build a resolver from an owner→client map. Missing owner throws (fail-closed misconfiguration). */
export function createTargetClientResolver(
  clientsByOwner: ReadonlyMap<string, CrossRepoDispatchOctokitClient>,
): TargetClientResolver {
  return {
    targetClientFor: owner => {
      const client = clientsByOwner.get(owner)
      if (client === undefined) {
        throw new Error(`cross-repo-dispatch: no dispatch token minted for owner "${owner}"`)
      }
      return client
    },
    hasTargetToken: owner => clientsByOwner.has(owner),
  }
}

/** Build the owner→client map from the parsed token map, reusing one client per distinct token. */
export async function buildTargetClients(
  tokens: Record<string, string>,
): Promise<Map<string, CrossRepoDispatchOctokitClient>> {
  const clientsByToken = new Map<string, CrossRepoDispatchOctokitClient>()
  const clientsByOwner = new Map<string, CrossRepoDispatchOctokitClient>()
  for (const [owner, token] of Object.entries(tokens)) {
    let client = clientsByToken.get(token)
    if (client === undefined) {
      client = await createOctokitForToken(token)
      clientsByToken.set(token, client)
    }
    clientsByOwner.set(owner, client)
  }
  return clientsByOwner
}
