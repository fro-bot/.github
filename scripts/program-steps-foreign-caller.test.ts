/**
 * `.github/actions/program-steps` called from another repository: the action's own run step, under bash, with the real
 * Bun and entry point, in a workspace that has its own `package.json`, `bunfig.toml`, `.env` and repository list. GitHub
 * is faked (`@fro-bot/test-kit/fake-github`).
 */

import {spawn} from 'node:child_process'
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  realpathSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs'
import {tmpdir} from 'node:os'
import {dirname, join, resolve} from 'node:path'
import process from 'node:process'
import {buildMarkerComment} from '@fro-bot/dispatch/dispatch-marker'
import {hashNonce} from '@fro-bot/dispatch/dispatch-receipts'
import {createFakeGithub, fakeGithubPreloadPath, route, type FakeGithub} from '@fro-bot/test-kit/fake-github'
import {evaluateExpressionValue} from '@fro-bot/test-kit/workflow-expression'
import {afterAll, afterEach, beforeAll, describe, expect, it} from 'vitest'
import {parse} from 'yaml'

const repoRoot = resolve(import.meta.dirname, '..')
const ACTION_FILE = '.github/actions/program-steps/action.yaml'
const action = parse(readFileSync(join(repoRoot, ACTION_FILE), 'utf8')) as {
  runs: {steps: {id?: string; run?: string; env?: Record<string, string>}[]}
}
const runStep = action.runs.steps.find(step => step.id === 'run')

const CONTROL = '/repos/bfra-me/.github'
const LIST_PATH = 'standards/repos.yaml'

const INPUTS: Readonly<Record<string, string>> = {
  mode: 'track',
  'control-plane-token': 'tok-control',
  'target-tokens': JSON.stringify({'bfra-me': 'tok-bfra'}),
  'eligible-owners': 'bfra-me',
  approver: 'marcusrbrown',
  'state-authors': 'bfra-app[bot]',
  'receipt-authors': 'fro-bot',
  'target-workflow': 'fro-bot.yaml',
  'target-ref': 'main',
  'repository-list-path': LIST_PATH,
}

const ROW = `version: 1
repos:
  - owner: bfra-me
    name: widgets
    added: 2026-06-15
    onboarding_status: onboarded
    last_survey_at: null
    last_survey_status: null
    has_fro_bot_workflow: true
    has_renovate: false
    discovery_channel: owned
    next_survey_eligible_at: null
    private: false
    node_id: R_kgDOWIDGET01
`

/** An in-flight item on `bfra-me/widgets`. Tracking leaves it open only when the repository list it reads has that row. */
const MARKER = buildMarkerComment({
  goal: 'issue-7',
  markerHash: '',
  items: [
    {
      id: 'item-1',
      target: {owner: 'bfra-me', name: 'widgets'},
      promptHash: 'a'.repeat(16),
      status: 'dispatched',
      correlationId: 'c1'.repeat(10),
      nonceHash: hashNonce('n'.repeat(43)),
      epoch: Date.now(),
    },
  ],
})

let root = ''
let fake: FakeGithub | undefined

/** A preload of the test's own: records, per Bun process, what it saw of the workspace's `.env` and preload. */
const PROBE = [
  "import {appendFileSync} from 'node:fs'",
  "process.on('exit', () => {",
  '  const seen = {preload: globalThis.CALLER_PRELOAD === true, dotenv: process.env.CALLER_DOTENV ?? null}',
  String.raw`  appendFileSync(process.env.PROBE_LOG, JSON.stringify(seen) + '\n')`,
  '})',
  '',
].join('\n')

beforeAll(() => {
  // Resolved, so that no symlink on the way to the temporary directory changes what a path comparison sees.
  root = realpathSync(mkdtempSync(join(tmpdir(), 'program-steps-')))
  write(root, 'probe.ts', PROBE)
})

afterAll(() => {
  rmSync(root, {recursive: true, force: true})
})

afterEach(() => {
  fake?.cleanup()
  fake = undefined
})

function write(directory: string, path: string, content: string): void {
  mkdirSync(dirname(join(directory, path)), {recursive: true})
  writeFileSync(join(directory, path), content)
}

