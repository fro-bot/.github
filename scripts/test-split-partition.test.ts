/**
 * CI runs the suite as two kinds of job: `Test (<i>/<n>)` runs `bun run test:fast` (everything except the regex scaling
 * timing guards, by `--exclude` globs) and `Test Regex Scaling` runs `bun run test:scaling` (the same guards, by
 * positional substring filters). The two selectors are written in different dialects, so an edit to one can leave
 * a file in both jobs or in neither. This test asks Vitest itself which files each script selects (`vitest list`
 * runs discovery only, no test) and requires the two sets to be disjoint and to add up to the whole suite. The
 * arguments come from the real `package.json` scripts, not from copies.
 *
 * The `Test` job runs as a matrix of Vitest shards (`bun run test:fast -- --shard=<i>/<n>`). `vitest list`
 * ignores `--shard` (Vitest applies it when it executes the specifications), so the shard files come from Vitest's own
 * configuration, glob and sequencer in a child process. The matrix and the shard count are read from `main.yaml`, so
 * dropping a matrix entry, or raising the count without one, leaves files unrun and fails here.
 */

import {execFile} from 'node:child_process'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import process from 'node:process'
import {promisify} from 'node:util'
import {beforeAll, describe, expect, it} from 'vitest'
import {parse} from 'yaml'

const ROOT = resolve(import.meta.dirname, '..')
const VITEST_BIN = resolve(ROOT, 'node_modules/vitest/vitest.mjs')
const SCRIPT_PREFIX = 'vitest run '

const execFileAsync = promisify(execFile)

/** The arguments after `vitest run` in a package script, with single quotes honoured (no other shell syntax). */
function scriptArguments(name: string): string[] {
  const manifest: unknown = JSON.parse(readFileSync(resolve(ROOT, 'package.json'), 'utf8'))
  const scripts =
    typeof manifest === 'object' && manifest !== null && 'scripts' in manifest ? manifest.scripts : undefined
  const script =
    typeof scripts === 'object' && scripts !== null ? (scripts as Record<string, unknown>)[name] : undefined
  if (typeof script !== 'string' || !script.startsWith(SCRIPT_PREFIX)) {
    throw new TypeError(`package.json: scripts.${name} must start with \`${SCRIPT_PREFIX}\``)
  }
  return [...script.slice(SCRIPT_PREFIX.length).matchAll(/'([^']*)'|(\S+)/gu)].map(match => match[1] ?? match[2] ?? '')
}

/** The test files `vitest list` discovers for these arguments, as repository-relative paths. */
async function discover(args: readonly string[]): Promise<Set<string>> {
  // A child that inherits this worker's `VITEST*` variables would believe it runs inside a test worker.
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith('VITEST')))
  const {stdout} = await execFileAsync(process.execPath, [VITEST_BIN, 'list', '--filesOnly', ...args], {
    cwd: ROOT,
    env,
    maxBuffer: 16 * 1024 * 1024,
  })
  return new Set(stdout.split('\n').filter(line => line.endsWith('.test.ts')))
}

// What `vitest run <args>` would execute, minus running it: the same CLI parser, specification glob and sequencer shard
// step the pool uses. Plain JavaScript for `node -e`; it resolves `vitest/node` from the repository root.
// Vitest's own commands (`normalizeCliOptions` in vitest/dist/chunks/cac.*.js, shared by `run` and `list`) turn the CLI
// `exclude` into `cliExclude`, which `resolveConfig` (vitest/dist/chunks/index.*.js) appends to the configured
// `exclude`; a raw `exclude` option would replace the configured one and drop `reports/**`, `node_modules` and the rest.
// `PROBES` are repository-relative paths asked of the root project's own include/exclude matcher, so a path that only
// the configuration excludes (no real test file lives under such a path) is checked without writing a file.
const LIST_SHARD_SOURCE = `
import {relative, resolve} from 'node:path'
import {createVitest, parseCLI} from 'vitest/node'
const {filter, options} = parseCLI(['vitest', 'run', ...process.argv.slice(1)])
const {exclude, ...rest} = options
const vitest = await createVitest('test', {...rest, ...(exclude === undefined ? {} : {cliExclude: [exclude].flat()}), watch: false})
try {
  const specs = await vitest.globTestSpecifications(filter)
  const Sequencer = vitest.config.sequence.sequencer
  const picked = vitest.config.shard ? await new Sequencer(vitest).shard([...specs]) : specs
  const root = vitest.getRootProject()
  const matches = Object.fromEntries(JSON.parse(process.env.SHARD_PROBES ?? '[]').map(path => [path, root.matchesTestGlob(resolve(vitest.config.root, path))]))
  process.stdout.write(JSON.stringify({files: picked.map(spec => relative(vitest.config.root, spec.moduleId)), matches}))
} finally {
  await vitest.close()
}
`

interface ShardPlan {
  readonly files: string[]
  readonly matches: Record<string, boolean>
}

