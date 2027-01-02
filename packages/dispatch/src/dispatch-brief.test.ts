import type {
  CrossRepoDispatchOctokitClient,
  DispatchItem,
  DispatchOctokitClient,
  DispatchTarget,
  GateEntry,
  GoalState,
} from './dispatch-model.ts'
import {Buffer} from 'node:buffer'
import {describe, expect, it, vi} from 'vitest'
import {FRO_BOT_POLICY} from '../fixtures/fro-bot-policy.ts'
import {loadBriefFile, loadLiveRepository} from './dispatch-github.ts'
import {buildMarkerComment, extractMarker} from './dispatch-marker.ts'
import {HELD_MESSAGE, isGoalStateBody} from './dispatch-model.ts'
import {checkBriefIdentity, parseBriefDomain, parseBriefReference} from './dispatch-plan.ts'
import {parseDecomposition} from './dispatch-receipts.ts'
import {runDispatch, runTrack} from './dispatch-run.ts'

const REPO = {owner: 'fro-bot', repo: '.github'}
const COMMIT = 'a'.repeat(40)
const DASHBOARD: DispatchTarget = {owner: 'fro-bot', name: 'dashboard'}

interface MockComment {
  id: number
  body: string
  login: string
}

/** The smallest client `runDispatch` needs: comments in memory, every write recorded. */
function mockOctokit(comments: MockComment[]): DispatchOctokitClient {
  let nextId = comments.length + 1
  return {
    rest: {
      issues: {
        // The approver added the approval label.
        listEvents: async () => ({
          data: [
            {
              event: 'labeled',
              created_at: '2027-01-02T00:00:00Z',
              actor: {login: FRO_BOT_POLICY.approver},
              label: {name: 'dispatch-approved'},
            },
          ],
        }),
        listComments: async () => ({data: comments.map(c => ({id: c.id, body: c.body, user: {login: c.login}}))}),
        createComment: async params => {
          const comment = {id: nextId, body: params.body, login: 'fro-bot'}
          nextId += 1
          comments.push(comment)
          return {data: {id: comment.id}}
        },
        updateComment: async params => {
          const existing = comments.find(c => c.id === params.comment_id)
          if (existing !== undefined) existing.body = params.body
          return {}
        },
        update: async () => ({}),
        removeLabel: async () => ({}),
        listForRepo: async () => ({data: []}),
      },
      actions: {
        createWorkflowDispatch: async () => ({}),
        getWorkflowRun: async () => ({data: {status: null, conclusion: null}}),
      },
    },
  }
}

/** A registry row for `target`, with a node ID the base `GateEntry` has no field for yet. */
function row(target: DispatchTarget, nodeId: string | undefined, changes: Partial<GateEntry> = {}): GateEntry {
  return {
    owner: target.owner,
    name: target.name,
    has_fro_bot_workflow: true,
    private: false,
    ...(nodeId === undefined ? {} : {node_id: nodeId}),
    ...changes,
  }
}

function pendingGoal(target: DispatchTarget, prompt: string): {comments: MockComment[]; item: DispatchItem} {
  const checklist = `<!-- fro-bot:cross-repo-items:start -->\n- [ ] ${target.owner}/${target.name}: ${prompt}\n<!-- fro-bot:cross-repo-items:end -->`
  const parsed = parseDecomposition(checklist)
  const item = parsed.items[0]
  if (item === undefined) throw new TypeError('the fixture checklist did not parse')
  const state: GoalState = {goal: 'goal-1', items: [item], markerHash: ''}
  return {
    comments: [
      {id: 1, body: checklist, login: 'fro-bot'},
      {id: 2, body: buildMarkerComment(state), login: 'fro-bot'},
    ],
    item,
  }
}

async function dispatch(input: {
  comments: MockComment[]
  registry: GateEntry[]
  extra?: Record<string, unknown>
}): Promise<{
  counts: Awaited<ReturnType<typeof runDispatch>>['counts']
  dispatched: {owner: string; repo: string; prompt: string}[]
  comments: MockComment[]
}> {
  const dispatched: {owner: string; repo: string; prompt: string}[] = []
  const result = await runDispatch({
    policy: FRO_BOT_POLICY,
    octokit: mockOctokit(input.comments),
    event: {label: {name: 'dispatch-approved'}, sender: {login: FRO_BOT_POLICY.approver}, issue: {number: 42}},
    repo: REPO,
    approveLabel: 'dispatch-approved',
    loadRegistry: async () => input.registry,
    loadOtherOpenGoalMarkers: async () => [],
    createWorkflowDispatch: async params => {
      dispatched.push({owner: params.owner, repo: params.repo, prompt: params.inputs.prompt})
    },
    nonceSource: () => 'nonce-1',
    // A live repository that agrees with its registry row, unless a test says otherwise.
    loadLiveRepository: async target => ({
      nodeId: input.registry.find(entry => entry.owner === target.owner && entry.name === target.name)?.node_id ?? '',
      visibility: 'public',
    }),
    ...input.extra,
  })
  return {counts: result.counts, dispatched, comments: input.comments}
}

describe('runDispatch: a goal whose items carry no domain brief reference', () => {
  it('dispatches an item whatever node ID its registry row carries, and reads no brief', async () => {
    const goal = pendingGoal(DASHBOARD, 'Update the docs')
    const loadBriefFile = vi.fn(async () => '')

    const result = await dispatch({
      comments: goal.comments,
      registry: [row(DASHBOARD, 'R_anything')],
      extra: {loadBriefFile},
    })

    expect(result.counts).toMatchObject({dispatched: 1, blocked: 0})
    expect(result.dispatched).toHaveLength(1)
    expect(loadBriefFile).not.toHaveBeenCalled()
  })
})

