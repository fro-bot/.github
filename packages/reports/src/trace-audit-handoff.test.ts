import {Buffer} from 'node:buffer'
import {describe, expect, it} from 'vitest'
import {
  MAX_HANDOFF_BYTES,
  MAX_REPOSITORIES,
  parseTraceClasses,
  validateHandoff,
  validateHandoffGrammar,
  type HandoffContext,
  type Rejection,
} from './trace-audit-handoff.ts'

const RUN_URL = 'https://github.com/fro-bot/.github/actions/runs/4242'
const NOTE = 'completeness not reported by the store'
const HEADING = 'Trace audit handoff — 2026-11-28 (UTC)'
const CLASSES = [
  {key: 'alpha-class', fixHome: 'fro-bot/agent'},
  {key: 'beta-class', fixHome: 'unknown'},
] as const
const CONTEXT: HandoffContext = {classes: CLASSES, runUrl: RUN_URL, attempt: '3'}

const link = (repo: string, id = '101'): string => `https://github.com/${repo}/actions/runs/${id}`

interface Build {
  readonly heading?: string
  readonly url?: string
  readonly attempt?: string
  readonly result?: string
  readonly classes?: readonly string[]
  readonly other?: readonly string[]
  readonly tail?: string
}

/** A valid handoff, with any part replaced. The default is a complete result with nothing found. */
function build(parts: Build = {}): string {
  return `${[
    parts.heading ?? HEADING,
    parts.url ?? RUN_URL,
    parts.attempt ?? 'Attempt: 3',
    parts.result ?? 'Result: complete',
    '',
    '### Classes',
    ...(parts.classes ?? [
      '- alpha-class: 0 — fix home fro-bot/agent — repositories none',
      '- beta-class: 0 — fix home unknown — repositories none',
    ]),
    '',
    '### Other',
    ...(parts.other ?? ['None.']),
  ].join('\n')}\n${parts.tail ?? ''}`
}

const EVIDENCE_ALPHA = `- alpha-class: 2 — fix home fro-bot/agent — repositories fro-bot/.github, marcusrbrown/gpt — ${link('fro-bot/.github')} ${link('marcusrbrown/gpt', '7')}`
const ZERO_ALPHA = '- alpha-class: 0 — fix home fro-bot/agent — repositories none'
const ZERO_BETA = '- beta-class: 0 — fix home unknown — repositories none'

function grammar(text: string, context: HandoffContext = CONTEXT) {
  return validateHandoffGrammar(text, context)
}

function rejected(text: string, context: HandoffContext = CONTEXT): Rejection | undefined {
  const result = grammar(text, context)
  return result.ok ? undefined : result.rejection
}

describe('a valid handoff', () => {
  it('is accepted with a complete result and nothing found, naming no repository', () => {
    expect(grammar(build())).toStrictEqual({ok: true, repositories: []})
  })

  it('is accepted with evidence, and lists each named repository once, in order of appearance', () => {
    const result = grammar(build({classes: [EVIDENCE_ALPHA, ZERO_BETA]}))

    expect(result).toStrictEqual({ok: true, repositories: ['fro-bot/.github', 'marcusrbrown/gpt']})
  })

  it('accepts the completeness note after the repositories, or after the links', () => {
    const bare = `- alpha-class: 0 — fix home fro-bot/agent — repositories none — ${NOTE}`
    const withLinks = `${EVIDENCE_ALPHA} — ${NOTE}`

    expect(grammar(build({classes: [bare, ZERO_BETA]})).ok).toBe(true)
    expect(grammar(build({classes: [withLinks, ZERO_BETA]})).ok).toBe(true)
  })

  it('accepts a partial result with a fixed reason, or several joined by a semicolon, and unknown counts', () => {
    const unknown = '- beta-class: unknown — fix home unknown — repositories none'

    for (const result of [
      'Result: partial — a class read did not run to the end',
      'Result: partial — a discovery read did not run to the end',
      'Result: partial — evidence is missing for a nonzero count',
      'Result: partial — repository visibility could not be confirmed for every registry repository',
      'Result: partial — a class read did not run to the end; a discovery read did not run to the end',
    ]) {
      expect(grammar(build({result, classes: [EVIDENCE_ALPHA, unknown]})).ok, result).toBe(true)
    }
  })

  it.each([
    'trace-classes.json could not be read',
    'no public repository confirmed',
    'the Tempo read failed',
    'the Langfuse read failed',
    'the trace stores rejected the reader token',
  ])('accepts the failed reason %s', reason => {
    const unknowns = [
      '- alpha-class: unknown — fix home fro-bot/agent — repositories none',
      '- beta-class: unknown — fix home unknown — repositories none',
    ]

    expect(grammar(build({result: `Result: failed — ${reason}`, classes: unknowns})).ok).toBe(true)
  })

  it('accepts other items with a generic key, a placeholder template, evidence and the note', () => {
    const other = [
      '- other-1: 4 — repositories fro-bot/.github — ' +
        `${link('fro-bot/.github')} — ${NOTE} — query \`{ <attribute> = "<value>" && <attribute> != "<value>" }\``,
      '- other-2: unknown — repositories none — query `{ <attribute> =~ "<value>" }`',
      '- other-3: 2 — repositories none — query `{ <attribute> > <number> }`',
    ]
    const result = grammar(build({other, result: 'Result: partial — evidence is missing for a nonzero count'}))

    expect(result).toStrictEqual({ok: true, repositories: ['fro-bot/.github']})
  })
})

