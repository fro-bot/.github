/**
 * Delivery contract for a code-change request in a comment on a pull request (fro-bot/.github#4184, #4199).
 *
 * The `fro-bot` job runs on `issue_comment` with no persisted credential. The agent action can deliver a commit
 * to the PR branch only through its brokered push, and that push is bypassed unless the step is given
 * `trusted-head-sha`: the head SHA of a same-repository pull request, captured before the agent runs. The action
 * diffs the workspace against that SHA, so the job must also check that exact commit out. This suite pins the
 * pre-checkout resolution (same-repository only, env-only), the checkout ref, the wiring into the agent step and
 * that a fork PR never resolves, so fork code is never checked out.
 */

import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {evaluateExpression, evaluateExpressionValue} from '@fro-bot/test-kit/workflow-expression'
import {runStepWithStubs} from '@fro-bot/test-kit/workflow-step'
import {describe, expect, it} from 'vitest'
import {parse} from 'yaml'

interface Step {
  id?: string
  name?: string
  if?: string
  uses?: string
  run?: string
  env?: Record<string, unknown>
  with?: Record<string, unknown>
}

interface WorkflowDocument {
  env: Record<string, string>
  jobs: Record<
    string,
    {permissions?: Record<string, string>; outputs?: Record<string, string>; steps?: Step[]} | undefined
  >
}

function assertWorkflow(value: unknown): asserts value is WorkflowDocument {
  const doc = value as Partial<WorkflowDocument> | null
  if (typeof doc?.env !== 'object' || doc.env === null || typeof doc.jobs !== 'object' || doc.jobs === null) {
    throw new TypeError('fro-bot.yaml does not have the expected shape: missing env block or jobs')
  }
}

const workflowPath = resolve(import.meta.dirname, '../.github/workflows/fro-bot.yaml')
const parsed: unknown = parse(readFileSync(workflowPath, 'utf8'))
assertWorkflow(parsed)
const workflow = parsed

const job = workflow.jobs['fro-bot']
const steps = job?.steps ?? []
const prehead = steps.find(step => step.id === 'prehead')
const checkoutIndex = steps.findIndex(step => step.uses?.startsWith('actions/checkout@') === true)
const checkout = steps[checkoutIndex]
const agent = steps.find(step => step.id === 'fro-bot-agent')
const syncWiki = steps.find(step => step.id === 'sync-wiki')

const expressionStart = '$' + '{{'
const expressionOf = (value: unknown): string => {
  const match = /^\$\{\{([\s\S]*)\}\}$/.exec(String(value ?? '').trim())
  if (match?.[1] === undefined) throw new TypeError(`not a single expression: ${String(value)}`)
  return match[1].trim()
}

const repository = 'fro-bot/.github'
const headSha = 'a'.repeat(40)
const pullRequestIssue = {number: 7, pull_request: {url: `https://api.github.com/repos/${repository}/pulls/7`}}
const plainIssue = {number: 8}

/** A run of the workflow: what the event is, plus what GitHub's pulls API would say about the PR it names. */
interface Trigger {
  eventName: string
  issue?: Record<string, unknown>
  pull?: unknown
}

const sameRepoPull = {head: {sha: headSha, repo: {full_name: repository}}}
const forkPull = {head: {sha: 'b'.repeat(40), repo: {full_name: 'someone-else/.github'}}}

const triggers: [name: string, trigger: Trigger][] = [
  ['a pull_request event', {eventName: 'pull_request'}],
  ['an issues event', {eventName: 'issues', issue: plainIssue}],
  // The event name decides, not the issue shape: an issues event never resolves a head.
  ['an issues event whose payload has a pull_request key', {eventName: 'issues', issue: pullRequestIssue}],
  ['a comment on a plain issue', {eventName: 'issue_comment', issue: plainIssue}],
  ['a pull request review comment', {eventName: 'pull_request_review_comment'}],
  ['a discussion comment', {eventName: 'discussion_comment'}],
  ['a schedule', {eventName: 'schedule'}],
  ['a workflow_dispatch', {eventName: 'workflow_dispatch'}],
]

const contextFor = ({eventName, issue}: Trigger, sha?: string): unknown => ({
  github: {event_name: eventName, repository, event: {issue}},
  steps: {prehead: {outputs: {sha: sha ?? ''}}},
})

