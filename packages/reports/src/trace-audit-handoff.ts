/**
 * The grammar of the trace-audit handoff, and the check that every repository it names is public.
 *
 * The trace-audit agent reads raw trace text written by other runs and writes one file, which a later job posts as
 * a public comment. The file therefore cannot be trusted by shape alone: a valid header would let any body through.
 * This module accepts a file only when every line is one of the exact forms the agent's prompt pins, so text read
 * from a trace has no place to go. It carries no recorded text by construction: the lines hold class keys and fix
 * homes taken from `trace-classes.json`, counts, `owner/name` repositories, GitHub run links built from them, a fixed
 * set of reasons, generic `other-N` keys with a template of placeholders, and two fixed notes.
 *
 * `validateHandoffGrammar` is pure and reads nothing. `validateHandoff` then asks the caller's `isPublic` about
 * each distinct repository the file names; an error from it counts as not public. A rejection is a fixed code and
 * at most a line number: it never carries a character of the file.
 */

import {Buffer} from 'node:buffer'

/** The most bytes a handoff may hold. A full file with every class, three links each and a few items is under 12,000. */
export const MAX_HANDOFF_BYTES = 32_768

/** The most distinct repositories a handoff may name; each costs one GitHub call to confirm. */
export const MAX_REPOSITORIES = 50

export type RejectionCode =
  | 'size'
  | 'charset'
  | 'layout'
  | 'heading'
  | 'run-url'
  | 'attempt'
  | 'result'
  | 'class-line'
  | 'other-line'
  | 'repository'
  | 'run-link'
  | 'repository-not-public'
  | 'too-many-repositories'
  | 'classes-file'

export interface Rejection {
  readonly code: RejectionCode
  /** The 1-based line of the file, when one line is at fault. */
  readonly line?: number
}

export interface TraceClass {
  readonly key: string
  readonly fixHome: string
}

export interface HandoffContext {
  /** The classes of `trace-classes.json`, in file order: the handoff lists every one, in that order. */
  readonly classes: readonly TraceClass[]
  /** This run's URL: the second line of the file. */
  readonly runUrl: string
  /** The attempt the audit job ran in: the third line of the file. */
  readonly attempt: string
}

export type GrammarResult =
  {readonly ok: true; readonly repositories: readonly string[]} | {readonly ok: false; readonly rejection: Rejection}
export type HandoffResult = {readonly ok: true} | {readonly ok: false; readonly rejection: Rejection}

/** Why a run stopped early, in the words the prompt allows. A partial result lists one or more, joined by "; ". */
export const PARTIAL_REASONS = [
  'a class read did not run to the end',
  'a discovery read did not run to the end',
  'evidence is missing for a nonzero count',
  'repository visibility could not be confirmed for every registry repository',
] as const

/** Why a run failed, in the words the prompt allows. A failed result gives exactly one. */
export const FAILED_REASONS = [
  'trace-classes.json could not be read',
  'no public repository confirmed',
  'the Tempo read failed',
  'the Langfuse read failed',
  'the trace stores rejected the reader token',
] as const

export const COMPLETENESS_NOTE = 'completeness not reported by the store'

/** Thrown inside the grammar walk, and caught at its edge. It never leaves this module. */
class Rejected extends Error {
  readonly rejection: Rejection

  constructor(code: RejectionCode, line?: number) {
    super(code)
    this.rejection = line === undefined ? {code} : {code, line}
  }
}

function isAllowedCharacter(point: number): boolean {
  // Printable ASCII, the em dash that separates the fields, and the newline.
  return (point >= 0x20 && point <= 0x7e) || point === 0x2014 || point === 0x0a
}

function checkCharacters(text: string): void {
  for (const character of text) {
    if (!isAllowedCharacter(character.codePointAt(0) ?? 0)) throw new Rejected('charset')
  }
}

function checkHeading(line: string): void {
  const match = /^Trace audit handoff — (\d{4})-(\d{2})-(\d{2}) \(UTC\)$/u.exec(line)
  if (match === null) throw new Rejected('heading', 1)
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])]
  const date = new Date(Date.UTC(year, month - 1, day))
  const real = date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
  if (!real) throw new Rejected('heading', 1)
}

function checkHeader(lines: readonly string[], context: HandoffContext): 'complete' | 'partial' | 'failed' {
  checkHeading(lines[0] ?? '')

  const urlShape = /^https:\/\/github\.com\/[A-Za-z0-9-]+\/[\w.-]+\/actions\/runs\/[1-9]\d{0,19}$/u
  if (!urlShape.test(context.runUrl) || lines[1] !== context.runUrl) throw new Rejected('run-url', 2)

  if (!/^[1-9]\d{0,3}$/u.test(context.attempt) || lines[2] !== `Attempt: ${context.attempt}`) {
    throw new Rejected('attempt', 3)
  }

  return checkResult(lines[3] ?? '')
}

