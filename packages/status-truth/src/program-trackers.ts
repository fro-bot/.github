/**
 * The program config behind the rollout tracker: `program-trackers.json` maps each cross-repo program to
 * its tracker issue, its Project and its operator. This module parses and validates that file and holds
 * the pure predicates the snapshot and the start flow share. Every failure is an `Error` with a fixed
 * message that never echoes the file's content, so a bad entry cannot smuggle text into a log.
 *
 * Regexes and other values whose mutants matter are built inside the functions that use them: a mutant
 * in a module-level constant runs before any test and survives.
 */

import {readFileSync} from 'node:fs'

/** What a program's tracker reads as external evidence: #3512's releases, deploys and health, or none. */
export type EvidenceKind = 'gateway' | 'none'

/** A repo the operator confirmed for the program, by name and GraphQL node ID. */
export interface ConfirmedRepo {
  readonly nameWithOwner: string
  readonly nodeId: string
}

/** One program, as `program-trackers.json` commits it. */
export interface ProgramEntry {
  readonly key: string
  /** The tracker issue as `owner/repo#n`. */
  readonly issue: string
  readonly project: {readonly owner: string; readonly number: number; readonly gateField: string}
  readonly operator: {readonly id: number; readonly login: string}
  readonly evidence: EvidenceKind
  readonly repos?: readonly ConfirmedRepo[]
  /** The key of the domain in `program-domains.json` this program runs in; the file's checks live there. */
  readonly domain?: string
  /**
   * The confirmed repos, as `owner/repo`, whose part issue leads with Part 0 (adopting dispatch-to-pull-request
   * routing) before the program's own ask. Only a program with a domain has Part 0; names compare ignoring case.
   */
  readonly part0?: readonly string[]
  /**
   * One standard of the domain brief this program holds, as `<area>[<index>]` (an area of the brief and a position in its
   * standards, e.g. `security[0]`). Only a program with a domain has one; without it the program holds the whole brief.
   * Whether the area and the index exist is checked against the brief at its pinned commit, not here.
   */
  readonly standard?: string
}

export interface ProgramTrackers {
  readonly programs: readonly ProgramEntry[]
}

/** The kind of comment event that dispatched a run; an empty string is a run with no comment event. */
export type CommentEvent = 'created' | 'edited' | ''