/** Run the job's resolve step the way Actions would: skipped when its `if` is false, else its script against a fake pulls API. */
function resolveHead(trigger: Trigger): {ran: boolean; sha: string; trace: string[]} {
  if (prehead === undefined) throw new TypeError('the fro-bot job has no prehead step')
  const condition = prehead.if === undefined ? true : evaluateExpression(prehead.if, contextFor(trigger))
  if (!condition) return {ran: false, sha: '', trace: []}
  const script = [
    'gh() { echo "gh $*" >> "$STUB_TRACE"; printf \'%s\' "$PULL_FIXTURE"; }',
    String(prehead.run ?? ''),
  ].join('\n')
  const run = runStepWithStubs(script, {
    env: {
      GH_TOKEN: 'token',
      REPO: repository,
      PR_NUMBER: String(trigger.issue?.number ?? ''),
      PULL_FIXTURE: JSON.stringify(trigger.pull ?? {}),
    },
  })
  expect(run.status, run.stderr).toBe(0)
  return {ran: true, sha: run.outputs.sha ?? '', trace: run.trace}
}

describe('fro-bot.yaml fro-bot job: the same-repository PR head is resolved before checkout', () => {
  it('resolves the head in a step that runs before the checkout', () => {
    expect(prehead?.name).toBe('Resolve same-repo PR head')
    expect(checkoutIndex).toBeGreaterThanOrEqual(0)
    expect(steps.indexOf(prehead as Step)).toBeGreaterThanOrEqual(0)
    expect(steps.indexOf(prehead as Step)).toBeLessThan(checkoutIndex)
  })

  it('reads its inputs from env only: no expression is interpolated into the script', () => {
    expect(prehead?.run).toBeDefined()
    expect(prehead?.run).not.toContain(expressionStart)
    expect(prehead?.env).toStrictEqual({
      GH_TOKEN: `${expressionStart} github.token }}`,
      REPO: `${expressionStart} github.repository }}`,
      PR_NUMBER: `${expressionStart} github.event.issue.number }}`,
    })
  })

  it('reads with the workflow token, which the job grants pull-requests: read and nothing more than that', () => {
    expect(prehead?.env?.GH_TOKEN).toBe(`${expressionStart} github.token }}`)
    expect(job?.permissions).toStrictEqual({contents: 'read', 'pull-requests': 'read'})
  })

  it.each(triggers)('is skipped for %s', (_name, trigger) => {
    expect(resolveHead(trigger)).toStrictEqual({ran: false, sha: '', trace: []})
  })

  it('runs for an issue_comment on a pull request and reads that pull request', () => {
    const resolved = resolveHead({eventName: 'issue_comment', issue: pullRequestIssue, pull: sameRepoPull})

    expect(resolved.ran).toBe(true)
    expect(resolved.trace).toStrictEqual([`gh api repos/${repository}/pulls/7`])
  })

  it('outputs the head SHA of a same-repository pull request', () => {
    expect(resolveHead({eventName: 'issue_comment', issue: pullRequestIssue, pull: sameRepoPull}).sha).toBe(headSha)
  })

  it('outputs nothing for a fork pull request', () => {
    expect(resolveHead({eventName: 'issue_comment', issue: pullRequestIssue, pull: forkPull}).sha).toBe('')
  })

  it('outputs nothing for a fork whose repository was deleted', () => {
    const pull = {head: {sha: headSha, repo: null}}

    expect(resolveHead({eventName: 'issue_comment', issue: pullRequestIssue, pull}).sha).toBe('')
  })

  it('outputs nothing when the repository name only starts like this one', () => {
    const pull = {head: {sha: headSha, repo: {full_name: `${repository}-fork`}}}

    expect(resolveHead({eventName: 'issue_comment', issue: pullRequestIssue, pull}).sha).toBe('')
  })

  it.each([
    ['an empty SHA', ''],
    ['a short SHA', 'abc123'],
    ['a ref name', 'refs/heads/main'],
    ['a SHA with a suffix', `${headSha}x`],
  ])('outputs nothing for %s', (_name, sha) => {
    const pull = {head: {sha, repo: {full_name: repository}}}

    expect(resolveHead({eventName: 'issue_comment', issue: pullRequestIssue, pull}).sha).toBe('')
  })

  it('fails the step when the pulls API read fails, so a comment run never goes on without the anchor it was promised', () => {
    const run = runStepWithStubs(['gh() { return 1; }', String(prehead?.run ?? '')].join('\n'), {
      env: {GH_TOKEN: 'token', REPO: repository, PR_NUMBER: '7'},
    })

    expect(run.status).not.toBe(0)
    expect(run.outputs.sha).toBeUndefined()
  })

  it.each([
    ['a non-numeric number', 'seven'],
    ['a number with a suffix', '7; id'],
    ['zero', '0'],
  ])('reads nothing for %s', (_name, number) => {
    const run = runStepWithStubs(['gh() { echo "gh $*" >> "$STUB_TRACE"; }', String(prehead?.run ?? '')].join('\n'), {
      env: {GH_TOKEN: 'token', REPO: repository, PR_NUMBER: number},
    })

    expect(run.trace).toStrictEqual([])
    expect(run.outputs.sha ?? '').toBe('')
  })
})

