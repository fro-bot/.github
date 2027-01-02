import {chmodSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import process from 'node:process'
import {evaluateExpressionValue} from '@fro-bot/test-kit/workflow-expression'
import {runStepWithStubs} from '@fro-bot/test-kit/workflow-step'
import {afterEach, describe, expect, it, vi} from 'vitest'
import {parse} from 'yaml'
import {FRO_BOT_POLICY} from '../packages/dispatch/fixtures/fro-bot-policy.ts'
import {readDispatchPolicy} from '../packages/dispatch/src/dispatch-policy.ts'
import {TRACKER_POLICY} from '../packages/status-truth/src/rollout-tracker-goals.ts'

interface Step {
  name?: string
  id?: string
  if?: string
  'continue-on-error'?: boolean
  uses?: string
  run?: string
  with?: Record<string, unknown>
  env?: Record<string, string>
}

interface Job {
  concurrency?: unknown
  steps: Step[]
}

const workflow = parse(
  readFileSync(new URL('../.github/workflows/cross-repo-dispatch.yaml', import.meta.url), 'utf8'),
) as {
  concurrency?: unknown
  jobs: Record<string, Job>
}

const ACTION = './.github/actions/program-steps'
const action = parse(readFileSync(new URL(`../${ACTION}/action.yaml`, import.meta.url), 'utf8')) as {
  runs: {steps: Step[]}
}

/** The environment the action gives the dispatcher when a step calls it with these inputs. */
const actionEnv = (inputs: Record<string, unknown>): Record<string, string> =>
  Object.fromEntries(
    Object.entries(action.runs.steps.find(step => step.id === 'run')?.env ?? {}).map(([name, source]) => [
      name,
      String(
        evaluateExpressionValue(source.replaceAll(/^\$\{\{|\}\}$/g, '').trim(), {inputs, github: {action_path: ''}}) ??
          '',
      ),
    ]),
  )

const HELD_MESSAGE = 'brief read failed; remove and reapply dispatch-approved to retry'

const dispatchJob = workflow.jobs.dispatch as Job
const trackJob = workflow.jobs.track as Job
const reopenJob = workflow.jobs.reopen as Job
const stepNamed = (job: Job, name: RegExp): Step => {
  const step = job.steps.find(candidate => name.test(candidate.name ?? ''))
  if (step === undefined) throw new TypeError(`no step matches ${name.source}`)
  return step
}

let directory = ''

afterEach(() => {
  vi.unstubAllEnvs()
  if (directory !== '') rmSync(directory, {recursive: true, force: true})
  directory = ''
})

/** Run a summary step's script with `jq` real, the result file as the job wrote it, and the summary file read back. */
function summaryOf(step: Step, result: unknown): string {
  directory = mkdtempSync(join(tmpdir(), 'dispatch-summary-'))
  const resultPath = join(directory, 'result.json')
  const summaryPath = join(directory, 'summary.md')
  writeFileSync(resultPath, JSON.stringify(result))
  writeFileSync(summaryPath, '')
  const run = runStepWithStubs(String(step.run ?? ''), {
    env: {CROSS_REPO_DISPATCH_RESULT_PATH: resultPath, GITHUB_STEP_SUMMARY: summaryPath},
  })
  expect(run.status).toBe(0)
  return readFileSync(summaryPath, 'utf8')
}

describe('the policy this repository passes', () => {
  const auditWorkflow = parse(readFileSync(new URL('../.github/workflows/fro-bot.yaml', import.meta.url), 'utf8')) as {
    jobs: Record<string, Job>
  }
  const steps = [
    {name: 'dispatch', env: actionEnv(stepNamed(dispatchJob, /Dispatch approved goal items/).with ?? {})},
    {name: 'track', env: actionEnv(stepNamed(trackJob, /Track dispatched goal items/).with ?? {})},
    {name: 'dispatch report', env: stepNamed(auditWorkflow.jobs['fro-bot-trace-audit'] as Job, /goal dispatches/).env},
  ]

  it.each(steps)('the $name step passes every setting, as literals', ({env}) => {
    expect(readDispatchPolicy(env ?? {})).toStrictEqual(FRO_BOT_POLICY)
  })

  it('is what the rollout tracker reads', () => {
    const {eligibleOwners, stateAuthors, receiptAuthors} = FRO_BOT_POLICY

    expect(TRACKER_POLICY).toStrictEqual({eligibleOwners, stateAuthors, receiptAuthors})
  })
})

describe('cross-repo-dispatch.yaml: the modes run through the action', () => {
  const calls = [
    {mode: 'dispatch', job: dispatchJob, summary: /Write dispatch summary/},
    {mode: 'track', job: trackJob, summary: /Write track summary/},
  ]

  it.each(calls)('the $mode job calls it by local path, on the step id $mode', ({mode, job, summary}) => {
    const step = job.steps.find(candidate => candidate.id === mode)

    expect(step?.uses).toBe(ACTION)
    expect(step?.with?.mode).toBe(mode)
    expect(step?.with?.['result-path']).toBe(stepNamed(job, summary).env?.CROSS_REPO_DISPATCH_RESULT_PATH)
    // The action installs Bun and what it runs; the job installs nothing itself.
    expect(job.steps.filter(candidate => candidate.uses === './.github/actions/setup')).toStrictEqual([])
  })

  it.each(calls)('the $mode job passes a target token for every eligible owner', ({mode, job}) => {
    const inputs = job.steps.find(step => step.id === mode)?.with ?? {}
    const tokens = JSON.parse(String(inputs['target-tokens'])) as Record<string, string>

    expect(Object.keys(tokens)).toStrictEqual(String(inputs['eligible-owners']).split(','))
  })

  it.each(calls)('the $mode job persists no git credential', ({job}) => {
    const checkouts = job.steps.filter(step => step.uses?.startsWith('actions/checkout@') === true)

    expect(checkouts).toHaveLength(1)
    expect(checkouts[0]?.with?.['persist-credentials']).toBe(false)
  })

  it('runs one at a time and keeps a waiting run, from one declaration at workflow level', () => {
    expect(workflow.concurrency).toStrictEqual({
      group: 'cross-repo-dispatch',
      'cancel-in-progress': false,
      queue: 'max',
    })
    for (const [name, job] of Object.entries(workflow.jobs)) expect(job.concurrency, name).toBeUndefined()
  })
})

describe('cross-repo-dispatch.yaml: a held dispatch is visible', () => {
  const dispatchStep = stepNamed(dispatchJob, /Dispatch approved goal items/)
  const dispatchSummary = stepNamed(dispatchJob, /Write dispatch summary/)
  const trackSummary = stepNamed(trackJob, /Write track summary/)

  it('lets the dispatch step fail the job: no continue-on-error, so a held item turns the run red', () => {
    expect(dispatchStep['continue-on-error']).toBeUndefined()
    expect(dispatchStep.uses).toBe(ACTION)
  })

  it('still writes the summary after a failed dispatch step', () => {
    expect(dispatchSummary.if).toBe('always()')
    expect(trackSummary.if).toBe('always()')
  })

  it('shows the held count and the fixed instruction in the dispatch summary when an item is held', () => {
    const summary = summaryOf(dispatchSummary, {counts: {dispatched: 0, held: 1}})

    expect(summary).toContain('| Held (brief read failed) | 1 |')
    expect(summary).toContain(HELD_MESSAGE)
  })

  it('shows a zero count and no instruction in the dispatch summary when nothing is held', () => {
    const summary = summaryOf(dispatchSummary, {counts: {dispatched: 1}})

    expect(summary).toContain('| Held (brief read failed) | 0 |')
    expect(summary).not.toContain(HELD_MESSAGE)
  })

  it('shows the held count and the same instruction in the track summary, and nothing extra otherwise', () => {
    const held = summaryOf(trackSummary, {counts: {itemsHeld: 2}})
    const none = summaryOf(trackSummary, {counts: {itemsHeld: 0}})

    expect(held).toContain('| Items held (brief read failed) | 2 |')
    expect(held).toContain(HELD_MESSAGE)
    expect(none).toContain('| Items held (brief read failed) | 0 |')
    expect(none).not.toContain(HELD_MESSAGE)
  })

  it('keeps the unavailable-result line when there is no result file', () => {
    directory = mkdtempSync(join(tmpdir(), 'dispatch-summary-'))
    const summaryPath = join(directory, 'summary.md')
    writeFileSync(summaryPath, '')

    runStepWithStubs(String(dispatchSummary.run), {
      env: {CROSS_REPO_DISPATCH_RESULT_PATH: join(directory, 'missing.json'), GITHUB_STEP_SUMMARY: summaryPath},
    })

    expect(readFileSync(summaryPath, 'utf8')).toContain('(dispatch result unavailable)')
  })
})

describe('cross-repo-dispatch.yaml: reopen clears the approval label', () => {
  const removeStep = stepNamed(reopenJob, /Remove approve label if present/)
  const removal = 'issue edit 42 --repo fro-bot/.github --remove-label dispatch-approved'

  /** One issue event, `second` seconds into the day. A label event is on `label`. */
  const issueEvent = (
    event: 'labeled' | 'unlabeled' | 'reopened',
    second: number,
    label = 'dispatch-approved',
  ): object => ({
    event,
    created_at: new Date(Date.UTC(2027, 0, 2, 0, 0, second)).toISOString(),
    ...(event === 'reopened' ? {} : {label: {name: label}}),
  })

  interface History {
    /** The issue's events, as the pages `gh api --paginate` prints one after another. */
    readonly pages?: readonly (readonly object[])[]
    readonly eventsExit?: number
  }

  /**
   * Runs the step with a `gh` that serves the events for `api`, prints `labels` for `issue view` and exits `viewExit`,
   * and logs each call.
   */
  function reopen(labels: string, viewExit: number, history: History = {}): {edits: string[]; calls: string[]} {
    directory = mkdtempSync(join(tmpdir(), 'dispatch-reopen-'))
    const callLog = join(directory, 'calls')
    const ghPath = join(directory, 'gh')
    writeFileSync(callLog, '')
    writeFileSync(
      ghPath,
      [
        '#!/bin/sh',
        'echo "$*" >> "$GH_CALL_LOG"',
        'case "$1 $2" in',
        '  "api "*) printf "%s" "$GH_EVENTS"; exit "$GH_EVENTS_EXIT" ;;',
        '  "issue view") printf "%s" "$GH_LABELS"; exit "$GH_VIEW_EXIT" ;;',
        'esac',
        'exit 0',
      ].join('\n'),
    )
    chmodSync(ghPath, 0o755)
    // The step runner puts its own stubs first on PATH; this `gh` is only found because the test's PATH is extended.
    vi.stubEnv('PATH', `${directory}:${process.env.PATH ?? ''}`)

    const run = runStepWithStubs(String(removeStep.run), {
      env: {
        ISSUE_NUMBER: '42',
        REPO: 'fro-bot/.github',
        APPROVE_LABEL: 'dispatch-approved',
        GH_LABELS: labels,
        GH_VIEW_EXIT: String(viewExit),
        GH_EVENTS: (history.pages ?? [[issueEvent('reopened', 1)]]).map(page => JSON.stringify(page)).join(''),
        GH_EVENTS_EXIT: String(history.eventsExit ?? 0),
        GH_CALL_LOG: callLog,
      },
    })
    expect(run.status).toBe(0)
    const calls = readFileSync(callLog, 'utf8').split('\n').filter(Boolean)
    return {edits: calls.filter(call => call.startsWith('issue edit ')), calls}
  }

  const APPROVED = 'bug\ndispatch-approved\n'

  it('removes the approval label when the issue carries it', () => {
    const {edits, calls} = reopen(APPROVED, 0)

    expect(edits).toEqual([removal])
    expect(calls[0]).toBe('api --paginate repos/fro-bot/.github/issues/42/events?per_page=100')
  })

  it('does nothing when the issue does not carry the label', () => {
    expect(reopen('bug\nnot-dispatch-approved\n', 0).edits).toEqual([])
  })

  it('does not remove the label when `gh issue view` prints it but fails', () => {
    expect(reopen('dispatch-approved\n', 1).edits).toEqual([])
  })

  it('keeps an approval given while the run waited, on an issue reopened without the label', () => {
    const pages = [[issueEvent('reopened', 1), issueEvent('labeled', 2)]]

    expect(reopen(APPROVED, 0, {pages}).edits).toEqual([])
  })

  it('removes a label that was on the issue before the reopen', () => {
    const pages = [[issueEvent('labeled', 1), issueEvent('reopened', 2)]]

    expect(reopen(APPROVED, 0, {pages}).edits).toEqual([removal])
  })

  it('keeps a stale label that was removed and added again after the reopen', () => {
    const pages = [
      [issueEvent('labeled', 1), issueEvent('reopened', 2), issueEvent('unlabeled', 3), issueEvent('labeled', 4)],
    ]

    expect(reopen(APPROVED, 0, {pages}).edits).toEqual([])
  })

  it('removes nothing when the label was removed after the reopen', () => {
    const pages = [[issueEvent('labeled', 1), issueEvent('reopened', 2), issueEvent('unlabeled', 3)]]

    expect(reopen(APPROVED, 0, {pages}).edits).toEqual([])
  })

  it('picks the newest event by its time across every page, not by its position', () => {
    const newestFirst = [[issueEvent('labeled', 3)], [issueEvent('reopened', 2), issueEvent('labeled', 1)]]
    const reopenedLast = [[issueEvent('reopened', 3)], [issueEvent('labeled', 1), issueEvent('labeled', 2)]]

    expect(reopen(APPROVED, 0, {pages: newestFirst}).edits).toEqual([])
    rmSync(directory, {recursive: true, force: true})
    expect(reopen(APPROVED, 0, {pages: reopenedLast}).edits).toEqual([removal])
  })

  it('does not count another label\u2019s events', () => {
    const pages = [[issueEvent('reopened', 1), issueEvent('labeled', 2, 'bug')]]

    expect(reopen(APPROVED, 0, {pages}).edits).toEqual([removal])
  })

  it('removes the label when the events cannot be read', () => {
    const pages = [[issueEvent('reopened', 1), issueEvent('labeled', 2)]]

    expect(reopen(APPROVED, 0, {pages, eventsExit: 1}).edits).toEqual([removal])
  })
})