describe('the size and the characters', () => {
  it('rejects an empty or oversize file with the size code', () => {
    expect(rejected('')).toStrictEqual({code: 'size'})
    expect(rejected(build({tail: 'x'.repeat(MAX_HANDOFF_BYTES)}))).toStrictEqual({code: 'size'})
    // Fewer characters than the cap, more bytes than it: an em dash is three bytes.
    const dashes = '—'.repeat(Math.ceil(MAX_HANDOFF_BYTES / 3))
    expect(dashes.length).toBeLessThan(MAX_HANDOFF_BYTES)
    expect(rejected(build({tail: dashes}))).toStrictEqual({code: 'size'})
  })

  it('accepts a file of exactly the cap that is otherwise valid, by counting bytes and not characters', () => {
    const filler = 'a'.repeat(MAX_HANDOFF_BYTES - Buffer.byteLength(build()))
    const padded = `${build().slice(0, -1)}\n${filler}`

    expect(Buffer.byteLength(padded)).toBe(MAX_HANDOFF_BYTES)
    expect(rejected(padded)?.code).not.toBe('size')
  })

  it.each([
    ['a tab', build({heading: `${HEADING}\t`})],
    ['a carriage return', build().replace('\n', '\r\n')],
    ['a NUL byte', `${build()}\u0000`],
    ['an escape character', `${build()}\u001B[0m`],
    ['a right-to-left override', build({other: ['None.\u202E']})],
    ['a zero-width space', build({other: ['None.\u200B']})],
    ['a non-breaking space', build({other: ['None.\u00A0']})],
    ['an emoji', build({other: ['None. 🙂']})],
    ['an en dash', build({classes: [ZERO_BETA.replace('— fix', '– fix'), ZERO_BETA]})],
  ])('rejects %s with the charset code', (_name, text) => {
    expect(rejected(text)).toStrictEqual({code: 'charset'})
  })

  it('rejects a file with no final newline, or with an empty line at the end, as a layout fault', () => {
    expect(rejected(build().slice(0, -1))?.code).toBe('layout')
    expect(rejected(`${build()}\n`)?.code).toBe('layout')
  })
})

