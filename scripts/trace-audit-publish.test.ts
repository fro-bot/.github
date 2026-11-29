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

/** A Context and Cost section as the trace job writes it, one row per job kind and the two fixed rows. */
const CONTEXT_COST = [
  '### Context and Cost',
  'Status: complete',
  'Window: 2026-11-27 12:00 to 2026-11-28 12:00 (UTC), public repositories only.',
  '| Job kind | Model calls | First call p50 / p95 (tokens, n) | Cache hit | Cost (USD) |',
  '| --- | --- | --- | --- | --- |',
  '| fro-bot | 3,512 | 63,000 / 226,000 (20) | 93.1% | 66.30 |',
  '| fro-bot-observe | 428 | 71,000 / 71,000 (1) | 96.0% | 10.60 |',
  '| fro-bot-trace-audit | 0 | - | - | - |',
  '| survey-repo | 57 | unknown | - | unknown |',
  '| other jobs | 120 | - | 90.2% | 1.10 |',
  '| total | 4,117 | - | 93.0% | 78.00 |',
]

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
    const file = handoffFile(body({extra: CONTEXT_COST.join('\n')}))
    const result = validate(file)

    expect(Buffer.byteLength(readFileSync(file))).toBeLessThan(60_000)
    expect(result.status).toBe(0)
    expect(result.stderr).toBe('')
  })

  it('rejects a second result line inside the Context and Cost table', () => {
    const lines = [...CONTEXT_COST]
    lines.splice(6, 0, 'Result: complete')
    const result = validate(handoffFile(body({extra: lines.join('\n')})))

    expect(result.status).toBe(1)
    expect(result.stderr).toBe('::error::trace-audit-publish: the file does not hold exactly one result line\n')
    expect(result.stdout).toBe('')
  })

  it('does not take the section status line for a result line', () => {
    const lines = CONTEXT_COST.map(line => (line === 'Status: complete' ? 'Status: partial — cost read stopped' : line))

    expect(validate(handoffFile(body({extra: lines.join('\n')}))).status).toBe(0)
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
