/**
 * Behavior of the two `run:` steps of `fro-bot-trace-audit-publish`, the only job that writes the trace handoff.
 * The text is taken from the workflow and run under real bash (`@fro-bot/test-kit/workflow-step`) with a stub `gh`
 * on PATH. The agent job writes a file and holds no write token; these steps decide whether that file is
 * accepted and where it is posted, so the cases pin what is rejected and that exactly one comment is posted.
 */

import {Buffer} from 'node:buffer'
import {chmodSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join, resolve} from 'node:path'
import process from 'node:process'
import {runStepWithStubs} from '@fro-bot/test-kit/workflow-step'
import {afterEach, describe, expect, it} from 'vitest'
import {parse} from 'yaml'

interface Step {
  id?: string
  run?: string
}

const workflow = parse(readFileSync(resolve(import.meta.dirname, '../.github/workflows/fro-bot.yaml'), 'utf8')) as {
  jobs: Record<string, {steps?: Step[]}>
}
const steps = workflow.jobs['fro-bot-trace-audit-publish']?.steps ?? []
const stepText = (id: string): string => String(steps.find(step => step.id === id)?.run ?? '')
const validateScript = stepText('validate')
const publishScript = stepText('publish')

const RUN_URL = 'https://github.com/fro-bot/.github/actions/runs/4242'
const REPOSITORY = 'fro-bot/.github'
const HEADING = 'Trace audit handoff — 2026-11-28 (UTC)'
const REPORT_NEW = 'https://github.com/fro-bot/.github/issues/4400'
const REPORT_OLD = 'https://github.com/fro-bot/.github/issues/4300'

const scratchDirs: string[] = []

afterEach(() => {
  for (const dir of scratchDirs.splice(0)) rmSync(dir, {recursive: true, force: true})
})

function scratch(): string {
  const dir = mkdtempSync(join(tmpdir(), 'trace-audit-publish-'))
  scratchDirs.push(dir)
  return dir
}

const body = (
  overrides: {heading?: string; url?: string; attempt?: string; result?: string; extra?: string} = {},
): string =>
  [
    overrides.heading ?? HEADING,
    overrides.url ?? RUN_URL,
    overrides.attempt ?? 'Attempt: 3',
    overrides.result ?? 'Result: complete',
    '### Classes',
    '- tool-permission-refused: 0 — fix home fro-bot/agent — repositories none',
    '### Other',
    'None.',
    ...(overrides.extra === undefined ? [] : [overrides.extra]),
    '',
  ].join('\n')

const JOB_KINDS = (
  JSON.parse(readFileSync(resolve(import.meta.dirname, '../trace-classes.json'), 'utf8')) as {
    context_cost: {job_kinds: string[]}
  }
).context_cost.job_kinds

/** Per-kind figures for the fixture: model calls, first call, cache hit and cost. A kind not listed has no pair Tempo shows. */
const FIGURES: Record<string, {calls: number; first: string; cache: string; cost: number}> = {
  'fro-bot': {calls: 3512, first: '63,000 / 226,000 (20)', cache: '93.1%', cost: 66.3},
  'fro-bot-observe': {calls: 428, first: '71,000 / 71,000 (1)', cache: '96.0%', cost: 10.6},
  'fro-bot-trace-audit': {calls: 96, first: '48,000 / 52,000 (4)', cache: '91.5%', cost: 0.9},
  'survey-repo': {calls: 57, first: '39,000 / 41,000 (3)', cache: '88.8%', cost: 1.1},
  // A discovered pair whose Langfuse read returned zero: the only place `0` appears.
  'fro-bot-remediate': {calls: 0, first: '-', cache: '-', cost: 0},
}
const OTHER_JOBS = {calls: 120, cache: '90.2%', cost: 1.1}

const money = (value: number): string => value.toFixed(2)

/**
 * A Context and Cost section as the trace job writes it: a row for every configured job kind, then `other jobs` and
 * `total`. Its `Status:` matches its cells: `complete` when no cell is `unknown`, `partial` when one is.
 */
