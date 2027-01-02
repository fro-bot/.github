/**
 * Contract tests for `.github/actions/program-steps`, the composite action that runs the dispatcher. The shell cases run
 * the action's `run:` text under bash with a stubbed `bun` (`@fro-bot/test-kit/workflow-step`).
 * `program-steps-foreign-caller.test.ts` runs the same text with the real Bun and entry point.
 */

import {readFileSync} from 'node:fs'
import {join, resolve} from 'node:path'
import {evaluateExpressionValue} from '@fro-bot/test-kit/workflow-expression'
import {runStepWithStubs} from '@fro-bot/test-kit/workflow-step'
import {describe, expect, it} from 'vitest'
import {parse} from 'yaml'

interface ActionStep {
  name?: string
  id?: string
  uses?: string
  run?: string
  shell?: string
  with?: Record<string, unknown>
  env?: Record<string, string>
}

interface ActionFile {
  inputs?: Record<string, {required?: boolean; default?: unknown}>
  outputs?: Record<string, unknown>
  runs?: {using?: string; steps?: ActionStep[]}
}

const repoRoot = resolve(import.meta.dirname, '..')
const actionDir = join(repoRoot, '.github/actions/program-steps')
const actionSource = readFileSync(join(actionDir, 'action.yaml'), 'utf8')
const action = parse(actionSource) as ActionFile
const steps = action.runs?.steps ?? []
const setupBun = steps.find(step => step.uses?.startsWith('oven-sh/setup-bun@') === true)
const install = steps.find(step => step.id === 'install')
const run = steps.find(step => step.id === 'run')
const expressionStart = '$' + '{{'

const rootManifest = JSON.parse(readFileSync(join(repoRoot, 'package.json'), 'utf8')) as {packageManager: string}
const PINNED_BUN = rootManifest.packageManager.replace('bun@', '')

const REQUIRED = [
  'approver',
  'control-plane-token',
  'eligible-owners',
  'mode',
  'receipt-authors',
  'repository-list-path',
  'state-authors',
  'target-ref',
  'target-tokens',
  'target-workflow',
] as const
const OPTIONAL = ['approve-label', 'result-path'] as const

/** `bun` as a shell function: logs the call and whether it ran in the step's starting directory. */
const BUN_STUB = [
  'bun() {',
  '  echo "bun $*" >> "$STUB_TRACE"',
  '  if [ "$(pwd -P)" = "$(cd "$RUNNER_TEMP" && pwd -P)" ]; then echo "in workspace" >> "$STUB_TRACE"',
  '  else echo "in $(pwd -P)" >> "$STUB_TRACE"; fi',
  '  if [ "$1" = --version ]; then echo "$STUB_BUN_VERSION"; fi',
  '}',
  '',
].join('\n')

function runWithBun(step: ActionStep | undefined, env: Record<string, string>) {
  return runStepWithStubs(BUN_STUB + String(step?.run ?? ''), {env: {ACTION_PATH: actionDir, ...env}})
}

/** The value a step's `env:` entry takes for these inputs. */
function envValue(name: string, inputs: Record<string, string>): unknown {
  const source = String(run?.env?.[name] ?? '')
  const expression = source.slice(expressionStart.length, -'}}'.length).trim()
  return evaluateExpressionValue(expression, {inputs}) ?? ''
}