describe('the header', () => {
  it.each([
    ['another heading', 'Daily notes'],
    ['no date', 'Trace audit handoff — today (UTC)'],
    ['a date with the wrong shape', 'Trace audit handoff — 28-11-2026 (UTC)'],
    ['an impossible date', 'Trace audit handoff — 2026-13-40 (UTC)'],
    ['a date that rolls over', 'Trace audit handoff — 2026-02-30 (UTC)'],
    ['no zone', 'Trace audit handoff — 2026-11-28'],
    ['text after the zone', 'Trace audit handoff — 2026-11-28 (UTC) now'],
    ['text before the heading', 'x Trace audit handoff — 2026-11-28 (UTC)'],
    ['a hyphen for the dash', 'Trace audit handoff - 2026-11-28 (UTC)'],
  ])('rejects %s on the first line', (_name, heading) => {
    expect(rejected(build({heading}))).toStrictEqual({code: 'heading', line: 1})
  })

  it.each([
    ['another run URL', 'https://github.com/fro-bot/.github/actions/runs/1'],
    ['this run URL with trailing text', `${RUN_URL} extra`],
    ['this run URL with a query', `${RUN_URL}?x=1`],
    ['an empty line', ''],
  ])('rejects %s on the second line', (_name, url) => {
    expect(rejected(build({url}))).toStrictEqual({code: 'run-url', line: 2})
  })

  it('rejects a context run URL that is not a GitHub Actions run URL, even when the file repeats it', () => {
    const odd = 'https://example.com/fro-bot/.github/actions/runs/4242'

    expect(rejected(build({url: odd}), {...CONTEXT, runUrl: odd})).toStrictEqual({code: 'run-url', line: 2})
  })

  it.each([
    ['another attempt', 'Attempt: 2'],
    ['no label', '3'],
    ['a padded number', 'Attempt: 03'],
    ['trailing text', 'Attempt: 3 of 3'],
  ])('rejects %s on the third line', (_name, attempt) => {
    expect(rejected(build({attempt}))).toStrictEqual({code: 'attempt', line: 3})
  })

  it('rejects an attempt in the context that is not a positive integer', () => {
    expect(rejected(build({attempt: 'Attempt: 03'}), {...CONTEXT, attempt: '03'})).toStrictEqual({
      code: 'attempt',
      line: 3,
    })
  })

  it.each([
    ['an unknown word', 'Result: fine'],
    ['a partial result with no reason', 'Result: partial'],
    ['a partial result with a free reason', 'Result: partial — the agent ran out of patience'],
    [
      'a partial result that repeats a reason',
      'Result: partial — a class read did not run to the end; a class read did not run to the end',
    ],
    [
      'a partial result with a reason and trailing text',
      'Result: partial — a class read did not run to the end, sorry',
    ],
    ['a failed result with a free reason', 'Result: failed — Tempo search returned 401'],
    ['a failed result with two reasons', 'Result: failed — the Tempo read failed; the Langfuse read failed'],
    ['a complete result with a reason', 'Result: complete — all good'],
    ['no label', 'complete'],
  ])('rejects %s on the fourth line', (_name, result) => {
    expect(rejected(build({result}))).toStrictEqual({code: 'result', line: 4})
  })
})

describe('the layout', () => {
  const good = build().split('\n')
  const at = (index: number, replacement: string): string =>
    good.map((line, i) => (i === index ? replacement : line)).join('\n')

  it.each([
    ['no blank line after the header', 4],
    ['another heading for the classes', 5],
    ['no blank line before Other', 8],
    ['another heading for Other', 9],
  ])('rejects %s', (_name, index) => {
    const replacement = index === 5 ? '### Class list' : index === 9 ? '### Others' : 'stray line'

    expect(rejected(at(index, replacement))).toStrictEqual({code: 'layout', line: index + 1})
  })

  it('rejects a class section with a class missing, repeated, reordered or extra', () => {
    expect(rejected(build({classes: [ZERO_ALPHA]}))).toStrictEqual({code: 'class-line', line: 8})
    expect(rejected(build({classes: [ZERO_BETA.replace('beta', 'alpha'), ZERO_BETA]}))?.code).toBe('class-line')
    expect(
      rejected(build({classes: [ZERO_BETA, '- alpha-class: 0 — fix home fro-bot/agent — repositories none']}))?.code,
    ).toBe('class-line')
    expect(
      rejected(
        build({
          classes: [
            '- alpha-class: 0 — fix home fro-bot/agent — repositories none',
            ZERO_BETA,
            '- gamma-class: 0 — fix home unknown — repositories none',
          ],
        }),
      )?.code,
    ).toBe('layout')
  })

  it('rejects text between the sections, after None., or after the other items', () => {
    expect(rejected(build({classes: [EVIDENCE_ALPHA, ZERO_BETA, 'Some commentary.']}))?.code).toBe('layout')
    expect(rejected(build({other: ['None.', 'Some commentary.']}))?.code).toBe('other-line')
    expect(rejected(build({other: []}))?.code).toBe('layout')
    expect(
      rejected(build({other: ['- other-1: 1 — repositories none — query `{ <attribute> = "<value>" }`', 'More.']}))
        ?.code,
    ).toBe('other-line')
  })

  it('rejects a body that carries a second Result line or markdown', () => {
    expect(rejected(build({other: ['None.', 'Result: complete']}))?.code).toBe('other-line')
    expect(rejected(build({other: ['None.', '[click](https://example.com)']}))?.code).toBe('other-line')
  })
})