/** The part of `program-domains.json` dispatch reads: one domain, its repositories and their node IDs. */
function briefFile(repos: readonly {nameWithOwner: string; nodeId: string}[], key = 'harness-tools'): string {
  return JSON.stringify({
    domains: [{key, repos, brief: {security: ['s'], automation: ['a'], developerExperience: ['d'], exceptions: []}}],
  })
}

const BRIEF_LINE = (commit = COMMIT, domain = 'harness-tools'): string =>
  `Bring this repository to the brief. Brief: program-domains.json@${commit}#${domain}. Part issue: https://github.com/fro-bot/dashboard/issues/3`

describe('parseBriefReference', () => {
  it('is null for a prompt that never names the domain file', () => {
    expect(parseBriefReference('Update the docs')).toBeNull()
  })

  it('reads the commit and the domain of the checklist line format', () => {
    expect(parseBriefReference(BRIEF_LINE())).toStrictEqual({commit: COMMIT, domain: 'harness-tools'})
  })

  it.each([
    ['the end of the prompt', `Do it. Brief: program-domains.json@${COMMIT}#harness-tools`],
    ['a full stop and a space', `Brief: program-domains.json@${COMMIT}#harness-tools. Part issue: x`],
    ['a space', `Brief: program-domains.json@${COMMIT}#harness-tools Part issue: x`],
    ['a newline', `Brief: program-domains.json@${COMMIT}#harness-tools\nPart issue: x`],
    ['the start of the prompt', `program-domains.json@${COMMIT}#harness-tools`],
  ])('reads a reference that ends at %s', (_name, prompt) => {
    expect(parseBriefReference(prompt)).toStrictEqual({commit: COMMIT, domain: 'harness-tools'})
  })

  it('reads a domain key of one character and one with digits and dashes', () => {
    expect(parseBriefReference(`Brief: program-domains.json@${COMMIT}#a`)).toMatchObject({domain: 'a'})
    expect(parseBriefReference(`Brief: program-domains.json@${COMMIT}#0-a-9`)).toMatchObject({domain: '0-a-9'})
  })

  it.each([
    ['a short commit', 'Brief: program-domains.json@abc123#harness-tools. Part issue: x'],
    ['an upper-case commit', `Brief: program-domains.json@${'A'.repeat(40)}#harness-tools.`],
    ['a missing domain', `Brief: program-domains.json@${COMMIT}. Part issue: x`],
    ['an empty domain', `Brief: program-domains.json@${COMMIT}#. Part issue: x`],
    ['a domain that starts with a dash', `Brief: program-domains.json@${COMMIT}#-x.`],
    ['an upper-case domain', `Brief: program-domains.json@${COMMIT}#Harness.`],
    ['a 41-character commit', `Brief: program-domains.json@${'a'.repeat(41)}#harness-tools.`],
    ['a missing @', `Brief: program-domains.json#harness-tools. Part issue: x`],
    ['a missing #', `Brief: program-domains.json@${COMMIT}harness-tools. Part issue: x`],
    ['a mention of the file with no reference', 'Read program-domains.json and report'],
    ['a path after the domain', `Brief: program-domains.json@${COMMIT}#safe/../../other. Part issue: x`],
    ['a path separator right after the domain', `Brief: program-domains.json@${COMMIT}#safe/other`],
    ['a dot that is not a full stop', `Brief: program-domains.json@${COMMIT}#safe.other`],
    ['a query after the domain', `Brief: program-domains.json@${COMMIT}#safe?x=1`],
    ['a path in front of the file name', `Brief: ../program-domains.json@${COMMIT}#harness-tools.`],
    ['a word glued to the file name', `Brief: my-program-domains.json@${COMMIT}#harness-tools.`],
  ])('is malformed for %s, so a half-written reference never passes as no reference', (_name, prompt) => {
    expect(parseBriefReference(prompt)).toBe('malformed')
  })

  it.each([
    [
      'a different reference after it',
      `${BRIEF_LINE()} Also Brief: program-domains.json@${'b'.repeat(40)}#harness-tools.`,
    ],
    ['the same reference twice', `${BRIEF_LINE()} ${BRIEF_LINE()}`],
    ['an unprefixed second reference', `${BRIEF_LINE()} program-domains.json@${'b'.repeat(40)}#other.`],
    ['a second mention with no reference', `${BRIEF_LINE()} See program-domains.json too.`],
    ['a half-written second mention', `${BRIEF_LINE()} program-domains.json@abc`],
  ])('is malformed for a prompt that carries %s: one reference only', (_name, prompt) => {
    expect(parseBriefReference(prompt)).toBe('malformed')
  })

  it('scales linearly on a prompt that repeats a near-miss, with no nested quantifier to backtrack', () => {
    const near = `program-domains.json@${'a'.repeat(39)} `.repeat(20_000)
    const started = performance.now()

    expect(parseBriefReference(near)).toBe('malformed')
    expect(performance.now() - started).toBeLessThan(1000)
  })
})

