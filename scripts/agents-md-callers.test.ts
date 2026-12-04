/**
 * Pins which `fro-bot/agent` steps receive the root `AGENTS.md` in `system-prompt-append`, and how the file is read.
 * The `persona` step of each job reads it from the default branch ref (never the checkout) and outputs it as an
 * `<agents_md>` block; a default branch without the file leaves the output empty and the step still succeeds.
 *
 * Every `fro-bot/agent` step in `.github/workflows/` must appear in exactly one table: {@link AGENTS_MD_ON}
 * (its `system-prompt-append` carries the output) or {@link AGENTS_MD_OFF} (the step has no
 * `system-prompt-append`). A new agent step fails here until it is classified.
 */

import {spawnSync} from 'node:child_process'
import {mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join, resolve} from 'node:path'
import process from 'node:process'
import {afterEach, describe, expect, it} from 'vitest'
import {parse} from 'yaml'

const WORKFLOWS_DIR = resolve(import.meta.dirname, '../.github/workflows')
const AGENT_PREFIX = 'fro-bot/agent@'
const APPEND = 'system-prompt-append'
// Literal GitHub Actions expression syntax, split to dodge eslint's no-template-curly-in-string rule.
const OPEN = '$' + '{{'
const expr = (body: string): string => `${OPEN} ${body} }}`
const AGENTS_OUTPUT = expr('steps.persona.outputs.agents')
const AGENTS_ENV = expr('env.AGENTS_MD')

interface Step {
  id?: string
  uses?: string
  env?: Record<string, unknown>
  run?: string
  with?: Record<string, unknown>
}

interface Workflow {
  jobs?: Record<string, {steps?: Step[]}>
}

/** The Fro Bot jobs and the survey: each reads `AGENTS.md` once in its `persona` step. */
const AGENTS_MD_ON: readonly string[] = [
  'fro-bot.yaml/fro-bot/fro-bot-agent',
  'fro-bot.yaml/fro-bot-remediate/fro-bot-agent',
  'fro-bot.yaml/fro-bot-observe/fro-bot-agent',
  'survey-repo.yaml/survey-repo/survey-agent',
  'survey-repo.yaml/survey-repo/survey-agent-retry-1',
  'survey-repo.yaml/survey-repo/survey-agent-retry-2',
]

/** These steps carry no standing context: the trace audit reads raw trace text, and the rest run a fixed prompt. */
const AGENTS_MD_OFF: readonly string[] = [
  'fro-bot.yaml/fro-bot-trace-audit/fro-bot-agent',
  'capture-learnings.yaml/capture-learnings/agent',
  'capture-patterns.yaml/open/agent',
  'draft-solutions.yaml/draft/agent',
]

const PERSONA_JOBS: readonly string[] = [
  'fro-bot.yaml/fro-bot',
  'fro-bot.yaml/fro-bot-remediate',
  'fro-bot.yaml/fro-bot-observe',
  'survey-repo.yaml/survey-repo',
]

function readJobs(): {file: string; job: string; steps: Step[]}[] {
  const jobs: {file: string; job: string; steps: Step[]}[] = []
  for (const file of readdirSync(WORKFLOWS_DIR).filter(name => name.endsWith('.yaml'))) {
    const workflow = parse(readFileSync(resolve(WORKFLOWS_DIR, file), 'utf8')) as Workflow
    for (const [job, body] of Object.entries(workflow.jobs ?? {})) {
      jobs.push({file, job, steps: body.steps ?? []})
    }
  }
  return jobs
}

function agentSteps(): {key: string; step: Step; steps: Step[]}[] {
  return readJobs().flatMap(({file, job, steps}) =>
    steps
      .filter(step => step.uses?.startsWith(AGENT_PREFIX) === true)
      .map(step => ({key: `${file}/${job}/${step.id ?? '(no id)'}`, step, steps})),
  )
}

function personaStep(jobKey: string): Step {
  const found = readJobs().find(({file, job}) => `${file}/${job}` === jobKey)
  const step = found?.steps.find(candidate => candidate.id === 'persona')
  if (step === undefined) throw new TypeError(`no persona step in ${jobKey}`)
  return step
}