describe('a class line', () => {
  const classLine = (text: string) => rejected(build({classes: [text, ZERO_BETA]}))

  it('carries the key and the fix home of the class file, exactly', () => {
    expect(classLine('- other-class: 0 — fix home fro-bot/agent — repositories none')).toStrictEqual({
      code: 'class-line',
      line: 7,
    })
    expect(classLine('- alpha-class: 0 — fix home fro-bot/other — repositories none')).toStrictEqual({
      code: 'class-line',
      line: 7,
    })
    expect(classLine('* alpha-class: 0 — fix home fro-bot/agent — repositories none')).toStrictEqual({
      code: 'class-line',
      line: 7,
    })
  })

  it.each([
    ['a padded count', '- alpha-class: 01 — fix home fro-bot/agent — repositories none'],
    ['a negative count', '- alpha-class: -1 — fix home fro-bot/agent — repositories none'],
    ['a fractional count', '- alpha-class: 1.5 — fix home fro-bot/agent — repositories none'],
    ['an empty count', '- alpha-class:  — fix home fro-bot/agent — repositories none'],
    ['a word count', '- alpha-class: many — fix home fro-bot/agent — repositories none'],
    ['trailing text', '- alpha-class: 0 — fix home fro-bot/agent — repositories none — and a comment'],
    ['a missing repositories part', '- alpha-class: 0 — fix home fro-bot/agent'],
    ['a note with other words', `- alpha-class: 0 — fix home fro-bot/agent — repositories none — ${NOTE}!`],
    [
      'the note before the links',
      `- alpha-class: 1 — fix home fro-bot/agent — repositories fro-bot/.github — ${NOTE} — ${link('fro-bot/.github')}`,
    ],
    ['the note twice', `- alpha-class: 0 — fix home fro-bot/agent — repositories none — ${NOTE} — ${NOTE}`],
    ['no space after the colon', '- alpha-class:0 — fix home fro-bot/agent — repositories none'],
  ])('rejects %s', (_name, text) => {
    expect(classLine(text)?.code).toBe('class-line')
  })

  it('rejects repositories or links on a zero or unknown count', () => {
    expect(classLine(`- alpha-class: 0 — fix home fro-bot/agent — repositories fro-bot/.github`)?.code).toBe(
      'class-line',
    )
    expect(
      classLine(
        `- alpha-class: unknown — fix home fro-bot/agent — repositories fro-bot/.github — ${link('fro-bot/.github')}`,
      )?.code,
    ).toBe('class-line')
    expect(
      classLine(`- alpha-class: 0 — fix home fro-bot/agent — repositories none — ${link('fro-bot/.github')}`)?.code,
    ).toBe('class-line')
  })

  it('rejects a note on an unknown count', () => {
    expect(classLine(`- alpha-class: unknown — fix home fro-bot/agent — repositories none — ${NOTE}`)?.code).toBe(
      'class-line',
    )
  })

  it.each([
    ['a name with no owner', 'repo'],
    ['an owner with a space', 'fro bot/.github'],
    ['a path', 'fro-bot/.github/extra'],
    ['a dot-only name', 'fro-bot/..'],
    ['a single dot name', 'fro-bot/.'],
    ['an owner that starts with a hyphen', '-bot/repo'],
    ['an owner with an underscore', 'fro_bot/repo'],
    ['a URL', 'https://github.com/fro-bot/.github'],
    ['an owner of 40 characters', `${'a'.repeat(40)}/repo`],
    ['a name of 101 characters', `fro-bot/${'a'.repeat(101)}`],
  ])('rejects a repository that is %s', (_name, repository) => {
    expect(classLine(`- alpha-class: 1 — fix home fro-bot/agent — repositories ${repository}`)?.code).toBe('repository')
  })

  it('accepts the longest owner and name', () => {
    const repository = `${'a'.repeat(39)}/${'b'.repeat(100)}`
    const classes = [
      `- alpha-class: 1 — fix home fro-bot/agent — repositories ${repository} — ${link(repository)}`,
      ZERO_BETA,
    ]

    expect(grammar(build({classes})).ok).toBe(true)
  })

  it('rejects a repository list that repeats a repository, or is not joined by a comma and a space', () => {
    expect(
      classLine('- alpha-class: 2 — fix home fro-bot/agent — repositories fro-bot/.github, fro-bot/.github')?.code,
    ).toBe('repository')
    expect(
      classLine('- alpha-class: 2 — fix home fro-bot/agent — repositories fro-bot/.github,fro-bot/agent')?.code,
    ).toBe('repository')
    expect(
      classLine('- alpha-class: 2 — fix home fro-bot/agent — repositories fro-bot/.github; fro-bot/agent')?.code,
    ).toBe('repository')
  })

  it.each([
    ['an http link', 'http://github.com/fro-bot/.github/actions/runs/1'],
    ['another host', 'https://example.com/fro-bot/.github/actions/runs/1'],
    ['a look-alike host', 'https://github.com.evil.example/fro-bot/.github/actions/runs/1'],
    ['a trailing path', `${link('fro-bot/.github')}/attempts/2`],
    ['a query', `${link('fro-bot/.github')}?check=1`],
    ['a fragment', `${link('fro-bot/.github')}#x`],
    ['a non-numeric id', link('fro-bot/.github', 'abc')],
    ['a padded id', link('fro-bot/.github', '0101')],
    ['an id of 21 digits', link('fro-bot/.github', '1'.repeat(21))],
    ['an issue link', 'https://github.com/fro-bot/.github/issues/1'],
    ['a markdown link', `[run](${link('fro-bot/.github')})`],
    ['a repository outside the bullet', link('someone/else')],
  ])('rejects a run link that is %s', (_name, bad) => {
    expect(classLine(`- alpha-class: 1 — fix home fro-bot/agent — repositories fro-bot/.github — ${bad}`)?.code).toBe(
      'run-link',
    )
  })

  it('accepts one to three links and rejects four, and links separated by anything but one space', () => {
    const base = '- alpha-class: 4 — fix home fro-bot/agent — repositories fro-bot/.github — '
    const links = ['1', '2', '3', '4'].map(id => link('fro-bot/.github', id))

    expect(classLine(base + links.slice(0, 3).join(' '))).toBeUndefined()
    expect(classLine(base + links.join(' '))?.code).toBe('run-link')
    expect(classLine(base + links.slice(0, 2).join(', '))?.code).toBe('run-link')
    expect(classLine(base + links.slice(0, 2).join('  '))?.code).toBe('run-link')
  })

  it('rejects a link that repeats', () => {
    const one = link('fro-bot/.github', '9')

    expect(
      classLine(`- alpha-class: 1 — fix home fro-bot/agent — repositories fro-bot/.github — ${one} ${one}`)?.code,
    ).toBe('run-link')
  })

  it('allows a nonzero count with no repository or link only when the result is not complete', () => {
    const bare = '- alpha-class: 3 — fix home fro-bot/agent — repositories none'

    expect(rejected(build({classes: [bare, ZERO_BETA]}))?.code).toBe('class-line')
    expect(
      grammar(build({classes: [bare, ZERO_BETA], result: 'Result: partial — evidence is missing for a nonzero count'}))
        .ok,
    ).toBe(true)
  })

  it('allows an unknown count only when the result is not complete', () => {
    const unknown = '- beta-class: unknown — fix home unknown — repositories none'

    expect(rejected(build({classes: [EVIDENCE_ALPHA, unknown]}))?.code).toBe('class-line')
    expect(
      grammar(
        build({classes: [EVIDENCE_ALPHA, unknown], result: 'Result: partial — a class read did not run to the end'}),
      ).ok,
    ).toBe(true)
  })

  it('does not take a repository from a link and not from the list', () => {
    const text = `- alpha-class: 1 — fix home fro-bot/agent — repositories none — ${link('fro-bot/.github')}`

    expect(classLine(text)?.code).toBe('run-link')
  })
})