describe('parseBriefDomain', () => {
  const repos = [
    {nameWithOwner: 'Fro-Bot/Dashboard', nodeId: 'R_dash'},
    {nameWithOwner: 'marcusrbrown/systematic', nodeId: 'R_sys'},
  ]

  it('maps each repository of the domain, by lower-cased name, to its node ID', () => {
    const ids = parseBriefDomain(briefFile(repos), 'harness-tools')

    expect([...ids]).toStrictEqual([
      ['fro-bot/dashboard', 'R_dash'],
      ['marcusrbrown/systematic', 'R_sys'],
    ])
  })

  it('reads the domain by key among several', () => {
    const text = JSON.stringify({
      domains: [
        {key: 'other', repos: [{nameWithOwner: 'a/b', nodeId: 'R_other'}]},
        {key: 'harness-tools', repos},
      ],
    })

    expect(parseBriefDomain(text, 'harness-tools').get('fro-bot/dashboard')).toBe('R_dash')
  })

  it.each([
    ['text that is not JSON', 'not json'],
    ['JSON that is not an object', '[]'],
    ['no domains list', '{}'],
    ['a domains list that is not a list', '{"domains": {}}'],
    ['no such domain', briefFile(repos, 'other')],
    ['a domain with no repos list', '{"domains": [{"key": "harness-tools"}]}'],
    ['a repo with no node ID', briefFile([{nameWithOwner: 'a/b', nodeId: ''}])],
    ['a repo that is not an object', '{"domains": [{"key": "harness-tools", "repos": ["a/b"]}]}'],
    [
      'a repo listed twice, in any case',
      briefFile([
        {nameWithOwner: 'a/b', nodeId: 'R_1'},
        {nameWithOwner: 'A/B', nodeId: 'R_2'},
      ]),
    ],
    ['an empty domain', briefFile([])],
  ])('fails with one fixed message for %s', (_name, text) => {
    expect(() => parseBriefDomain(text, 'harness-tools')).toThrow(new Error('the domain brief cannot be read'))
  })

  it('names no content in the message', () => {
    expect(() => parseBriefDomain('{"secret-token-value": ', 'harness-tools')).toThrow(
      new Error('the domain brief cannot be read'),
    )
  })
})

describe('checkBriefIdentity', () => {
  const ids = new Map([['fro-bot/dashboard', 'R_dash']])
  const check = (registry: GateEntry[], target: DispatchTarget = DASHBOARD) =>
    checkBriefIdentity({registry, target, programIds: ids})

  it('passes a target whose one row carries the program node ID', () => {
    expect(check([row(DASHBOARD, 'R_dash')])).toBeNull()
  })

  it('matches the name ignoring case', () => {
    expect(check([row({owner: 'Fro-Bot', name: 'Dashboard'}, 'R_dash')])).toBeNull()
  })

  it('refuses a target the domain does not list at that commit', () => {
    const other = {owner: 'fro-bot', name: 'agent'}

    expect(check([row(other, 'R_agent')], other)).toBe('brief-identity-mismatch')
  })

  it('refuses a target with no registry row', () => {
    expect(check([row({owner: 'fro-bot', name: 'agent'}, 'R_agent')])).toBe('brief-identity-mismatch')
  })

  it('refuses a row whose node ID differs, as a repository reached by a renamed name does', () => {
    expect(check([row(DASHBOARD, 'R_someone_else')])).toBe('brief-identity-mismatch')
  })

  it.each([undefined, ''])('refuses a row whose node ID is %j', nodeId => {
    expect(check([row(DASHBOARD, nodeId)])).toBe('brief-identity-mismatch')
  })

  it('refuses a name that resolves to two rows, whatever their node IDs', () => {
    expect(check([row(DASHBOARD, 'R_dash'), row(DASHBOARD, 'R_dash')])).toBe('brief-identity-ambiguous')
    expect(check([row(DASHBOARD, 'R_dash'), row({owner: 'FRO-BOT', name: 'Dashboard'}, 'R_x')])).toBe(
      'brief-identity-ambiguous',
    )
  })

  it('refuses a node ID that another row also carries', () => {
    expect(check([row(DASHBOARD, 'R_dash'), row({owner: 'fro-bot', name: 'old-dashboard'}, 'R_dash')])).toBe(
      'brief-identity-ambiguous',
    )
  })

  it('ignores rows of other repositories with other node IDs', () => {
    expect(check([row({owner: 'fro-bot', name: 'agent'}, 'R_agent'), row(DASHBOARD, 'R_dash')])).toBeNull()
  })
})

describe('an item may carry a gate reason', () => {
  const body = (item: Record<string, unknown>): unknown => ({
    goal: 'g',
    items: [{id: 'item-1', target: {owner: 'a', name: 'b'}, promptHash: 'h', status: 'blocked', ...item}],
  })

  it.each([
    'brief-reference-invalid',
    'brief-content-invalid',
    'brief-identity-mismatch',
    'brief-identity-ambiguous',
    'target-not-public',
  ])('accepts %s', reason => {
    expect(isGoalStateBody(body({gateReason: reason}))).toBe(true)
  })

  it('accepts a marker item written before the field existed', () => {
    expect(isGoalStateBody(body({}))).toBe(true)
  })

  it.each(['declined', 'other', '', 3, 'brief-unreadable'])('rejects %j', reason => {
    expect(isGoalStateBody(body({gateReason: reason}))).toBe(false)
  })
})

/** The items of the last state marker written to the goal's comments. */
function items(comments: readonly MockComment[]): DispatchItem[] {
  return comments.map(comment => extractMarker(comment.body)).findLast(found => found !== null)?.state.items ?? []
}

