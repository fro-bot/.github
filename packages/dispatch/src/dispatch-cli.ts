import type {CrossRepoDispatchOctokitClient, DispatchOctokitClient, GateEntry} from './dispatch-model.ts'
import process from 'node:process'
import {defineCommand, runCliMain, type CliConfig} from '@fro-bot/core/cli'
import {createOctokit} from '@fro-bot/core/github'
import {assertReposFile} from '@fro.bot/wiki-write-core/schemas'
import {
  buildTargetClients,
  createTargetClientResolver,
  dispatchWorkflow,
  getRunConclusion,
  loadBriefFile,
  loadLiveRepository,
  loadOpenGoalIssues,
  loadOtherOpenGoalMarkers,
  parseTargetTokens,
  REQUEST_TIMEOUT_MS,
  type TargetClientResolver,
} from './dispatch-github.ts'
import {HELD_MESSAGE} from './dispatch-model.ts'
import {readDispatchPolicy} from './dispatch-policy.ts'
import {mintNonce} from './dispatch-receipts.ts'
import {runDispatch, runTrack, type LabeledEventPayload, type RepoRepository} from './dispatch-run.ts'

/** The env a run reads: what the runner hands the action, `process.env` in production. */
type Env = Readonly<Record<string, string | undefined>>

async function createOctokitFromEnv(env: Env): Promise<DispatchOctokitClient> {
  return createOctokit(env.GITHUB_TOKEN, {
    timeoutMs: REQUEST_TIMEOUT_MS,
    missingToken: () => new Error('cross-repo-dispatch: GITHUB_TOKEN is required in the environment'),
  })
}

/** Env var carrying the owner→token JSON map minted per-owner in the workflow. */
const TARGET_TOKENS_ENV_VAR = 'CROSS_REPO_DISPATCH_TARGET_TOKENS'

/**
 * The registry's gate entries, read from the repository list at `path` in the working directory. Throws when the file cannot
 * be read (`unreadable`) or does not parse and validate (`invalid`): an empty list would gate every target, and
 * `track` would then block the dispatched items and close their goals. Both executors call this before their first
 * write. A message never quotes the file, and a parse error would, so no cause is attached. A valid file with zero
 * rows is not an error.
 */
export async function loadRegistryFromDisk(path: string): Promise<GateEntry[]> {
  const {readFile} = await import('node:fs/promises')
  const {parse} = await import('yaml')
  const failure = (problem: 'unreadable' | 'invalid'): Error =>
    new Error(`cross-repo-dispatch: ${path} is ${problem}; nothing was written`)
  let text: string
  try {
    text = await readFile(path, 'utf8')
  } catch {
    throw failure('unreadable')
  }
  try {
    const raw: unknown = parse(text)
    assertReposFile(raw, 'repos')
    return raw.repos.map(entry => ({
      owner: entry.owner,
      name: entry.name,
      has_fro_bot_workflow: entry.has_fro_bot_workflow,
      private: entry.private,
      node_id: entry.node_id,
      onboarding_status: entry.onboarding_status,
      cross_repo_receipts: entry.cross_repo_receipts,
    }))
  } catch {
    throw failure('invalid')
  }
}

function parseRepository(raw: string | undefined): RepoRepository {
  const [owner, repo] = (raw ?? '').split('/')
  if (owner === undefined || repo === undefined || owner === '' || repo === '') {
    throw new Error('cross-repo-dispatch: GITHUB_REPOSITORY must be in owner/repo format')
  }
  return {owner, repo}
}

/**
 * The owner→token map in `env`. Throws unless every eligible owner has a token: a caller that passes fewer is
 * misconfigured, and `track` would block that owner's items.
 */
function readTargetTokens(env: Env, eligibleOwners: ReadonlySet<string>): Record<string, string> {
  const tokens = parseTargetTokens(env[TARGET_TOKENS_ENV_VAR])
  const owners = new Set(Object.keys(tokens))
  for (const owner of eligibleOwners) {
    if (!owners.has(owner)) throw new Error(`cross-repo-dispatch: ${TARGET_TOKENS_ENV_VAR} has no token for ${owner}`)
  }
  return tokens
}

async function buildTargetClientResolver(tokens: Record<string, string>): Promise<TargetClientResolver> {
  const clientsByOwner = await buildTargetClients(tokens)
  return createTargetClientResolver(clientsByOwner)
}