describe('an other item', () => {
  const item = (text: string) => rejected(build({other: [text]}))

  it('accepts only sequential generic keys from other-1', () => {
    const one = '- other-1: 1 — repositories none — query `{ <attribute> = "<value>" }`'
    const three = '- other-3: 1 — repositories none — query `{ <attribute> = "<value>" }`'

    expect(
      rejected(
        build({
          other: [one, one.replace('other-1', 'other-2')],
          result: 'Result: partial — evidence is missing for a nonzero count',
        }),
      ),
    ).toBeUndefined()
    expect(item(three)?.code).toBe('other-line')
    expect(item(one.replace('other-1', 'other-0'))?.code).toBe('other-line')
    expect(item(one.replace('other-1', 'tool-permission-refused'))?.code).toBe('other-line')
    expect(item(one.replace('other-1', 'other-01'))?.code).toBe('other-line')
  })

  it.each([
    ['a zero count', '- other-1: 0 — repositories none — query `{ <attribute> = "<value>" }`'],
    ['no query', '- other-1: 1 — repositories none'],
    ['a query without backticks', '- other-1: 1 — repositories none — query { <attribute> = "<value>" }'],
    ['a free-text word in the template', '- other-1: 1 — repositories none — query `{ span.error.type = "<value>" }`'],
    ['a literal value in the template', '- other-1: 1 — repositories none — query `{ <attribute> = "boom" }`'],
    ['an unknown placeholder', '- other-1: 1 — repositories none — query `{ <secret> = "<value>" }`'],
    ['a nested backtick', '- other-1: 1 — repositories none — query `{ <attribute> = "<value>" }` `x`'],
    ['an empty template', '- other-1: 1 — repositories none — query ``'],
    ['a fix home', '- other-1: 1 — fix home fro-bot/agent — repositories none — query `{ <attribute> = "<value>" }`'],
    ['text after the query', '- other-1: 1 — repositories none — query `{ <attribute> = "<value>" }` and more'],
    [
      'a template that spans two tokens with no space',
      '- other-1: 1 — repositories none — query `{<attribute>="<value>"}`',
    ],
  ])('rejects %s', (_name, text) => {
    expect(item(text)?.code).toBe('other-line')
  })

  it('rejects a template longer than 200 characters', () => {
    const template = Array.from({length: 40}, () => '<value>').join(' ')

    expect(template.length).toBeGreaterThan(200)
    expect(item(`- other-1: 1 — repositories none — query \`${template}\``)?.code).toBe('other-line')
  })

  it('applies the evidence rules of a class line to repositories and links', () => {
    const base = '- other-1: 2 — repositories fro-bot/.github — '

    expect(item(`${base}${link('someone/else')} — query \`{ <attribute> = "<value>" }\``)?.code).toBe('run-link')
    expect(item(`${base}http://x — query \`{ <attribute> = "<value>" }\``)?.code).toBe('run-link')
    expect(item('- other-1: 2 — repositories bad repo — query `{ <attribute> = "<value>" }`')?.code).toBe('repository')
  })

  it('has the complete result need evidence for a nonzero count and a known count', () => {
    const bare = '- other-1: 2 — repositories none — query `{ <attribute> = "<value>" }`'
    const unknown = '- other-1: unknown — repositories none — query `{ <attribute> = "<value>" }`'

    expect(item(bare)?.code).toBe('other-line')
    expect(item(unknown)?.code).toBe('other-line')
  })
})

