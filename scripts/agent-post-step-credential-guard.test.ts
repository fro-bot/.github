/**
 * Repo-wide guard: in any job containing a `fro-bot/agent` step, no step AFTER the agent
 * step may reference a credential the model doesn't already hold — and neither may any
 * mechanism that hands a credential to the whole job (inherited env, `secrets: inherit`,
 * a reusable-workflow call, or a local composite action a post-agent step invokes).
 *
 * The agent's shell can rewrite checked-out code and PATH on its own runner. Any LATER
 * step in the SAME job that runs with a stronger credential is an escalation path — even
 * if that credential was minted BEFORE the agent step ran (the agent had the whole
 * remainder of the job to tamper with the code/PATH that later step will execute).
 *
 * A credential reference is one of:
 *   - `secrets.<NAME>` for any secret other than the exact one passed as the agent
 *     step's own `github-token` input (the model already holds that one)
 *   - `steps.<id>.outputs.token` (the shape every App-token mint in this repo produces),
 *     whether minted before or after the agent step
 *   - `github.token` / `secrets.GITHUB_TOKEN` (treated as aliases), unless the agent's
 *     own `github-token` input was itself `github.token`/`secrets.GITHUB_TOKEN`
 *
 * Beyond scanning each post-agent step's own `env`/`with`/`run`, this guard also fails on:
 *   (a) a job-level or workflow-level `env:` value referencing a credential — every step
 *       in the job, including post-agent ones, inherits both.
 *   (b) `secrets: inherit` on the job, or a job-level `uses:` pointing at a reusable
 *       workflow (`.github/workflows/*.y*ml`) — both hand the whole job a credential set.
 *   (c) a post-agent step whose `uses:` is a local composite action
 *       (`./.github/actions/<name>`) whose `action.y*ml` itself references a credential
 *       in its `inputs` defaults or `steps`.
 *   (d) ANY `actions/create-github-app-token` step in the job, before or after the agent.
 *       That action declares a `post:` phase which re-reads its own `with:` inputs
 *       (client-id, private-key) and `core.getState('token')` from runner state after every
 *       main step in the job — including the agent step. Its compiled `post.cjs` lives in
 *       the runner's `_actions` tree, which the agent's shell can tamper with as the same
 *       user, so a PRE-agent mint is exposed exactly like a post-agent one would be.
 *   (e) a PRE-agent `uses:` step whose `with:`/`env:` carries a credential other than the
 *       agent's own — the same `post:`-phase re-exposure mechanism as (d), generalized to
 *       any action (not just create-github-app-token) that has one.
 *
 * One narrow exemption to (e): the pre-agent `./.github/actions/knowledge-mcp-config` step may carry
 * `secrets.OPENCODE_CONFIG`, and only that secret, when the agent step's `opencode-config` input reads
 * that step's `opencode-config` output. The action builds the config the agent itself receives, so the
 * model already holds the value, and a local composite action has no `post:` phase to re-run later.
 * The pre-agent `./.github/actions/traces-mcp-config` step gets the same exemption for `secrets.OPENCODE_CONFIG`
 * and `secrets.TRACES_READER_TOKEN`, and only when the agent step also sets `isolate-agent: 'true'`: the token
 * goes into a literal header that the isolated agent's key proxy brokers, so the sandbox never holds it.
 *
 * Supersedes the narrower `agent-token-mint-order-guard.test.ts` (which only caught a
 * token MINTED after the agent step, not one minted before and merely reused after).
 *
 * Non-vacuity: asserts the exact number of agent-containing jobs inspected.
 */