export async function runDispatchCli(
  createOctokit?: () => Promise<DispatchOctokitClient>,
  createTargetClientResolverFn?: () => Promise<TargetClientResolver>,
  env: Env = process.env,
): Promise<number> {
  const eventPath = env.GITHUB_EVENT_PATH
  const approveLabel = env.CROSS_REPO_DISPATCH_APPROVE_LABEL ?? 'dispatch-approved'
  const resultPath = env.CROSS_REPO_DISPATCH_RESULT_PATH

  if (eventPath === undefined || eventPath === '') {
    process.stderr.write('cross-repo-dispatch: GITHUB_EVENT_PATH is required for dispatch mode\n')
    return 1
  }

  const {readFile} = await import('node:fs/promises')
  const event = JSON.parse(await readFile(eventPath, 'utf8')) as LabeledEventPayload
  const repo = parseRepository(env.GITHUB_REPOSITORY)
  const policy = readDispatchPolicy(env)
  const targetTokens = readTargetTokens(env, policy.eligibleOwners)
  const octokit = await (createOctokit ?? (async () => createOctokitFromEnv(env)))()
  const {targetClientFor, hasTargetToken} = await (
    createTargetClientResolverFn ?? (async () => buildTargetClientResolver(targetTokens))
  )()

  const {counts} = await runDispatch({
    octokit,
    policy,
    event,
    repo,
    approveLabel,
    loadRegistry: async () => loadRegistryFromDisk(policy.repositoryListPath),
    loadBriefFile: async (briefRepo, commit) => loadBriefFile(octokit, briefRepo, commit),
    loadLiveRepository: async target => loadLiveRepository(targetClientFor(target.owner), target),
    loadOtherOpenGoalMarkers: async () => loadOtherOpenGoalMarkers(octokit, repo, event.issue.number, policy),
    createWorkflowDispatch: async params => dispatchWorkflow(targetClientFor(params.owner))(params),
    nonceSource: mintNonce,
    resultPath,
    hasTargetToken,
  })
  // Nothing re-dispatches a held item by itself, so the job goes red and says what the operator does.
  if (counts.held > 0) {
    process.stderr.write(`${HELD_MESSAGE}\n`)
    return 1
  }
  return 0
}

export async function runTrackCli(
  createOctokit?: () => Promise<CrossRepoDispatchOctokitClient>,
  createTargetClientResolverFn?: () => Promise<TargetClientResolver>,
  env: Env = process.env,
): Promise<void> {
  const resultPath = env.CROSS_REPO_DISPATCH_RESULT_PATH
  const repo = parseRepository(env.GITHUB_REPOSITORY)
  const policy = readDispatchPolicy(env)
  const targetTokens = readTargetTokens(env, policy.eligibleOwners)
  const octokit = await (createOctokit ?? (async () => createOctokitFromEnv(env)))()
  const {targetClientFor, hasTargetToken} = await (
    createTargetClientResolverFn ?? (async () => buildTargetClientResolver(targetTokens))
  )()

  const {counts} = await runTrack({
    octokit,
    policy,
    repo,
    loadOpenGoalIssues: async () => loadOpenGoalIssues(octokit, repo, policy.stateAuthors),
    loadRegistry: async () => loadRegistryFromDisk(policy.repositoryListPath),
    getRunConclusion: async (target, runId) => getRunConclusion(targetClientFor(target.owner))(target, runId),
    resultPath,
    hasTargetToken,
  })
  if (counts.itemsHeld > 0) process.stderr.write(`${HELD_MESSAGE}\n`)
}

/** The `cross-repo-dispatch.yaml` steps run `dispatch` and `track`; any other mode is rejected by the action. */
const MODE_ERROR = 'cross-repo-dispatch: expected argv[2] to be "dispatch" or "track"\n'

/** A function rather than a top-level constant, so every mutant in the config is exercised when a test builds it. */
export function crossRepoDispatchCli(): CliConfig {
  return {
    name: 'cross-repo-dispatch',
    commands: [
      defineCommand({
        readOnly: false,
        positionals: [{name: 'mode', kind: 'optional'}],
        action: async context => {
          const {mode} = context.positionals
          if (mode === 'dispatch') return runDispatchCli(undefined, undefined, context.env)
          if (mode === 'track') {
            await runTrackCli(undefined, undefined, context.env)
            return 0
          }
          context.stderr(MODE_ERROR)
          return 1
        },
      }),
    ],
  }
}

export async function main(): Promise<void> {
  await runCliMain(crossRepoDispatchCli())
}