describe('fro-bot.yaml fro-bot job: the checkout and the agent share one anchor', () => {
  const anchor = '$' + '{{ steps.prehead.outputs.sha }}'

  it('checks out the resolved head, with the same token and no persisted credentials as before', () => {
    expect(checkout?.with?.ref).toBe(anchor)
    expect(checkout?.with?.token).toBe(`${expressionStart} secrets.FRO_BOT_PAT }}`)
    expect(checkout?.with?.['persist-credentials']).toBe(false)
    expect(checkout?.with?.['fetch-depth']).toBe(0)
  })

  it('hands the agent the same value as trusted-head-sha', () => {
    expect(agent?.uses).toMatch(/^fro-bot\/agent@/)
    expect(agent?.with?.['trusted-head-sha']).toBe(anchor)
  })

  it('checks out the PR head for a same-repository pull request comment', () => {
    const trigger = {eventName: 'issue_comment', issue: pullRequestIssue, pull: sameRepoPull}
    const {sha} = resolveHead(trigger)

    expect(evaluateExpressionValue(expressionOf(checkout?.with?.ref), contextFor(trigger, sha))).toBe(headSha)
    expect(evaluateExpressionValue(expressionOf(agent?.with?.['trusted-head-sha']), contextFor(trigger, sha))).toBe(
      headSha,
    )
  })

  it('checks out the default ref and passes no anchor for a fork pull request comment', () => {
    const trigger = {eventName: 'issue_comment', issue: pullRequestIssue, pull: forkPull}
    const {sha} = resolveHead(trigger)

    expect(evaluateExpressionValue(expressionOf(checkout?.with?.ref), contextFor(trigger, sha)) ?? '').toBe('')
    expect(
      evaluateExpressionValue(expressionOf(agent?.with?.['trusted-head-sha']), contextFor(trigger, sha)) ?? '',
    ).toBe('')
  })

  it.each(triggers)('checks out the same ref as before and passes no anchor for %s', (_name, trigger) => {
    const {sha} = resolveHead(trigger)

    // An empty `ref` is the input's default: the event's own ref, which is what the job checked out before.
    expect(evaluateExpressionValue(expressionOf(checkout?.with?.ref), contextFor(trigger, sha)) ?? '').toBe('')
    expect(
      evaluateExpressionValue(expressionOf(agent?.with?.['trusted-head-sha']), contextFor(trigger, sha)) ?? '',
    ).toBe('')
  })
})

describe('fro-bot.yaml fro-bot job: the wiki snapshot stays out of a brokered push', () => {
  // The action diffs the whole workspace against the trusted head and fails the run when any changed path is
  // outside its allowlist. The wiki restored from `data` differs from the PR head, so on a run that holds an
  // anchor it must not be restored.
  const condition = String(syncWiki?.if ?? 'true')

  it('syncs the wiki from data when there is no anchor', () => {
    expect(evaluateExpression(condition, contextFor({eventName: 'schedule'}))).toBe(true)
  })

  it('does not sync the wiki when the run holds an anchor', () => {
    expect(evaluateExpression(condition, contextFor({eventName: 'issue_comment'}, headSha))).toBe(false)
  })
})

describe('fro-bot.yaml: the delivery workaround is gone', () => {
  it('has no PR comment delivery note in the workflow env', () => {
    expect(Object.keys(workflow.env)).not.toContain('PR_COMMENT_DELIVERY_NOTE')
  })

  it('renders no delivery note into the agent step', () => {
    expect(Object.keys(agent?.env ?? {})).not.toContain('DELIVERY_NOTE')
    expect(String(agent?.with?.prompt ?? '')).not.toContain('DELIVERY_NOTE')
    expect(readFileSync(workflowPath, 'utf8')).not.toContain('PULL REQUEST COMMENT DELIVERY')
  })
})