function checkResult(line: string): 'complete' | 'partial' | 'failed' {
  if (line === 'Result: complete') return 'complete'
  const partial = 'Result: partial — '
  if (line.startsWith(partial)) {
    const reasons = line.slice(partial.length).split('; ')
    const allowed: readonly string[] = PARTIAL_REASONS
    const fixed = reasons.every(reason => allowed.includes(reason))
    if (fixed && new Set(reasons).size === reasons.length) return 'partial'
  }
  const failed = 'Result: failed — '
  if (line.startsWith(failed)) {
    const allowed: readonly string[] = FAILED_REASONS
    if (allowed.includes(line.slice(failed.length))) return 'failed'
  }
  throw new Rejected('result', 4)
}

/** Whether `repository` is `owner/name` in the form GitHub allows. */
function isRepositoryName(repository: string): boolean {
  if (!/^[A-Za-z0-9][A-Za-z0-9-]{0,38}\/[\w.-]{1,100}$/u.test(repository)) return false
  const name = repository.slice(repository.indexOf('/') + 1)
  return name !== '.' && name !== '..'
}

interface Evidence {
  readonly repositories: readonly string[]
}

/**
 * The fields every class line and other item share after the count: the repositories, the run links and the note.
 * `rest` is what follows the repositories segment, split on the field separator. `structure` is the code for a
 * malformed line of this kind.
 */
