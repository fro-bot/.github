/**
 * Surface tier for the dispatch CLIs end to end: each test runs the real `scripts/<name>.ts` shim in a child
 * process, through the goke runner and the production CLI body with its default dependencies, against a fake
 * GitHub API (`@fro-bot/test-kit/fake-github`) that replaces `fetch` in the child. Nothing is mocked inside
 * the CLI, so a broken shim, runner config, mode wiring or per-owner client fails here.
 *
 * `cross-repo-dispatch.yaml` reads `.counts.*` from the result file with a `// 0` fallback, so a renamed key
 * would read as zero without an error: the result-file tests pin every key the workflow reads.
 */

import {Buffer} from 'node:buffer'
import {createHash} from 'node:crypto'
import {existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {dirname, join, resolve} from 'node:path'
import {buildMarkerComment, computeApprovalFingerprint, extractMarker} from '@fro-bot/dispatch/dispatch-marker'
import {
  buildResultMarker,
  computeCorrelationId,
  hashNonce,
  parseDecomposition,
} from '@fro-bot/dispatch/dispatch-receipts'
import {createFakeGithub, route, type FakeGithub, type FakeRoute} from '@fro-bot/test-kit/fake-github'
import {spawnEntrypoint, type SpawnEntrypointResult} from '@fro-bot/test-kit/spawn-entrypoint'
import {afterAll, afterEach, beforeAll, describe, expect, it} from 'vitest'
import {FRO_BOT_POLICY_ENV} from '../packages/dispatch/fixtures/fro-bot-policy.ts'

const repoRoot = resolve(import.meta.dirname, '..')
const CONTROL = '/repos/fro-bot/.github'
const HOUR = 3_600_000

/** The byte `packages/dispatch/fixtures/pin-random-bytes-preload.mjs` fills `randomBytes` with. */
const PINNED_FILL = 7
/** The millisecond the same preload pins `Date.now()` to, so `intentAt` and `epoch` are known to the scripted marker answers. */
const PINNED_NOW = 1_795_000_000_000
const pinNoncePreload = join(repoRoot, 'packages', 'dispatch', 'fixtures', 'pin-random-bytes-preload.mjs')

/** The keys the summary steps of `cross-repo-dispatch.yaml` read from the result file. */
const WORKFLOW_DISPATCH_KEYS = [
  'refused',
  'dispatched',
  'deferred',
  'blocked',
  'reconciled',
  'skippedUnsafePrompt',
  'casDeferred',
  'held',
] as const
const WORKFLOW_TRACK_KEYS = [
  'goalsProcessed',
  'itemsCompleted',
  'itemsFailed',
  'itemsBlocked',
  'itemsStillOpen',
  'goalsClosed',
  'idempotentNoop',
  'casDeferred',
  'itemsHeld',
] as const

const DISPATCH_COUNT_KEYS = [...WORKFLOW_DISPATCH_KEYS, 'seedRejected', 'dispatchError'].sort()
const TRACK_COUNT_KEYS = [...WORKFLOW_TRACK_KEYS, 'itemsNeedsAttention'].sort()

const REPOS_YAML = `version: 1
repos:
  - owner: fro-bot
    name: agent
    added: 2026-06-15
    onboarding_status: onboarded
    last_survey_at: null
    last_survey_status: null
    has_fro_bot_workflow: true
    has_renovate: false
    discovery_channel: owned
    next_survey_eligible_at: null
    private: false
    node_id: R_kgDOAGENT001
  - owner: fro-bot
    name: legacy
    added: 2026-06-15
    onboarding_status: onboarded
    last_survey_at: null
    last_survey_status: null
    has_fro_bot_workflow: false
    has_renovate: false
    discovery_channel: owned
    next_survey_eligible_at: null
    private: false
    node_id: R_kgDOLEGACY01
  - owner: marcusrbrown
    name: dashboard
    added: 2026-06-15
    onboarding_status: onboarded
    last_survey_at: null
    last_survey_status: null
    has_fro_bot_workflow: true
    has_renovate: false
    discovery_channel: owned
    next_survey_eligible_at: null
    private: false
    node_id: R_kgDODASH0001
`

const TOKENS = JSON.stringify({'fro-bot': 'tok-fro-bot', marcusrbrown: 'tok-mrb'})
const EVENT = {label: {name: 'dispatch-approved'}, sender: {login: 'marcusrbrown'}, issue: {number: 50}}

let root = ''
let fake: FakeGithub | undefined

beforeAll(() => {
  root = mkdtempSync(join(tmpdir(), 'dispatch-flows-'))
})

afterAll(() => {
  rmSync(root, {recursive: true, force: true})
})

afterEach(() => {
  fake?.cleanup()
  fake = undefined
})

function checkout(files: Readonly<Record<string, string>>): string {
  const directory = mkdtempSync(join(root, 'cwd-'))
  for (const [path, content] of Object.entries(files)) {
    mkdirSync(dirname(join(directory, path)), {recursive: true})
    writeFileSync(join(directory, path), content)
  }
  return directory
}

async function run(
  script: string,
  argv: readonly string[],
  routes: readonly FakeRoute[],
  options: {
    readonly cwd?: string
    readonly env?: Readonly<Record<string, string | undefined>>
    readonly githubOutput?: 'file' | 'unset' | 'empty'
    /** Pin `randomBytes` and `Date.now` in the child, so the nonce and `intentAt` a dispatch mints are known to the scripted marker answers. */
    readonly pinNonce?: boolean
  } = {},
): Promise<SpawnEntrypointResult> {
  const github = createFakeGithub(routes)
  fake = github
  return spawnEntrypoint({
    entrypoint: join(repoRoot, 'scripts', `${script}.ts`),
    runtime: 'bun',
    runtimeArgs: [...github.runtimeArgs('bun'), ...(options.pinNonce === true ? ['--preload', pinNoncePreload] : [])],
    argv,
    cwd: options.cwd ?? checkout({}),
    githubOutput: options.githubOutput,
    env: {
      FAKE_GH_DIR: github.directory,
      PIN_RANDOM_BYTES_FILL: String(PINNED_FILL),
      ...(options.pinNonce === true ? {PIN_NOW_MS: String(PINNED_NOW)} : {}),
      ...options.env,
    },
  })
}

/** Every request the run made, as logged (`METHOD /path?query auth=<token> body=<json>`), matched or not. */
function requests(): string[] {
  return (fake?.requests() ?? []).map(request => request.line)
}

function requestsTo(prefix: string): string[] {
  return requests().filter(line => line.startsWith(prefix))
}

function unhandledMutations(): string[] {
  return (fake?.unhandledMutations() ?? []).map(request => request.line)
}

function comment(id: number, body: string, login = 'fro-bot[bot]') {
  return {id, body, user: {login}}
}

function decomposition(...lines: readonly string[]): string {
  return ['<!-- fro-bot:cross-repo-items:start -->', ...lines, '<!-- fro-bot:cross-repo-items:end -->'].join('\n')
}

function sha16(text: string): string {
  return createHash('sha256').update(text).digest('hex').slice(0, 16)
}

function parseCounts(text: string): Record<string, number> {
  const parsed: unknown = JSON.parse(text)
  if (typeof parsed !== 'object' || parsed === null || !('counts' in parsed)) throw new TypeError('no counts')
  return (parsed as {counts: Record<string, number>}).counts
}

/** The result file and stdout of a finished run carry the same single JSON line. */
function expectResult(
  result: SpawnEntrypointResult,
  resultPath: string,
  keys: readonly string[],
): Record<string, number> {
  const file = readFileSync(resultPath, 'utf8')
  expect(result.stdout).toBe(file)
  expect(file.endsWith('\n')).toBe(true)
  const counts = parseCounts(file)
  expect(Object.keys(counts).sort()).toStrictEqual([...keys])
  for (const value of Object.values(counts)) expect(Number.isInteger(value)).toBe(true)
  return counts
}

function crossRepoEnv(directory: string, extra: Readonly<Record<string, string | undefined>> = {}) {
  return {
    ...FRO_BOT_POLICY_ENV,
    GITHUB_REPOSITORY: 'fro-bot/.github',
    GITHUB_TOKEN: 'tok-control',
    GITHUB_EVENT_PATH: join(directory, 'event.json'),
    CROSS_REPO_DISPATCH_RESULT_PATH: join(directory, 'result.json'),
    CROSS_REPO_DISPATCH_TARGET_TOKENS: TOKENS,
    ...extra,
  }
}

const goalIssues = (...numbers: readonly number[]) =>
  route('GET', `${CONTROL}/issues`, {q: 'labels=cross-repo-goal', b: numbers.map(number => ({number}))})
const issueComments = (number: number, ...answers: readonly (readonly ReturnType<typeof comment>[])[]) =>
  route('GET', `${CONTROL}/issues/${number}/comments`, {seq: answers.map(b => ({b}))})
/** One event of the goal issue, `second` seconds into the day. A label event is on the approval label. */
const issueEvent = (event: 'labeled' | 'unlabeled' | 'reopened', second: number, login = 'marcusrbrown') => ({
  event,
  created_at: new Date(Date.UTC(2027, 0, 2, 0, 0, second)).toISOString(),
  actor: {login},
  ...(event === 'reopened' ? {} : {label: {name: 'dispatch-approved'}}),
})
/** The goal issue's events when a dispatch run starts: by default the approver added the approval label. */
const issueEvents = (control: string = CONTROL, events: readonly object[] = [issueEvent('labeled', 1)]) =>
  route('GET', `${control}/issues/50/events`, {b: events})
const anyCommentPatch = route('PATCH', String.raw`~^/repos/fro-bot/\.github/issues/comments/\d+$`, {b: {}})
const anyCommentPost = route('POST', String.raw`~^/repos/fro-bot/\.github/issues/\d+/comments$`, {s: 201, b: {id: 900}})

/** The marker state a logged `PATCH .../issues/comments/<id>` wrote, parsed from the comment body. */
function writtenState(line: string) {
  const request: unknown = JSON.parse(line.slice(line.indexOf(' body=') + ' body='.length))
  const body = (request as {body: string}).body
  const marker = extractMarker(body)
  if (marker === null) throw new TypeError('the written comment carries no marker')
  return {body, marker}
}

function dispatchBody(line: string): {ref: string; inputs: {prompt: string}} {
  return JSON.parse(line.slice(line.indexOf(' body=') + ' body='.length)) as {ref: string; inputs: {prompt: string}}
}

describe('cross-repo-dispatch dispatch (bun, cross-repo-dispatch.yaml: argv `dispatch`)', () => {
  it('a refusal removes the label and writes all ten counts to the result file and stdout', async () => {
    const cwd = checkout({
      'event.json': JSON.stringify({...EVENT, sender: {login: 'someone'}}),
      'metadata/repos.yaml': REPOS_YAML,
    })
    const result = await run(
      'cross-repo-dispatch',
      ['dispatch'],
      [route('DELETE', `${CONTROL}/issues/50/labels/dispatch-approved`, {b: []})],
      {
        cwd,
        env: crossRepoEnv(cwd),
      },
    )

    expect(result.exitCode).toBe(0)
    expect(result.stderr).toBe('')
    const counts = expectResult(result, join(cwd, 'result.json'), DISPATCH_COUNT_KEYS)
    expect(counts).toMatchObject({refused: 1, dispatched: 0})
    for (const key of WORKFLOW_DISPATCH_KEYS) expect(counts, key).toHaveProperty(key)
    expect(requests()).toStrictEqual([
      `DELETE /repos/fro-bot/.github/issues/50/labels/dispatch-approved auth=tok-control`,
    ])
    expect(unhandledMutations()).toStrictEqual([])
  })

  it.each(['marcusrbrown', 'someone'])(
    'a label that is not the approval label, added by %s, makes no request',
    async login => {
      const cwd = checkout({
        'event.json': JSON.stringify({...EVENT, label: {name: 'bug'}, sender: {login}}),
        'metadata/repos.yaml': REPOS_YAML,
      })

      const result = await run('cross-repo-dispatch', ['dispatch'], [issueEvents()], {cwd, env: crossRepoEnv(cwd)})

      expect(result.exitCode).toBe(0)
      expect(expectResult(result, join(cwd, 'result.json'), DISPATCH_COUNT_KEYS)).toMatchObject({refused: 1})
      expect(requests()).toStrictEqual([])
    },
  )

  it('an approval label removed before the run started: reads the events, writes nothing and says so', async () => {
    const cwd = checkout({'event.json': JSON.stringify(EVENT), 'metadata/repos.yaml': REPOS_YAML})
    const withdrawn = issueEvents(CONTROL, [issueEvent('labeled', 1), issueEvent('unlabeled', 2)])

    const result = await run('cross-repo-dispatch', ['dispatch'], [withdrawn], {cwd, env: crossRepoEnv(cwd)})

    expect(result.exitCode).toBe(0)
    expect(result.stderr).toBe(
      "cross-repo-dispatch: the approval label is no longer the approver's; nothing dispatched\n",
    )
    expect(expectResult(result, join(cwd, 'result.json'), DISPATCH_COUNT_KEYS)).toMatchObject({
      refused: 1,
      dispatched: 0,
    })
    expect(requests()).toStrictEqual(['GET /repos/fro-bot/.github/issues/50/events auth=tok-control'])
  })

  it('a cold start seeds the marker, approves it and blocks an item whose target has no workflow', async () => {
    const cwd = checkout({'event.json': JSON.stringify(EVENT), 'metadata/repos.yaml': REPOS_YAML})
    const checklist = decomposition('- [ ] fro-bot/legacy: Touch the legacy repository')
    const parsed = parseDecomposition(checklist)
    expect(parsed.ok).toBe(true)
    const seedMarker = buildMarkerComment({goal: 'issue-50', items: parsed.items, markerHash: ''})
    const planner = comment(1, checklist)

    // Reads: the initial list; the seed write's read (no marker yet); the approval write's read (the seed marker).
    const result = await run(
      'cross-repo-dispatch',
      ['dispatch'],
      [
        issueEvents(),
        goalIssues(50),
        issueComments(50, [planner], [planner], [planner, comment(77, seedMarker)]),
        anyCommentPost,
        anyCommentPatch,
      ],
      {cwd, env: crossRepoEnv(cwd)},
    )

    expect(result.exitCode).toBe(0)
    const counts = expectResult(result, join(cwd, 'result.json'), DISPATCH_COUNT_KEYS)
    expect(counts).toMatchObject({blocked: 1, dispatched: 0, casDeferred: 0, seedRejected: 0})
    expect(requestsTo('POST /repos/fro-bot/.github/issues/50/comments')).toHaveLength(1)
    expect(requestsTo('PATCH /repos/fro-bot/.github/issues/comments/77')).toHaveLength(1)
    expect(requests().filter(line => line.includes('/dispatches'))).toStrictEqual([])
    expect(unhandledMutations()).toStrictEqual([])
  })

  it('an intent item is not resumed: no run is looked up, nothing is dispatched and no marker is written, however old', async () => {
    const cwd = checkout({'event.json': JSON.stringify(EVENT), 'metadata/repos.yaml': REPOS_YAML})
    const prompt = 'Update the agent docs'
    const intentItem = {
      id: 'item-1',
      target: {owner: 'fro-bot', name: 'agent'},
      promptHash: sha16(prompt),
      status: 'intent' as const,
      correlationId: 'c0'.repeat(10),
      nonceHash: hashNonce('n'.repeat(43)),
      intentAt: Date.now() - 30 * 24 * HOUR,
    }
    const marker = buildMarkerComment({goal: 'issue-50', items: [intentItem], markerHash: ''})
    const planner = comment(1, decomposition(`- [ ] fro-bot/agent: ${prompt}`))

    const result = await run(
      'cross-repo-dispatch',
      ['dispatch'],
      [issueEvents(), goalIssues(50), issueComments(50, [planner, comment(2, marker)]), anyCommentPatch],
      {cwd, env: crossRepoEnv(cwd)},
    )

    expect(result.exitCode).toBe(0)
    expect(expectResult(result, join(cwd, 'result.json'), DISPATCH_COUNT_KEYS)).toMatchObject({
      reconciled: 0,
      dispatched: 0,
      casDeferred: 0,
    })
    // The fingerprint write that approves the goal is the only write; the item itself is untouched.
    const patches = requestsTo('PATCH /repos/fro-bot/.github/issues/comments/2')
    expect(patches).toHaveLength(1)
    expect(writtenState(patches[0] as string).marker.state.items[0]).toStrictEqual(intentItem)
    expect(requestsTo('GET /repos/fro-bot/agent/actions/runs')).toStrictEqual([])
    expect(requests().filter(line => line.includes('/dispatches'))).toStrictEqual([])
    expect(unhandledMutations()).toStrictEqual([])
  })

  describe('a pending item (nonce pinned, marker answers scripted in order)', () => {
    const PROMPT = 'Update the agent docs'
    const RAW_NONCE = Buffer.alloc(32, PINNED_FILL).toString('base64url')
    const CORRELATION_ID_FORMAT = /^[0-9a-f]{20}$/u

    interface Scenario {
      readonly cwd: string
      readonly routes: FakeRoute[]
      readonly correlationId: string
    }

    /** One pending item on `owner/name`, already approved: a dispatch reads the marker, writes `intent`, dispatches and confirms. */
    function scenario(owner: string, name: string, dispatchRoute: FakeRoute): Scenario {
      const cwd = checkout({'event.json': JSON.stringify(EVENT), 'metadata/repos.yaml': REPOS_YAML})
      const checklist = decomposition(`- [ ] ${owner}/${name}: ${PROMPT}`)
      const parsed = parseDecomposition(checklist)
      const pending = parsed.items[0]
      if (pending === undefined) throw new TypeError('the fixture checklist did not parse')
      const approved = {
        goal: 'issue-50',
        items: [pending],
        approvalFingerprint: computeApprovalFingerprint([pending]),
        markerHash: '',
      }
      const correlationId = computeCorrelationId('issue-50', pending.id, RAW_NONCE)
      const intent = {
        ...approved,
        items: [
          {
            ...pending,
            status: 'intent' as const,
            correlationId,
            nonceHash: hashNonce(RAW_NONCE),
            intentAt: PINNED_NOW,
          },
        ],
      }
      const planner = comment(1, checklist)
      const approvedMarker = comment(2, buildMarkerComment(approved))
      const intentMarker = comment(2, buildMarkerComment(intent))

      return {
        cwd,
        correlationId,
        routes: [
          issueEvents(),
          goalIssues(50),
          // Reads: the initial list; the re-read before the item; the intent write's compare-and-swap read
          // (all the approved marker); the confirm write's read, which must see the intent marker's hash.
          issueComments(
            50,
            [planner, approvedMarker],
            [planner, approvedMarker],
            [planner, approvedMarker],
            [planner, intentMarker],
          ),
          anyCommentPatch,
          dispatchRoute,
        ],
      }
    }

    it('dispatches with the target owner token, writes intent then dispatched with the control token, and counts it', async () => {
      const dispatchUrl = '/repos/fro-bot/agent/actions/workflows/fro-bot.yaml/dispatches'
      const {cwd, routes, correlationId} = scenario(
        'fro-bot',
        'agent',
        route('POST', dispatchUrl, {s: 200, b: {workflow_run_id: 29_803_635_501, run_url: 'u', html_url: 'h'}}),
      )
      const result = await run('cross-repo-dispatch', ['dispatch'], routes, {
        cwd,
        env: crossRepoEnv(cwd),
        pinNonce: true,
      })

      expect(result.exitCode).toBe(0)
      expect(result.stderr).toBe('')
      expect(expectResult(result, join(cwd, 'result.json'), DISPATCH_COUNT_KEYS)).toMatchObject({
        dispatched: 1,
        dispatchError: 0,
        casDeferred: 0,
        skippedUnsafePrompt: 0,
      })

      const writes = requests().filter(line => !line.startsWith('GET '))
      expect(writes).toHaveLength(3)
      const [intentWrite, dispatchWrite, confirmWrite] = writes as [string, string, string]

      // The marker writes use the control token and update the existing comment in place; the dispatch uses the target owner's.
      expect(intentWrite).toMatch(/^PATCH \/repos\/fro-bot\/\.github\/issues\/comments\/2 auth=tok-control /u)
      expect(confirmWrite).toMatch(/^PATCH \/repos\/fro-bot\/\.github\/issues\/comments\/2 auth=tok-control /u)
      expect(dispatchWrite).toMatch(
        new RegExp(`^POST ${dispatchUrl.replaceAll('.', String.raw`\.`)} auth=tok-fro-bot `, 'u'),
      )

      // The intent write records the correlation id and the nonce hash, never the raw nonce.
      const intent = writtenState(intentWrite)
      expect(intent.marker.state.items).toHaveLength(1)
      expect(intent.marker.state.items[0]).toMatchObject({
        status: 'intent',
        correlationId,
        nonceHash: hashNonce(RAW_NONCE),
      })
      expect(intent.marker.state.items[0]?.epoch).toBeUndefined()
      expect(correlationId).toMatch(CORRELATION_ID_FORMAT)
      expect(intent.body).not.toContain(RAW_NONCE)

      // The intent write stamps the time and records no run; the dispatch carries only `prompt`, with the correlation
      // id and raw nonce inside it, and asks for run details at the top level.
      expect(intent.marker.state.items[0]?.intentAt).toBe(PINNED_NOW)
      expect(intent.marker.state.items[0]).not.toHaveProperty('runId')
      const dispatched = dispatchBody(dispatchWrite)
      expect(dispatched.ref).toBe('main')
      expect(dispatched).toMatchObject({return_run_details: true})
      expect(Object.keys(dispatched.inputs)).toStrictEqual(['prompt'])
      expect(dispatched.inputs.prompt.startsWith(`${PROMPT}\n\n--- fro-bot cross-repo receipt contract`)).toBe(true)
      expect(dispatched.inputs.prompt).toContain(`correlation_id: ${correlationId}\nnonce: ${RAW_NONCE}\n`)
      expect(dispatched.inputs.prompt).toContain(
        '  owner: fro-bot\n  repo: .github\n  number: 50\n  url: https://github.com/fro-bot/.github/issues/50',
      )

      // The confirm write flips the item to dispatched with an epoch and the receipt contract snapshot.
      const confirmed = writtenState(confirmWrite)
      expect(confirmed.marker.state.items[0]).toMatchObject({
        status: 'dispatched',
        correlationId,
        nonceHash: hashNonce(RAW_NONCE),
        receiptContract: 'legacy-best-effort',
        runId: 29_803_635_501,
      })
      expect(confirmed.marker.state.items[0]?.epoch).toBe(PINNED_NOW)
      // The intent time stays on the confirmed item: the trace step tells new items from legacy ones by it.
      expect(confirmed.marker.state.items[0]?.intentAt).toBe(PINNED_NOW)
      expect(confirmed.body).not.toContain(RAW_NONCE)
      // The run is the one the dispatch returned: no run list is read, so a manual run in the same minute is never taken.
      expect(requestsTo('GET /repos/fro-bot/agent/actions/')).toStrictEqual([])
      expect(unhandledMutations()).toStrictEqual([])
    })

    it('a fresh approval after a reopen dispatches once', async () => {
      const dispatchUrl = '/repos/fro-bot/agent/actions/workflows/fro-bot.yaml/dispatches'
      const {cwd, routes} = scenario('fro-bot', 'agent', route('POST', dispatchUrl, {s: 204}))
      // The first route that matches answers, so this history replaces the scenario's.
      const history = issueEvents(CONTROL, [
        issueEvent('labeled', 1),
        issueEvent('reopened', 2),
        issueEvent('unlabeled', 3, 'github-actions[bot]'),
        issueEvent('labeled', 4),
      ])

      const result = await run('cross-repo-dispatch', ['dispatch'], [history, ...routes], {
        cwd,
        env: crossRepoEnv(cwd),
        pinNonce: true,
      })

      expect(result.exitCode).toBe(0)
      expect(result.stderr).toBe('')
      expect(expectResult(result, join(cwd, 'result.json'), DISPATCH_COUNT_KEYS)).toMatchObject({
        dispatched: 1,
        refused: 0,
      })
      expect(requestsTo('GET /repos/fro-bot/.github/issues/50/events')).toHaveLength(1)
      expect(requestsTo(`POST ${dispatchUrl}`)).toHaveLength(1)
      expect(unhandledMutations()).toStrictEqual([])
    })

    it('a 204 answer confirms the item with an epoch and no run ID', async () => {
      const dispatchUrl = '/repos/fro-bot/agent/actions/workflows/fro-bot.yaml/dispatches'
      const {cwd, routes} = scenario('fro-bot', 'agent', route('POST', dispatchUrl, {s: 204}))

      const result = await run('cross-repo-dispatch', ['dispatch'], routes, {
        cwd,
        env: crossRepoEnv(cwd),
        pinNonce: true,
      })

      expect(result.exitCode).toBe(0)
      expect(expectResult(result, join(cwd, 'result.json'), DISPATCH_COUNT_KEYS)).toMatchObject({dispatched: 1})
      const confirmWrite = requests().filter(line => !line.startsWith('GET '))[2] as string
      const confirmed = writtenState(confirmWrite).marker.state.items[0]
      expect(confirmed).toMatchObject({status: 'dispatched', epoch: PINNED_NOW, intentAt: PINNED_NOW})
      expect(confirmed).not.toHaveProperty('runId')
      expect(requestsTo('GET /repos/fro-bot/agent/actions/')).toStrictEqual([])
      expect(unhandledMutations()).toStrictEqual([])
    })

    it('a failed workflow dispatch leaves the item at intent, counts dispatchError and still exits 0', async () => {
      const dispatchUrl = '/repos/marcusrbrown/dashboard/actions/workflows/fro-bot.yaml/dispatches'
      const {cwd, routes, correlationId} = scenario(
        'marcusrbrown',
        'dashboard',
        route('POST', dispatchUrl, {s: 403, b: {message: 'Resource not accessible by integration'}}),
      )

      const result = await run('cross-repo-dispatch', ['dispatch'], routes, {
        cwd,
        env: crossRepoEnv(cwd),
        pinNonce: true,
      })

      expect(result.exitCode).toBe(0)
      expect(expectResult(result, join(cwd, 'result.json'), DISPATCH_COUNT_KEYS)).toMatchObject({
        dispatched: 0,
        dispatchError: 1,
        casDeferred: 0,
      })
      // Octokit logs the failed request line; the run adds no detail of its own, so no token or response body reaches stderr.
      expect(result.stderr).toMatch(
        /^POST \/repos\/marcusrbrown\/dashboard\/actions\/workflows\/fro-bot\.yaml\/dispatches - 403 with id UNKNOWN in \d+ms\n$/u,
      )
      expect(result.stderr).not.toContain('tok-')
      expect(result.stderr).not.toContain('Resource not accessible')

      // Recovery state: exactly one marker write, the intent, with the ids a later resume reconciles by. No confirm write.
      const writes = requests().filter(line => !line.startsWith('GET '))
      expect(writes).toHaveLength(2)
      const [intentWrite, dispatchWrite] = writes as [string, string]
      expect(intentWrite).toMatch(/^PATCH \/repos\/fro-bot\/\.github\/issues\/comments\/2 auth=tok-control /u)
      expect(writtenState(intentWrite).marker.state.items[0]).toMatchObject({
        status: 'intent',
        correlationId,
        nonceHash: hashNonce(RAW_NONCE),
      })
      expect(dispatchWrite).toMatch(
        new RegExp(`^POST ${dispatchUrl.replaceAll('.', String.raw`\.`)} auth=tok-mrb `, 'u'),
      )
      expect(requestsTo('PATCH ')).toHaveLength(1)
      expect(unhandledMutations()).toStrictEqual([])
    })
  })

  it('a checklist that fails the grammar is reported as seedRejected and writes nothing', async () => {
    const cwd = checkout({'event.json': JSON.stringify(EVENT), 'metadata/repos.yaml': REPOS_YAML})
    const result = await run(
      'cross-repo-dispatch',
      ['dispatch'],
      [
        issueEvents(),
        goalIssues(50),
        issueComments(50, [comment(1, decomposition('- [ ] this line is not owner/name shaped'))]),
      ],
      {cwd, env: crossRepoEnv(cwd)},
    )

    expect(result.exitCode).toBe(0)
    expect(expectResult(result, join(cwd, 'result.json'), DISPATCH_COUNT_KEYS)).toMatchObject({seedRejected: 1})
    expect(requests().filter(line => !line.startsWith('GET '))).toStrictEqual([])
  })

  it('without an event path it names the variable on stderr, exits 1 and makes no request', async () => {
    const cwd = checkout({})
    const result = await run('cross-repo-dispatch', ['dispatch'], [goalIssues(50)], {
      cwd,
      env: crossRepoEnv(cwd, {GITHUB_EVENT_PATH: undefined}),
    })

    expect(result.exitCode).toBe(1)
    expect(result.stdout).toBe('')
    expect(result.stderr).toBe('cross-repo-dispatch: GITHUB_EVENT_PATH is required for dispatch mode\n')
    expect(requests()).toStrictEqual([])
  })

  it('without GITHUB_TOKEN it fails with its own message before any request', async () => {
    const cwd = checkout({'event.json': JSON.stringify(EVENT)})
    const result = await run('cross-repo-dispatch', ['dispatch'], [], {
      cwd,
      env: crossRepoEnv(cwd, {GITHUB_TOKEN: undefined}),
    })

    expect(result.exitCode).toBe(1)
    expect(result.stderr).toBe('cross-repo-dispatch: GITHUB_TOKEN is required in the environment\n')
    expect(requests()).toStrictEqual([])
  })
})

describe('cross-repo-dispatch and the registry (metadata/repos.yaml in the working directory)', () => {
  const NONCE = 'n'.repeat(43)
  const PROMPT = 'Update the agent docs'

  /** One goal that every write can reach: an unapproved checklist for `dispatch`, a dispatched item for `track`. */
  function goal(mode: 'dispatch' | 'track', registry: string | undefined) {
    const cwd = checkout({
      'event.json': JSON.stringify(EVENT),
      ...(registry === undefined ? {} : {'metadata/repos.yaml': registry}),
    })
    const dispatched = {
      id: 'item-1',
      target: {owner: 'fro-bot', name: 'agent'},
      promptHash: sha16(PROMPT),
      status: 'dispatched' as const,
      correlationId: 'c1'.repeat(10),
      nonceHash: hashNonce(NONCE),
      epoch: Date.now() - HOUR,
    }
    const planner = comment(1, decomposition(`- [ ] fro-bot/agent: ${PROMPT}`))
    const tracked = comment(5, buildMarkerComment({goal: 'issue-50', items: [dispatched], markerHash: ''}))
    const seeded = comment(
      77,
      buildMarkerComment({
        goal: 'issue-50',
        items: parseDecomposition(planner.body).items,
        markerHash: '',
      }),
    )
    const routes = [
      issueEvents(),
      goalIssues(50),
      mode === 'dispatch' ? issueComments(50, [planner], [planner], [planner, seeded]) : issueComments(50, [tracked]),
      anyCommentPost,
      anyCommentPatch,
      route('PATCH', `${CONTROL}/issues/50`, {b: {}}),
    ]
    const env = crossRepoEnv(cwd, mode === 'track' ? {GITHUB_EVENT_PATH: undefined} : {})
    return {cwd, routes, env}
  }

  const writes = () => requests().filter(line => !line.startsWith('GET '))

  // The first row loses one field the schema requires.
  const INVALID_ROW = REPOS_YAML.replace('    has_renovate: false\n', '')

  it.each([
    ['dispatch', 'missing', undefined, 'unreadable'],
    ['dispatch', 'holding an invalid row', INVALID_ROW, 'invalid'],
    ['track', 'missing', undefined, 'unreadable'],
    ['track', 'holding an invalid row', INVALID_ROW, 'invalid'],
  ] as const)('%s with the registry %s writes nothing and exits 1', async (mode, _case, registry, problem) => {
    const {cwd, routes, env} = goal(mode, registry)

    const result = await run('cross-repo-dispatch', [mode], routes, {cwd, env})

    expect(writes()).toStrictEqual([])
    expect(result.exitCode).toBe(1)
    expect(result.stderr).toBe(`cross-repo-dispatch: metadata/repos.yaml is ${problem}; nothing was written\n`)
    expect(result.stdout).toBe('')
    expect(existsSync(join(cwd, 'result.json'))).toBe(false)
  })

  it('track with no open goals and the registry missing exits 1 before it lists any goal', async () => {
    const cwd = checkout({})

    const result = await run('cross-repo-dispatch', ['track'], [goalIssues()], {
      cwd,
      env: crossRepoEnv(cwd, {GITHUB_EVENT_PATH: undefined}),
    })

    expect(result.exitCode).toBe(1)
    // No write, and no read either: a listing that came back empty must not get the chance to end the run early.
    expect(requests()).toStrictEqual([])
    expect(existsSync(join(cwd, 'result.json'))).toBe(false)
  })

  const NO_AGENT_ROW = REPOS_YAML.replace('    name: agent\n', '    name: other\n')

  it('dispatch with a valid registry that has no row for the target blocks the item and dispatches nothing', async () => {
    const {cwd, routes, env} = goal('dispatch', NO_AGENT_ROW)

    const result = await run('cross-repo-dispatch', ['dispatch'], routes, {cwd, env})

    expect(result.exitCode).toBe(0)
    expect(expectResult(result, join(cwd, 'result.json'), DISPATCH_COUNT_KEYS)).toMatchObject({
      blocked: 1,
      dispatched: 0,
    })
    expect(requests().filter(line => line.includes('/dispatches'))).toStrictEqual([])
  })

  it('track with a valid registry that has no row for the target blocks the item and closes the goal', async () => {
    const {cwd, routes, env} = goal('track', NO_AGENT_ROW)

    const result = await run('cross-repo-dispatch', ['track'], routes, {cwd, env})

    expect(result.exitCode).toBe(0)
    expect(expectResult(result, join(cwd, 'result.json'), TRACK_COUNT_KEYS)).toMatchObject({
      itemsBlocked: 1,
      goalsClosed: 1,
    })
    expect(requestsTo('POST /repos/fro-bot/.github/issues/50/comments')[0]).toContain(
      'Goal complete. completed=0 failed=0 blocked=1',
    )
    expect(requestsTo('PATCH /repos/fro-bot/.github/issues/50 ')).toHaveLength(1)
  })
})

describe('cross-repo-dispatch track (bun, cross-repo-dispatch.yaml: argv `track`)', () => {
  const NONCE = 'n'.repeat(43)
  const CORRELATION = 'c1'.repeat(10)
  const PROMPT = 'Update the agent docs'

  function dispatchedItem(ageMs: number, runId?: number) {
    return {
      ...(runId === undefined ? {} : {runId}),
      id: 'item-1',
      target: {owner: 'fro-bot', name: 'agent'},
      promptHash: sha16(PROMPT),
      status: 'dispatched' as const,
      correlationId: CORRELATION,
      nonceHash: hashNonce(NONCE),
      epoch: Date.now() - ageMs,
    }
  }

  function trackedMarker(ageMs: number, runId?: number): string {
    return buildMarkerComment({goal: 'issue-50', items: [dispatchedItem(ageMs, runId)], markerHash: ''})
  }

  const receipt = (nonce: string) =>
    buildResultMarker({
      correlationId: CORRELATION,
      nonce,
      status: 'success',
      summary: 'Done.',
      pr: 'https://github.com/fro-bot/agent/pull/1',
    })

  it('with no open goals it writes all ten counts as zero and nothing else', async () => {
    const cwd = checkout({'metadata/repos.yaml': REPOS_YAML})
    const result = await run('cross-repo-dispatch', ['track'], [route('GET', `${CONTROL}/issues`, {b: []})], {
      cwd,
      env: crossRepoEnv(cwd, {GITHUB_EVENT_PATH: undefined}),
    })

    expect(result.exitCode).toBe(0)
    const counts = expectResult(result, join(cwd, 'result.json'), TRACK_COUNT_KEYS)
    expect(Object.values(counts)).toStrictEqual(TRACK_COUNT_KEYS.map(() => 0))
    for (const key of WORKFLOW_TRACK_KEYS) expect(counts, key).toHaveProperty(key)
    expect(unhandledMutations()).toStrictEqual([])
  })

  it('reports an item held for a brief read with the fixed instruction on stderr, keeps the goal open and exits 0', async () => {
    const cwd = checkout({'metadata/repos.yaml': REPOS_YAML})
    const held = {
      id: 'item-1',
      target: {owner: 'fro-bot', name: 'agent'},
      promptHash: sha16(PROMPT),
      status: 'pending' as const,
      hold: 'brief-read-failed' as const,
    }
    const marker = buildMarkerComment({goal: 'issue-50', items: [held], markerHash: ''})

    const result = await run(
      'cross-repo-dispatch',
      ['track'],
      [goalIssues(50), issueComments(50, [comment(5, marker)])],
      {cwd, env: crossRepoEnv(cwd, {GITHUB_EVENT_PATH: undefined})},
    )

    expect(result.exitCode).toBe(0)
    expect(result.stderr).toBe('brief read failed; remove and reapply dispatch-approved to retry\n')
    expect(expectResult(result, join(cwd, 'result.json'), TRACK_COUNT_KEYS)).toMatchObject({
      itemsHeld: 1,
      goalsClosed: 0,
    })
    expect(unhandledMutations()).toStrictEqual([])
  })

  it('an authentic receipt completes the item, closes the goal and comments the totals', async () => {
    const cwd = checkout({'metadata/repos.yaml': REPOS_YAML})
    const comments = [comment(5, trackedMarker(HOUR)), comment(6, receipt(NONCE))]
    const result = await run(
      'cross-repo-dispatch',
      ['track'],
      [
        goalIssues(50),
        issueComments(50, comments),
        anyCommentPatch,
        anyCommentPost,
        route('PATCH', `${CONTROL}/issues/50`, {b: {}}),
      ],
      {cwd, env: crossRepoEnv(cwd, {GITHUB_EVENT_PATH: undefined})},
    )

    expect(result.exitCode).toBe(0)
    const counts = expectResult(result, join(cwd, 'result.json'), TRACK_COUNT_KEYS)
    expect(counts).toMatchObject({goalsProcessed: 1, itemsCompleted: 1, goalsClosed: 1, casDeferred: 0})
    expect(requestsTo('PATCH /repos/fro-bot/.github/issues/comments/5')).toHaveLength(1)
    const posts = requestsTo('POST /repos/fro-bot/.github/issues/50/comments')
    expect(posts).toHaveLength(1)
    expect(posts[0]).toContain('Goal complete. completed=1 failed=0 blocked=0')
    const close = requestsTo('PATCH /repos/fro-bot/.github/issues/50 ')
    expect(close).toHaveLength(1)
    expect(close[0]).toContain('"state":"closed"')
    expect(unhandledMutations()).toStrictEqual([])
  })

  it('a receipt with the wrong nonce is ignored: the item stays open and nothing is written', async () => {
    const cwd = checkout({'metadata/repos.yaml': REPOS_YAML})
    const result = await run(
      'cross-repo-dispatch',
      ['track'],
      [goalIssues(50), issueComments(50, [comment(5, trackedMarker(HOUR)), comment(6, receipt('x'.repeat(43)))])],
      {cwd, env: crossRepoEnv(cwd, {GITHUB_EVENT_PATH: undefined})},
    )

    expect(result.exitCode).toBe(0)
    expect(expectResult(result, join(cwd, 'result.json'), TRACK_COUNT_KEYS)).toMatchObject({
      itemsStillOpen: 1,
      idempotentNoop: 1,
      itemsCompleted: 0,
    })
    expect(requests().filter(line => !line.startsWith('GET '))).toStrictEqual([])
  })

  it('past the SLA with no receipt the item needs attention, and the recorded run is read with the target owner token', async () => {
    const cwd = checkout({'metadata/repos.yaml': REPOS_YAML})
    const result = await run(
      'cross-repo-dispatch',
      ['track'],
      [
        goalIssues(50),
        issueComments(50, [comment(5, trackedMarker(25 * HOUR, 4242))]),
        route('GET', '/repos/fro-bot/agent/actions/runs/4242', {
          b: {id: 4242, status: 'completed', conclusion: 'success'},
        }),
        anyCommentPatch,
      ],
      {cwd, env: crossRepoEnv(cwd, {GITHUB_EVENT_PATH: undefined})},
    )

    expect(result.exitCode).toBe(0)
    expect(expectResult(result, join(cwd, 'result.json'), TRACK_COUNT_KEYS)).toMatchObject({
      itemsNeedsAttention: 1,
      itemsStillOpen: 1,
      goalsClosed: 0,
    })
    const lookup = requestsTo('GET /repos/fro-bot/agent/actions/runs/4242')
    expect(lookup).toHaveLength(1)
    expect(lookup[0]).toContain('auth=tok-fro-bot')
    const patches = requestsTo('PATCH /repos/fro-bot/.github/issues/comments/5')
    expect(writtenState(patches[0] as string).marker.state.items[0]).toMatchObject({
      status: 'needs-attention',
      needsAttentionReason: 'no-receipt',
      noReceiptDiagnostic: 'run-observed-no-receipt',
      runId: 4242,
    })
    expect(unhandledMutations()).toStrictEqual([])
  })

  it('past the SLA with no recorded run the item needs attention and no run is read', async () => {
    const cwd = checkout({'metadata/repos.yaml': REPOS_YAML})
    const result = await run(
      'cross-repo-dispatch',
      ['track'],
      [goalIssues(50), issueComments(50, [comment(5, trackedMarker(25 * HOUR))]), anyCommentPatch],
      {cwd, env: crossRepoEnv(cwd, {GITHUB_EVENT_PATH: undefined})},
    )

    expect(result.exitCode).toBe(0)
    expect(expectResult(result, join(cwd, 'result.json'), TRACK_COUNT_KEYS)).toMatchObject({itemsNeedsAttention: 1})
    expect(requestsTo('GET /repos/fro-bot/agent/actions/')).toStrictEqual([])
    expect(unhandledMutations()).toStrictEqual([])
  })

  it('a malformed GITHUB_REPOSITORY fails with its own message and exits 1', async () => {
    const cwd = checkout({})
    const result = await run('cross-repo-dispatch', ['track'], [], {
      cwd,
      env: crossRepoEnv(cwd, {GITHUB_REPOSITORY: 'nope', GITHUB_EVENT_PATH: undefined}),
    })

    expect(result.exitCode).toBe(1)
    expect(result.stderr).toBe('cross-repo-dispatch: GITHUB_REPOSITORY must be in owner/repo format\n')
    expect(requests()).toStrictEqual([])
  })
})

describe('cross-repo-dispatch decline flow (bun: planner comment → marker → dispatch → declined receipt → track)', () => {
  const PROMPT = 'Update the agent docs'
  const RAW_NONCE = Buffer.alloc(32, PINNED_FILL).toString('base64url')

  it('a worker that declines in the receipt comment it posts ends the item blocked, with the reason, and closes the goal', async () => {
    // 1. The planner's checklist comment and the approved marker, as the dispatch workflow finds them.
    const checklist = decomposition(`- [ ] fro-bot/agent: ${PROMPT}`)
    const pending = parseDecomposition(checklist).items[0]
    if (pending === undefined) throw new TypeError('the fixture checklist did not parse')
    const approved = {
      goal: 'issue-50',
      items: [pending],
      approvalFingerprint: computeApprovalFingerprint([pending]),
      markerHash: '',
    }
    const correlationId = computeCorrelationId('issue-50', pending.id, RAW_NONCE)
    const intent = {
      ...approved,
      items: [
        {
          ...pending,
          status: 'intent' as const,
          correlationId,
          nonceHash: hashNonce(RAW_NONCE),
          intentAt: PINNED_NOW,
        },
      ],
    }
    const planner = comment(1, checklist)
    const approvedMarker = comment(2, buildMarkerComment(approved))
    const intentMarker = comment(2, buildMarkerComment(intent))

    // 2. Dispatch through the real entrypoint: the marker writes and the prompt the worker receives.
    const dispatchCwd = checkout({'event.json': JSON.stringify(EVENT), 'metadata/repos.yaml': REPOS_YAML})
    const dispatched = await run(
      'cross-repo-dispatch',
      ['dispatch'],
      [
        issueEvents(),
        goalIssues(50),
        issueComments(
          50,
          [planner, approvedMarker],
          [planner, approvedMarker],
          [planner, approvedMarker],
          [planner, intentMarker],
        ),
        anyCommentPatch,
        route('POST', '/repos/fro-bot/agent/actions/workflows/fro-bot.yaml/dispatches', {s: 204}),
      ],
      {cwd: dispatchCwd, env: crossRepoEnv(dispatchCwd), pinNonce: true},
    )
    expect(dispatched.exitCode).toBe(0)
    const writes = requests().filter(line => !line.startsWith('GET '))
    const [, dispatchWrite, confirmWrite] = writes as [string, string, string]
    const prompt = dispatchBody(dispatchWrite).inputs.prompt
    expect(prompt).toContain('`declined`')
    expect(prompt).toContain('`countered`')
    const confirmedBody = writtenState(confirmWrite).body
    fake?.cleanup()

    // 3. The worker answers from the prompt it was given: the receipt carries the id and nonce it read there,
    // inside the region, among prose, authored by the Fro Bot App.
    const workerCorrelation = /^correlation_id: (\S+)$/mu.exec(prompt)?.[1]
    const workerNonce = /^nonce: (\S+)$/mu.exec(prompt)?.[1]
    if (workerCorrelation === undefined || workerNonce === undefined)
      throw new TypeError('the prompt carries no contract')
    const declined = [
      'This repository does not carry that file, so I am not making the change.',
      '',
      buildResultMarker({
        correlationId: workerCorrelation,
        nonce: workerNonce,
        status: 'declined',
        summary: 'The agent docs live in another repository.',
      }),
    ].join('\n')

    // 4. Track through the real entrypoint, on the marker the dispatch wrote.
    const trackCwd = checkout({'metadata/repos.yaml': REPOS_YAML})
    const tracked = await run(
      'cross-repo-dispatch',
      ['track'],
      [
        goalIssues(50),
        issueComments(50, [planner, comment(2, confirmedBody), comment(3, declined)]),
        anyCommentPatch,
        anyCommentPost,
        route('PATCH', `${CONTROL}/issues/50`, {b: {}}),
      ],
      {cwd: trackCwd, env: crossRepoEnv(trackCwd, {GITHUB_EVENT_PATH: undefined})},
    )

    expect(tracked.exitCode).toBe(0)
    expect(expectResult(tracked, join(trackCwd, 'result.json'), TRACK_COUNT_KEYS)).toMatchObject({
      goalsProcessed: 1,
      itemsBlocked: 1,
      itemsCompleted: 0,
      itemsNeedsAttention: 0,
      goalsClosed: 1,
    })
    const patches = requestsTo('PATCH /repos/fro-bot/.github/issues/comments/2')
    expect(patches).toHaveLength(1)
    expect(writtenState(patches[0] as string).marker.state.items[0]).toMatchObject({
      status: 'blocked',
      blockedReason: 'declined',
    })
    expect(requestsTo('POST /repos/fro-bot/.github/issues/50/comments')[0]).toContain(
      'Goal complete. completed=0 failed=0 blocked=1',
    )
    expect(requestsTo('PATCH /repos/fro-bot/.github/issues/50 ')[0]).toContain('"state":"closed"')
    expect(unhandledMutations()).toStrictEqual([])
  })
})

describe('cross-repo-dispatch domain goal (bun: a fro-bot checklist on a fro-bot goal → marker → brief identity → dispatch)', () => {
  const COMMIT = 'a'.repeat(40)
  const PINNED_NONCE = Buffer.alloc(32, PINNED_FILL).toString('base64url')
  const BRIEF_LINE = `Bring this repository to the domain brief. Brief: program-domains.json@${COMMIT}#harness-tools. Part issue: https://github.com/fro-bot/agent/issues/9`
  const briefAnswer = (nodeId: string) =>
    route('GET', `${CONTROL}/contents/program-domains.json`, {
      q: `ref=${COMMIT}`,
      b: {
        type: 'file',
        encoding: 'base64',
        content: Buffer.from(
          JSON.stringify({domains: [{key: 'harness-tools', repos: [{nameWithOwner: 'fro-bot/agent', nodeId}]}]}),
        ).toString('base64'),
      },
    })

  it('seeds a marker from the checklist a fro-bot goal carries, when the operator applies the label', async () => {
    const event = {...EVENT, issue: {number: 50, user: {login: 'fro-bot'}}}
    const cwd = checkout({'event.json': JSON.stringify(event), 'metadata/repos.yaml': REPOS_YAML})
    const checklist = decomposition(`- [ ] fro-bot/legacy: ${BRIEF_LINE}`)
    const seedMarker = buildMarkerComment({
      goal: 'issue-50',
      items: parseDecomposition(checklist).items,
      markerHash: '',
    })
    const planner = comment(1, checklist, 'fro-bot')

    const result = await run(
      'cross-repo-dispatch',
      ['dispatch'],
      [
        issueEvents(),
        goalIssues(50),
        issueComments(50, [planner], [planner], [planner, comment(77, seedMarker, 'fro-bot')]),
        anyCommentPost,
        anyCommentPatch,
      ],
      {cwd, env: crossRepoEnv(cwd)},
    )

    expect(result.exitCode).toBe(0)
    expect(expectResult(result, join(cwd, 'result.json'), DISPATCH_COUNT_KEYS)).toMatchObject({
      blocked: 1,
      dispatched: 0,
      seedRejected: 0,
    })
    expect(requestsTo('POST /repos/fro-bot/.github/issues/50/comments')).toHaveLength(1)
    expect(unhandledMutations()).toStrictEqual([])
  })

  const HELD_MESSAGE = 'brief read failed; remove and reapply dispatch-approved to retry'

  /** Another open goal that already has the same target in flight: the planner defers an item of goal 50 for it. */
  const inFlightElsewhere = buildMarkerComment({
    goal: 'issue-51',
    markerHash: '',
    items: [
      {
        id: 'item-1',
        target: {owner: 'fro-bot', name: 'agent'},
        promptHash: sha16('another ask'),
        status: 'dispatched',
        correlationId: 'd1'.repeat(10),
        epoch: Date.now(),
      },
    ],
  })

  async function approvedRun(
    nodeId: string | null,
    live: string | null = 'R_kgDOAGENT001',
    options: {visibility?: string; inFlight?: boolean} = {},
  ) {
    const checklist = decomposition(`- [ ] fro-bot/agent: ${BRIEF_LINE}`)
    const pending = parseDecomposition(checklist).items[0]
    if (pending === undefined) throw new TypeError('the fixture checklist did not parse')
    const approved = {
      goal: 'issue-50',
      items: [pending],
      approvalFingerprint: computeApprovalFingerprint([pending]),
      markerHash: '',
    }
    const intent = {
      ...approved,
      items: [
        {
          ...pending,
          status: 'intent' as const,
          correlationId: computeCorrelationId('issue-50', pending.id, PINNED_NONCE),
          nonceHash: hashNonce(PINNED_NONCE),
          intentAt: PINNED_NOW,
        },
      ],
    }
    const planner = comment(1, checklist, 'fro-bot')
    const cwd = checkout({'event.json': JSON.stringify(EVENT), 'metadata/repos.yaml': REPOS_YAML})
    const result = await run(
      'cross-repo-dispatch',
      ['dispatch'],
      [
        issueEvents(),
        goalIssues(...(options.inFlight === true ? [50, 51] : [50])),
        ...(options.inFlight === true ? [issueComments(51, [comment(7, inFlightElsewhere, 'fro-bot')])] : []),
        issueComments(
          50,
          [planner, comment(2, buildMarkerComment(approved), 'fro-bot')],
          [planner, comment(2, buildMarkerComment(approved), 'fro-bot')],
          [planner, comment(2, buildMarkerComment(approved), 'fro-bot')],
          [planner, comment(2, buildMarkerComment(intent), 'fro-bot')],
        ),
        ...(nodeId === null ? [] : [briefAnswer(nodeId)]),
        ...(live === null
          ? []
          : [route('GET', '/repos/fro-bot/agent', {b: {node_id: live, visibility: options.visibility ?? 'public'}})]),
        anyCommentPatch,
        route('POST', '/repos/fro-bot/agent/actions/workflows/fro-bot.yaml/dispatches', {s: 204}),
      ],
      {cwd, env: crossRepoEnv(cwd), pinNonce: true},
    )
    return {result, cwd}
  }

  it('dispatches when the brief at the pinned commit names the registry row by its node ID, reading it once', async () => {
    const {result, cwd} = await approvedRun('R_kgDOAGENT001')

    expect(result.exitCode).toBe(0)
    expect(expectResult(result, join(cwd, 'result.json'), DISPATCH_COUNT_KEYS)).toMatchObject({
      dispatched: 1,
      blocked: 0,
    })
    const reads = requestsTo('GET /repos/fro-bot/.github/contents/program-domains.json')
    expect(reads).toHaveLength(1)
    expect(reads[0]).toContain(`ref=${COMMIT}`)
    expect(reads[0]).toContain('auth=tok-control')
    expect(requests().filter(line => line.includes('/dispatches'))).toHaveLength(1)
  })

  it('blocks the item and dispatches nothing when the brief names another node ID for the repository', async () => {
    const {result, cwd} = await approvedRun('R_kgDOSOMEONE01')

    expect(result.exitCode).toBe(0)
    expect(expectResult(result, join(cwd, 'result.json'), DISPATCH_COUNT_KEYS)).toMatchObject({
      dispatched: 0,
      blocked: 1,
    })
    expect(requests().filter(line => line.includes('/dispatches'))).toStrictEqual([])
    expect(unhandledMutations()).toStrictEqual([])
  })

  it('reads the live node ID of the target with the target owner token, before it writes any intent', async () => {
    await approvedRun('R_kgDOAGENT001')

    const reads = requestsTo('GET /repos/fro-bot/agent')
    expect(reads).toHaveLength(1)
    expect(reads[0]).toContain('auth=tok-fro-bot')
  })

  it('blocks the item and dispatches nothing when the repository behind the name has another node ID than the brief', async () => {
    const {result, cwd} = await approvedRun('R_kgDOAGENT001', 'R_kgDOREUSED001')

    expect(result.exitCode).toBe(0)
    expect(expectResult(result, join(cwd, 'result.json'), DISPATCH_COUNT_KEYS)).toMatchObject({
      dispatched: 0,
      blocked: 1,
      held: 0,
    })
    expect(requests().filter(line => line.includes('/dispatches'))).toStrictEqual([])
  })

  it.each([
    ['the brief cannot be read', null, 'R_kgDOAGENT001'],
    ['the live repository cannot be read', 'R_kgDOAGENT001', null],
  ])(
    'holds the item, exits 1 with the fixed instruction and dispatches nothing when %s',
    async (_name, brief, live) => {
      const {result, cwd} = await approvedRun(brief, live)

      expect(result.exitCode).toBe(1)
      expect(result.stderr.split('\n').findLast(line => line !== '')).toBe(HELD_MESSAGE)
      expect(expectResult(result, join(cwd, 'result.json'), DISPATCH_COUNT_KEYS)).toMatchObject({
        dispatched: 0,
        held: 1,
        deferred: 0,
        blocked: 0,
      })
      expect(requests().filter(line => line.includes('/dispatches'))).toStrictEqual([])
    },
  )

  it.each(['private', 'internal'])(
    'blocks the item and dispatches nothing when the matching repository is now %s',
    async visibility => {
      const {result, cwd} = await approvedRun('R_kgDOAGENT001', 'R_kgDOAGENT001', {visibility})

      expect(result.exitCode).toBe(0)
      expect(expectResult(result, join(cwd, 'result.json'), DISPATCH_COUNT_KEYS)).toMatchObject({
        dispatched: 0,
        blocked: 1,
        held: 0,
      })
      expect(requests().filter(line => line.includes('/dispatches'))).toStrictEqual([])
    },
  )

  it('holds the item, exits 1 and reports it when the live answer carries no usable visibility', async () => {
    const {result, cwd} = await approvedRun('R_kgDOAGENT001', 'R_kgDOAGENT001', {visibility: 'unknown'})

    expect(result.exitCode).toBe(1)
    expect(expectResult(result, join(cwd, 'result.json'), DISPATCH_COUNT_KEYS)).toMatchObject({held: 1, dispatched: 0})
    expect(requests().filter(line => line.includes('/dispatches'))).toStrictEqual([])
  })

  it('still reports a failed brief read, and exits 1, when another open goal has the same target in flight', async () => {
    const {result, cwd} = await approvedRun(null, 'R_kgDOAGENT001', {inFlight: true})

    expect(result.exitCode).toBe(1)
    expect(result.stderr.split('\n').findLast(line => line !== '')).toBe(HELD_MESSAGE)
    expect(expectResult(result, join(cwd, 'result.json'), DISPATCH_COUNT_KEYS)).toMatchObject({
      dispatched: 0,
      held: 1,
      deferred: 1,
      blocked: 0,
    })
    expect(requests().filter(line => line.includes('/dispatches'))).toStrictEqual([])
    const written = requests().filter(line => line.startsWith('PATCH /repos/fro-bot/.github/issues/comments/2 '))
    expect(written.length).toBeGreaterThan(0)
    expect(written.at(-1)).toContain('brief-read-failed')
  })

  it('exits 0 with nothing on stderr when nothing is held', async () => {
    const {result} = await approvedRun('R_kgDOAGENT001')

    expect(result.exitCode).toBe(0)
    expect(result.stderr).toBe('')
  })
})

describe('cross-repo-dispatch argv (bun)', () => {
  const MODE_ERROR = 'cross-repo-dispatch: expected argv[2] to be "dispatch" or "track"\n'

  it.each([[[]], [['bogus']], [['Dispatch']]])(
    '%j keeps the expected-mode message, exits 1 and makes no request',
    async argv => {
      const cwd = checkout({'event.json': JSON.stringify(EVENT)})
      const result = await run('cross-repo-dispatch', argv, [goalIssues(50)], {cwd, env: crossRepoEnv(cwd)})

      expect(result).toMatchObject({exitCode: 1, stdout: '', stderr: MODE_ERROR})
      expect(requests()).toStrictEqual([])
    },
  )

  it.each([[['--help']], [['--bogus']], [['dispatch', 'extra']], [['track', 'extra']]])(
    '%j is a usage error: exit 1, usage on stderr, no request',
    async argv => {
      const cwd = checkout({'event.json': JSON.stringify(EVENT)})
      const result = await run('cross-repo-dispatch', argv, [goalIssues(50)], {cwd, env: crossRepoEnv(cwd)})

      expect(result.exitCode).toBe(1)
      expect(result.stdout).toBe('')
      expect(result.stderr).toContain('Usage:')
      expect(requests()).toStrictEqual([])
    },
  )
})

describe('dispatch-renovate (bun, dispatch-renovate.yaml)', () => {
  const RENOVATE = 'version: 1\nrepositories:\n  with-renovate:\n    - agent\n    - dashboard\n    - stale-repo\n'
  const installation = route('GET', '/installation/repositories', {
    b: {
      total_count: 3,
      repositories: [
        {name: 'agent', owner: {login: 'fro-bot'}},
        {name: 'dashboard', owner: {login: 'fro-bot'}},
        {name: 'unrelated', owner: {login: 'fro-bot'}},
      ],
    },
  })
  const idle = route('GET', String.raw`~^/repos/fro-bot/[^/]+/actions/workflows/renovate\.yaml/runs$`, {
    b: {total_count: 0, workflow_runs: []},
  })
  const dispatchOk = route('POST', String.raw`~^/repos/fro-bot/[^/]+/actions/workflows/renovate\.yaml/dispatches$`, {
    s: 204,
  })

  const REGISTRY_EMPTY = 'version: 1\nrepos: []\n'
  const REGISTRY_ARCHIVED = `version: 1
repos:
  - owner: fro-bot
    name: dashboard
    added: '2026-01-01'
    onboarding_status: archived
    last_survey_at: null
    last_survey_status: null
    has_fro_bot_workflow: false
    has_renovate: true
    discovery_channel: owned
    next_survey_eligible_at: null
    private: false
    node_id: R_kgDOARCHIVED
    database_id: 31
`
  const installationWithIds = route('GET', '/installation/repositories', {
    b: {
      total_count: 2,
      repositories: [
        {name: 'agent', owner: {login: 'fro-bot'}, node_id: 'R_kgDOAGENT', id: 30},
        {name: 'dashboard-renamed', owner: {login: 'fro-bot'}, node_id: 'R_kgDOARCHIVED', id: 31},
      ],
    },
  })

  it('`plan` leaves out a repository whose registry row is archived, matched by ID after a rename', async () => {
    const cwd = checkout({
      'metadata/renovate.yaml': 'version: 1\nrepositories:\n  with-renovate:\n    - agent\n    - dashboard-renamed\n',
      'metadata/repos.yaml': REGISTRY_ARCHIVED,
    })
    const result = await run('dispatch-renovate', ['plan'], [installationWithIds], {
      cwd,
      env: {GITHUB_TOKEN: 'tok-discovery'},
    })

    expect(result.exitCode).toBe(0)
    expect(result.githubOutput).toBe('repositories=agent\n')
  })

  it('`plan` with no readable registry writes an empty output, lists nothing and exits 1 with the fixed line', async () => {
    const cwd = checkout({'metadata/renovate.yaml': RENOVATE})
    const result = await run('dispatch-renovate', ['plan'], [installation], {cwd, env: {GITHUB_TOKEN: 'tok-discovery'}})

    expect(result.exitCode).toBe(1)
    expect(result.githubOutput).toBe('repositories=\n')
    expect(result.stderr).toBe('dispatch-renovate: registry unreadable; planning no repositories\n')
    expect(requests()).toStrictEqual([])
  })

  it('`plan` writes the reachable repositories to $GITHUB_OUTPUT and dispatches nothing', async () => {
    const cwd = checkout({'metadata/renovate.yaml': RENOVATE, 'metadata/repos.yaml': REGISTRY_EMPTY})
    const result = await run('dispatch-renovate', ['plan'], [installation], {cwd, env: {GITHUB_TOKEN: 'tok-discovery'}})

    expect(result.exitCode).toBe(0)
    expect(result.githubOutput).toBe('repositories=agent,dashboard\n')
    expect(result.stdout).toBe('dispatch-renovate: planned 2 repositories\n')
    expect(requests()).toStrictEqual(['GET /installation/repositories auth=tok-discovery'])
  })

  it('`plan` throws without $GITHUB_OUTPUT, as the workflow step relies on', async () => {
    const cwd = checkout({'metadata/renovate.yaml': RENOVATE, 'metadata/repos.yaml': REGISTRY_EMPTY})
    const result = await run('dispatch-renovate', ['plan'], [installation], {
      cwd,
      env: {GITHUB_TOKEN: 'tok-discovery'},
      githubOutput: 'unset',
    })

    expect(result.exitCode).toBe(1)
    expect(result.stderr).toBe('GITHUB_OUTPUT is required in plan mode\n')
    expect(result.githubOutput).toBe('')
  })

  it('with no argument it dispatches each planned repository and prints the summary', async () => {
    const result = await run('dispatch-renovate', [], [idle, dispatchOk], {
      env: {GITHUB_TOKEN: 'tok-dispatch', DISPATCH_REPOSITORIES: 'agent,dashboard'},
    })

    expect(result.exitCode).toBe(0)
    expect(JSON.parse(result.stdout)).toStrictEqual({eligible: 2, dispatched: 2, skippedRunning: 0, failed: 0})
    expect(requestsTo('POST ')).toHaveLength(2)
    expect(requests().every(line => line.includes('auth=tok-dispatch'))).toBe(true)
    expect(unhandledMutations()).toStrictEqual([])
  })

  it('a failed dispatch prints `dispatch-renovate: failed <name>: <error>` and the run still exits 0', async () => {
    const result = await run(
      'dispatch-renovate',
      [],
      [
        idle,
        route('POST', '/repos/fro-bot/dashboard/actions/workflows/renovate.yaml/dispatches', {
          s: 422,
          b: {message: 'Workflow does not have workflow_dispatch trigger'},
        }),
        dispatchOk,
      ],
      {env: {GITHUB_TOKEN: 'tok-dispatch', DISPATCH_REPOSITORIES: 'agent,dashboard'}},
    )

    expect(result.exitCode).toBe(0)
    expect(result.stderr).toMatch(/^dispatch-renovate: failed dashboard: .*workflow_dispatch trigger/mu)
    expect(JSON.parse(result.stdout)).toStrictEqual({eligible: 2, dispatched: 1, skippedRunning: 0, failed: 1})

    // Both repositories are attempted, in the planned order, each with the dispatch token and only a ref: one
    // failure does not stop the next dispatch or change what is sent.
    expect(requestsTo('POST ')).toStrictEqual([
      'POST /repos/fro-bot/agent/actions/workflows/renovate.yaml/dispatches auth=tok-dispatch body={"ref":"main"}',
      'POST /repos/fro-bot/dashboard/actions/workflows/renovate.yaml/dispatches auth=tok-dispatch body={"ref":"main"}',
    ])
    expect(
      requests()
        .filter(line => !line.startsWith('POST '))
        .every(line => line.startsWith('GET ')),
    ).toBe(true)
    expect(unhandledMutations()).toStrictEqual([])
  })

  it('without DISPATCH_REPOSITORIES it names the variable and exits 1 before any request', async () => {
    const result = await run('dispatch-renovate', [], [idle, dispatchOk], {env: {GITHUB_TOKEN: 'tok-dispatch'}})

    expect(result.exitCode).toBe(1)
    expect(result.stderr).toBe('DISPATCH_REPOSITORIES is required and must name at least one repository\n')
    expect(requests()).toStrictEqual([])
  })

  // Before the runner, anything but the exact `plan` dispatched, so a typo or `--help` wrote to every repository.
  it.each([[['pln']], [['Plan']], [['--help']], [['--bogus']], [['x']], [['plan', 'extra']], [['plan', '--help']]])(
    '%j is a usage error: exit 1, usage on stderr, nothing planned or dispatched',
    async argv => {
      const result = await run('dispatch-renovate', argv, [installation, idle, dispatchOk], {
        cwd: checkout({'metadata/renovate.yaml': RENOVATE}),
        env: {GITHUB_TOKEN: 'tok', DISPATCH_REPOSITORIES: 'agent,dashboard'},
      })

      expect(result.exitCode).toBe(1)
      expect(result.stdout).toBe('')
      expect(result.stderr).toContain('Usage:')
      expect(result.githubOutput).toBe('')
      expect(requests()).toStrictEqual([])
    },
  )
})

describe('dispatch-report (bun, the trace audit step of fro-bot.yaml)', () => {
  const NONCE = 'r'.repeat(43)
  const CORRELATION = 'd1'.repeat(10)
  const env = {...FRO_BOT_POLICY_ENV, GITHUB_TOKEN: 'tok-report', GITHUB_REPOSITORY: 'fro-bot/.github'}

  function goalItem(overrides: Record<string, unknown> = {}) {
    return {
      id: 'item-1',
      target: {owner: 'fro-bot', name: 'dashboard'},
      promptHash: sha16('Fix the docs'),
      status: 'dispatched',
      correlationId: CORRELATION,
      nonceHash: hashNonce(NONCE),
      epoch: Date.now() - HOUR,
      runId: 26_000_000_001,
      ...overrides,
    }
  }

  const marker = (items: readonly unknown[]): string =>
    `<!-- cross-repo-dispatch:${JSON.stringify({hash: 'h', state: {goal: 'issue-4359', items}})} -->`
  const issuesOpen = (...numbers: number[]) =>
    route('GET', `${CONTROL}/issues`, {q: 'state=open', b: numbers.map(number => ({number, state: 'open'}))})
  const issuesAll = (...issues: {number: number; state: string}[]) =>
    route('GET', `${CONTROL}/issues`, {q: 'state=all', b: issues})
  const goalComments = (number: number, ...bodies: string[]) =>
    route('GET', `${CONTROL}/issues/${number}/comments`, {b: bodies.map((body, index) => comment(index + 1, body))})

  it('reads the open goals and the goals of the last day with the workflow token, settles each item and writes one rows output', async () => {
    const receipt = buildResultMarker({correlationId: CORRELATION, nonce: NONCE, status: 'declined', summary: 'SECRET'})
    const result = await run(
      'dispatch-report',
      [],
      [
        issuesOpen(4359),
        issuesAll({number: 4359, state: 'open'}, {number: 4400, state: 'closed'}),
        route('GET', '/repos/fro-bot/dashboard', {b: {private: false, visibility: 'public'}}),
        route('GET', '/repos/fro-bot/hidden', {b: {private: true, visibility: 'private'}}),
        route('GET', '/repos/fro-bot/gone', {s: 404, b: {message: 'Not Found'}}),
        goalComments(
          4359,
          marker([
            goalItem(),
            goalItem({id: 'item-2', target: {owner: 'fro-bot', name: 'hidden'}}),
            goalItem({id: 'item-3', target: {owner: 'fro-bot', name: 'gone'}}),
          ]),
          receipt,
        ),
        goalComments(4400, marker([goalItem({status: 'completed', epoch: Date.now() - 30 * HOUR})])),
      ],
      {env},
    )

    expect(result.exitCode).toBe(0)
    expect(result.stderr).toBe('')
    expect(result.stdout).toBe('dispatch-report: complete, 1 row\n')
    expect(result.githubOutput.startsWith('rows={')).toBe(true)
    expect(result.githubOutput.split('\n').filter(Boolean)).toHaveLength(1)
    const report = JSON.parse(result.githubOutput.slice('rows='.length)) as {
      status: string
      rows: Record<string, unknown>[]
    }
    expect(report.status).toBe('complete')
    expect(report.rows).toStrictEqual([
      {
        goal: 'https://github.com/fro-bot/.github/issues/4359',
        item: 'item-1',
        target: 'fro-bot/dashboard',
        status: 'blocked',
        blockedReason: 'declined',
        runId: 26_000_000_001,
        epoch: expect.any(Number) as number,
      },
    ])
    expect(result.githubOutput).not.toContain('hidden')
    expect(result.githubOutput).not.toContain('gone')
    expect(requests().filter(line => line.startsWith('GET /repos/fro-bot/dashboard '))).toHaveLength(1)
    expect(result.githubOutput).not.toContain('SECRET')
    expect(result.githubOutput).not.toContain(NONCE)
    expect(requests().every(line => line.startsWith('GET ') && line.includes('auth=tok-report'))).toBe(true)
    expect(unhandledMutations()).toStrictEqual([])
  })

  it('writes a failed report with no rows, and still exits 0, when the goals cannot be listed', async () => {
    const result = await run(
      'dispatch-report',
      [],
      [route('GET', `${CONTROL}/issues`, {s: 500, b: {message: 'boom'}})],
      {
        env,
      },
    )

    expect(result.exitCode).toBe(0)
    expect(result.stdout).toBe('dispatch-report: failed, 0 rows\n')
    expect(JSON.parse(result.githubOutput.slice('rows='.length))).toMatchObject({status: 'failed', rows: []})
  })

  it('writes a failed report and reads nothing when the token is missing', async () => {
    const result = await run('dispatch-report', [], [], {
      env: {...FRO_BOT_POLICY_ENV, GITHUB_REPOSITORY: 'fro-bot/.github'},
    })

    expect(result.exitCode).toBe(0)
    expect(result.stdout).toBe('dispatch-report: failed, 0 rows\n')
    expect(requests()).toStrictEqual([])
  })

  it.each([[['x']], [['--help']], [['--bogus']]])('argv %j is a usage error that reads nothing', async argv => {
    const result = await run('dispatch-report', argv, [], {env})

    expect(result.exitCode).toBe(1)
    expect(result.stdout).toBe('')
    expect(result.githubOutput).toBe('')
    expect(requests()).toStrictEqual([])
  })
})

describe('a missing or empty policy setting (bun: every entry point)', () => {
  const entryPoints = [
    {entry: 'cross-repo-dispatch dispatch', script: 'cross-repo-dispatch', argv: ['dispatch']},
    {entry: 'cross-repo-dispatch track', script: 'cross-repo-dispatch', argv: ['track']},
    {entry: 'dispatch-report', script: 'dispatch-report', argv: []},
  ]
  const cases = entryPoints.flatMap(entryPoint =>
    Object.keys(FRO_BOT_POLICY_ENV).flatMap(name => [
      {...entryPoint, name, label: 'missing', value: undefined},
      {...entryPoint, name, label: 'empty', value: ''},
    ]),
  )

  it.each(cases)('$entry exits 1 on a $label $name with no request', async ({script, argv, name, value}) => {
    const cwd = checkout({'event.json': JSON.stringify(EVENT), 'metadata/repos.yaml': REPOS_YAML})

    const result = await run(script, argv, [goalIssues(50)], {cwd, env: crossRepoEnv(cwd, {[name]: value})})

    expect(result.exitCode).toBe(1)
    expect(result.stderr).toBe(`cross-repo-dispatch: ${name} is required\n`)
    expect(result.stdout).toBe('')
    expect(result.githubOutput).toBe('')
    expect(requests()).toStrictEqual([])
    expect(existsSync(join(cwd, 'result.json'))).toBe(false)
  })
})

describe('another control plane (bun: its own policy and repository list)', () => {
  const BFRA = '/repos/bfra-me/.github'
  const PROMPT = 'Update the agent docs'
  const RAW_NONCE = Buffer.alloc(32, PINNED_FILL).toString('base64url')
  const LIST_PATH = 'lists/repositories.yaml'
  const row = (owner: string, name: string) => `  - owner: ${owner}
    name: ${name}
    added: 2026-06-15
    onboarding_status: onboarded
    last_survey_at: null
    last_survey_status: null
    has_fro_bot_workflow: true
    has_renovate: false
    discovery_channel: owned
    next_survey_eligible_at: null
    private: false
    node_id: R_kgDO${owner}${name}
`
  // `fro-bot/agent` is listed, and its owner is not eligible here. `bfra-me/unlisted` is not listed.
  const LIST = `version: 1\nrepos:\n${row('bfra-me', 'works')}${row('fro-bot', 'agent')}`
  const policy = {
    CROSS_REPO_DISPATCH_ELIGIBLE_OWNERS: 'bfra-me',
    CROSS_REPO_DISPATCH_APPROVER: 'other-approver',
    CROSS_REPO_DISPATCH_STATE_AUTHORS: 'bfra-app[bot]',
    CROSS_REPO_DISPATCH_RECEIPT_AUTHORS: 'fro-bot',
    CROSS_REPO_DISPATCH_TARGET_WORKFLOW: 'agent.yaml',
    CROSS_REPO_DISPATCH_TARGET_REF: 'trunk',
    CROSS_REPO_DISPATCH_REPOSITORY_LIST_PATH: LIST_PATH,
  }

  it('dispatches only the listed repository of its own owner, and records why it refused the others', async () => {
    const event = {...EVENT, sender: {login: 'other-approver'}}
    const cwd = checkout({'event.json': JSON.stringify(event), [LIST_PATH]: LIST})
    const checklist = decomposition(
      `- [ ] bfra-me/works: ${PROMPT}`,
      `- [ ] fro-bot/agent: ${PROMPT}`,
      `- [ ] bfra-me/unlisted: ${PROMPT}`,
    )
    const [listed, otherOwner, unlisted] = parseDecomposition(checklist).items
    if (listed === undefined || otherOwner === undefined || unlisted === undefined) {
      throw new TypeError('the fixture checklist did not parse')
    }
    const refused = (item: typeof listed) => ({
      ...item,
      status: 'blocked' as const,
      refusalReason: 'blocked-ineligible' as const,
    })
    const seed = {goal: 'issue-50', items: [listed, otherOwner, unlisted], markerHash: ''}
    const approved = {
      ...seed,
      items: [listed, refused(otherOwner), refused(unlisted)],
      approvalFingerprint: computeApprovalFingerprint(seed.items),
    }
    const intent = {
      ...approved,
      items: [
        {
          ...listed,
          status: 'intent' as const,
          correlationId: computeCorrelationId('issue-50', listed.id, RAW_NONCE),
          nonceHash: hashNonce(RAW_NONCE),
          intentAt: PINNED_NOW,
        },
        refused(otherOwner),
        refused(unlisted),
      ],
    }
    const app = 'bfra-app[bot]'
    const planner = comment(1, checklist, app)
    const marker = (state: Parameters<typeof buildMarkerComment>[0]) => comment(2, buildMarkerComment(state), app)

    // Reads: the initial list; the seed write; the approval write; then the item's re-read, intent and confirm writes.
    const result = await run(
      'cross-repo-dispatch',
      ['dispatch'],
      [
        issueEvents(BFRA, [issueEvent('labeled', 1, 'other-approver')]),
        route('GET', `${BFRA}/issues`, {q: 'labels=cross-repo-goal', b: [{number: 50}]}),
        route('GET', `${BFRA}/issues/50/comments`, {
          seq: [
            [planner],
            [planner],
            [planner, marker(seed)],
            [planner, marker(approved)],
            [planner, marker(approved)],
            [planner, marker(intent)],
          ].map(b => ({b})),
        }),
        route('POST', `${BFRA}/issues/50/comments`, {s: 201, b: {id: 2}}),
        route('PATCH', `${BFRA}/issues/comments/2`, {b: {}}),
        route('POST', '/repos/bfra-me/works/actions/workflows/agent.yaml/dispatches', {s: 204}),
      ],
      {
        cwd,
        pinNonce: true,
        env: crossRepoEnv(cwd, {
          ...policy,
          GITHUB_REPOSITORY: 'bfra-me/.github',
          CROSS_REPO_DISPATCH_TARGET_TOKENS: JSON.stringify({'bfra-me': 'tok-bfra', 'fro-bot': 'tok-fro-bot'}),
        }),
      },
    )

    expect(result.stderr).toBe('')
    expect(result.exitCode).toBe(0)
    expect(expectResult(result, join(cwd, 'result.json'), DISPATCH_COUNT_KEYS)).toMatchObject({
      dispatched: 1,
      blocked: 2,
      casDeferred: 0,
    })
    const dispatches = requests().filter(line => line.includes('/dispatches'))
    expect(dispatches).toHaveLength(1)
    expect(dispatches[0]).toMatch(
      /^POST \/repos\/bfra-me\/works\/actions\/workflows\/agent\.yaml\/dispatches auth=tok-bfra /u,
    )
    expect(dispatchBody(dispatches[0] as string).ref).toBe('trunk')
    const confirm = requestsTo(`PATCH ${BFRA}/issues/comments/2`).at(-1) as string
    expect(
      writtenState(confirm).marker.state.items.map(item => [item.target.name, item.status, item.refusalReason]),
    ).toStrictEqual([
      ['works', 'dispatched', undefined],
      ['agent', 'blocked', 'blocked-ineligible'],
      ['unlisted', 'blocked', 'blocked-ineligible'],
    ])
    expect(unhandledMutations()).toStrictEqual([])
  })

  /** Track one goal whose `bfra-me/works` item is `dispatched`, with the App's state marker and a receipt by `receiptAuthor`. */
  async function track(receiptAuthor: string) {
    const [listed] = parseDecomposition(decomposition(`- [ ] bfra-me/works: ${PROMPT}`)).items
    if (listed === undefined) throw new TypeError('the fixture checklist did not parse')
    const correlationId = computeCorrelationId('issue-50', listed.id, RAW_NONCE)
    const dispatched = {
      ...listed,
      status: 'dispatched' as const,
      correlationId,
      nonceHash: hashNonce(RAW_NONCE),
      epoch: Date.now() - HOUR,
    }
    const marker = buildMarkerComment({goal: 'issue-50', items: [dispatched], markerHash: ''})
    const receipt = buildResultMarker({
      correlationId,
      nonce: RAW_NONCE,
      status: 'success',
      summary: 'Done.',
      pr: 'https://github.com/bfra-me/works/pull/1',
    })
    const cwd = checkout({[LIST_PATH]: LIST})
    const result = await run(
      'cross-repo-dispatch',
      ['track'],
      [
        route('GET', `${BFRA}/issues`, {q: 'labels=cross-repo-goal', b: [{number: 50}]}),
        route('GET', `${BFRA}/issues/50/comments`, {
          b: [comment(5, marker, 'bfra-app[bot]'), comment(6, receipt, receiptAuthor)],
        }),
        route('PATCH', `${BFRA}/issues/comments/5`, {b: {}}),
        route('POST', `${BFRA}/issues/50/comments`, {s: 201, b: {id: 900}}),
        route('PATCH', `${BFRA}/issues/50`, {b: {}}),
      ],
      {
        cwd,
        env: crossRepoEnv(cwd, {
          ...policy,
          GITHUB_REPOSITORY: 'bfra-me/.github',
          GITHUB_EVENT_PATH: undefined,
          CROSS_REPO_DISPATCH_TARGET_TOKENS: JSON.stringify({'bfra-me': 'tok-bfra'}),
        }),
      },
    )
    expect(result.stderr).toBe('')
    expect(result.exitCode).toBe(0)
    return expectResult(result, join(cwd, 'result.json'), TRACK_COUNT_KEYS)
  }

  it('tracks its own goal: a receipt by its receipt author completes the item in the marker its state author wrote', async () => {
    const counts = await track('fro-bot')

    expect(counts).toMatchObject({goalsProcessed: 1, itemsCompleted: 1, goalsClosed: 1, casDeferred: 0})
    const patches = requestsTo(`PATCH ${BFRA}/issues/comments/5`)
    expect(patches).toHaveLength(1)
    expect(
      writtenState(patches[0] as string).marker.state.items.map(item => [item.target.name, item.status]),
    ).toStrictEqual([['works', 'completed']])
    expect(requestsTo(`POST ${BFRA}/issues/50/comments`)[0]).toContain('Goal complete. completed=1 failed=0 blocked=0')
    expect(requestsTo(`PATCH ${BFRA}/issues/50 `)[0]).toContain('"state":"closed"')
    expect(unhandledMutations()).toStrictEqual([])
  })

  it('leaves the item dispatched when the same receipt is written by a login that is only a state author', async () => {
    const counts = await track('bfra-app[bot]')

    // The goal was read and its item is still in flight; nothing is written back.
    expect(counts).toMatchObject({goalsProcessed: 1, itemsStillOpen: 1, itemsCompleted: 0, itemsBlocked: 0})
    expect(requests().filter(line => !line.startsWith('GET '))).toStrictEqual([])
  })
})

describe('the shims run nothing on import', () => {
  it.each(['cross-repo-dispatch', 'dispatch-renovate', 'dispatch-report'])(
    'importing scripts/%s.ts makes no request and sets no exit code',
    async script => {
      const github = createFakeGithub([])
      fake = github
      const harness = join(root, `import-${script}.ts`)
      writeFileSync(
        harness,
        `await import(${JSON.stringify(join(repoRoot, 'scripts', `${script}.ts`))})\nprocess.stdout.write(String(process.exitCode))\n`,
      )
      const result = await spawnEntrypoint({
        entrypoint: harness,
        runtime: 'bun',
        runtimeArgs: github.runtimeArgs('bun'),
        env: {FAKE_GH_DIR: github.directory},
      })

      expect(result).toMatchObject({exitCode: 0, stdout: 'undefined', stderr: '', githubOutput: ''})
      expect(requests()).toStrictEqual([])
    },
  )
})