describe('fro-bot.yaml fro-bot job: what a pull request comment push may carry', () => {
  // The action rejects, for every run, an extra path that is or contains one of its protected surfaces
  // (fro-bot/agent@fd03a14 src/shared/brokered-push-paths.ts, BROKERED_PUSH_PROTECTED_SURFACES): `scripts` is
  // one, so listing it fails input parsing before the agent starts. A prefix matches the path itself or a path
  // below it at a segment boundary, so a root file name is an exact match and `x.json.bak` is not.
  const protectedSurfaces = [
    '.github',
    'scripts',
    'deploy/scripts',
    '.git',
    'package.json',
    'bun.lock',
    'package-lock.json',
    'npm-shrinkwrap.json',
    'pnpm-lock.yaml',
    'yarn.lock',
    'bun.lockb',
    'Dockerfile',
    '.npmrc',
    '.gitmodules',
    'action.yml',
    'action.yaml',
  ]
  const extraPaths = String(agent?.with?.['brokered-push-extra-paths'] ?? '')
    .split(',')
    .map(entry => entry.trim())
    .filter(entry => entry !== '')

  it('opts the agent skills and the program and trace config files into the push', () => {
    expect(agent?.with?.['brokered-push-extra-paths']).toBe(
      '.agents,program-trackers.json,program-domains.json,trace-classes.json',
    )
  })

  it.each(extraPaths)('lists %s without overlapping a surface the action protects', entry => {
    const overlaps = protectedSurfaces.filter(
      surface => surface === entry || surface.startsWith(`${entry}/`) || entry.startsWith(`${surface}/`),
    )

    expect(overlaps).toStrictEqual([])
  })
})

describe('fro-bot.yaml fro-bot job: the run notes', () => {
  const pushNote = [
    "This run can push to this pull request's branch.",
    'Do not create, edit or delete anything under `knowledge/` in this run: a push that includes it fails.',
    'Put any learning for the wiki in your reply instead.',
  ].join(' ')
  const noPushNote = [
    "This run cannot push to this pull request's branch.",
    'If the comment asks for a code or file change, your reply must say plainly that no change was pushed,',
    'give the change as a description or patch when that is practical,',
    'and say that running the Fro Bot workflow by workflow_dispatch with a prompt that describes it delivers it',
    'through a new branch and pull request.',
    'Never say the change is done, pushed or delivered.',
    'Do not dispatch the workflow yourself.',
    'A review, analysis or answer needs no change to this branch.',
  ].join(' ')
  const reference = (name: string): string => '$' + `{{ env.${name} }}`
  const flat = (text: string): string => text.replaceAll(/\s+/g, ' ').trim()

  /** One note as the agent step's env resolves it for one run. */
  function renderedNote(name: 'PUSH_NOTE' | 'NO_PUSH_NOTE', trigger: Trigger): string {
    const {sha} = resolveHead(trigger)
    const value = evaluateExpressionValue(expressionOf(agent?.env?.[name]), {
      ...(contextFor(trigger, sha) as object),
      env: workflow.env,
    })
    return flat(String(value ?? ''))
  }
  const both = (trigger: Trigger): [string, string] => [
    renderedNote('PUSH_NOTE', trigger),
    renderedNote('NO_PUSH_NOTE', trigger),
  ]

  it.each(['PUSH_NOTE', 'NO_PUSH_NOTE'])('embeds %s in the prompt, not the system prompt', name => {
    expect(String(agent?.with?.prompt ?? '')).toContain(reference(name))
    expect(String(agent?.with?.['system-prompt-append'] ?? '')).not.toContain(name)
  })

  it('tells a same-repository pull request comment run that it can push, and to leave knowledge/ alone, and nothing else', () => {
    expect(both({eventName: 'issue_comment', issue: pullRequestIssue, pull: sameRepoPull})).toStrictEqual([
      pushNote,
      '',
    ])
  })

  it('tells a fork pull request comment run that it cannot push, and nothing else', () => {
    expect(both({eventName: 'issue_comment', issue: pullRequestIssue, pull: forkPull})).toStrictEqual(['', noPushNote])
  })

  it('tells a pull request comment run whose head cannot be resolved that it cannot push', () => {
    const unresolvable = {head: {sha: 'abc', repo: {full_name: repository}}}

    expect(both({eventName: 'issue_comment', issue: pullRequestIssue, pull: unresolvable})).toStrictEqual([
      '',
      noPushNote,
    ])
  })

  it.each(triggers)('renders neither note for %s', (_name, trigger) => {
    expect(both(trigger)).toStrictEqual(['', ''])
  })
})