describe('the repository check', () => {
  const evidence = build({classes: [EVIDENCE_ALPHA, ZERO_BETA]})

  it('asks about each named repository once and accepts a file whose repositories are all public', async () => {
    const asked: string[] = []
    const result = await validateHandoff(evidence, CONTEXT, async repository => {
      asked.push(repository)
      return true
    })

    expect(result).toStrictEqual({ok: true})
    expect(asked).toStrictEqual(['fro-bot/.github', 'marcusrbrown/gpt'])
  })

  it('never asks when the file names no repository', async () => {
    let calls = 0
    const result = await validateHandoff(build(), CONTEXT, async () => {
      calls += 1
      return true
    })

    expect(result).toStrictEqual({ok: true})
    expect(calls).toBe(0)
  })

  it('rejects a file that names one repository that is not public, whichever is first', async () => {
    for (const hidden of ['fro-bot/.github', 'marcusrbrown/gpt']) {
      const result = await validateHandoff(evidence, CONTEXT, async repository => repository !== hidden)

      expect(result).toStrictEqual({ok: false, rejection: {code: 'repository-not-public'}})
    }
  })

  it('treats a check that throws as not public, and never names the repository in the rejection', async () => {
    const result = await validateHandoff(evidence, CONTEXT, async () => {
      throw new Error('secret-repo-name boom')
    })

    expect(result).toStrictEqual({ok: false, rejection: {code: 'repository-not-public'}})
    expect(JSON.stringify(result)).not.toContain('secret-repo-name')
  })

  it('asks nothing when the grammar already failed', async () => {
    let calls = 0
    const result = await validateHandoff(
      build({heading: 'x', classes: [EVIDENCE_ALPHA, ZERO_BETA]}),
      CONTEXT,
      async () => {
        calls += 1
        return true
      },
    )

    expect(result).toStrictEqual({ok: false, rejection: {code: 'heading', line: 1}})
    expect(calls).toBe(0)
  })

  it('rejects a file that names more repositories than the cap, before it asks about any', async () => {
    const repositories = Array.from({length: MAX_REPOSITORIES + 1}, (_unused, index) => `fro-bot/repo-${index}`)
    const classes = [
      `- alpha-class: 9 — fix home fro-bot/agent — repositories ${repositories.join(', ')} — ${link(repositories[0] ?? '')}`,
      ZERO_BETA,
    ]
    let calls = 0
    const result = await validateHandoff(build({classes}), CONTEXT, async () => {
      calls += 1
      return true
    })

    expect(result).toStrictEqual({ok: false, rejection: {code: 'too-many-repositories'}})
    expect(calls).toBe(0)
  })

  it('counts a repository named in two classes once', async () => {
    const second = `- beta-class: 1 — fix home unknown — repositories fro-bot/.github — ${link('fro-bot/.github', '5')}`
    const asked: string[] = []
    await validateHandoff(build({classes: [EVIDENCE_ALPHA, second]}), CONTEXT, async repository => {
      asked.push(repository)
      return true
    })

    expect(asked).toStrictEqual(['fro-bot/.github', 'marcusrbrown/gpt'])
  })
})

