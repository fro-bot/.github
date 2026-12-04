/**
 * CI runs the suite as two jobs: `Test` runs `bun run test:fast` (everything except the regex scaling timing
 * guards, by `--exclude` globs) and `Test Regex Scaling` runs `bun run test:scaling` (the same guards, by
 * positional substring filters). The two selectors are written in different dialects, so an edit to one can leave
 * a file in both jobs or in neither. This test asks Vitest itself which files each script selects (`vitest list`
 * runs discovery only, no test) and requires the two sets to be disjoint and to add up to the whole suite. The
 * arguments come from the real `package.json` scripts, not from copies.
 */

import {execFile} from 'node:child_process'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import process from 'node:process'
import {promisify} from 'node:util'
import {beforeAll, describe, expect, it} from 'vitest'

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