describe('fro-bot.yaml fro-bot job: an anchored run hands off no wiki change', () => {
  // The restored wiki is skipped on an anchored run, so the handoff would carry no base SHA and the trusted
  // ingest would reject it (packages/wiki-write-core/src/wiki-ingest.ts). Every step that feeds `wiki-changed`
  // or the artifact is gated on the same no-anchor condition, so the ingest job is skipped instead.
  const detect = steps.find(step => step.id === 'wiki-changes')
  const build = steps.find(step => step.id === 'wiki-handoff-build')
  const upload = steps.find(step => step.name === 'Upload wiki handoff artifact')
  const ingest = workflow.jobs['fro-bot-wiki-ingest'] as {if?: string} | undefined

  /** The evaluator has no status functions; in these runs the agent step has succeeded, so each is true (the evaluator reads `1` as truthy). */
  const withStatus = (condition: string | undefined): string =>
    String(condition ?? '1')
      .replaceAll('always()', '1')
      .replaceAll('!cancelled()', '1')
      .replaceAll('success()', '1')
      .replaceAll(/\s+/g, ' ')

  /** Whether each step runs, and what the job exposes, for a run whose agent step changed a tracked wiki file. */
  function wikiHandoff(trigger: Trigger, anchored: boolean) {
    const sha = anchored ? headSha : ''
    const context = (changed: string, buildChanged = ''): unknown => ({
      ...(contextFor(trigger, sha) as object),
      steps: {
        prehead: {outputs: {sha}},
        'wiki-changes': {outputs: {changed}},
        'wiki-handoff-build': {outcome: buildChanged === '' ? 'skipped' : 'success', outputs: {changed: buildChanged}},
      },
    })
    const detectRuns = evaluateExpression(withStatus(detect?.if), context(''))
    // What the detect step would output when it runs and the agent changed the wiki.
    const changed = detectRuns ? 'true' : ''
    const buildRuns = evaluateExpression(withStatus(build?.if), context(changed))
    const uploadRuns = evaluateExpression(withStatus(upload?.if), context(changed, buildRuns ? 'true' : ''))
    const jobOutput = evaluateExpressionValue(expressionOf(job?.outputs?.['wiki-changed']), context(changed))
    const ingestRuns = evaluateExpression(String(ingest?.if), {
      needs: {'fro-bot': {outputs: {'wiki-changed': jobOutput ?? ''}}},
    })
    return {detectRuns, buildRuns, uploadRuns, ingestRuns}
  }

  const commentEvents = ['issue_comment', 'pull_request_review_comment', 'discussion_comment', 'issues', 'pull_request']

  it('skips detection, the handoff build and upload, and the ingest job for an anchored pull request comment', () => {
    const trigger = {eventName: 'issue_comment', issue: pullRequestIssue, pull: sameRepoPull}

    expect(wikiHandoff(trigger, true)).toStrictEqual({
      detectRuns: false,
      buildRuns: false,
      uploadRuns: false,
      ingestRuns: false,
    })
  })

  it('does not build a handoff on an anchored run even if the detect step reported a change', () => {
    const context = {
      github: {event_name: 'issue_comment'},
      steps: {prehead: {outputs: {sha: headSha}}, 'wiki-changes': {outputs: {changed: 'true'}}},
    }

    expect(evaluateExpression(withStatus(build?.if), context)).toBe(false)
  })

  it.each(commentEvents)('still detects, builds, uploads and ingests a wiki change on %s with no anchor', eventName => {
    expect(wikiHandoff({eventName}, false)).toStrictEqual({
      detectRuns: true,
      buildRuns: true,
      uploadRuns: true,
      ingestRuns: true,
    })
  })

  it.each(['schedule', 'workflow_dispatch'])('does not build a handoff for %s, as before', eventName => {
    expect(wikiHandoff({eventName}, false)).toMatchObject({detectRuns: true, buildRuns: false})
  })
})