describe('program-steps action: shape', () => {
  it('is a composite action that installs Bun, then dependencies, then runs the dispatcher', () => {
    expect(action.runs?.using).toBe('composite')
    expect(steps).toStrictEqual([setupBun, install, run])
    expect(install?.shell).toBe('bash')
    expect(run?.shell).toBe('bash')
  })

  it('declares the mode, both kinds of token, every policy setting, the approval label and the result path', () => {
    const inputs = action.inputs ?? {}

    expect(Object.keys(inputs).toSorted()).toStrictEqual([...REQUIRED, ...OPTIONAL].toSorted())
    for (const name of REQUIRED) expect(inputs[name]?.required, name).toBe(true)
    for (const name of OPTIONAL) expect(inputs[name]?.required, name).toBe(false)
    for (const [name, input] of Object.entries(inputs)) expect(input.default, name).toBeUndefined()
  })

  it('has no run: text with an expression', () => {
    for (const step of steps) expect(String(step.run ?? '')).not.toContain(expressionStart)
  })

  it('passes every input to a step through env, and uses no input anywhere else', () => {
    const inputsIn = (value: unknown): string[] =>
      [...JSON.stringify(value ?? {}).matchAll(/inputs\.([\w-]+)/g)].map(match => match[1] ?? '')
    const throughEnv = steps.flatMap(step => inputsIn(step.env))

    expect([...new Set(throughEnv)].toSorted()).toStrictEqual([...REQUIRED, ...OPTIONAL].toSorted())
    expect(inputsIn(action)).toHaveLength(throughEnv.length)
  })

  it('declares no output and writes none, so a token cannot leave a step', () => {
    expect(action.outputs).toBeUndefined()
    for (const step of steps) {
      expect(String(step.run ?? '')).not.toMatch(/GITHUB_(?:OUTPUT|ENV|STEP_SUMMARY)|set -x/)
    }
  })

  it('installs the Bun version that the package.json of its own repository pins', () => {
    const setup = parse(readFileSync(join(repoRoot, '.github/actions/setup/action.yaml'), 'utf8')) as ActionFile
    const setupUses = setup.runs?.steps?.find(step => step.uses?.startsWith('oven-sh/setup-bun@') === true)?.uses
    const versionFile = String(setupBun?.with?.['bun-version-file'] ?? '')
    const prefix = `${expressionStart} github.action_path }}/`

    expect(setupBun?.uses).toBe(setupUses)
    expect(versionFile.startsWith(prefix)).toBe(true)
    expect(resolve(actionDir, versionFile.slice(prefix.length))).toBe(join(repoRoot, 'package.json'))
    expect(setupBun?.with?.['bun-version']).toBeUndefined()
  })

  it('finds its repository root from its own path in both shell steps', () => {
    for (const step of [install, run]) {
      expect(step?.env?.ACTION_PATH).toBe(`${expressionStart} github.action_path }}`)
      expect(String(step?.run)).toContain('$ACTION_PATH/../../..')
    }
  })
})

describe('program-steps action: the install step', () => {
  it('installs the dispatch package in its own root, frozen, production only, with install scripts off', () => {
    const result = runWithBun(install, {STUB_BUN_VERSION: PINNED_BUN})

    expect(result.status).toBe(0)
    expect(result.trace).toStrictEqual([
      'bun --version',
      `in ${repoRoot}`,
      'bun install --frozen-lockfile --production --ignore-scripts --filter @fro-bot/dispatch',
      `in ${repoRoot}`,
    ])
  })

  it.each(['1.0.0', `${PINNED_BUN}-canary`, ''])('fails before the install on Bun "%s"', found => {
    const result = runWithBun(install, {STUB_BUN_VERSION: found})

    expect(result.status).not.toBe(0)
    expect(result.trace.filter(line => line.startsWith('bun install'))).toStrictEqual([])
    expect(result.stdout).toContain(
      `::error::program-steps: found bun@${found}, but package.json pins bun@${PINNED_BUN}`,
    )
  })
})

describe('program-steps action: the run step', () => {
  it.each(['dispatch', 'track'])(
    'starts %s in the caller workspace with its own Bun configuration, no env file and no auto-install',
    mode => {
      const result = runWithBun(run, {PROGRAM_STEPS_MODE: mode})

      expect(result.status).toBe(0)
      expect(result.trace).toStrictEqual([
        `bun --config=${repoRoot}/bunfig.toml --no-env-file --no-install ${repoRoot}/scripts/cross-repo-dispatch.ts ${mode}`,
        'in workspace',
      ])
    },
  )

  it.each(['', 'dispatch-approved', 'go'])('passes the approval label "%s", or the dispatcher default', label => {
    expect(envValue('CROSS_REPO_DISPATCH_APPROVE_LABEL', {'approve-label': label})).toBe(label || 'dispatch-approved')
  })
})