/** Another repository's checkout: every file in it that Bun would read by default leaves a mark when it does. */
function workspace(list: string = ROW, prefix = 'workspace-'): string {
  const directory = mkdtempSync(join(root, prefix))
  write(directory, 'package.json', JSON.stringify({name: 'caller', packageManager: 'bun@0.0.1'}))
  write(directory, 'bunfig.toml', 'preload = ["./preload.ts"]\n')
  write(directory, 'preload.ts', 'globalThis.CALLER_PRELOAD = true\n')
  write(directory, '.env', 'CALLER_DOTENV=leaked\n')
  write(directory, LIST_PATH, list)
  return directory
}

/** The files of this repository the run step reads, in a directory of their own, with `bunfig` as its configuration. */
function downloadedAction(prefix: string, bunfig = readFileSync(join(repoRoot, 'bunfig.toml'), 'utf8')): string {
  const directory = mkdtempSync(join(root, prefix))
  write(directory, 'bunfig.toml', bunfig)
  write(directory, ACTION_FILE, readFileSync(join(repoRoot, ACTION_FILE), 'utf8'))
  mkdirSync(join(directory, 'scripts'))
  copyFileSync(join(repoRoot, 'scripts/cross-repo-dispatch.ts'), join(directory, 'scripts/cross-repo-dispatch.ts'))
  symlinkSync(join(repoRoot, 'node_modules'), join(directory, 'node_modules'))
  return directory
}

interface Run {
  readonly exitCode: number | null
  readonly stdout: string
  readonly stderr: string
  /** What the dispatcher process saw of the workspace's `.env` and preload, one entry per Bun process. */
  readonly seen: readonly {preload: boolean; dotenv: string | null}[]
}