function contextCost(options: {unknownFor?: string} = {}): string[] {
  const rows = JOB_KINDS.map(kind => {
    if (kind === options.unknownFor) return `| ${kind} | unknown | unknown | unknown | unknown |`
    const figures = FIGURES[kind]
    if (figures === undefined) return `| ${kind} | - | - | - | - |`
    return `| ${kind} | ${figures.calls.toLocaleString('en-US')} | ${figures.first} | ${figures.cache} | ${money(figures.cost)} |`
  })
  const known = Object.values(FIGURES)
  const calls = known.reduce((sum, figures) => sum + figures.calls, OTHER_JOBS.calls)
  const cost = known.reduce((sum, figures) => sum + figures.cost, OTHER_JOBS.cost)
  const status =
    options.unknownFor === undefined ? 'Status: complete' : 'Status: partial — the cost read for one job kind stopped'
  return [
    '### Context and Cost',
    status,
    'Window: 2026-11-27 12:00 to 2026-11-28 12:00 (UTC), public repositories only; model calls and cost cover the repository and job pairs Tempo shows with usage.',
    '| Job kind | Model calls | First call p50 / p95 (tokens, n) | Cache hit | Cost (USD) |',
    '| --- | --- | --- | --- | --- |',
    ...rows,
    `| other jobs | ${OTHER_JOBS.calls} | - | ${OTHER_JOBS.cache} | ${money(OTHER_JOBS.cost)} |`,
    `| total | ${calls.toLocaleString('en-US')} | - | 93.0% | ${money(cost)} |`,
  ]
}

/**
 * A Dispatches section as the trace job writes it: its own status line, then one row per item (goal link, item ID,
 * target, state, run link or `-`, outcome word), an `intent` row with its age. A forty-row section is the largest the
 * prompt allows.
 */
function dispatches(options: {rows?: number} = {}): string[] {
  const outcomes = [
    'answered',
    'no-run-found',
    'ambiguous',
    'no-model-call',
    'delivered',
    'credential-refused',
    'edited-not-delivered',
    'no-edit-calls',
    'unknown',
  ]
  const rows = Array.from({length: options.rows ?? 3}, (_, index) => {
    const intent = index % 4 === 3
    const run = intent ? '-' : `https://github.com/fro-bot/dashboard/actions/runs/${26_000_000_000 + index}`
    const state = intent ? 'intent (2h 5m)' : 'needs-attention'
    return `| https://github.com/fro-bot/.github/issues/${4359 + index} | item-${index + 1} | fro-bot/dashboard | ${state} | ${run} | ${outcomes[index % outcomes.length]} |`
  })
  return [
    '### Dispatches',
    'Status: complete',
    '| Goal | Item | Target | State | Run | Outcome |',
    '| --- | --- | --- | --- | --- | --- |',
    ...rows,
  ]
}

/**
 * A Quality section as the trace job writes it: its own status line, the three figures, then the lowest-scored review
 * links with their scores, or `none.`. Nothing in it is a `Result:` line.
 */
function quality(options: {status?: string; scored?: boolean} = {}): string[] {
  const scored = options.scored ?? true
  return [
    '### Quality',
    options.status ?? 'Status: complete; scores are against the current diff',
    scored ? 'Scored: 4' : 'Scored: 0',
    scored ? 'Unscored: 1' : 'Unscored: 0',
    scored ? 'Mean: 0.88' : 'Mean: -',
    ...(scored
      ? [
          'Lowest scored:',
          '- https://github.com/fro-bot/.github/pull/4401#pullrequestreview-4100000001 — 0.5',
          '- https://github.com/fro-bot/dashboard/pull/212#pullrequestreview-4100000002 — 1',
          '- https://github.com/fro-bot/.github/pull/4399#pullrequestreview-4100000003 — 1',
        ]
      : ['Lowest scored: none.']),
  ]
}

function handoffFile(content: string | Buffer): string {
  const dir = scratch()
  const file = join(dir, 'handoff.md')
  writeFileSync(file, content)
  return file
}

function validate(file: string, attempt = '3'): ReturnType<typeof runStepWithStubs> {
  return runStepWithStubs(validateScript, {env: {RUN_URL, EXPECTED_ATTEMPT: attempt, HANDOFF_FILE: file}})
}

interface PublishOptions {
  readonly list: string
  readonly listExit?: number
  readonly commentExit?: number
}

interface PublishRun extends ReturnType<typeof runStepWithStubs> {
  /** One line per `gh` call: `list` or `comment <url> <body file>`. */
  readonly calls: string[]
  /** The comment body as `gh` received it. */
  readonly posted: string | undefined
}