describe('runDispatch: a goal whose item carries a domain brief reference', () => {
  const nodeIds = [{nameWithOwner: 'fro-bot/dashboard', nodeId: 'R_dash'}]
  const goal = () => pendingGoal(DASHBOARD, BRIEF_LINE())

  it('dispatches when the one registry row carries the program node ID, reading the brief at the pinned commit once', async () => {
    const loadBriefFile = vi.fn(async (_repo: unknown, _commit: string) => briefFile(nodeIds))

    const result = await dispatch({
      comments: goal().comments,
      registry: [row(DASHBOARD, 'R_dash')],
      extra: {loadBriefFile},
    })

    expect(result.counts).toMatchObject({dispatched: 1, blocked: 0})
    expect(result.dispatched).toHaveLength(1)
    expect(loadBriefFile).toHaveBeenCalledTimes(1)
    expect(loadBriefFile).toHaveBeenCalledWith(REPO, COMMIT)
  })

  it('reads one brief for two items that name the same commit', async () => {
    const second = {owner: 'fro-bot', name: 'agent'}
    const checklist = [
      '<!-- fro-bot:cross-repo-items:start -->',
      `- [ ] fro-bot/dashboard: ${BRIEF_LINE()}`,
      `- [ ] fro-bot/agent: ${BRIEF_LINE()}`,
      '<!-- fro-bot:cross-repo-items:end -->',
    ].join('\n')
    const parsed = parseDecomposition(checklist)
    const comments = [
      {id: 1, body: checklist, login: 'fro-bot'},
      {id: 2, body: buildMarkerComment({goal: 'goal-1', items: parsed.items, markerHash: ''}), login: 'fro-bot'},
    ]
    const loadBriefFile = vi.fn(async () =>
      briefFile([...nodeIds, {nameWithOwner: 'fro-bot/agent', nodeId: 'R_agent'}]),
    )

    const result = await dispatch({
      comments,
      registry: [row(DASHBOARD, 'R_dash'), row(second, 'R_agent')],
      extra: {loadBriefFile},
    })

    expect(result.counts.dispatched).toBe(2)
    expect(loadBriefFile).toHaveBeenCalledTimes(1)
  })

  it.each([
    ['a registry row with another node ID', [row(DASHBOARD, 'R_other')], 'brief-identity-mismatch'],
    ['a registry row with no node ID', [row(DASHBOARD, undefined)], 'brief-identity-mismatch'],
    [
      'two registry rows for the name',
      [row(DASHBOARD, 'R_dash'), row(DASHBOARD, 'R_dash')],
      'brief-identity-ambiguous',
    ],
  ])(
    'blocks the item and dispatches nothing for %s, with a fixed reason in the marker',
    async (_name, registry, reason) => {
      const result = await dispatch({
        comments: goal().comments,
        registry,
        extra: {loadBriefFile: async () => briefFile(nodeIds)},
      })

      expect(result.counts).toMatchObject({dispatched: 0, blocked: 1})
      expect(result.dispatched).toStrictEqual([])
      expect(items(result.comments)[0]).toMatchObject({status: 'blocked', gateReason: reason})
    },
  )

  it('blocks an item the domain does not list at the pinned commit', async () => {
    const result = await dispatch({
      comments: goal().comments,
      registry: [row(DASHBOARD, 'R_dash')],
      extra: {loadBriefFile: async () => briefFile([{nameWithOwner: 'fro-bot/agent', nodeId: 'R_agent'}])},
    })

    expect(result.dispatched).toStrictEqual([])
    expect(items(result.comments)[0]).toMatchObject({status: 'blocked', gateReason: 'brief-identity-mismatch'})
  })

  it.each([
    ['the file is not a brief', async () => 'not json'],
    ['the domain is missing', async () => briefFile(nodeIds, 'other-domain')],
  ])('blocks the item for good when %s at the pinned commit, which no retry changes', async (_name, loadBriefFile) => {
    const result = await dispatch({
      comments: goal().comments,
      registry: [row(DASHBOARD, 'R_dash')],
      extra: {loadBriefFile},
    })

    expect(result.dispatched).toStrictEqual([])
    expect(items(result.comments)[0]).toMatchObject({status: 'blocked', gateReason: 'brief-content-invalid'})
  })

  it.each([
    ['half written', 'Do it. Brief: program-domains.json@abc#harness-tools.'],
    ['followed by a path', `Do it. Brief: program-domains.json@${COMMIT}#safe/../../other. Part issue: x`],
    ['written twice', `${BRIEF_LINE()} ${BRIEF_LINE()}`],
    ['a bare mention of the file', 'Read program-domains.json and report'],
  ])('blocks for good an item whose reference is %s, reading no brief', async (_name, prompt) => {
    const invalid = pendingGoal(DASHBOARD, prompt)
    const loadBriefFile = vi.fn(async () => briefFile(nodeIds))

    const result = await dispatch({
      comments: invalid.comments,
      registry: [row(DASHBOARD, 'R_dash')],
      extra: {loadBriefFile},
    })

    expect(result.dispatched).toStrictEqual([])
    expect(items(result.comments)[0]).toMatchObject({status: 'blocked', gateReason: 'brief-reference-invalid'})
    expect(loadBriefFile).not.toHaveBeenCalled()
  })

  describe('a brief that cannot be read this run', () => {
    const failing = [
      ['the read fails', async () => Promise.reject(new Error('503 secret detail'))],
      ['the run has no way to read a brief', undefined],
    ] as const

    it.each(failing)('leaves the item pending, dispatches nothing and counts it held when %s', async (_name, load) => {
      const result = await dispatch({
        comments: goal().comments,
        registry: [row(DASHBOARD, 'R_dash')],
        extra: load === undefined ? {} : {loadBriefFile: load},
      })

      expect(result.dispatched).toStrictEqual([])
      expect(result.counts).toMatchObject({dispatched: 0, held: 1, deferred: 0, blocked: 0})
      const [item] = items(result.comments)
      expect(item).toMatchObject({status: 'pending', hold: 'brief-read-failed'})
      expect(item).not.toHaveProperty('gateReason')
      expect(JSON.stringify(items(result.comments))).not.toContain('secret')
    })

    it('leaves the goal open, and a re-approval with a readable brief dispatches it and clears the hold', async () => {
      const shared = goal().comments
      const first = await dispatch({
        comments: shared,
        registry: [row(DASHBOARD, 'R_dash')],
        extra: {loadBriefFile: async () => Promise.reject(new Error('503'))},
      })
      const second = await dispatch({
        comments: shared,
        registry: [row(DASHBOARD, 'R_dash')],
        extra: {loadBriefFile: async () => briefFile(nodeIds)},
      })

      expect(first.counts).toMatchObject({dispatched: 0, held: 1})
      expect(second.counts).toMatchObject({dispatched: 1, held: 0, blocked: 0})
      expect(second.dispatched).toHaveLength(1)
      expect(items(shared)[0]).toMatchObject({status: 'dispatched'})
      expect(items(shared)[0]).not.toHaveProperty('hold')
    })

    it('holds only the items that need the brief: the others of the goal dispatch', async () => {
      const agent = {owner: 'fro-bot', name: 'agent'}
      const checklist = [
        '<!-- fro-bot:cross-repo-items:start -->',
        `- [ ] fro-bot/dashboard: ${BRIEF_LINE()}`,
        '- [ ] fro-bot/agent: Update the agent docs',
        '<!-- fro-bot:cross-repo-items:end -->',
      ].join('\n')
      const parsed = parseDecomposition(checklist)
      const comments = [
        {id: 1, body: checklist, login: 'fro-bot'},
        {id: 2, body: buildMarkerComment({goal: 'goal-1', items: parsed.items, markerHash: ''}), login: 'fro-bot'},
      ]

      const result = await dispatch({
        comments,
        registry: [row(DASHBOARD, 'R_dash'), row(agent, 'R_agent')],
        extra: {loadBriefFile: async () => Promise.reject(new Error('503'))},
      })

      expect(result.dispatched.map(call => call.repo)).toStrictEqual(['agent'])
      expect(result.counts).toMatchObject({dispatched: 1, held: 1, blocked: 0})
    })

    it('still blocks for good on an identity mismatch found in a later run', async () => {
      const shared = goal().comments
      await dispatch({
        comments: shared,
        registry: [row(DASHBOARD, 'R_other')],
        extra: {loadBriefFile: async () => Promise.reject(new Error('503'))},
      })
      const second = await dispatch({
        comments: shared,
        registry: [row(DASHBOARD, 'R_other')],
        extra: {loadBriefFile: async () => briefFile(nodeIds)},
      })

      expect(second.dispatched).toStrictEqual([])
      expect(items(shared)[0]).toMatchObject({status: 'blocked', gateReason: 'brief-identity-mismatch'})
    })
  })

  it('reads no brief for a target the registry gate already refuses', async () => {
    const loadBriefFile = vi.fn(async () => briefFile(nodeIds))

    const result = await dispatch({
      comments: goal().comments,
      registry: [row(DASHBOARD, 'R_dash', {private: true})],
      extra: {loadBriefFile},
    })

    expect(result.counts).toMatchObject({dispatched: 0, blocked: 1})
    expect(loadBriefFile).not.toHaveBeenCalled()
    expect(items(result.comments)[0]).not.toHaveProperty('gateReason')
  })

  it('leaves another item of the same goal to dispatch', async () => {
    const agent = {owner: 'fro-bot', name: 'agent'}
    const checklist = [
      '<!-- fro-bot:cross-repo-items:start -->',
      `- [ ] fro-bot/dashboard: ${BRIEF_LINE()}`,
      '- [ ] fro-bot/agent: Update the agent docs',
      '<!-- fro-bot:cross-repo-items:end -->',
    ].join('\n')
    const parsed = parseDecomposition(checklist)
    const comments = [
      {id: 1, body: checklist, login: 'fro-bot'},
      {id: 2, body: buildMarkerComment({goal: 'goal-1', items: parsed.items, markerHash: ''}), login: 'fro-bot'},
    ]

    const result = await dispatch({
      comments,
      registry: [row(DASHBOARD, 'R_other'), row(agent, 'R_agent')],
      extra: {loadBriefFile: async () => briefFile(nodeIds)},
    })

    expect(result.dispatched.map(call => call.repo)).toStrictEqual(['agent'])
    expect(result.counts).toMatchObject({dispatched: 1, blocked: 1})
  })
})