async function runAction(
  cwd: string,
  inputs: Readonly<Record<string, string>> = {},
  actionRoot: string = repoRoot,
): Promise<Run> {
  fake = createFakeGithub([
    route('GET', `${CONTROL}/issues`, {q: 'labels=cross-repo-goal', b: [{number: 7}]}),
    route('GET', `${CONTROL}/issues/7/comments`, {b: [{id: 5, body: MARKER, user: {login: 'bfra-app[bot]'}}]}),
    route('POST', `${CONTROL}/issues/7/comments`, {s: 201, b: {id: 900}}),
    route('PATCH', `${CONTROL}/issues/comments/5`, {b: {}}),
    route('PATCH', `${CONTROL}/issues/7`, {b: {}}),
  ])
  const context = {inputs: {...INPUTS, ...inputs}, github: {action_path: join(actionRoot, dirname(ACTION_FILE))}}
  const stepEnv = Object.fromEntries(
    Object.entries(runStep?.env ?? {}).map(([name, source]) => [
      name,
      String(evaluateExpressionValue(source.replaceAll(/^\$\{\{|\}\}$/g, '').trim(), context) ?? ''),
    ]),
  )
  const probeLog = join(cwd, 'probe.log')
  const child = spawn('bash', ['-c', String(runStep?.run)], {
    cwd,
    env: {
      PATH: process.env.PATH,
      HOME: process.env.HOME,
      // What the runner gives every step.
      GITHUB_REPOSITORY: 'bfra-me/.github',
      // The test's own preloads. They add to a `bunfig.toml` preload and do not replace it.
      BUN_OPTIONS: `--preload ${fakeGithubPreloadPath} --preload ${join(root, 'probe.ts')}`,
      FAKE_GH_DIR: fake.directory,
      PROBE_LOG: probeLog,
      ...stepEnv,
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  })
  let stdout = ''
  let stderr = ''
  child.stdout.on('data', chunk => (stdout += String(chunk)))
  child.stderr.on('data', chunk => (stderr += String(chunk)))
  const exitCode = await new Promise<number | null>((done, failed) => {
    child.once('error', failed)
    child.once('close', done)
  })
  const seen = existsSync(probeLog)
    ? readFileSync(probeLog, 'utf8')
        .split('\n')
        .filter(Boolean)
        .map(line => JSON.parse(line) as Run['seen'][number])
    : []
  return {exitCode, stdout, stderr, seen}
}

const requests = (): string[] => (fake?.requests() ?? []).map(request => request.line)
const writes = (): string[] => requests().filter(line => !line.startsWith('GET '))
const counts = (stdout: string): Record<string, number> =>
  (JSON.parse(stdout) as {counts: Record<string, number>}).counts

const CLEAN = [{preload: false, dotenv: null}]

describe('program-steps from a foreign workspace', () => {
  it('has a workspace whose marks a plain Bun run picks up', async () => {
    const cwd = workspace()
    const child = spawn('bun', ['-e', 'console.log(globalThis.CALLER_PRELOAD, process.env.CALLER_DOTENV)'], {
      cwd,
      env: {PATH: process.env.PATH, HOME: process.env.HOME},
    })
    let stdout = ''
    child.stdout.on('data', chunk => (stdout += String(chunk)))
    await new Promise(done => child.once('close', done))

    expect(stdout).toBe('true leaked\n')
  })

  it("reads that workspace's repository list, and neither its .env nor its preload reaches the run", async () => {
    const cwd = workspace()

    const result = await runAction(cwd, {'result-path': join(cwd, 'result.json')})

    expect(result.stderr).toBe('')
    expect(result.exitCode).toBe(0)
    expect(result.seen).toStrictEqual(CLEAN)
    expect(counts(result.stdout)).toMatchObject({goalsProcessed: 1, itemsStillOpen: 1, itemsBlocked: 0})
    expect(readFileSync(join(cwd, 'result.json'), 'utf8')).toBe(result.stdout)
    expect(writes()).toStrictEqual([])
    expect(requests().every(line => line.includes(' auth=tok-control'))).toBe(true)
  })

  it("blocks the item when that workspace's list lacks its repository", async () => {
    const result = await runAction(workspace(ROW.replace('name: widgets', 'name: other')))

    expect(result.exitCode).toBe(0)
    expect(counts(result.stdout)).toMatchObject({itemsBlocked: 1, goalsClosed: 1})
  })

  it('keeps .env out by its flag, should its own configuration stop doing so', async () => {
    const actionRoot = downloadedAction('plain-config-', '[install]\nauto = "disable"\n')

    const result = await runAction(workspace(), {}, actionRoot)

    expect(result.exitCode).toBe(0)
    expect(result.seen).toStrictEqual(CLEAN)
  })

  it('runs from directories whose names contain a space', async () => {
    const result = await runAction(workspace(ROW, 'caller workspace '), {}, downloadedAction('action root '))

    expect(result.stderr).toBe('')
    expect(result.exitCode).toBe(0)
    expect(counts(result.stdout)).toMatchObject({goalsProcessed: 1, itemsStillOpen: 1})
  })

  it('makes tracking fail on a list row that lacks a field, with no goal closed and no item changed', async () => {
    const cwd = workspace(ROW.replace('    has_renovate: false\n', ''))

    const result = await runAction(cwd, {'result-path': join(cwd, 'result.json')})

    expect(result.exitCode).toBe(1)
    expect(result.stderr).toBe(`cross-repo-dispatch: ${LIST_PATH} is invalid; nothing was written\n`)
    expect(writes()).toStrictEqual([])
    expect(existsSync(join(cwd, 'result.json'))).toBe(false)
  })

  it.each([
    ['control-plane-token', 'GITHUB_TOKEN is required'],
    ['target-tokens', 'CROSS_REPO_DISPATCH_TARGET_TOKENS has no token for bfra-me'],
    ['eligible-owners', 'CROSS_REPO_DISPATCH_ELIGIBLE_OWNERS is required'],
    ['approver', 'CROSS_REPO_DISPATCH_APPROVER is required'],
    ['state-authors', 'CROSS_REPO_DISPATCH_STATE_AUTHORS is required'],
    ['receipt-authors', 'CROSS_REPO_DISPATCH_RECEIPT_AUTHORS is required'],
    ['target-workflow', 'CROSS_REPO_DISPATCH_TARGET_WORKFLOW is required'],
    ['target-ref', 'CROSS_REPO_DISPATCH_TARGET_REF is required'],
    ['repository-list-path', 'CROSS_REPO_DISPATCH_REPOSITORY_LIST_PATH is required'],
  ])('with the %s input empty, says %s, exits 1 and makes no request', async (input, message) => {
    const result = await runAction(workspace(), {[input]: ''})

    expect(result.exitCode).toBe(1)
    expect(result.stderr).toContain(`cross-repo-dispatch: ${message}`)
    expect(requests()).toStrictEqual([])
  })

  it('with the mode input empty, exits 1 and makes no request', async () => {
    const result = await runAction(workspace(), {mode: ''})

    expect(result.exitCode).toBe(1)
    expect(result.stderr).toBe('cross-repo-dispatch: expected argv[2] to be "dispatch" or "track"\n')
    expect(requests()).toStrictEqual([])
  })
})