import {existsSync, readdirSync, readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {describe, expect, it} from 'vitest'
import {parse} from 'yaml'

interface WorkflowStep {
  name?: string
  id?: string
  uses?: string
  env?: Record<string, unknown>
  with?: Record<string, unknown>
  run?: string
}

interface WorkflowJob {
  steps?: WorkflowStep[]
  env?: Record<string, unknown>
  secrets?: unknown
  uses?: string
}

interface WorkflowRoot {
  jobs: Record<string, WorkflowJob>
  env?: Record<string, unknown>
}

function assertWorkflowShape(value: unknown): asserts value is WorkflowRoot {
  if (typeof value !== 'object' || value === null || !('jobs' in value)) {
    throw new TypeError('workflow file does not have expected jobs shape')
  }
}

const AGENT_USES_PREFIX = 'fro-bot/agent@'
const APP_TOKEN_USES_PREFIX = 'actions/create-github-app-token@'
const LOCAL_ACTION_USES_PATTERN = /^\.\/\.github\/actions\/([\w-]+)\/?$/
const REUSABLE_WORKFLOW_USES_PATTERN = /\.github\/workflows\/[\w-]+\.ya?ml/

/** Matches a single credential-shaped token within a larger string (not anchored). */
const CREDENTIAL_REF_PATTERNS = [/secrets\.\w+/g, /steps\.[\w-]+\.outputs\.token/g, /github\.token/g]

/** Wider net for composite-action content: also flags a bare GITHUB_TOKEN reference. */
const COMPOSITE_ACTION_CREDENTIAL_PATTERNS = [...CREDENTIAL_REF_PATTERNS, /\bGITHUB_TOKEN\b/g]

/**
 * The local composite actions that build the agent's own `opencode-config`, and the secrets each may carry.
 * The traces builder also carries the reader token, which it puts in a literal `Authorization` header of the
 * config. That is safe only because the isolated agent's key proxy brokers the header and rewrites it to a loopback
 * route, so the token never enters the sandbox config: its exemption therefore needs `isolate-agent: 'true'`.
 */
const CONFIG_BUILDERS: Readonly<Record<string, {secrets: readonly string[]; needsIsolation: boolean}>> = {
  './.github/actions/knowledge-mcp-config': {secrets: ['secrets.OPENCODE_CONFIG'], needsIsolation: false},
  './.github/actions/traces-mcp-config': {
    secrets: ['secrets.OPENCODE_CONFIG', 'secrets.TRACES_READER_TOKEN'],
    needsIsolation: true,
  },
}

/**
 * The secrets `step` may carry as a config-builder action whose output the agent step reads as its
 * `opencode-config`. Tied to the agent step's input on purpose: the same action wired anywhere else gets none.
 */
function configBuilderSecrets(step: WorkflowStep, agentStep: WorkflowStep | undefined): readonly string[] {
  const builder = CONFIG_BUILDERS[step.uses ?? '']
  if (builder === undefined || step.id === undefined) return []
  if (builder.needsIsolation && agentStep?.with?.['isolate-agent'] !== 'true') return []
  const feeds = String(agentStep?.with?.['opencode-config'] ?? '').includes(`steps.${step.id}.outputs.opencode-config`)
  return feeds ? builder.secrets : []
}

function findRefs(text: string, patterns: RegExp[]): string[] {
  const found: string[] = []
  for (const pattern of patterns) {
    for (const match of text.matchAll(pattern)) found.push(match[0])
  }
  return found
}

function findCredentialRefs(text: string): string[] {
  return findRefs(text, CREDENTIAL_REF_PATTERNS)
}

/** `secrets.GITHUB_TOKEN` and `github.token` are the same credential under different spellings. */
function normalizeCredentialRef(ref: string): string {
  return ref === 'secrets.GITHUB_TOKEN' ? 'github.token' : ref
}

function stepText(step: WorkflowStep): string {
  const envValues = Object.values(step.env ?? {}).map(value => String(value))
  const withValues = Object.values(step.with ?? {}).map(value => String(value))
  const runText = step.run ?? ''
  return [...envValues, ...withValues, runText].join('\n')
}

function envText(env: Record<string, unknown> | undefined): string {
  return Object.values(env ?? {})
    .map(value => String(value))
    .join('\n')
}

interface Violation {
  step: string
  ref: string
}

export interface ScanAgentJobParams {
  job: WorkflowJob
  workflowEnv?: Record<string, unknown>
  /**
   * Resolves a local composite action's `action.y*ml` content by action-dir name (the
   * capture group from `./.github/actions/<name>`). Returns `undefined` if unresolvable —
   * the scan then reports an `unresolved composite action` violation rather than silently
   * skipping it, so a future action rename/removal fails loudly instead of going dark.
   */
  resolveCompositeAction: (actionName: string) => string | undefined
}

export interface ScanAgentJobResult {
  agentCredential: string | undefined
  violations: Violation[]
}

/**
 * Pure detection core, factored out so every rule can be exercised against in-memory
 * fixture jobs (see the `describe.each` blocks below) as well as the real workflow files.
 */
export function scanAgentJob(params: ScanAgentJobParams): ScanAgentJobResult {
  const {job, workflowEnv, resolveCompositeAction} = params
  const steps = job.steps ?? []
  const agentStepIndex = steps.findIndex(step => (step.uses ?? '').startsWith(AGENT_USES_PREFIX))
  if (agentStepIndex === -1) {
    return {agentCredential: undefined, violations: []}
  }

  const agentStep = steps[agentStepIndex]
  const agentTokenInput = String(agentStep?.with?.['github-token'] ?? '')
  const agentCredentialRefs = findCredentialRefs(agentTokenInput).map(normalizeCredentialRef)
  const agentCredential = agentCredentialRefs[0]

  const violations: Violation[] = []

  const pushIfForeign = (label: string, refs: string[]) => {
    for (const ref of refs.map(normalizeCredentialRef)) {
      if (ref !== agentCredential) {
        violations.push({step: label, ref})
      }
    }
  }

  // Rule: post-agent step env/with/run. Exception (KTD7): a later step with a byte-identical
  // uses: may hold any subset of the first agent step's own credentials — attempt 1's model already read them, and the retry's output is still validated trusted-side.
  const agentStepRefs = new Set(
    findCredentialRefs(agentStep === undefined ? '' : stepText(agentStep)).map(normalizeCredentialRef),
  )
  for (const step of steps.slice(agentStepIndex + 1)) {
    const label = step.name ?? step.id ?? '(unnamed step)'
    const rawRefs = findCredentialRefs(stepText(step))
    const isSameActionRetry =
      agentStep !== undefined && typeof step.uses === 'string' && step.uses !== '' && step.uses === agentStep.uses
    if (isSameActionRetry) {
      for (const ref of rawRefs.map(normalizeCredentialRef)) {
        if (!agentStepRefs.has(ref)) violations.push({step: label, ref})
      }
      continue
    }
    pushIfForeign(label, rawRefs)
  }

  // Rule (a): workflow-level and job-level env — every step in the job inherits both.
  pushIfForeign('(workflow-level env)', findCredentialRefs(envText(workflowEnv)))
  pushIfForeign('(job-level env)', findCredentialRefs(envText(job.env)))

  // Rule (b): secrets: inherit, or a job-level uses: pointing at a reusable workflow.
  if (job.secrets === 'inherit') {
    violations.push({step: '(job: secrets: inherit)', ref: 'secrets: inherit'})
  }
  if (typeof job.uses === 'string' && REUSABLE_WORKFLOW_USES_PATTERN.test(job.uses)) {
    violations.push({step: '(job: uses reusable workflow)', ref: job.uses})
  }

  // Rule (c): a post-agent step that invokes a local composite action whose action.y*ml
  // itself references a credential in its inputs defaults or steps.
  for (const step of steps.slice(agentStepIndex + 1)) {
    const match = LOCAL_ACTION_USES_PATTERN.exec(step.uses ?? '')
    const actionName = match?.[1]
    if (actionName === undefined) continue
    const actionContent = resolveCompositeAction(actionName)
    const label = step.name ?? step.id ?? `(composite action: ${actionName})`
    if (actionContent === undefined) {
      violations.push({step: label, ref: `unresolved composite action: ${actionName}`})
      continue
    }
    pushIfForeign(label, findRefs(actionContent, COMPOSITE_ACTION_CREDENTIAL_PATTERNS))
  }

  // Rule (d): actions/create-github-app-token declares a `post:` phase that re-reads its
  // own `with:` inputs (client-id, private-key) and `core.getState('token')` from runner
  // state AFTER every main step in the job completes — including the agent step. The
  // action's compiled post.cjs lives in the runner's _actions tree, which the agent's
  // shell can tamper with. A pre-agent mint is therefore just as exposed as a post-agent
  // one: fail on ANY create-github-app-token step anywhere in an agent job.
  for (const step of steps) {
    if ((step.uses ?? '').startsWith(APP_TOKEN_USES_PREFIX)) {
      violations.push({step: step.name ?? step.id ?? '(unnamed step)', ref: 'actions/create-github-app-token'})
    }
  }

  // Rule (e): a PRE-agent uses: step whose with:/env: carries a credential other than the
  // agent's own. Its post: phase (if any) re-exposes those inputs after the agent runs,
  // same mechanism as rule (d) but for third-party/other actions in general, not just
  // create-github-app-token specifically.
  for (const step of steps.slice(0, agentStepIndex)) {
    if (typeof step.uses !== 'string' || step.uses === '') continue
    const refs = findCredentialRefs(stepText(step))
    const exempt = configBuilderSecrets(step, agentStep)
    pushIfForeign(
      step.name ?? step.id ?? '(unnamed step)',
      refs.filter(ref => !exempt.includes(ref)),
    )
  }

  return {agentCredential, violations}
}

const workflowsDir = resolve(import.meta.dirname, '../.github/workflows')
const actionsDir = resolve(import.meta.dirname, '../.github/actions')
const workflowFiles = readdirSync(workflowsDir).filter(name => name.endsWith('.yaml') || name.endsWith('.yml'))

function resolveRepoCompositeAction(actionName: string): string | undefined {
  for (const ext of ['action.yml', 'action.yaml']) {
    const candidate = resolve(actionsDir, actionName, ext)
    if (existsSync(candidate)) return readFileSync(candidate, 'utf8')
  }
  return undefined
}

interface AgentJobRef {
  file: string
  job: string
  agentCredential: string | undefined
  violations: Violation[]
}

function findAgentJobs(): AgentJobRef[] {
  const found: AgentJobRef[] = []

  for (const file of workflowFiles) {
    const raw = readFileSync(resolve(workflowsDir, file), 'utf8')
    const parsed: unknown = parse(raw)
    assertWorkflowShape(parsed)

    for (const [jobName, job] of Object.entries(parsed.jobs)) {
      const steps = job.steps ?? []
      const hasAgentStep = steps.some(step => (step.uses ?? '').startsWith(AGENT_USES_PREFIX))
      if (!hasAgentStep) continue

      const {agentCredential, violations} = scanAgentJob({
        job,
        workflowEnv: parsed.env,
        resolveCompositeAction: resolveRepoCompositeAction,
      })

      found.push({file, job: jobName, agentCredential, violations})
    }
  }

  return found
}

describe('agent post-step credential guard', () => {
  const agentJobs = findAgentJobs()

  it('finds the expected number of jobs containing a fro-bot/agent step (non-vacuity check)', () => {
    // fro-bot.yaml: fro-bot, fro-bot-remediate, fro-bot-observe, fro-bot-trace-audit (4). survey-repo.yaml:
    // survey-repo (1). capture-learnings.yaml: capture-learnings (1). capture-patterns.yaml:
    // open (1). draft-solutions.yaml: agent (1). Total: 8.
    expect(agentJobs).toHaveLength(8)
  })

  it.each(agentJobs.length > 0 ? agentJobs.map(ref => [ref] as const) : [])(
    'agent job %o references no credential after its agent step, from inherited env, secrets: inherit, a reusable-workflow call, or a post-agent local composite action, other than the one the agent itself holds',
    ref => {
      expect(
        ref.violations,
        `${ref.file} > ${ref.job} (agent credential: ${ref.agentCredential ?? '(none found)'}) references a stronger/different credential`,
      ).toStrictEqual([])
    },
  )
})

describe('scanAgentJob (fixture-driven unit tests for each new rule)', () => {
  // Literal GitHub Actions expression syntax in fixture strings — split to dodge eslint's
  // no-template-curly-in-string rule (it can't tell this from a stray JS interpolation).
  const EXPR = '$' + '{{'

  const agentStep: WorkflowStep = {
    uses: 'fro-bot/agent@b711f08e4049ff0add1ec06859743b2dcb7764ce',
    with: {'github-token': `${EXPR} secrets.FRO_BOT_PAT }}`},
  }
  const noOpResolver = () => undefined

  it('is a no-op for a job with no agent step', () => {
    const result = scanAgentJob({
      job: {steps: [{name: 'echo', run: 'echo hi'}]},
      resolveCompositeAction: noOpResolver,
    })
    expect(result).toStrictEqual({agentCredential: undefined, violations: []})
  })

  it("passes clean for a job whose only post-agent reference is the agent's own credential", () => {
    const result = scanAgentJob({
      job: {steps: [agentStep, {name: 'echo agent token', run: `echo ${EXPR} secrets.FRO_BOT_PAT }}`}]},
      resolveCompositeAction: noOpResolver,
    })
    expect(result.violations).toStrictEqual([])
  })

  describe('rule (a): inherited env', () => {
    it('fails on a job-level env value referencing a foreign secret', () => {
      const result = scanAgentJob({
        job: {
          steps: [agentStep, {name: 'later', run: 'echo done'}],
          env: {X: `${EXPR} secrets.GATEWAY_WEBHOOK_SECRET }}`},
        },
        resolveCompositeAction: noOpResolver,
      })
      expect(result.violations).toStrictEqual([{step: '(job-level env)', ref: 'secrets.GATEWAY_WEBHOOK_SECRET'}])
    })

    it('fails on a workflow-level env value referencing a foreign secret', () => {
      const result = scanAgentJob({
        job: {steps: [agentStep, {name: 'later', run: 'echo done'}]},
        workflowEnv: {X: `${EXPR} secrets.GATEWAY_WEBHOOK_SECRET }}`},
        resolveCompositeAction: noOpResolver,
      })
      expect(result.violations).toStrictEqual([{step: '(workflow-level env)', ref: 'secrets.GATEWAY_WEBHOOK_SECRET'}])
    })

    it("does not flag a job-level env value that only references the agent's own credential", () => {
      const result = scanAgentJob({
        job: {
          steps: [agentStep, {name: 'later', run: 'echo done'}],
          env: {X: `${EXPR} secrets.FRO_BOT_PAT }}`},
        },
        resolveCompositeAction: noOpResolver,
      })
      expect(result.violations).toStrictEqual([])
    })

    it('fails on a job-level env value referencing github.token when the agent holds a different credential', () => {
      const result = scanAgentJob({
        job: {
          steps: [agentStep, {name: 'later', run: 'echo done'}],
          env: {X: `${EXPR} github.token }}`},
        },
        resolveCompositeAction: noOpResolver,
      })
      expect(result.violations).toStrictEqual([{step: '(job-level env)', ref: 'github.token'}])
    })
  })

  describe('rule (b): secrets: inherit / reusable-workflow uses', () => {
    it('fails on secrets: inherit', () => {
      const result = scanAgentJob({
        job: {steps: [agentStep], secrets: 'inherit'},
        resolveCompositeAction: noOpResolver,
      })
      expect(result.violations).toStrictEqual([{step: '(job: secrets: inherit)', ref: 'secrets: inherit'}])
    })

    it('fails on a job-level uses: pointing at a reusable workflow', () => {
      const result = scanAgentJob({
        job: {steps: [agentStep], uses: './.github/workflows/some-reusable.yaml'},
        resolveCompositeAction: noOpResolver,
      })
      expect(result.violations).toStrictEqual([
        {step: '(job: uses reusable workflow)', ref: './.github/workflows/some-reusable.yaml'},
      ])
    })

    it('does not flag a job-level uses: pointing at something that is not a reusable workflow path', () => {
      const result = scanAgentJob({
        job: {steps: [agentStep], uses: './.github/actions/setup'},
        resolveCompositeAction: noOpResolver,
      })
      expect(result.violations).toStrictEqual([])
    })
  })

  describe('rule (c): post-agent local composite action', () => {
    it('fails when a post-agent local composite action references a foreign secret in its inputs defaults', () => {
      const result = scanAgentJob({
        job: {
          steps: [agentStep, {name: 'run composite', uses: './.github/actions/leaky'}],
        },
        resolveCompositeAction: actionName => {
          expect(actionName).toBe('leaky')
          return [
            'inputs:',
            '  token:',
            `    default: ${EXPR} secrets.GATEWAY_WEBHOOK_SECRET }}`,
            'runs:',
            '  using: composite',
            '  steps: []',
          ].join('\n')
        },
      })
      expect(result.violations).toStrictEqual([{step: 'run composite', ref: 'secrets.GATEWAY_WEBHOOK_SECRET'}])
    })

    it('fails when a post-agent local composite action references github.token in a step', () => {
      const result = scanAgentJob({
        job: {
          steps: [agentStep, {name: 'run composite', uses: './.github/actions/leaky'}],
        },
        resolveCompositeAction: () =>
          [
            'runs:',
            '  using: composite',
            '  steps:',
            `    - run: echo ${EXPR} github.token }}`,
            '      shell: bash',
          ].join('\n'),
      })
      expect(result.violations).toStrictEqual([{step: 'run composite', ref: 'github.token'}])
    })

    it('fails when a post-agent local composite action references a bare GITHUB_TOKEN', () => {
      const result = scanAgentJob({
        job: {
          steps: [agentStep, {name: 'run composite', uses: './.github/actions/leaky'}],
        },
        resolveCompositeAction: () =>
          ['runs:', '  using: composite', '  steps:', '    - run: echo $GITHUB_TOKEN', '      shell: bash'].join('\n'),
      })
      expect(result.violations).toStrictEqual([{step: 'run composite', ref: 'GITHUB_TOKEN'}])
    })

    it('passes for a post-agent local composite action with no credential references', () => {
      const result = scanAgentJob({
        job: {
          steps: [agentStep, {name: 'run clean', uses: './.github/actions/clean'}],
        },
        resolveCompositeAction: () => ['runs:', '  using: composite', '  steps:', '    - run: echo hi'].join('\n'),
      })
      expect(result.violations).toStrictEqual([])
    })

    it('does not scan a PRE-agent local composite action', () => {
      const result = scanAgentJob({
        job: {
          steps: [{name: 'pre-agent setup', uses: './.github/actions/leaky'}, agentStep],
        },
        resolveCompositeAction: () => {
          throw new Error('must not resolve a pre-agent composite action')
        },
      })
      expect(result.violations).toStrictEqual([])
    })

    it('fails loudly (does not silently skip) when the composite action cannot be resolved', () => {
      const result = scanAgentJob({
        job: {
          steps: [agentStep, {name: 'run missing', uses: './.github/actions/does-not-exist'}],
        },
        resolveCompositeAction: () => undefined,
      })
      expect(result.violations).toStrictEqual([
        {step: 'run missing', ref: 'unresolved composite action: does-not-exist'},
      ])
    })
  })

  describe('rule (d): any actions/create-github-app-token step in the job, before or after the agent', () => {
    it('fails on a PRE-agent App-token mint', () => {
      const mintStep: WorkflowStep = {
        name: 'Mint App token',
        uses: 'actions/create-github-app-token@bcd2ba49218906704ab6c1aa796996da409d3eb1',
      }
      const result = scanAgentJob({
        job: {steps: [mintStep, agentStep]},
        resolveCompositeAction: noOpResolver,
      })
      expect(result.violations).toStrictEqual([{step: 'Mint App token', ref: 'actions/create-github-app-token'}])
    })

    it('fails on a POST-agent App-token mint', () => {
      const mintStep: WorkflowStep = {
        name: 'Mint App token',
        uses: 'actions/create-github-app-token@bcd2ba49218906704ab6c1aa796996da409d3eb1',
      }
      const result = scanAgentJob({
        job: {steps: [agentStep, mintStep]},
        resolveCompositeAction: noOpResolver,
      })
      expect(result.violations).toStrictEqual([{step: 'Mint App token', ref: 'actions/create-github-app-token'}])
    })

    it('passes for an agent job with no create-github-app-token step anywhere', () => {
      const result = scanAgentJob({
        job: {steps: [{name: 'checkout', uses: 'actions/checkout@abc'}, agentStep]},
        resolveCompositeAction: noOpResolver,
      })
      expect(result.violations).toStrictEqual([])
    })
  })

  describe("rule (e): a PRE-agent uses: step whose with:/env: carries a credential other than the agent's own", () => {
    it('fails on a pre-agent uses: step whose with: carries a foreign secret', () => {
      const result = scanAgentJob({
        job: {
          steps: [
            {
              name: 'pre-agent fetch',
              uses: 'some-org/some-action@abc',
              with: {token: `${EXPR} secrets.GATEWAY_WEBHOOK_SECRET }}`},
            },
            agentStep,
          ],
        },
        resolveCompositeAction: noOpResolver,
      })
      expect(result.violations).toStrictEqual([{step: 'pre-agent fetch', ref: 'secrets.GATEWAY_WEBHOOK_SECRET'}])
    })

    it('fails on a pre-agent uses: step whose env: carries a steps.*.outputs.token reference', () => {
      const result = scanAgentJob({
        job: {
          steps: [
            {name: 'mint', id: 'mint', uses: 'actions/create-github-app-token@abc'},
            {
              name: 'pre-agent use',
              uses: 'some-org/some-action@abc',
              env: {GH_TOKEN: `${EXPR} steps.mint.outputs.token }}`},
            },
            agentStep,
          ],
        },
        resolveCompositeAction: noOpResolver,
      })
      // Two violations expected: rule (d) on the mint step itself, and rule (e) on the
      // step that consumes its token before the agent runs.
      expect(result.violations).toStrictEqual([
        {step: 'mint', ref: 'actions/create-github-app-token'},
        {step: 'pre-agent use', ref: 'steps.mint.outputs.token'},
      ])
    })

    it("does not flag a pre-agent uses: step (e.g. checkout) that carries the agent's own credential", () => {
      const result = scanAgentJob({
        job: {
          steps: [
            {name: 'checkout', uses: 'actions/checkout@abc', with: {token: `${EXPR} secrets.FRO_BOT_PAT }}`}},
            agentStep,
          ],
        },
        resolveCompositeAction: noOpResolver,
      })
      expect(result.violations).toStrictEqual([])
    })

    describe('the config-builder exemption', () => {
      const configStep: WorkflowStep = {
        name: 'build config',
        id: 'knowledge-mcp',
        uses: './.github/actions/knowledge-mcp-config',
        with: {'opencode-config': `${EXPR} secrets.OPENCODE_CONFIG }}`},
      }
      const feedsConfig: WorkflowStep = {
        ...agentStep,
        with: {
          ...agentStep.with,
          'opencode-config': `${EXPR} steps.knowledge-mcp.outputs.opencode-config }}`,
        },
      }

      it('lets the config-builder step carry secrets.OPENCODE_CONFIG when the agent reads its output', () => {
        const result = scanAgentJob({job: {steps: [configStep, feedsConfig]}, resolveCompositeAction: noOpResolver})
        expect(result.violations).toStrictEqual([])
      })

      it('still flags any other secret on the config-builder step', () => {
        const result = scanAgentJob({
          job: {
            steps: [
              {...configStep, with: {...configStep.with, extra: `${EXPR} secrets.GATEWAY_WEBHOOK_SECRET }}`}},
              feedsConfig,
            ],
          },
          resolveCompositeAction: noOpResolver,
        })
        expect(result.violations).toStrictEqual([{step: 'build config', ref: 'secrets.GATEWAY_WEBHOOK_SECRET'}])
      })

      it('gives no exemption when the agent step does not read the step output', () => {
        const result = scanAgentJob({job: {steps: [configStep, agentStep]}, resolveCompositeAction: noOpResolver})
        expect(result.violations).toStrictEqual([{step: 'build config', ref: 'secrets.OPENCODE_CONFIG'}])
      })

      it('gives no exemption when the agent reads a different step id', () => {
        const result = scanAgentJob({
          job: {steps: [{...configStep, id: 'other'}, feedsConfig]},
          resolveCompositeAction: noOpResolver,
        })
        expect(result.violations).toStrictEqual([{step: 'build config', ref: 'secrets.OPENCODE_CONFIG'}])
      })

      it('gives no exemption to any other action, even one the agent reads', () => {
        const result = scanAgentJob({
          job: {steps: [{...configStep, uses: 'some-org/some-action@abc'}, feedsConfig]},
          resolveCompositeAction: noOpResolver,
        })
        expect(result.violations).toStrictEqual([{step: 'build config', ref: 'secrets.OPENCODE_CONFIG'}])
      })

      it('gives the same action no exemption after the agent step', () => {
        const result = scanAgentJob({
          job: {steps: [feedsConfig, {...configStep, name: 'late config'}]},
          resolveCompositeAction: () => 'name: knowledge-mcp-config',
        })
        expect(result.violations).toStrictEqual([{step: 'late config', ref: 'secrets.OPENCODE_CONFIG'}])
      })
    })

    describe('the traces config-builder exemption', () => {
      const isolatedAgent: WorkflowStep = {...agentStep, with: {...agentStep.with, 'isolate-agent': 'true'}}
      const tracesStep: WorkflowStep = {
        name: 'build traces config',
        id: 'traces-mcp',
        uses: './.github/actions/traces-mcp-config',
        with: {
          'opencode-config': `${EXPR} secrets.OPENCODE_CONFIG }}`,
          'traces-token': `${EXPR} secrets.TRACES_READER_TOKEN }}`,
        },
      }
      const feedsTraces: WorkflowStep = {
        ...isolatedAgent,
        with: {
          ...isolatedAgent.with,
          'opencode-config': `${EXPR} steps.traces-mcp.outputs.opencode-config }}`,
        },
      }

      it('lets the traces builder carry the raw config and the reader token when an isolated agent reads its output', () => {
        const result = scanAgentJob({job: {steps: [tracesStep, feedsTraces]}, resolveCompositeAction: noOpResolver})
        expect(result.violations).toStrictEqual([])
      })

      it('gives the reader token no exemption without isolate-agent', () => {
        const result = scanAgentJob({
          job: {steps: [tracesStep, {...feedsTraces, with: {...feedsTraces.with, 'isolate-agent': 'false'}}]},
          resolveCompositeAction: noOpResolver,
        })
        expect(result.violations).toStrictEqual([
          {step: 'build traces config', ref: 'secrets.OPENCODE_CONFIG'},
          {step: 'build traces config', ref: 'secrets.TRACES_READER_TOKEN'},
        ])
      })

      it('gives the reader token no exemption when the agent does not read the step output', () => {
        const result = scanAgentJob({job: {steps: [tracesStep, isolatedAgent]}, resolveCompositeAction: noOpResolver})
        expect(result.violations).toStrictEqual([
          {step: 'build traces config', ref: 'secrets.OPENCODE_CONFIG'},
          {step: 'build traces config', ref: 'secrets.TRACES_READER_TOKEN'},
        ])
      })

      it('still flags any other secret on the traces builder', () => {
        const result = scanAgentJob({
          job: {
            steps: [
              {...tracesStep, with: {...tracesStep.with, extra: `${EXPR} secrets.GATEWAY_WEBHOOK_SECRET }}`}},
              feedsTraces,
            ],
          },
          resolveCompositeAction: noOpResolver,
        })
        expect(result.violations).toStrictEqual([{step: 'build traces config', ref: 'secrets.GATEWAY_WEBHOOK_SECRET'}])
      })

      it('does not extend the reader token to the knowledge builder', () => {
        const result = scanAgentJob({
          job: {
            steps: [
              {
                name: 'build config',
                id: 'knowledge-mcp',
                uses: './.github/actions/knowledge-mcp-config',
                with: {'opencode-config': `${EXPR} secrets.TRACES_READER_TOKEN }}`},
              },
              {
                ...agentStep,
                with: {
                  ...agentStep.with,
                  'opencode-config': `${EXPR} steps.knowledge-mcp.outputs.opencode-config }}`,
                },
              },
            ],
          },
          resolveCompositeAction: noOpResolver,
        })
        expect(result.violations).toStrictEqual([{step: 'build config', ref: 'secrets.TRACES_READER_TOKEN'}])
      })

      it('gives the same action no exemption after the agent step', () => {
        const result = scanAgentJob({
          job: {steps: [feedsTraces, {...tracesStep, name: 'late traces config'}]},
          resolveCompositeAction: () => 'name: traces-mcp-config',
        })
        expect(result.violations).toStrictEqual([
          {step: 'late traces config', ref: 'secrets.OPENCODE_CONFIG'},
          {step: 'late traces config', ref: 'secrets.TRACES_READER_TOKEN'},
        ])
      })
    })

    it('does not flag a pre-agent uses: step with no with:/env: at all', () => {
      const result = scanAgentJob({
        job: {
          steps: [{name: 'setup', uses: './.github/actions/setup'}, agentStep],
        },
        resolveCompositeAction: noOpResolver,
      })
      expect(result.violations).toStrictEqual([])
    })
  })

  describe("KTD7: a retry step with a byte-identical uses: is exempt for a subset of the first agent step's own secrets", () => {
    const richAgentStepWith = {
      'github-token': `${EXPR} secrets.FRO_BOT_PAT }}`,
      'auth-json': `${EXPR} secrets.OPENCODE_AUTH_JSON }}`,
      'omo-providers': `${EXPR} secrets.OMO_PROVIDERS }}`,
    }
    const richAgentStep: WorkflowStep = {
      uses: 'fro-bot/agent@b711f08e4049ff0add1ec06859743b2dcb7764ce',
      with: richAgentStepWith,
    }

    it('passes for a retry step with the identical uses: and exactly the same secrets', () => {
      const retryStep: WorkflowStep = {name: 'retry', uses: richAgentStep.uses, with: {...richAgentStepWith}}
      const result = scanAgentJob({job: {steps: [richAgentStep, retryStep]}, resolveCompositeAction: noOpResolver})
      expect(result.violations).toStrictEqual([])
    })

    it('passes for a retry step with the identical uses: and a strict subset of the secrets', () => {
      const retryStep: WorkflowStep = {
        name: 'retry',
        uses: richAgentStep.uses,
        with: {'github-token': richAgentStepWith['github-token']},
      }
      const result = scanAgentJob({job: {steps: [richAgentStep, retryStep]}, resolveCompositeAction: noOpResolver})
      expect(result.violations).toStrictEqual([])
    })

    it('fails when the retry step pins a different SHA of the same action (uses: must match exactly, not just carry an allowed secret)', () => {
      const retryStep: WorkflowStep = {
        name: 'retry',
        uses: 'fro-bot/agent@0000000000000000000000000000000000000000',
        with: {'auth-json': richAgentStepWith['auth-json']},
      }
      const result = scanAgentJob({job: {steps: [richAgentStep, retryStep]}, resolveCompositeAction: noOpResolver})
      expect(result.violations).toStrictEqual([{step: 'retry', ref: 'secrets.OPENCODE_AUTH_JSON'}])
    })

    it('fails and names the extra secret when the retry step carries one beyond the first agent step', () => {
      const retryStep: WorkflowStep = {
        name: 'retry',
        uses: richAgentStep.uses,
        with: {...richAgentStepWith, extra: `${EXPR} secrets.GATEWAY_WEBHOOK_SECRET }}`},
      }
      const result = scanAgentJob({job: {steps: [richAgentStep, retryStep]}, resolveCompositeAction: noOpResolver})
      expect(result.violations).toStrictEqual([{step: 'retry', ref: 'secrets.GATEWAY_WEBHOOK_SECRET'}])
    })

    it("fails when a different action carries the first agent step's secrets (same secret alone does not exempt)", () => {
      const retryStep: WorkflowStep = {
        name: 'different action',
        uses: 'some-org/some-agent@abc',
        with: {token: richAgentStepWith['auth-json']},
      }
      const result = scanAgentJob({job: {steps: [richAgentStep, retryStep]}, resolveCompositeAction: noOpResolver})
      expect(result.violations).toStrictEqual([{step: 'different action', ref: 'secrets.OPENCODE_AUTH_JSON'}])
    })

    it("fails on a post-agent run: step referencing one of the first step's non-github-token secrets (exemption covers only same-action uses: steps)", () => {
      const runStep: WorkflowStep = {name: 'leak via run', run: `echo ${EXPR} secrets.OPENCODE_AUTH_JSON }}`}
      const result = scanAgentJob({job: {steps: [richAgentStep, runStep]}, resolveCompositeAction: noOpResolver})
      expect(result.violations).toStrictEqual([{step: 'leak via run', ref: 'secrets.OPENCODE_AUTH_JSON'}])
    })

    it('rule (e) still flags a pre-agent step using a different action with a foreign secret (unaffected by the retry exemption)', () => {
      const preAgentStep: WorkflowStep = {
        name: 'pre-agent foreign',
        uses: 'some-org/some-action@abc',
        with: {token: `${EXPR} secrets.GATEWAY_WEBHOOK_SECRET }}`},
      }
      const result = scanAgentJob({
        job: {steps: [preAgentStep, richAgentStep]},
        resolveCompositeAction: noOpResolver,
      })
      expect(result.violations).toStrictEqual([{step: 'pre-agent foreign', ref: 'secrets.GATEWAY_WEBHOOK_SECRET'}])
    })
  })
})