function clientWith(getContent: (params: unknown) => Promise<unknown>): CrossRepoDispatchOctokitClient {
  return {rest: {...mockOctokit([]).rest, repos: {getContent: getContent as never}}}
}

describe("runDispatch: the target's live repository, read before any intent is written", () => {
  const nodeIds = [{nameWithOwner: 'fro-bot/dashboard', nodeId: 'R_dash'}]
  const goal = () => pendingGoal(DASHBOARD, BRIEF_LINE())
  const load = async () => briefFile(nodeIds)
  const live =
    (nodeId: string, visibility: string | null = 'public') =>
    async () => ({nodeId, visibility})

  it("reads it once for the target, after the identity check passes, and dispatches when it is the brief's and public", async () => {
    const loadLiveRepository = vi.fn(async (_target: DispatchTarget) => ({nodeId: 'R_dash', visibility: 'public'}))

    const result = await dispatch({
      comments: goal().comments,
      registry: [row(DASHBOARD, 'R_dash')],
      extra: {loadBriefFile: load, loadLiveRepository},
    })

    expect(result.counts).toMatchObject({dispatched: 1, held: 0, blocked: 0})
    expect(loadLiveRepository).toHaveBeenCalledTimes(1)
    expect(loadLiveRepository).toHaveBeenCalledWith(DASHBOARD)
  })

  it('blocks for good and dispatches nothing when the repository behind the name differs from the brief, however fresh the registry row looks', async () => {
    const result = await dispatch({
      comments: goal().comments,
      registry: [row(DASHBOARD, 'R_dash')],
      extra: {loadBriefFile: load, loadLiveRepository: live('R_reused_name')},
    })

    expect(result.dispatched).toStrictEqual([])
    expect(result.counts).toMatchObject({dispatched: 0, blocked: 1, held: 0})
    expect(items(result.comments)[0]).toMatchObject({status: 'blocked', gateReason: 'brief-identity-mismatch'})
    expect(items(result.comments).map(item => item.status)).not.toContain('intent')
  })

  it("blocks on the node ID first: another repository's visibility never decides", async () => {
    const result = await dispatch({
      comments: goal().comments,
      registry: [row(DASHBOARD, 'R_dash')],
      extra: {loadBriefFile: load, loadLiveRepository: live('R_reused_name', 'private')},
    })

    expect(items(result.comments)[0]).toMatchObject({status: 'blocked', gateReason: 'brief-identity-mismatch'})
  })

  it.each(['private', 'internal'])(
    'blocks for good, with no intent and no dispatch, when the matching repository is now %s though its registry row says public',
    async visibility => {
      const result = await dispatch({
        comments: goal().comments,
        registry: [row(DASHBOARD, 'R_dash', {private: false})],
        extra: {loadBriefFile: load, loadLiveRepository: live('R_dash', visibility)},
      })

      expect(result.dispatched).toStrictEqual([])
      expect(result.counts).toMatchObject({dispatched: 0, blocked: 1, held: 0})
      expect(items(result.comments)[0]).toMatchObject({status: 'blocked', gateReason: 'target-not-public'})
      expect(items(result.comments).map(item => item.status)).not.toContain('intent')
    },
  )

  it.each([
    ['no visibility', null],
    ['a visibility that is not one of the three', 'secret'],
    ['an empty visibility', ''],
    ['a visibility in another case', 'Public'],
  ])('holds the item, with no intent and no dispatch, when the live answer has %s', async (_name, visibility) => {
    const result = await dispatch({
      comments: goal().comments,
      registry: [row(DASHBOARD, 'R_dash')],
      extra: {loadBriefFile: load, loadLiveRepository: live('R_dash', visibility)},
    })

    expect(result.dispatched).toStrictEqual([])
    expect(result.counts).toMatchObject({dispatched: 0, held: 1, blocked: 0})
    expect(items(result.comments)[0]).toMatchObject({status: 'pending', hold: 'brief-read-failed'})
    expect(items(result.comments)[0]).not.toHaveProperty('gateReason')
    expect(items(result.comments).map(item => item.status)).not.toContain('intent')
  })

  it.each([
    ['the lookup fails', async () => Promise.reject(new Error('502 secret detail'))],
    ['the lookup answers no node ID', live('')],
  ])('holds the item, with no intent written, when %s', async (_name, loadLiveRepository) => {
    const result = await dispatch({
      comments: goal().comments,
      registry: [row(DASHBOARD, 'R_dash')],
      extra: {loadBriefFile: load, loadLiveRepository},
    })

    expect(result.dispatched).toStrictEqual([])
    expect(result.counts).toMatchObject({dispatched: 0, held: 1, blocked: 0})
    expect(items(result.comments)[0]).toMatchObject({status: 'pending', hold: 'brief-read-failed'})
    expect(JSON.stringify(items(result.comments))).not.toContain('secret')
  })

  it('holds the item when the run has no way to look the repository up', async () => {
    const result = await dispatch({
      comments: goal().comments,
      registry: [row(DASHBOARD, 'R_dash')],
      extra: {loadBriefFile: load, loadLiveRepository: undefined},
    })

    expect(result.dispatched).toStrictEqual([])
    expect(result.counts).toMatchObject({held: 1})
  })

  it('looks nothing up for an item the identity check already blocks, or one with no brief', async () => {
    const loadLiveRepository = vi.fn(live('R_dash'))
    const plain = pendingGoal(DASHBOARD, 'Update the docs')

    await dispatch({
      comments: goal().comments,
      registry: [row(DASHBOARD, 'R_other')],
      extra: {loadBriefFile: load, loadLiveRepository},
    })
    await dispatch({comments: plain.comments, registry: [row(DASHBOARD, 'R_other')], extra: {loadLiveRepository}})

    expect(loadLiveRepository).not.toHaveBeenCalled()
  })

  it('holds an item whose lookup fails but dispatches another of the same goal', async () => {
    const agent = {owner: 'fro-bot', name: 'agent'}
    const checklist = [
      '<!-- fro-bot:cross-repo-items:start -->',
      `- [ ] fro-bot/dashboard: ${BRIEF_LINE()}`,
      `- [ ] fro-bot/agent: ${BRIEF_LINE()}`,
      '<!-- fro-bot:cross-repo-items:end -->',
    ].join('\n')
    const parsed = parseDecomposition(checklist)
    const comments = [
      {id: 1, body: checklist, login: 'fro-bot'},
      {id: 2, body: buildMarkerComment({goal: 'goal-1', items: parsed.items, markerHash: ''}), login: 'fro-bot'},
    ]

    const result = await dispatch({
      comments,
      registry: [row(DASHBOARD, 'R_dash'), row(agent, 'R_agent')],
      extra: {
        loadBriefFile: async () => briefFile([...nodeIds, {nameWithOwner: 'fro-bot/agent', nodeId: 'R_agent'}]),
        loadLiveRepository: async (target: DispatchTarget) => {
          if (target.name === 'dashboard') throw new Error('502')
          return {nodeId: 'R_agent', visibility: 'public'}
        },
      },
    })

    expect(result.dispatched.map(call => call.repo)).toStrictEqual(['agent'])
    expect(result.counts).toMatchObject({dispatched: 1, held: 1})
  })
})