/** The parts of a tracker issue comment the predicates read. `author.id` is absent in fixtures and old callers. */
export interface CommentLike {
  readonly author: {readonly login: string; readonly id?: number}
  readonly body: string
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function isPositiveSafeInteger(value: unknown): value is number {
  return Number.isSafeInteger(value) && (value as number) > 0
}

function isEvidenceKind(value: unknown): value is EvidenceKind {
  return value === 'gateway' || value === 'none'
}

function matches(pattern: RegExp, value: unknown): value is string {
  return typeof value === 'string' && pattern.test(value)
}

/** Parse a list of confirmed repos: `nameWithOwner` and `nodeId` each, no repo twice (names compare ignoring case). */
export function parseRepos(value: unknown, at: string): ConfirmedRepo[] {
  if (!Array.isArray(value)) throw new Error(`${at} is invalid`)
  const repos: ConfirmedRepo[] = []
  for (const [index, raw] of value.entries()) {
    const nameWithOwner: unknown = isRecord(raw) ? raw.nameWithOwner : undefined
    const nodeId: unknown = isRecord(raw) ? raw.nodeId : undefined
    if (!matches(/^[\w.-]+\/[\w.-]+$/, nameWithOwner) || typeof nodeId !== 'string' || nodeId === '') {
      throw new Error(`${at}[${index}] is invalid`)
    }
    if (repos.some(earlier => earlier.nameWithOwner.toLowerCase() === nameWithOwner.toLowerCase())) {
      throw new Error(`${at} has a duplicate repo`)
    }
    repos.push({nameWithOwner, nodeId})
  }
  return repos
}

/** Parse the repos a program raises Part 0 with: confirmed repos of the program, each once, and only with a domain. */
function parsePart0(value: unknown, at: string, hasDomain: boolean, repos: readonly ConfirmedRepo[]): string[] {
  if (!Array.isArray(value)) throw new Error(`${at} is invalid`)
  if (!hasDomain) throw new Error(`${at} needs a domain`)
  const names: string[] = []
  for (const [index, raw] of value.entries()) {
    if (typeof raw !== 'string') throw new Error(`${at}[${index}] is invalid`)
    if (!repos.some(repo => repo.nameWithOwner.toLowerCase() === raw.toLowerCase())) {
      throw new Error(`${at}[${index}] is not in repos`)
    }
    if (names.some(earlier => earlier.toLowerCase() === raw.toLowerCase()))
      throw new Error(`${at} has a duplicate repo`)
    names.push(raw)
  }
  return names
}

/**
 * The area and the position a standard reference names, or undefined when the text is not `<area>[<index>]`: an area is
 * letters and digits starting with a letter, the index a number with no leading zero and at most three digits.
 */
export function parseStandardRef(value: unknown): {area: string; index: number} | undefined {
  if (typeof value !== 'string') return undefined
  const match = /^([a-z][a-z\d]*)\[(0|[1-9]\d{0,2})\]$/i.exec(value)
  return match === null ? undefined : {area: match[1] ?? '', index: Number(match[2])}
}

function parseEntry(raw: unknown, index: number): ProgramEntry {
  const at = `programs[${index}]`
  if (!isRecord(raw)) throw new Error(`${at} must be an object`)

  const {key, issue, project, operator, evidence, repos, domain, part0, standard} = raw
  if (!matches(/^[a-z0-9][a-z0-9-]*$/, key)) throw new Error(`${at}.key is invalid`)
  if (!matches(/^[\w.-]+\/[\w.-]+#[1-9]\d*$/, issue)) throw new Error(`${at}.issue is invalid`)

  if (!isRecord(project)) throw new Error(`${at}.project is invalid`)
  if (!matches(/^[\w-]+$/, project.owner)) throw new Error(`${at}.project.owner is invalid`)
  if (!isPositiveSafeInteger(project.number)) throw new Error(`${at}.project.number is invalid`)
  if (typeof project.gateField !== 'string' || project.gateField.trim() === '') {
    throw new Error(`${at}.project.gateField is invalid`)
  }

  if (!isRecord(operator)) throw new Error(`${at}.operator is invalid`)
  if (!isPositiveSafeInteger(operator.id)) throw new Error(`${at}.operator.id is invalid`)
  if (!matches(/^[a-z0-9-]+$/i, operator.login)) throw new Error(`${at}.operator.login is invalid`)

  if (!isEvidenceKind(evidence)) throw new Error(`${at}.evidence is invalid`)
  if (domain !== undefined && !matches(/^[a-z0-9][a-z0-9-]*$/, domain)) throw new Error(`${at}.domain is invalid`)

  const base = {
    key,
    issue,
    project: {owner: project.owner, number: project.number, gateField: project.gateField},
    operator: {id: operator.id, login: operator.login},
    evidence,
  }
  const confirmed = repos === undefined ? undefined : parseRepos(repos, `${at}.repos`)
  const withRepos = confirmed === undefined ? base : {...base, repos: confirmed}
  const withDomain = domain === undefined ? withRepos : {...withRepos, domain}
  const withPart0 =
    part0 === undefined
      ? withDomain
      : {...withDomain, part0: parsePart0(part0, `${at}.part0`, domain !== undefined, confirmed ?? [])}
  if (standard === undefined) return withPart0
  if (typeof standard !== 'string' || parseStandardRef(standard) === undefined) {
    throw new Error(`${at}.standard is invalid`)
  }
  if (domain === undefined) throw new Error(`${at}.standard needs a domain`)
  return {...withPart0, standard}
}

/**
 * Parse and validate the text of `program-trackers.json`. Fields the tracker does not read are dropped,
 * so the returned entries carry only validated values.
 */
export function parseProgramTrackers(text: string): ProgramTrackers {
  let parsed: unknown
  try {
    parsed = JSON.parse(text)
  } catch {
    throw new Error('program-trackers.json is not valid JSON')
  }
  const programs: unknown = isRecord(parsed) ? parsed.programs : undefined
  if (!Array.isArray(programs)) {
    throw new TypeError('program-trackers.json must hold a "programs" array')
  }

  const entries = programs.map((raw, index) => parseEntry(raw, index))
  for (const [index, entry] of entries.entries()) {
    const earlier = entries.slice(0, index)
    if (earlier.some(other => other.key === entry.key)) throw new Error('duplicate program key')
    if (earlier.some(other => other.issue.toLowerCase() === entry.issue.toLowerCase())) {
      throw new Error('duplicate tracker issue')
    }
  }
  return {programs: entries}
}

/** Read and parse the config file at `path`. A missing file and an unreadable path are told apart. */
export function loadProgramTrackers(path: string): ProgramTrackers {
  let text: string
  try {
    text = readFileSync(path).toString()
  } catch (error) {
    const code = isRecord(error) ? error.code : undefined
    throw new Error(code === 'ENOENT' ? 'program-trackers.json is missing' : 'program-trackers.json cannot be read', {
      cause: error,
    })
  }
  return parseProgramTrackers(text)
}

/** The entry with `key`, or an `unknown program key` error. */
export function selectProgram(config: ProgramTrackers, key: string): ProgramEntry {
  const entry = config.programs.find(program => program.key === key)
  if (entry === undefined) throw new Error('unknown program key')
  return entry
}

/** The tracker issue's repository and number. The parser already checked the `owner/repo#n` shape. */
export function issueRef(entry: ProgramEntry): {repo: string; number: number} {
  const at = entry.issue.indexOf('#')
  return {repo: entry.issue.slice(0, at), number: Number(entry.issue.slice(at + 1))}
}

/**
 * Whether the program's operator wrote the comment. The numeric user ID decides when the comment carries
 * one: the relay routes by it, a login can change case or name, and an ID cannot. Without an ID the login
 * decides, ignoring case, as GitHub does.
 */
export function isOperatorComment(comment: Pick<CommentLike, 'author'>, entry: ProgramEntry): boolean {
  if (comment.author.id !== undefined) return comment.author.id === entry.operator.id
  return comment.author.login.toLowerCase() === entry.operator.login.toLowerCase()
}

/**
 * Whether a comment that dispatched a run may make it pending. Only the operator's comment counts. A
 * created comment must also mention the bot, as the relay requires; an edit needs no mention, because
 * the operator may be editing a result into an older comment.
 */
export function isAuthorizedTrigger(comment: CommentLike, entry: ProgramEntry, event: CommentEvent): boolean {
  if (!isOperatorComment(comment, entry)) return false
  return event === 'edited' || /@fro-bot/i.test(comment.body)
}

/**
 * The confirmed repos that are still public and have no Project item yet, in config order. A repo that
 * turned private is left out, so it never triggers a bootstrap. Names compare ignoring case.
 */
export function confirmedReposMissing(
  entry: ProgramEntry,
  items: readonly {readonly content_repo: string}[],
  publicRepos: ReadonlySet<string>,
): ConfirmedRepo[] {
  const present = new Set(items.map(item => item.content_repo.toLowerCase()))
  const visible = new Set([...publicRepos].map(name => name.toLowerCase()))
  return (entry.repos ?? []).filter(repo => {
    const folded = repo.nameWithOwner.toLowerCase()
    return visible.has(folded) && !present.has(folded)
  })
}

/**
 * The repos of `repos` that the config on the default branch still confirms for program `key`: the same
 * repo (name ignoring case, and node ID, so a deleted and recreated repo is another repo) listed under the
 * same key. A program that is absent there keeps nothing. A run built from an older revision, such as a
 * re-run of a partial bootstrap, uses this to drop whatever has since been removed.
 */
export function reposConfirmedOnDefaultBranch(
  repos: readonly ConfirmedRepo[],
  config: ProgramTrackers,
  key: string,
): ConfirmedRepo[] {
  const confirmed = config.programs.find(program => program.key === key)?.repos ?? []
  return repos.filter(repo =>
    confirmed.some(
      other => other.nameWithOwner.toLowerCase() === repo.nameWithOwner.toLowerCase() && other.nodeId === repo.nodeId,
    ),
  )
}

/**
 * Split the confirmed repos that need a bootstrap into those the tracker can file in and those with issues
 * disabled, which it cannot. Both lists keep config order; names compare ignoring case.
 */
export function partitionBootstrapRepos(
  missing: readonly ConfirmedRepo[],
  issuesDisabled: ReadonlySet<string>,
): {ready: ConfirmedRepo[]; blocked: ConfirmedRepo[]} {
  const disabled = new Set([...issuesDisabled].map(name => name.toLowerCase()))
  const isBlocked = (repo: ConfirmedRepo): boolean => disabled.has(repo.nameWithOwner.toLowerCase())
  return {ready: missing.filter(repo => !isBlocked(repo)), blocked: missing.filter(repo => isBlocked(repo))}
}

/** Whether a repository visibility value, from `gh api` or `gh repo view`, means public. */
export function isPublicVisibility(value: string): boolean {
  return value.toLowerCase() === 'public'
}