/** The test files the shard `index` of `count` of these arguments executes, and whether each probe path would run. */
async function discoverShard(
  args: readonly string[],
  index: number,
  count: number,
  probes: readonly string[] = [],
): Promise<ShardPlan> {
  const env = {
    ...Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith('VITEST'))),
    SHARD_PROBES: JSON.stringify(probes),
  }
  const {stdout} = await execFileAsync(
    process.execPath,
    ['--input-type=module', '-e', LIST_SHARD_SOURCE, '--', ...args, `--shard=${String(index)}/${String(count)}`],
    {cwd: ROOT, env, maxBuffer: 16 * 1024 * 1024},
  )
  return JSON.parse(stdout) as ShardPlan
}

// Matches the include globs, so only an exclusion can keep it out: the first by `vitest.config.ts` alone (the
// `**/node_modules/**` default it spreads back in), the second by the `--exclude` globs of `test:fast`.
const CONFIG_EXCLUDED_PROBE = 'packages/probe/node_modules/probe.test.ts'
const CLI_EXCLUDED_PROBE = 'scripts/probe.scaling.test.ts'
const INCLUDED_PROBE = 'scripts/probe.test.ts'

const TEST_JOB_COMMAND = /^bun run test:fast -- --shard=\$\{\{ matrix\.shard \}\}\/(?<count>\d+)$/u

/** The shard numbers of the `test` job matrix and the shard count its command passes to Vitest. */
function testJobShards(): {readonly matrix: readonly number[]; readonly count: number} {
  const workflow: unknown = parse(readFileSync(resolve(ROOT, '.github/workflows/main.yaml'), 'utf8'))
  const job = (workflow as {jobs?: Record<string, unknown>}).jobs?.test as
    | {
        strategy?: {matrix?: {shard?: unknown}}
        steps?: readonly {run?: string}[]
      }
    | undefined
  const matrix = job?.strategy?.matrix?.shard
  if (!Array.isArray(matrix) || !matrix.every((entry): entry is number => typeof entry === 'number')) {
    throw new TypeError('main.yaml: jobs.test.strategy.matrix.shard must be a list of numbers')
  }
  const runs = (job?.steps ?? []).map(step => step.run).filter((run): run is string => run !== undefined)
  const match = runs.length === 1 ? TEST_JOB_COMMAND.exec(runs[0] ?? '') : null
  if (match?.groups?.count === undefined) {
    throw new TypeError(
      'main.yaml: jobs.test must run only `bun run test:fast -- --shard=$' + '{{ matrix.shard }}/<count>`',
    )
  }
  return {matrix, count: Number(match.groups.count)}
}

describe('the test:fast and test:scaling scripts split the suite', () => {
  let full = new Set<string>()
  let fast = new Set<string>()
  let scaling = new Set<string>()

  beforeAll(async () => {
    ;[full, fast, scaling] = await Promise.all([
      discover([]),
      discover(scriptArguments('test:fast')),
      discover(scriptArguments('test:scaling')),
    ])
  }, 60_000)

  it('selects at least one file in each script, and the full suite is larger than either', () => {
    expect(fast.size).toBeGreaterThan(0)
    expect(scaling.size).toBeGreaterThan(0)
    expect(full.size).toBeGreaterThan(fast.size)
    expect(full.size).toBeGreaterThan(scaling.size)
  })

  it('selects no file in both scripts', () => {
    expect([...fast].filter(file => scaling.has(file))).toEqual([])
  })

  it('selects every file of the full suite in one of the two scripts', () => {
    expect([...full].filter(file => !fast.has(file) && !scaling.has(file))).toEqual([])
  })

  it('selects no file outside the full suite', () => {
    expect([...fast, ...scaling].filter(file => !full.has(file))).toEqual([])
  })
})

describe('the shards of the test job together run exactly the test:fast files', () => {
  const {matrix, count} = testJobShards()
  let fast = new Set<string>()
  let plans: ShardPlan[] = []
  let shards: string[][] = []

  beforeAll(async () => {
    fast = await discover(scriptArguments('test:fast'))
    plans = await Promise.all(
      matrix.map(async index =>
        discoverShard(scriptArguments('test:fast'), index, count, [
          INCLUDED_PROBE,
          CONFIG_EXCLUDED_PROBE,
          CLI_EXCLUDED_PROBE,
        ]),
      ),
    )
    shards = plans.map(plan => plan.files)
  }, 60_000)

  it('has one matrix entry per shard, numbered 1 to the shard count', () => {
    expect([...matrix].toSorted((a, b) => a - b)).toEqual(Array.from({length: count}, (_, index) => index + 1))
  })

  it('gives every shard at least one file', () => {
    expect(shards.length).toBe(matrix.length)
    for (const files of shards) expect(files.length).toBeGreaterThan(0)
  })

  it('runs no file in two shards', () => {
    const all = shards.flat()
    expect(all.filter((file, index) => all.indexOf(file) !== index)).toEqual([])
  })

  it('runs every test:fast file in some shard, and nothing else', () => {
    const covered = new Set(shards.flat())
    expect([...fast].filter(file => !covered.has(file))).toEqual([])
    expect([...covered].filter(file => !fast.has(file))).toEqual([])
  })

  it('keeps the configured exclusions next to the --exclude globs, as the vitest CLI does', () => {
    for (const plan of plans) {
      expect(plan.matches[INCLUDED_PROBE]).toBe(true)
      expect(plan.matches[CONFIG_EXCLUDED_PROBE]).toBe(false)
      expect(plan.matches[CLI_EXCLUDED_PROBE]).toBe(false)
    }
  })
})