describe('runDispatch: a hold is counted whether or not the planner would have dispatched the item', () => {
  const nodeIds = [{nameWithOwner: 'fro-bot/dashboard', nodeId: 'R_dash'}]
  const inFlightElsewhere: GoalState = {
    goal: 'other',
    markerHash: '',
    items: [{id: 'item-9', target: DASHBOARD, promptHash: 'x', status: 'dispatched'}],
  }

  it('counts the held item when another open goal has the same target in flight, so the run can say so', async () => {
    const result = await dispatch({
      comments: pendingGoal(DASHBOARD, BRIEF_LINE()).comments,
      registry: [row(DASHBOARD, 'R_dash')],
      extra: {
        loadBriefFile: async () => Promise.reject(new Error('503')),
        loadOtherOpenGoalMarkers: async () => [inFlightElsewhere],
      },
    })

    expect(result.dispatched).toStrictEqual([])
    expect(result.counts).toMatchObject({held: 1, deferred: 1, dispatched: 0})
    expect(items(result.comments)[0]).toMatchObject({status: 'pending', hold: 'brief-read-failed'})
  })

  it('counts nothing as held for a deferred item whose reads all succeed', async () => {
    const result = await dispatch({
      comments: pendingGoal(DASHBOARD, BRIEF_LINE()).comments,
      registry: [row(DASHBOARD, 'R_dash')],
      extra: {loadBriefFile: async () => briefFile(nodeIds), loadOtherOpenGoalMarkers: async () => [inFlightElsewhere]},
    })

    expect(result.counts).toMatchObject({held: 0, deferred: 1, dispatched: 0})
  })
})