describe('AGENTS.md callers: the classification is total', () => {
  it('puts every fro-bot/agent step in exactly one table', () => {
    expect(
      agentSteps()
        .map(found => found.key)
        .toSorted(),
    ).toStrictEqual([...AGENTS_MD_ON, ...AGENTS_MD_OFF].toSorted())
  })
})

describe('AGENTS.md callers: the system prompt', () => {
  it.each(AGENTS_MD_ON)('%s appends the persona step AGENTS.md output after the persona', key => {
    const found = agentSteps().find(candidate => candidate.key === key)
    expect(found, key).toBeDefined()
    const append = String(found?.step.with?.[APPEND] ?? '')
    const personaEnd = append.indexOf('</persona>')
    const viaEnv = append.includes(AGENTS_ENV) && found?.step.env?.AGENTS_MD === AGENTS_OUTPUT
    const reference = viaEnv ? AGENTS_ENV : AGENTS_OUTPUT

    expect(personaEnd, key).toBeGreaterThan(-1)
    expect(append.includes(reference), key).toBe(true)
    expect(append.indexOf(reference), key).toBeGreaterThan(personaEnd)
    expect(String(found?.step.with?.prompt ?? ''), key).not.toContain(reference)
  })

  it.each(AGENTS_MD_ON)('%s runs after a persona step in the same job', key => {
    const found = agentSteps().find(candidate => candidate.key === key)
    const personaAt = found?.steps.findIndex(candidate => candidate.id === 'persona') ?? -1

    expect(personaAt, key).toBeGreaterThan(-1)
    expect(personaAt, key).toBeLessThan(found?.steps.indexOf(found.step) ?? -1)
  })

  it.each(AGENTS_MD_OFF)('%s has no system-prompt-append', key => {
    const found = agentSteps().find(candidate => candidate.key === key)

    expect(found, key).toBeDefined()
    expect(found?.step.with ?? {}, key).not.toHaveProperty(APPEND)
  })
})