/** Runs the publish step with a `gh` that answers `issue list` from `list` and records `issue comment`. */
function publish(file: string, options: PublishOptions): PublishRun {
  const dir = scratch()
  const bin = join(dir, 'bin')
  mkdirSync(bin)
  const log = join(dir, 'gh.log')
  const posted = join(dir, 'posted.md')
  writeFileSync(join(dir, 'list.json'), options.list)
  writeFileSync(
    join(bin, 'gh'),
    [
      '#!/bin/sh',
      'case "$1 $2" in',
      '  "issue list")',
      `    echo list >> "${log}"`,
      `    [ "${options.listExit ?? 0}" -ne 0 ] && { echo "gh: simulated list failure" >&2; exit "${options.listExit ?? 0}"; }`,
      `    cat "${join(dir, 'list.json')}" ;;`,
      '  "issue comment")',
      `    echo "comment $3 $4 $5" >> "${log}"`,
      `    [ "${options.commentExit ?? 0}" -ne 0 ] && { echo "gh: simulated comment failure" >&2; exit "${options.commentExit ?? 0}"; }`,
      `    cp "$5" "${posted}" ;;`,
      'esac',
    ].join('\n'),
  )
  chmodSync(join(bin, 'gh'), 0o755)
  const originalPath = process.env.PATH
  process.env.PATH = `${bin}:${originalPath ?? ''}`
  try {
    const result = runStepWithStubs(publishScript, {
      env: {GH_TOKEN: 'sentinel-token-7f3a', REPOSITORY, HANDOFF_FILE: file},
    })
    let calls: string[] = []
    let postedBody: string | undefined
    try {
      calls = readFileSync(log, 'utf8').split('\n').filter(Boolean)
    } catch {
      calls = []
    }
    try {
      postedBody = readFileSync(posted, 'utf8')
    } catch {
      postedBody = undefined
    }
    return {...result, calls, posted: postedBody}
  } finally {
    process.env.PATH = originalPath
  }
}

const reports = (...entries: {url: string; title: string; createdAt: string}[]): string => JSON.stringify(entries)