function checkEvidence(input: {
  readonly repositoriesSegment: string | undefined
  readonly rest: readonly string[]
  readonly count: string
  readonly complete: boolean
  readonly structure: 'class-line' | 'other-line'
  readonly line: number
}): Evidence {
  const {repositoriesSegment, count, complete, structure, line} = input
  if (repositoriesSegment === undefined || !repositoriesSegment.startsWith('repositories ')) {
    throw new Rejected(structure, line)
  }

  const listText = repositoriesSegment.slice('repositories '.length)
  const repositories = listText === 'none' ? [] : listText.split(', ')
  if (!repositories.every(isRepositoryName) || new Set(repositories).size !== repositories.length) {
    throw new Rejected('repository', line)
  }

  const rest = [...input.rest]
  const linksSegment =
    rest[0] !== undefined && rest[0] !== COMPLETENESS_NOTE && /^(?:https?:|\[)/u.test(rest[0])
      ? rest.shift()
      : undefined
  const noted = rest[0] === COMPLETENESS_NOTE ? rest.shift() !== undefined : false
  if (rest.length > 0) throw new Rejected(structure, line)

  const positive = count !== '0' && count !== 'unknown'
  if (!positive && (repositories.length > 0 || linksSegment !== undefined)) throw new Rejected(structure, line)
  if (noted && count === 'unknown') throw new Rejected(structure, line)

  const links = linksSegment === undefined ? [] : linksSegment.split(' ')
  if (links.length > 3 || new Set(links).size !== links.length) throw new Rejected('run-link', line)
  for (const link of links) {
    const match = /^https:\/\/github\.com\/([^/]+\/[^/]+)\/actions\/runs\/[1-9]\d{0,19}$/u.exec(link)
    if (match === null || !repositories.includes(match[1] ?? '')) throw new Rejected('run-link', line)
  }

  if (complete && (count === 'unknown' || (positive && (repositories.length === 0 || links.length === 0)))) {
    throw new Rejected(structure, line)
  }
  return {repositories}
}

function checkClassLine(line: string, traceClass: TraceClass, complete: boolean, number: number): Evidence {
  const parts = line.split(' — ')
  const head = `- ${traceClass.key}: `
  const first = parts[0] ?? ''
  const count = first.startsWith(head) ? first.slice(head.length) : ''
  if (!/^(?:0|[1-9]\d{0,8}|unknown)$/u.test(count) || parts[1] !== `fix home ${traceClass.fixHome}`) {
    throw new Rejected('class-line', number)
  }
  return checkEvidence({
    repositoriesSegment: parts[2],
    rest: parts.slice(3),
    count,
    complete,
    structure: 'class-line',
    line: number,
  })
}

/** The tokens a template may hold: the placeholders and the operators, each one a whole space-separated token. */
function isTemplateToken(token: string): boolean {
  const tokens = [
    '{',
    '}',
    '(',
    ')',
    '<attribute>',
    '<value>',
    '<number>',
    '"<value>"',
    '=',
    '!=',
    '=~',
    '!~',
    '>',
    '<',
    '>=',
    '<=',
    '&&',
    '||',
    '!',
  ]
  return tokens.includes(token)
}

function checkOtherItem(line: string, ordinal: number, complete: boolean, number: number): Evidence {
  const parts = line.split(' — ')
  const head = `- other-${ordinal}: `
  const first = parts[0] ?? ''
  const count = first.startsWith(head) ? first.slice(head.length) : ''
  const last = parts.at(-1) ?? ''
  const query = /^query `([^`]*)`$/u.exec(last)
  if (!/^(?:[1-9]\d{0,8}|unknown)$/u.test(count) || parts.length < 3 || query === null)
    throw new Rejected('other-line', number)

  const template = query[1] ?? ''
  const tokens = template.split(' ')
  if (template.length === 0 || template.length > 200 || !tokens.every(isTemplateToken))
    throw new Rejected('other-line', number)

  return checkEvidence({
    repositoriesSegment: parts[1],
    rest: parts.slice(2, -1),
    count,
    complete,
    structure: 'other-line',
    line: number,
  })
}

/** Walks the file, collecting the repositories it names. Throws `Rejected` at the first line that is not allowed. */
function walk(text: string, context: HandoffContext): readonly string[] {
  const bytes = Buffer.byteLength(text)
  if (bytes === 0 || bytes > MAX_HANDOFF_BYTES) throw new Rejected('size')
  checkCharacters(text)
  if (!text.endsWith('\n') || text.endsWith('\n\n')) throw new Rejected('layout')

  const lines = text.slice(0, -1).split('\n')
  const result = checkHeader(lines, context)
  const complete = result === 'complete'

  if (lines[4] !== '') throw new Rejected('layout', 5)
  if (lines[5] !== '### Classes') throw new Rejected('layout', 6)

  const repositories: string[] = []
  const collect = (evidence: Evidence): void => {
    for (const repository of evidence.repositories) {
      if (!repositories.includes(repository)) repositories.push(repository)
    }
  }

  for (const [index, traceClass] of context.classes.entries()) {
    collect(checkClassLine(lines[6 + index] ?? '', traceClass, complete, 7 + index))
  }

  const blank = 6 + context.classes.length
  if (lines[blank] !== '') throw new Rejected('layout', blank + 1)
  if (lines[blank + 1] !== '### Other') throw new Rejected('layout', blank + 2)

  const other = lines.slice(blank + 2)
  if (other.length === 0) throw new Rejected('layout', blank + 3)
  if (other.length === 1 && other[0] === 'None.') return repositories
  for (const [index, line] of other.entries()) {
    collect(checkOtherItem(line, index + 1, complete, blank + 3 + index))
  }
  return repositories
}

/** Checks the file against the grammar, without the network. On success, the repositories it names, in order. */
export function validateHandoffGrammar(text: string, context: HandoffContext): GrammarResult {
  try {
    return {ok: true, repositories: walk(text, context)}
  } catch (error) {
    if (error instanceof Rejected) return {ok: false, rejection: error.rejection}
    throw error
  }
}

/**
 * The whole check: the grammar, then `isPublic` for each distinct repository the file names, in order of appearance.
 * A repository for which `isPublic` is false or throws rejects the file, and the rejection names nothing.
 */
export async function validateHandoff(
  text: string,
  context: HandoffContext,
  isPublic: (repository: string) => Promise<boolean>,
): Promise<HandoffResult> {
  const grammar = validateHandoffGrammar(text, context)
  if (!grammar.ok) return grammar
  if (grammar.repositories.length > MAX_REPOSITORIES) return {ok: false, rejection: {code: 'too-many-repositories'}}

  for (const repository of grammar.repositories) {
    const confirmed = await isPublic(repository).catch(() => false)
    if (!confirmed) return {ok: false, rejection: {code: 'repository-not-public'}}
  }
  return {ok: true}
}

export type ClassesResult =
  {readonly ok: true; readonly classes: readonly TraceClass[]} | {readonly ok: false; readonly rejection: Rejection}

/** Reads the class keys and fix homes of `trace-classes.json`. Anything the grammar could not match exactly is refused. */
export function parseTraceClasses(text: string): ClassesResult {
  const refused: ClassesResult = {ok: false, rejection: {code: 'classes-file'}}
  let parsed: unknown
  try {
    parsed = JSON.parse(text)
  } catch {
    return refused
  }
  if (typeof parsed !== 'object' || parsed === null || !('classes' in parsed) || !Array.isArray(parsed.classes))
    return refused
  if (parsed.classes.length === 0) return refused

  const classes: TraceClass[] = []
  for (const entry of parsed.classes as unknown[]) {
    if (typeof entry !== 'object' || entry === null) return refused
    const key: unknown = 'key' in entry ? entry.key : undefined
    const fixHome: unknown = 'fix_home' in entry ? entry.fix_home : undefined
    if (typeof key !== 'string' || typeof fixHome !== 'string') return refused
    if (key === 'other' || !/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/u.test(key)) return refused
    if (!/^[\w./-]+$/u.test(fixHome)) return refused
    if (classes.some(known => known.key === key)) return refused
    classes.push({key, fixHome})
  }
  return {ok: true, classes}
}