describe('AGENTS.md callers: the persona step reads the default branch', () => {
  const dirs: string[] = []

  afterEach(() => {
    for (const dir of dirs.splice(0)) rmSync(dir, {recursive: true, force: true})
  })

  /**
   * A repository whose `refs/remotes/origin/main` holds `defaultFiles`. `checkout.committed` lands in one more commit
   * on the checked-out branch, so `HEAD` is not the default branch ref; `checkout.uncommitted` is written after that.
   */
  function makeRepo(
    defaultFiles: Record<string, string>,
    checkout: {committed?: Record<string, string>; uncommitted?: Record<string, string>} = {},
  ): string {
    const dir = mkdtempSync(join(tmpdir(), 'agents-md-callers-'))
    dirs.push(dir)
    const git = (...args: string[]): void => {
      const result = spawnSync('git', ['-c', 'commit.gpgsign=false', ...args], {
        cwd: dir,
        encoding: 'utf8',
        env: {
          ...process.env,
          GIT_CONFIG_GLOBAL: '/dev/null',
          GIT_CONFIG_SYSTEM: '/dev/null',
          GIT_AUTHOR_NAME: 'test',
          GIT_AUTHOR_EMAIL: 'test@example.test',
          GIT_COMMITTER_NAME: 'test',
          GIT_COMMITTER_EMAIL: 'test@example.test',
        },
      })
      if (result.status !== 0) throw new Error(`git ${args.join(' ')}: ${result.stderr}`)
    }
    const write = (files: Record<string, string>): void => {
      for (const [path, content] of Object.entries(files)) {
        mkdirSync(join(dir, path, '..'), {recursive: true})
        writeFileSync(join(dir, path), content)
      }
    }
    git('init', '-q', '-b', 'main')
    write(defaultFiles)
    git('add', '-A')
    git('commit', '-q', '-m', 'seed')
    git('update-ref', 'refs/remotes/origin/main', 'HEAD')
    if (checkout.committed !== undefined) {
      write(checkout.committed)
      git('add', '-A')
      git('commit', '-q', '-m', 'checkout branch')
    }
    write(checkout.uncommitted ?? {})
    return dir
  }

  function runPersona(
    jobKey: string,
    dir: string,
    defaultBranch = 'main',
  ): {status: number; outputs: Map<string, string>} {
    const outputFile = join(dir, '..', `${dir.split('/').pop() ?? 'out'}.output`)
    writeFileSync(outputFile, '')
    dirs.push(outputFile)
    const result = spawnSync('bash', ['-e', '-c', String(personaStep(jobKey).run ?? '')], {
      cwd: dir,
      encoding: 'utf8',
      env: {
        ...process.env,
        DEFAULT_BRANCH: defaultBranch,
        GITHUB_OUTPUT: outputFile,
        GIT_CONFIG_GLOBAL: '/dev/null',
        GIT_CONFIG_SYSTEM: '/dev/null',
      },
    })
    const outputs = new Map<string, string>()
    let name: string | undefined
    let delimiter = ''
    let body: string[] = []
    for (const line of readFileSync(outputFile, 'utf8').split('\n')) {
      if (name === undefined) {
        const start = /^(\w+)<<(\S+)$/.exec(line)
        if (start !== null) {
          name = start[1]
          delimiter = start[2] ?? ''
          body = []
        }
      } else if (line === delimiter) {
        outputs.set(name, body.join('\n'))
        name = undefined
      } else {
        body.push(line)
      }
    }
    return {status: result.status ?? -1, outputs}
  }

  const PERSONA = {'persona/fro-bot-persona.md': 'persona text\n'}

  it.each(PERSONA_JOBS)('%s outputs the default branch AGENTS.md in an agents_md block', jobKey => {
    const dir = makeRepo({...PERSONA, 'AGENTS.md': 'default rules\n'})
    const {status, outputs} = runPersona(jobKey, dir)

    expect(status).toBe(0)
    expect(outputs.get('content')).toContain('persona text')
    expect(outputs.get('agents')).toBe('<agents_md>\ndefault rules\n</agents_md>')
  })

  it.each(PERSONA_JOBS)('%s appends nothing and still succeeds when the default branch has no AGENTS.md', jobKey => {
    const dir = makeRepo(PERSONA)
    const {status, outputs} = runPersona(jobKey, dir)

    expect(status).toBe(0)
    expect(outputs.get('content')).toContain('persona text')
    expect(outputs.has('agents')).toBe(false)
  })

  it.each(PERSONA_JOBS)('%s binds DEFAULT_BRANCH to the repository default branch', jobKey => {
    expect(personaStep(jobKey).env?.DEFAULT_BRANCH).toBe(expr('github.event.repository.default_branch'))
  })

  it.each(PERSONA_JOBS)('%s ignores an AGENTS.md that exists only in the checkout', jobKey => {
    const committed = runPersona(jobKey, makeRepo(PERSONA, {committed: {'AGENTS.md': 'checkout rules\n'}}))
    const uncommitted = runPersona(jobKey, makeRepo(PERSONA, {uncommitted: {'AGENTS.md': 'checkout rules\n'}}))

    for (const {status, outputs} of [committed, uncommitted]) {
      expect(status).toBe(0)
      expect(outputs.has('agents')).toBe(false)
    }
  })

  it.each(PERSONA_JOBS)('%s emits only the default branch AGENTS.md when the checkout HEAD differs', jobKey => {
    const dir = makeRepo(
      {...PERSONA, 'AGENTS.md': 'default rules\n'},
      {committed: {'AGENTS.md': 'checkout rules\n'}, uncommitted: {'AGENTS.md': 'edited checkout rules\n'}},
    )
    const {status, outputs} = runPersona(jobKey, dir)

    expect(status).toBe(0)
    expect(outputs.get('agents')).toBe('<agents_md>\ndefault rules\n</agents_md>')
  })

  it.each(PERSONA_JOBS)('%s fails when the default branch ref cannot be read', jobKey => {
    const dir = makeRepo({...PERSONA, 'AGENTS.md': 'default rules\n'})
    const {status, outputs} = runPersona(jobKey, dir, 'missing')

    expect(status).not.toBe(0)
    expect(outputs.has('agents')).toBe(false)
  })
})