describe('the validate step', () => {
  it('takes its text from the workflow, with no expression in run', () => {
    expect(validateScript).not.toBe('')
    expect(validateScript).not.toContain('$' + '{{')
  })

  it('accepts a handoff with the heading, this run URL, this attempt and one result line', () => {
    const result = validate(handoffFile(body()))

    expect(result.status).toBe(0)
    expect(result.stderr).toBe('')
  })

  it.each([
    ['Result: complete'],
    ['Result: partial — repository visibility could not be confirmed for every registry repository'],
    ['Result: failed — Tempo search returned 401'],
  ])('accepts the result line %s', result => {
    expect(validate(handoffFile(body({result}))).status).toBe(0)
  })

  it.each([['## '], ['# ']])('accepts the heading written as a Markdown heading (%s)', marker => {
    expect(validate(handoffFile(body({heading: `${marker}${HEADING}`}))).status).toBe(0)
  })

  it.each([
    ['a missing file', () => join(scratch(), 'absent.md'), 'the handoff file is missing'],
    ['an empty file', () => handoffFile(''), 'the handoff file is empty or over the size cap'],
    [
      'an oversize file',
      () => handoffFile(body({extra: 'x'.repeat(70_000)})),
      'the handoff file is empty or over the size cap',
    ],
    [
      'a NUL byte',
      () => handoffFile(Buffer.concat([Buffer.from(body()), Buffer.from([0])])),
      'the handoff file holds a NUL byte',
    ],
    [
      'a missing heading',
      () => handoffFile(body({heading: 'Daily notes'})),
      'the first line is not the trace audit heading',
    ],
    [
      'a heading without a date',
      () => handoffFile(body({heading: 'Trace audit handoff — today'})),
      'the first line is not the trace audit heading',
    ],
    [
      'a heading marker with no space',
      () => handoffFile(body({heading: `##${HEADING}`})),
      'the first line is not the trace audit heading',
    ],
    [
      'another run URL',
      () => handoffFile(body({url: 'https://github.com/fro-bot/.github/actions/runs/1'})),
      'the second line is not this run URL',
    ],
    [
      'a run URL with trailing text',
      () => handoffFile(body({url: `${RUN_URL} extra`})),
      'the second line is not this run URL',
    ],
    ['another attempt', () => handoffFile(body({attempt: 'Attempt: 2'})), 'the third line is not this attempt'],
    ['no attempt line', () => handoffFile(body({attempt: 'Result: complete'})), 'the third line is not this attempt'],
    [
      'an unknown result',
      () => handoffFile(body({result: 'Result: fine'})),
      'the fourth line is not an allowed result line',
    ],
    [
      'a partial result with no reason',
      () => handoffFile(body({result: 'Result: partial'})),
      'the fourth line is not an allowed result line',
    ],
    [
      'a second result line',
      () => handoffFile(body({extra: 'Result: complete'})),
      'the file does not hold exactly one result line',
    ],
  ])('rejects %s with a fixed error and no echo of the file', (_name, make, message) => {
    const result = validate(make())

    expect(result.status).toBe(1)
    expect(result.stderr).toBe(`::error::trace-audit-publish: ${message}\n`)
    expect(result.stdout).toBe('')
  })

  it('accepts a handoff with a full Context and Cost section under the size cap', () => {
    const file = handoffFile(body({extra: contextCost().join('\n')}))
    const result = validate(file)

    expect(Buffer.byteLength(readFileSync(file))).toBeLessThan(60_000)
    expect(result.status).toBe(0)
    expect(result.stderr).toBe('')
  })

  it('builds a section that is contract-valid: every job kind, other jobs and total, and a status that fits its cells', () => {
    const lines = contextCost()
    const rowLabels = lines
      .filter(line => line.startsWith('| ') && !line.startsWith('| Job kind') && !line.startsWith('| ---'))
      .map(line => line.split(' | ')[0]?.slice(2))

    expect(rowLabels).toStrictEqual([...JOB_KINDS, 'other jobs', 'total'])
    expect(lines.join('\n')).not.toContain('unknown')
    expect(lines[1]).toBe('Status: complete')
    // A kind with no pair Tempo shows prints dashes, and 0 appears only for a discovered pair whose Langfuse read was zero.
    expect(lines).toContain('| fro-bot-scheduled | - | - | - | - |')
    expect(lines).toContain('| fro-bot-remediate | 0 | - | - | 0.00 |')
    expect(lines[2]).toContain('model calls and cost cover the repository and job pairs Tempo shows with usage.')
    const partial = contextCost({unknownFor: 'survey-repo'})
    expect(partial.join('\n')).toContain('unknown')
    expect(partial[1]).toMatch(/^Status: partial — .+/)
  })

  it('rejects a second result line inside the Context and Cost table', () => {
    const lines = contextCost()
    lines.splice(lines.findIndex(line => line.startsWith('| fro-bot |')) + 1, 0, 'Result: complete')
    const result = validate(handoffFile(body({extra: lines.join('\n')})))

    expect(result.status).toBe(1)
    expect(result.stderr).toBe('::error::trace-audit-publish: the file does not hold exactly one result line\n')
    expect(result.stdout).toBe('')
  })

  it('accepts a handoff with Classes, Context and Cost and Dispatches under the size cap', () => {
    const file = handoffFile(body({extra: [...contextCost(), ...dispatches({rows: 40})].join('\n')}))
    const result = validate(file)

    expect(Buffer.byteLength(readFileSync(file))).toBeLessThan(60_000)
    expect(result.status).toBe(0)
    expect(result.stderr).toBe('')
  })

  it('builds a Dispatches fixture the prompt describes: its own status line first, the six columns, an intent row with its age', () => {
    const lines = dispatches({rows: 4})

    expect(lines.slice(0, 2)).toStrictEqual(['### Dispatches', 'Status: complete'])
    expect(lines[2]).toBe('| Goal | Item | Target | State | Run | Outcome |')
    expect(lines.at(-1)).toContain('| intent (2h 5m) | - |')
    expect(lines.some(line => line.startsWith('Result:'))).toBe(false)
  })

  it('rejects a Result line inside the Dispatches section', () => {
    const lines = dispatches()
    lines.splice(4, 0, 'Result: complete')
    const result = validate(handoffFile(body({extra: [...contextCost(), ...lines].join('\n')})))

    expect(result.status).toBe(1)
    expect(result.stderr).toBe('::error::trace-audit-publish: the file does not hold exactly one result line\n')
    expect(result.stdout).toBe('')
  })

  it('does not take the Dispatches status line for a result line', () => {
    const lines = dispatches()
    lines[1] = 'Status: partial — a run had not completed'

    expect(validate(handoffFile(body({extra: [...contextCost(), ...lines].join('\n')}))).status).toBe(0)
  })

  it('builds a Quality fixture the prompt describes: its own status line first, three figures, then up to three lowest links', () => {
    const lines = quality()

    expect(lines.slice(0, 5)).toStrictEqual([
      '### Quality',
      'Status: complete; scores are against the current diff',
      'Scored: 4',
      'Unscored: 1',
      'Mean: 0.88',
    ])
    expect(lines.filter(line => line.startsWith('- https://github.com/'))).toHaveLength(3)
    expect(lines.every(line => !line.startsWith('Result:'))).toBe(true)
    expect(quality({scored: false}).slice(2)).toStrictEqual([
      'Scored: 0',
      'Unscored: 0',
      'Mean: -',
      'Lowest scored: none.',
    ])
  })

  it('accepts a handoff with all four sections under the size cap', () => {
    const file = handoffFile(body({extra: [...contextCost(), ...dispatches({rows: 40}), ...quality()].join('\n')}))
    const result = validate(file)

    expect(Buffer.byteLength(readFileSync(file))).toBeLessThan(60_000)
    expect(result.status).toBe(0)
    expect(result.stderr).toBe('')
  })

  it('rejects a Result line inside the Quality section', () => {
    const lines = quality()
    lines.splice(3, 0, 'Result: complete')
    const result = validate(handoffFile(body({extra: [...contextCost(), ...dispatches(), ...lines].join('\n')})))

    expect(result.status).toBe(1)
    expect(result.stderr).toBe('::error::trace-audit-publish: the file does not hold exactly one result line\n')
    expect(result.stdout).toBe('')
  })

  it('does not take the Quality status line for a result line', () => {
    const extra = [
      ...contextCost(),
      ...dispatches(),
      ...quality({status: 'Status: partial — a review was cut off; scores are against the current diff'}),
    ].join('\n')

    expect(validate(handoffFile(body({extra}))).status).toBe(0)
  })

  it('does not take the section status line for a result line', () => {
    const extra = contextCost({unknownFor: 'survey-repo'}).join('\n')

    expect(validate(handoffFile(body({extra}))).status).toBe(0)
  })

  it('rejects a handoff whose attempt is not the trace job attempt, and never prints the file', () => {
    const result = validate(handoffFile(body({attempt: 'Attempt: 3', extra: 'SECRET-LOOKING-TEXT'})), '4')

    expect(result.status).toBe(1)
    expect(result.stderr).toBe('::error::trace-audit-publish: the third line is not this attempt\n')
    expect(result.stderr + result.stdout).not.toContain('SECRET-LOOKING-TEXT')
  })
})