describe('parseBriefDomain: a domain key must name exactly one domain', () => {
  const repos = [{nameWithOwner: 'a/b', nodeId: 'R_1'}]

  it('fails with the fixed message when two domains carry the key, even with the same repos', () => {
    const text = JSON.stringify({
      domains: [
        {key: 'harness-tools', repos},
        {key: 'harness-tools', repos},
      ],
    })

    expect(() => parseBriefDomain(text, 'harness-tools')).toThrow(new Error('the domain brief cannot be read'))
  })

  it('still reads one domain among others with other keys', () => {
    const text = JSON.stringify({
      domains: [
        {key: 'other', repos},
        {key: 'harness-tools', repos},
      ],
    })

    expect([...parseBriefDomain(text, 'harness-tools').keys()]).toStrictEqual(['a/b'])
  })
})

describe('the held mark on an item', () => {
  const body = (item: Record<string, unknown>): unknown => ({
    goal: 'g',
    items: [{id: 'item-1', target: {owner: 'a', name: 'b'}, promptHash: 'h', status: 'pending', ...item}],
  })

  it('accepts the one fixed value', () => {
    expect(isGoalStateBody(body({hold: 'brief-read-failed'}))).toBe(true)
  })

  it.each(['', 'retry', 'brief-unreadable', 3, null])('rejects %j', hold => {
    expect(isGoalStateBody(body({hold}))).toBe(false)
  })

  it('exports the fixed instruction an operator reads', () => {
    expect(HELD_MESSAGE).toBe('brief read failed; remove and reapply dispatch-approved to retry')
  })
})

async function track(items: DispatchItem[]) {
  const state: GoalState = {goal: 'goal-1', items, markerHash: ''}
  const comments: MockComment[] = [{id: 2, body: buildMarkerComment(state), login: 'fro-bot'}]
  const marker = extractMarker(comments[0]?.body ?? '')
  if (marker === null) throw new TypeError('the fixture marker did not parse')
  return runTrack({
    policy: FRO_BOT_POLICY,
    octokit: mockOctokit(comments),
    repo: REPO,
    loadOpenGoalIssues: async () => [{issueNumber: 42, marker: {...marker, hash: marker.hash}}],
    loadRegistry: async () => [row(DASHBOARD, 'R_dash')],
    getRunConclusion: async () => undefined,
  })
}