describe('parseTraceClasses', () => {
  const file = (value: unknown): string => JSON.stringify(value)
  const entry = {
    key: 'alpha-class',
    fix_home: 'fro-bot/agent',
    meaning: 'x',
    source: 'tempo',
    query: '{ }',
    count: 'span-count',
  }

  it('reads the keys and fix homes of the classes, in file order', () => {
    expect(
      parseTraceClasses(file({classes: [entry, {...entry, key: 'beta-class', fix_home: 'unknown'}]})),
    ).toStrictEqual({
      ok: true,
      classes: [
        {key: 'alpha-class', fixHome: 'fro-bot/agent'},
        {key: 'beta-class', fixHome: 'unknown'},
      ],
    })
  })

  it.each([
    ['not JSON', 'nope'],
    ['not an object', '[]'],
    ['no classes', file({})],
    ['an empty class list', file({classes: []})],
    ['a class that is not an object', file({classes: ['x']})],
    ['a class with no key', file({classes: [{...entry, key: undefined}]})],
    ['a class with no fix home', file({classes: [{...entry, fix_home: ''}]})],
    ['a key that is not kebab-case', file({classes: [{...entry, key: 'Alpha_Class'}]})],
    ['a duplicate key', file({classes: [entry, entry]})],
    ['the reserved key other', file({classes: [{...entry, key: 'other'}]})],
    ['a fix home with the field separator', file({classes: [{...entry, fix_home: 'a — b'}]})],
    ['a fix home with a newline', file({classes: [{...entry, fix_home: 'a\nb'}]})],
  ])('rejects %s', (_name, text) => {
    expect(parseTraceClasses(text)).toStrictEqual({ok: false, rejection: {code: 'classes-file'}})
  })
})