describe('the publish step', () => {
  it('takes its text from the workflow, with no expression in run', () => {
    expect(publishScript).not.toBe('')
    expect(publishScript).not.toContain('$' + '{{')
  })

  it('posts the file once, on the newest open Daily Fro Bot Report issue, and says it posted', () => {
    const file = handoffFile(body())
    const result = publish(file, {
      list: reports(
        {url: REPORT_OLD, title: 'Daily Fro Bot Report — 2026-11-27 (UTC)', createdAt: '2026-11-27T00:10:00Z'},
        {url: REPORT_NEW, title: 'Daily Fro Bot Report — 2026-11-28 (UTC)', createdAt: '2026-11-28T00:10:00Z'},
        {
          url: 'https://github.com/fro-bot/.github/issues/4500',
          title: 'Something else',
          createdAt: '2026-11-29T00:00:00Z',
        },
      ),
    })

    expect(result.status).toBe(0)
    expect(result.calls).toStrictEqual(['list', `comment ${REPORT_NEW} --body-file ${file}`])
    expect(result.posted).toBe(body())
    expect(result.outputs).toStrictEqual({posted: 'true'})
  })

  it('posts a handoff with a Context and Cost section unchanged', () => {
    const content = body({extra: contextCost().join('\n')})
    const result = publish(handoffFile(content), {
      list: reports({
        url: REPORT_NEW,
        title: 'Daily Fro Bot Report — 2026-11-28 (UTC)',
        createdAt: '2026-11-28T00:10:00Z',
      }),
    })

    expect(result.status).toBe(0)
    expect(result.posted).toBe(content)
    expect(result.outputs).toStrictEqual({posted: 'true'})
  })

  it('posts a handoff with Context and Cost and Dispatches sections unchanged', () => {
    const content = body({extra: [...contextCost(), ...dispatches()].join('\n')})
    const result = publish(handoffFile(content), {
      list: reports({
        url: REPORT_NEW,
        title: 'Daily Fro Bot Report — 2026-11-28 (UTC)',
        createdAt: '2026-11-28T00:10:00Z',
      }),
    })

    expect(result.status).toBe(0)
    expect(result.posted).toBe(content)
    expect(result.outputs).toStrictEqual({posted: 'true'})
  })

  it('posts a handoff with all four sections unchanged', () => {
    const content = body({extra: [...contextCost(), ...dispatches(), ...quality()].join('\n')})
    const result = publish(handoffFile(content), {
      list: reports({
        url: REPORT_NEW,
        title: 'Daily Fro Bot Report — 2026-11-28 (UTC)',
        createdAt: '2026-11-28T00:10:00Z',
      }),
    })

    expect(result.status).toBe(0)
    expect(result.posted).toBe(content)
    expect(result.outputs).toStrictEqual({posted: 'true'})
  })

  it('posts nothing, says so and succeeds when no daily report is open', () => {
    const result = publish(handoffFile(body()), {
      list: reports({
        url: 'https://github.com/fro-bot/.github/issues/4500',
        title: 'Something else',
        createdAt: '2026-11-29T00:00:00Z',
      }),
    })

    expect(result.status).toBe(0)
    expect(result.calls).toStrictEqual(['list'])
    expect(result.stdout).toBe('No open Daily Fro Bot Report issue; nothing posted.\n')
    expect(result.outputs).toStrictEqual({posted: 'false'})
  })

  it('posts nothing on an empty list', () => {
    const result = publish(handoffFile(body()), {list: '[]'})

    expect(result.status).toBe(0)
    expect(result.calls).toStrictEqual(['list'])
    expect(result.outputs).toStrictEqual({posted: 'false'})
  })

  it('fails with a fixed message, and posts nothing, when the report lookup fails', () => {
    const result = publish(handoffFile(body()), {list: '[]', listExit: 1})

    expect(result.status).toBe(1)
    expect(result.stderr).toBe('::error::trace-audit-publish: the open report lookup failed\n')
    expect(result.calls).toStrictEqual(['list'])
    expect(result.outputs).toStrictEqual({})
  })

  it('fails with a fixed message when the lookup returns data that is not a report list', () => {
    const result = publish(handoffFile(body()), {list: 'not json'})

    expect(result.status).toBe(1)
    expect(result.stderr).toBe('::error::trace-audit-publish: the open report lookup returned unreadable data\n')
    expect(result.calls).toStrictEqual(['list'])
  })

  it('refuses a report URL that is not an issue of this repository, and posts nothing', () => {
    const result = publish(handoffFile(body()), {
      list: reports({
        url: 'https://github.com/other/repo/issues/9',
        title: 'Daily Fro Bot Report — 2026-11-28 (UTC)',
        createdAt: '2026-11-28T00:10:00Z',
      }),
    })

    expect(result.status).toBe(1)
    expect(result.stderr).toBe('::error::trace-audit-publish: the report URL is not an issue of this repository\n')
    expect(result.calls).toStrictEqual(['list'])
  })

  it('fails with a fixed message, and no posted output, when the comment cannot be posted', () => {
    const result = publish(handoffFile(body()), {
      list: reports({
        url: REPORT_NEW,
        title: 'Daily Fro Bot Report — 2026-11-28 (UTC)',
        createdAt: '2026-11-28T00:10:00Z',
      }),
      commentExit: 1,
    })

    expect(result.status).toBe(1)
    expect(result.stderr).toBe('::error::trace-audit-publish: posting the handoff comment failed\n')
    expect(result.outputs).toStrictEqual({})
  })

  it('never prints the token', () => {
    const result = publish(handoffFile(body()), {list: '[]'})

    expect(result.stdout + result.stderr).not.toContain('sentinel-token-7f3a')
  })
})