describe('runTrack: an item held for a brief read', () => {
  const base = (changes: Partial<DispatchItem>): DispatchItem => ({
    id: 'item-1',
    target: DASHBOARD,
    promptHash: 'h',
    status: 'pending',
    ...changes,
  })

  it('counts it as held, and keeps the goal open', async () => {
    const result = await track([base({hold: 'brief-read-failed'})])

    expect(result.counts).toMatchObject({itemsHeld: 1, goalsClosed: 0})
  })

  it('counts nothing for a pending item that is not held', async () => {
    const result = await track([base({})])

    expect(result.counts.itemsHeld).toBe(0)
  })
})

describe('loadLiveRepository', () => {
  const clientWith = (get: (params: unknown) => Promise<unknown>): CrossRepoDispatchOctokitClient => ({
    rest: {...mockOctokit([]).rest, repos: {getContent: async () => ({data: {}}), get: get as never}},
  })

  it('reads the repository through the target client and returns its node ID and visibility', async () => {
    const get = vi.fn(async () => ({data: {node_id: 'R_dash', visibility: 'public', private: false}}))

    expect(await loadLiveRepository(clientWith(get), DASHBOARD)).toStrictEqual({nodeId: 'R_dash', visibility: 'public'})
    expect(get).toHaveBeenCalledWith({owner: 'fro-bot', repo: 'dashboard'})
  })

  it.each(['private', 'internal'])('returns %s as the API wrote it', async visibility => {
    const answer = {data: {node_id: 'R_dash', visibility, private: true}}

    expect(
      await loadLiveRepository(
        clientWith(async () => answer),
        DASHBOARD,
      ),
    ).toStrictEqual({
      nodeId: 'R_dash',
      visibility,
    })
  })

  it.each([
    ['no visibility', {data: {node_id: 'R_dash', private: false}}],
    ['a visibility that is not a string', {data: {node_id: 'R_dash', visibility: 1}}],
    ['an empty visibility', {data: {node_id: 'R_dash', visibility: ''}}],
    [
      'a public visibility that contradicts private: true',
      {data: {node_id: 'R_dash', visibility: 'public', private: true}},
    ],
  ])('returns no visibility for %s, so the item is held and never trusted on a guess', async (_name, answer) => {
    expect(
      await loadLiveRepository(
        clientWith(async () => answer),
        DASHBOARD,
      ),
    ).toStrictEqual({
      nodeId: 'R_dash',
      visibility: null,
    })
  })

  it.each([
    ['no node ID', {data: {visibility: 'public'}}],
    ['an empty node ID', {data: {node_id: '', visibility: 'public'}}],
    ['a node ID that is not a string', {data: {node_id: 3, visibility: 'public'}}],
    ['no data', {}],
  ])('fails with the fixed message for %s', async (_name, answer) => {
    await expect(
      loadLiveRepository(
        clientWith(async () => answer),
        DASHBOARD,
      ),
    ).rejects.toThrow(new Error('the repository cannot be read'))
  })

  it('fails with the fixed message when the read fails, naming nothing of the failure', async () => {
    await expect(
      loadLiveRepository(
        clientWith(async () => Promise.reject(new Error('secret token detail'))),
        DASHBOARD,
      ),
    ).rejects.toThrow(new Error('the repository cannot be read'))
  })

  it('fails when the client has no repository API', async () => {
    await expect(loadLiveRepository(mockOctokit([]), DASHBOARD)).rejects.toThrow(
      new Error('the repository cannot be read'),
    )
  })
})

describe('loadBriefFile', () => {
  const file = (text: string, changes: Record<string, unknown> = {}) => ({
    data: {type: 'file', encoding: 'base64', content: Buffer.from(text).toString('base64'), ...changes},
  })

  it('reads program-domains.json of the repository at the pinned commit and decodes it', async () => {
    const getContent = vi.fn(async () => file('{"domains": []}'))

    const text = await loadBriefFile(clientWith(getContent), REPO, COMMIT)

    expect(text).toBe('{"domains": []}')
    expect(getContent).toHaveBeenCalledWith({
      owner: 'fro-bot',
      repo: '.github',
      path: 'program-domains.json',
      ref: COMMIT,
    })
  })

  it.each([
    ['a directory listing', {data: []}],
    ['a file that is not base64', file('x', {encoding: 'none'})],
    ['a file with no content', file('x', {content: undefined})],
    ['a symlink', file('x', {type: 'symlink'})],
    ['no data', {}],
  ])('fails for %s', async (_name, answer) => {
    await expect(
      loadBriefFile(
        clientWith(async () => answer),
        REPO,
        COMMIT,
      ),
    ).rejects.toThrow('the domain brief cannot be read')
  })

  it('fails when the client has no contents API', async () => {
    await expect(loadBriefFile(mockOctokit([]), REPO, COMMIT)).rejects.toThrow('the domain brief cannot be read')
  })

  it('fails with the fixed message when the read itself fails, naming nothing of the failure', async () => {
    await expect(
      loadBriefFile(
        clientWith(async () => Promise.reject(new Error('secret token detail'))),
        REPO,
        COMMIT,
      ),
    ).rejects.toThrow(new Error('the domain brief cannot be read'))
  })
})
