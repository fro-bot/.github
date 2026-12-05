/**
 * Contract tests for `.github/actions/traces-mcp-config`, the one place the two trace MCP servers
 * (`traces-langfuse`, `traces-grafana`) are put into the trace-audit job's `opencode-config`. The shell cases
 * run the action's `run:` text under real bash and real `jq` (`@fro-bot/test-kit/workflow-step`), so they cost
 * no network. Each server entry is checked against a copy of the rules fro-bot/agent applies to a remote server
 * (`src/services/setup/mcp-servers-v2.ts` at b0d35f18, the pinned v0.155.0; the file is unchanged since 31f36006, v0.153.0): `parseServer`, then `planMcpBrokerV2`,
 * which refuses a remote server whose headers it cannot broker and fails the whole run.
 */

import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {runStepWithStubs} from '@fro-bot/test-kit/workflow-step'
import {describe, expect, it} from 'vitest'
import {parse} from 'yaml'

interface ActionStep {
  name?: string
  id?: string
  if?: string
  run?: string
  shell?: string
  env?: Record<string, unknown>
}

interface ActionFile {
  inputs?: Record<string, {description?: string; required?: boolean; default?: unknown}>
  outputs?: Record<string, {description?: string; value?: string}>
  runs?: {using?: string; steps?: ActionStep[]}
}

const actionPath = resolve(import.meta.dirname, '../.github/actions/traces-mcp-config/action.yaml')
const action = parse(readFileSync(actionPath, 'utf8')) as ActionFile
const mergeStep = action.runs?.steps?.find(step => step.id === 'merge')
const runScript = String(mergeStep?.run ?? '')
const expressionStart = '$' + '{{'

const SENTINEL = 'sentinel-secret-value-7d3e'
const TOKEN = 'trace-token-sentinel-b81f4c'
const LANGFUSE_URL = 'https://traces.fro.bot/agent/langfuse/api/public/mcp'
const GRAFANA_URL = 'https://traces.fro.bot/agent/grafana/mcp'
const SERVER_NAMES = ['traces-langfuse', 'traces-grafana']

interface MergeOptions {
  config?: string
  token?: string
  mode?: string
}

function runMerge(options: MergeOptions = {}) {
  return runStepWithStubs(runScript, {
    env: {
      TRACES_MCP_CONFIG: options.config ?? '',
      TRACES_MCP_TOKEN: options.token ?? TOKEN,
      TRACES_MCP_MODE: options.mode ?? 'replace',
    },
  })
}

type Json = Record<string, unknown>

function merged(options: MergeOptions = {}): {result: ReturnType<typeof runMerge>; config: Json} {
  const result = runMerge(options)
  expect(result.status, result.stderr).toBe(0)
  return {result, config: JSON.parse(result.outputs['opencode-config'] ?? 'null') as Json}
}

const expectedServers = (token = TOKEN): Json => ({
  'traces-langfuse': {type: 'remote', url: LANGFUSE_URL, headers: {Authorization: `Bearer ${token}`}},
  'traces-grafana': {type: 'remote', url: GRAFANA_URL, headers: {Authorization: `Bearer ${token}`}},
})

/** The call bound the action puts in `mcp.timeout.execution`: OpenCode 2.4.2 would otherwise wait 12 hours. */
const CALL_TIMEOUT_MS = 120_000
const BOUND = {execution: CALL_TIMEOUT_MS}

/** The `mcp` value in the legacy layout: both servers beside the timeout block. */
const legacyMcp = (timeout: Json = BOUND, token = TOKEN): Json => ({...expectedServers(token), timeout})

/** The `mcp` value in the native layout: the servers map beside the timeout block. */
const nativeMcp = (timeout: Json = BOUND): Json => ({servers: expectedServers(), timeout})

function isRecord(value: unknown): value is Json {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isReference(value: unknown): boolean {
  return typeof value === 'string' && (value.includes('{env:') || value.includes('{file:'))
}

function hasReferenceText(value: unknown): boolean {
  if (typeof value === 'string') return isReference(value)
  if (Array.isArray(value)) return value.some(hasReferenceText)
  if (isRecord(value)) return Object.entries(value).some(([key, entry]) => isReference(key) || hasReferenceText(entry))
  return false
}

function isPositiveInt(value: unknown): boolean {
  return isReference(value) || (typeof value === 'number' && Number.isInteger(value) && value > 0)
}

function isTimeoutBlock(value: unknown): boolean {
  return isPositiveInt(value) || (isRecord(value) && Object.values(value).every(isPositiveInt))
}

/** `isDirectServer`, `isEnabledOnly` and `mcpKeyRole` at mcp-servers-v2.ts:132-250. */
function isDirectServer(value: unknown): boolean {
  return isRecord(value) && (value.type === 'local' || value.type === 'remote' || isReference(value.type))
}

function isEnabledOnly(value: unknown): boolean {
  return isRecord(value) && !('type' in value) && typeof value.enabled === 'boolean'
}

interface AgentEntry {
  readonly name: string
  readonly value: unknown
  readonly origin: 'legacy' | 'native'
}

interface AgentLayout {
  readonly entries: AgentEntry[]
  readonly timeout: {value: unknown} | undefined
}

/** A port of `readMcpLayout` (mcp-servers-v2.ts:258-285) with `keepStubs: true`, as the broker reads it. */
function agentLayout(mcp: unknown): {ok: true; layout: AgentLayout} | {ok: false; message: string} {
  if (!isRecord(mcp)) return {ok: false, message: 'mcp must be a JSON object'}
  const entries: AgentEntry[] = []
  let timeout: AgentLayout['timeout']
  for (const [key, value] of Object.entries(mcp)) {
    if (isEnabledOnly(value)) {
      entries.push({name: key, value, origin: 'legacy'})
      continue
    }
    if (key === 'servers' && !isDirectServer(value)) {
      if (!isRecord(value)) return {ok: false, message: 'mcp.servers must be a JSON object'}
      for (const [name, server] of Object.entries(value)) entries.push({name, value: server, origin: 'native'})
      continue
    }
    if (key === 'timeout' && !isDirectServer(value)) {
      timeout = {value}
      continue
    }
    entries.push({name: key, value, origin: 'legacy'})
  }
  return {ok: true, layout: {entries, timeout}}
}

const mcpToolNamespace = (name: string): string => name.replaceAll(/[^\w-]/gu, '_')

function isHttpUrl(value: string): boolean {
  try {
    const {protocol} = new URL(value)
    return protocol === 'http:' || protocol === 'https:'
  } catch {
    return false
  }
}

/** A copy of the remote branch of `parseServer` (mcp-servers-v2.ts:159-225). Returns the reason it is rejected. */
function remoteParseFault(value: unknown, origin: 'legacy' | 'native'): string | undefined {
  if (!isRecord(value)) return 'must be an object'
  for (const flag of ['enabled', 'disabled', 'codemode']) {
    if (value[flag] !== undefined && typeof value[flag] !== 'boolean' && !isReference(value[flag])) {
      return `${flag} must be a boolean`
    }
  }
  if (
    value.timeout !== undefined &&
    !(origin === 'legacy' ? isPositiveInt(value.timeout) : isTimeoutBlock(value.timeout))
  ) {
    return 'timeout must be a positive integer of milliseconds'
  }
  if (value.type !== 'remote') return 'type must be "remote"'
  if (typeof value.url !== 'string') return 'remote servers need a url string'
  if (!isReference(value.url) && !isHttpUrl(value.url)) return 'url must be an absolute http(s) URL'
  const {headers, oauth} = value
  if (
    headers !== undefined &&
    !(isRecord(headers) && Object.values(headers).every(entry => typeof entry === 'string'))
  ) {
    return 'headers must be an object of strings'
  }
  if (oauth !== undefined && oauth !== false && !isRecord(oauth)) return 'oauth must be false or an object'
  return undefined
}

/** `KEY_PROXY_MCP_FORBIDDEN_HEADERS` (packages/runtime/src/agent/key-proxy-wire.ts:56-70). */
const FORBIDDEN_HEADERS = new Set([
  'accept-encoding',
  'connection',
  'content-length',
  'expect',
  'host',
  'keep-alive',
  'proxy-authenticate',
  'proxy-authorization',
  'proxy-connection',
  'te',
  'trailer',
  'transfer-encoding',
  'upgrade',
])
const HEADER_NAME_TOKEN = /^[!#$%&'*+\-.^\w`|~]+$/u
const HEADER_VALUE_CHARS = /^[\t\u0020-\u007E\u0080-\u00FF]*$/u
const HEADER_VALUE_PADDING = /^[ \t]|[ \t]$/u
const STRUCTURAL_ENCODING = /%(?:2f|5c|2e|3b|25)/iu

/** A copy of `upstreamOf` and `checkBrokeredHeaders` (mcp-servers-v2.ts:630-791): the refusals a brokered remote server meets. */
function brokerFault(value: Json): string | undefined {
  if (hasReferenceText(value)) return 'reference'
  if (value.oauth !== undefined && value.oauth !== false) return 'oauth'
  const raw = value.url
  if (typeof raw !== 'string' || raw.length > 2048) return 'url-invalid'
  let url: URL
  try {
    url = new URL(raw)
  } catch {
    return 'url-invalid'
  }
  if (url.protocol !== 'https:') return 'url-not-https'
  const prefix = /^https:\/\/([^/?#]*)/iu.exec(raw)
  if (prefix === null) return 'url-invalid'
  if (prefix[1]?.includes('@') === true) return 'url-userinfo'
  if (raw.includes('#')) return 'url-fragment'
  if (raw.includes('?')) return 'url-query'
  const written = raw.slice(prefix[0].length)
  const segments = url.pathname.split('/').slice(1)
  const body = segments.at(-1) === '' ? segments.slice(0, -1) : segments
  if (
    (written === '' ? '/' : written) !== url.pathname ||
    url.pathname.includes(';') ||
    STRUCTURAL_ENCODING.test(url.pathname) ||
    !body.every(segment => segment !== '')
  ) {
    return 'url-path'
  }
  if (!isRecord(value.headers)) return 'headers-invalid'
  const entries = Object.entries(value.headers)
  if (entries.length > 32) return 'too-many-headers'
  const seen = new Set<string>()
  for (const [name, header] of entries) {
    const lowered = name.toLowerCase()
    if (!HEADER_NAME_TOKEN.test(name)) return 'header-name-invalid'
    if (FORBIDDEN_HEADERS.has(lowered)) return 'header-forbidden'
    if (seen.has(lowered)) return 'header-duplicate'
    seen.add(lowered)
    if (typeof header !== 'string' || !HEADER_VALUE_CHARS.test(header)) return 'header-value-invalid'
    if (HEADER_VALUE_PADDING.test(header)) return 'header-value-padded'
    if (header.length > 4096) return 'header-value-too-long'
  }
  return undefined
}

/**
 * What the agent does with a merged `mcp` block: `parseMcpServersV2` (names, one tool prefix each, every server
 * parsed) and then the broker's classification of every entry that has `headers`.
 */
function agentAccepts(mcp: unknown): {servers: AgentEntry[]} | {fault: string} {
  const layout = agentLayout(mcp)
  if (!layout.ok) return {fault: layout.message}
  if (layout.layout.timeout !== undefined && !isTimeoutBlock(layout.layout.timeout.value)) return {fault: 'mcp.timeout'}
  const prefixes = new Set<string>()
  for (const entry of layout.layout.entries) {
    const fault = remoteParseFault(entry.value, entry.origin)
    if (fault !== undefined) return {fault: `${entry.name}: ${fault}`}
    const prefix = mcpToolNamespace(entry.name)
    if (prefixes.has(prefix)) return {fault: `${entry.name}: duplicate tool prefix`}
    prefixes.add(prefix)
  }
  for (const entry of layout.layout.entries) {
    if (isRecord(entry.value) && 'headers' in entry.value) {
      const fault = brokerFault(entry.value)
      if (fault !== undefined) return {fault: `${entry.name}: ${fault}`}
    }
  }
  return {servers: layout.layout.entries}
}

/** Decodes a workflow command's data the way the runner does. */
function decodeCommandData(data: string): string {
  return data.replaceAll('%0D', '\r').replaceAll('%0A', '\n').replaceAll('%25', '%')
}

const maskLines = (stdout: string): string[] => stdout.split('\n').filter(line => line.startsWith('::add-mask::'))

describe('traces-mcp-config action: shape', () => {
  it('finds the merge step', () => {
    expect(mergeStep).toBeDefined() // guards against a vacuous pass if the step were renamed or removed
  })

  it('is a composite action whose run step pins shell: bash and runs under always()', () => {
    expect(action.runs?.using).toBe('composite')
    expect(mergeStep?.shell).toBe('bash')
    expect(mergeStep?.if).toBe(`${expressionStart} always() }}`)
  })

  it('takes opencode-config, traces-token and mode, and returns opencode-config only', () => {
    expect(Object.keys(action.inputs ?? {}).toSorted()).toStrictEqual(['mode', 'opencode-config', 'traces-token'])
    expect(action.inputs?.['opencode-config']?.required).toBe(false)
    expect(action.inputs?.['traces-token']?.required).toBe(true)
    expect(action.inputs?.mode?.required).toBe(false)
    expect(action.inputs?.mode?.default).toBe('replace')
    expect(Object.keys(action.outputs ?? {})).toStrictEqual(['opencode-config'])
    expect(action.outputs?.['opencode-config']?.value).toBe(`${expressionStart} steps.merge.outputs.opencode-config }}`)
  })

  it('reaches the shell through an exact env: map, so no expression sits inside any run:', () => {
    expect(mergeStep?.env).toStrictEqual({
      TRACES_MCP_CONFIG: `${expressionStart} inputs.opencode-config }}`,
      TRACES_MCP_TOKEN: `${expressionStart} inputs.traces-token }}`,
      TRACES_MCP_MODE: `${expressionStart} inputs.mode }}`,
    })
    for (const step of action.runs?.steps ?? []) {
      expect(String(step.run ?? '')).not.toContain(expressionStart)
    }
  })

  it('discards the stderr of every jq call, and never uses // as a presence test', () => {
    const calls = runScript.match(/\| jq /gu)?.length ?? 0
    expect(calls).toBeGreaterThanOrEqual(4)
    expect(runScript.match(/2>\/dev\/null|2>&1/gu)).toHaveLength(calls)
    expect(runScript).not.toMatch(/\/\/ ?\{/u)
  })

  it('builds the header with jq --arg, never by splicing the token into the program text', () => {
    expect(runScript).toMatch(/--arg token "\$TRACES_MCP_TOKEN"|--arg token "\$token"/u)
    expect(runScript).not.toMatch(/Bearer \$/u)
  })

  it('masks the merged value before it writes the output, and writes the output once', () => {
    const maskAt = runScript.indexOf('::add-mask::')
    const lastWriteAt = runScript.lastIndexOf('>> "$GITHUB_OUTPUT"')
    expect(maskAt).toBeGreaterThan(runScript.indexOf('jq -c'))
    expect(lastWriteAt).toBeGreaterThan(maskAt)
    expect(runScript.slice(maskAt, lastWriteAt)).not.toContain('GITHUB_OUTPUT')
    expect(runScript.match(/GITHUB_OUTPUT/gu)).toHaveLength(1)
  })
})

describe('traces-mcp-config action: the server entries', () => {
  it('writes the two remote servers under the legacy layout for an empty secret, as the knowledge composite does', () => {
    const {config} = merged()

    expect(config).toStrictEqual({mcp: legacyMcp()})
  })

  it('treats a whitespace-only secret as empty', () => {
    const {config} = merged({config: '  \n\t '})

    expect(config).toStrictEqual({mcp: legacyMcp()})
  })

  it('gives each server type remote, its own url and the bearer header, and no oauth, enabled or disabled key', () => {
    const {config} = merged()

    const mcp = Object.fromEntries(
      Object.entries(config.mcp as Record<string, Json>).filter(([key]) => key !== 'timeout'),
    )
    expect(Object.keys(mcp)).toStrictEqual(SERVER_NAMES)
    expect(mcp['traces-langfuse']?.url).toBe(LANGFUSE_URL)
    expect(mcp['traces-grafana']?.url).toBe(GRAFANA_URL)
    for (const server of Object.values(mcp)) {
      expect(server.type).toBe('remote')
      expect(server.headers).toStrictEqual({Authorization: `Bearer ${TOKEN}`})
      expect(Object.keys(server).toSorted()).toStrictEqual(['headers', 'type', 'url'])
    }
  })

  it('keeps every non-MCP setting and replaces every legacy server, local or remote', () => {
    const secret = {
      model: 'anthropic/claude',
      agent: {build: {steps: 3}},
      permission: {bash: 'deny'},
      mcp: {
        knowledge: {type: 'local', command: ['bun', 'scripts/knowledge-mcp.ts']},
        other: {type: 'remote', url: 'https://example.com/mcp'},
        off: {enabled: false},
      },
    }

    const {config} = merged({config: JSON.stringify(secret)})

    expect(config.model).toBe(secret.model)
    expect(config.agent).toStrictEqual(secret.agent)
    expect(config.permission).toStrictEqual(secret.permission)
    expect(config.mcp).toStrictEqual(legacyMcp())
  })

  it('keeps every non-MCP setting and replaces every server of a native mcp.servers map', () => {
    const secret = {
      model: 'm',
      mcp: {
        servers: {
          knowledge: {type: 'local', command: ['node', 'x.js']},
          other: {type: 'remote', url: 'https://example.com/mcp', headers: {Authorization: 'Bearer old'}},
        },
      },
    }

    const {config} = merged({config: JSON.stringify(secret)})

    expect(config.model).toBe('m')
    expect(config.mcp).toStrictEqual(nativeMcp())
  })

  it('writes the native layout for an empty servers map', () => {
    const {config} = merged({config: JSON.stringify({mcp: {servers: {}}})})

    expect(config.mcp).toStrictEqual(nativeMcp())
  })

  it('replaces legacy servers that sit beside a native map, and writes the native layout', () => {
    const secret = {
      mcp: {servers: {a: {type: 'local', command: ['x']}}, legacy: {type: 'remote', url: 'https://x.test'}},
    }

    const {config} = merged({config: JSON.stringify(secret)})

    expect(config.mcp).toStrictEqual(nativeMcp())
  })

  it('replaces an operator entry that already carries one of the two names, with no collision error', () => {
    const secret = {mcp: {'traces-langfuse': {type: 'remote', url: 'https://old.example.test', oauth: {}}}}

    const {config} = merged({config: JSON.stringify(secret)})

    expect(config.mcp).toStrictEqual(legacyMcp())
  })

  it('is idempotent: feeding the output back in gives the same output, for both layouts', () => {
    for (const secret of ['', JSON.stringify({mcp: {servers: {}}})]) {
      const first = merged({config: secret})
      const second = merged({config: first.result.outputs['opencode-config'] ?? ''})

      expect(second.result.outputs['opencode-config']).toBe(first.result.outputs['opencode-config'])
    }
  })

  it.each([
    ['a legacy server named servers', {servers: {type: 'remote', url: 'https://example.com/mcp'}}],
    ['a legacy server named servers with a referenced type', {servers: {type: '{env:SERVER_TYPE}'}}],
    ['a local server named servers', {servers: {type: 'local', command: ['x']}}],
    ['an enabled-only servers entry (false)', {servers: {enabled: false}}],
    ['an enabled-only servers entry (true)', {servers: {enabled: true}}],
    ['a servers value that is not an object', {servers: 5}],
    ['a servers value that is null', {servers: null}],
  ])('replaces %s with the legacy servers, leaving nothing named servers', (_label, mcp) => {
    const {config} = merged({config: JSON.stringify({model: 'm', mcp})})

    expect(config.model).toBe('m')
    expect(config.mcp).toStrictEqual(legacyMcp())
  })

  it('keeps no key under mcp but the two servers and a valid literal timeout', () => {
    const secret = {
      mcp: {timeout: {connect: 3000, request: 60_000}, a: {type: 'local', command: ['x']}, b: {enabled: true}},
    }

    const {config} = merged({config: JSON.stringify(secret)})

    expect(config.mcp).toStrictEqual(legacyMcp({...secret.mcp.timeout, ...BOUND}))
  })

  it.each([
    ['a bare number, applied to every phase', 5000, {startup: 5000, catalog: 5000, execution: 5000}],
    [
      'an object of positive integers, with the call bound added',
      {connect: 3000, request: 60_000},
      {connect: 3000, request: 60_000, execution: CALL_TIMEOUT_MS},
    ],
    [
      'a phase block, whose startup and catalog stay',
      {startup: 9000, catalog: 8000},
      {startup: 9000, catalog: 8000, ...BOUND},
    ],
  ])(
    'keeps the operator mcp.timeout block, a non-server setting, as %s, in both layouts',
    (_label, timeout, expected) => {
      const legacy = merged({config: JSON.stringify({mcp: {timeout, a: {type: 'remote', url: 'https://x.test'}}})})
      const native = merged({config: JSON.stringify({mcp: {timeout, servers: {a: {type: 'local', command: ['x']}}}})})

      expect(legacy.config.mcp).toStrictEqual(legacyMcp(expected))
      expect(native.config.mcp).toStrictEqual(nativeMcp(expected))
    },
  )

  describe('the call bound: OpenCode runs an MCP tool call for 12 hours unless mcp.timeout.execution says less', () => {
    it('sets execution to 120000 when the operator sets no timeout, in both layouts', () => {
      expect(merged().config.mcp).toStrictEqual(legacyMcp({execution: 120_000}))
      expect(merged({config: JSON.stringify({mcp: {servers: {}}})}).config.mcp).toStrictEqual(
        nativeMcp({execution: 120_000}),
      )
    })

    it.each([
      ['longer than the bound', {execution: 43_200_000}, 120_000],
      ['equal to the bound', {execution: 120_000}, 120_000],
      ['a bare number longer than the bound', 600_000, 120_000],
    ])('never leaves an operator execution %s: it is capped at the bound', (_label, timeout, execution) => {
      const mcp = merged({config: JSON.stringify({mcp: {timeout}})}).config.mcp as {timeout: {execution: number}}

      expect(mcp.timeout.execution).toBe(execution)
    })

    it('keeps an operator execution that is shorter than the bound', () => {
      const mcp = merged({config: JSON.stringify({mcp: {timeout: {execution: 30_000}}})}).config.mcp as {
        timeout: {execution: number}
      }

      expect(mcp.timeout.execution).toBe(30_000)
    })

    it('is a block the agent accepts in both layouts, with a literal positive integer and no reference', () => {
      for (const secret of ['', JSON.stringify({mcp: {servers: {}}})]) {
        const {config, result} = merged({config: secret})

        expect('fault' in agentAccepts(config.mcp)).toBe(false)
        expect(result.outputs['opencode-config']).not.toContain('{env:')
      }
    })

    it('says in the action why the bound exists, and states it in one place', () => {
      expect(runScript).toContain('call_timeout_ms=120000')
      expect(runScript.split('120000')).toHaveLength(2)
      expect(runScript).toContain('core/src/mcp/client.ts:59')
    })
  })

  it.each([
    ['a reference', '{env:MCP_TIMEOUT}'],
    ['zero', 0],
    ['a negative number', -5],
    ['a fraction', 1.5],
    ['a string', '5000'],
    ['an object holding a reference', {connect: '{file:/etc/t}'}],
    ['an object holding a non-integer', {connect: 1.5}],
    ['null', null],
    ['an enabled-only stub', {enabled: false}],
    ['a remote server named timeout', {type: 'remote', url: 'https://x.test'}],
    ['a local server named timeout', {type: 'local', command: ['x']}],
  ])(
    'drops an mcp.timeout that is %s, so the agent never parses it and nothing references an env var',
    (_label, timeout) => {
      const {result, config} = merged({config: JSON.stringify({mcp: {timeout}})})

      expect(config.mcp).toStrictEqual(legacyMcp())
      expect(result.outputs['opencode-config']).not.toContain('{env:')
      expect(result.outputs['opencode-config']).not.toContain('{file:')
    },
  )

  it.each([
    ['an empty mcp', {}],
    ['a legacy server', {other: {type: 'remote', url: 'https://example.com/mcp'}}],
    ['a native servers map', {servers: {other: {type: 'local', command: ['node', 'x.js']}}}],
    ['an empty native servers map', {servers: {}}],
    ['a legacy server named servers', {servers: {type: 'remote', url: 'https://example.com/mcp'}}],
    ['an enabled-only servers entry', {servers: {enabled: false}}],
    [
      'a stub, a timeout block and a server',
      {timeout: 5000, stub: {enabled: false}, other: {type: 'local', command: ['x']}},
    ],
    ['a servers value that is not an object', {servers: 5}],
  ])('the agent parses the merged block beside %s, finds exactly the two servers and brokers both', (_label, mcp) => {
    const {config} = merged({config: JSON.stringify({mcp})})

    const accepted = agentAccepts(config.mcp)

    expect('fault' in accepted ? accepted.fault : '').toBe('')
    if ('fault' in accepted) return
    expect(accepted.servers.map(entry => entry.name).toSorted()).toStrictEqual(SERVER_NAMES.toSorted())
    const origins = new Set(accepted.servers.map(entry => entry.origin))
    expect(origins.size).toBe(1)
  })

  it('writes the native spelling exactly when the agent would read the input as native', () => {
    const native = merged({config: JSON.stringify({mcp: {servers: {a: {type: 'local', command: ['x']}}}})})
    const legacy = merged({config: JSON.stringify({mcp: {servers: {type: 'local', command: ['x']}}})})
    const empty = merged()

    const origin = (config: Json): string | undefined => {
      const accepted = agentAccepts(config.mcp)
      return 'servers' in accepted ? accepted.servers[0]?.origin : undefined
    }
    expect(origin(native.config)).toBe('native')
    expect(origin(legacy.config)).toBe('legacy')
    expect(origin(empty.config)).toBe('legacy')
  })

  it('passes the copy of the agent shape and broker rules, and each fault in turn would fail them', () => {
    const {config} = merged()
    const server = (config.mcp as Record<string, Json>)['traces-langfuse'] as Json

    expect(remoteParseFault(server, 'legacy')).toBeUndefined()
    expect(brokerFault(server)).toBeUndefined()
    expect(remoteParseFault({...server, url: 5}, 'legacy')).toBe('remote servers need a url string')
    expect(remoteParseFault({...server, headers: {Authorization: 5}}, 'legacy')).toBe(
      'headers must be an object of strings',
    )
    expect(brokerFault({...server, oauth: {clientId: 'x'}})).toBe('oauth')
    expect(brokerFault({...server, url: 'http://traces.fro.bot/x'})).toBe('url-not-https')
    expect(brokerFault({...server, url: 'https://traces.fro.bot/x?a=1'})).toBe('url-query')
    expect(brokerFault({...server, headers: {Authorization: ` Bearer ${TOKEN}`}})).toBe('header-value-padded')
    expect(brokerFault({...server, headers: {Host: 'x'}})).toBe('header-forbidden')
    expect(brokerFault({...server, url: '{env:URL}'})).toBe('reference')
  })

  it('emits compact single-line JSON on exactly one output line', () => {
    const {result} = merged({config: JSON.stringify({model: 'm'}, null, 2)})

    expect(result.githubOutput).toMatch(/^opencode-config=\{.*\}\n$/u)
    expect(result.githubOutput.split('\n').filter(line => line !== '')).toHaveLength(1)
  })

  it('accepts a pretty-printed multi-line secret', () => {
    const {config} = merged({
      config: JSON.stringify({model: 'm', mcp: {a: {type: 'remote', url: 'https://x.test'}}}, null, 2),
    })

    expect(config.model).toBe('m')
    expect(config.mcp).toStrictEqual(legacyMcp())
  })

  it('writes no {env:} or {file:} reference', () => {
    const {result} = merged()

    expect(result.outputs['opencode-config']).not.toContain('{env:')
    expect(result.outputs['opencode-config']).not.toContain('{file:')
  })

  it('builds the header from the token it is given, whatever its characters, as one JSON string', () => {
    const token = String.raw`a"b\c$d'e&f|g`

    const {config} = merged({token})

    expect(config).toStrictEqual({mcp: legacyMcp(BOUND, token)})
  })
})

describe('traces-mcp-config action: merge mode', () => {
  const knowledge = {type: 'local', command: ['bun', 'scripts/knowledge-mcp.ts']}
  const other = {type: 'remote', url: 'https://example.com/mcp'}
  const mergedIn = (config: unknown) => merged({config: JSON.stringify(config), mode: 'merge'})

  it('keeps every legacy server and every setting, and adds both trace servers', () => {
    const secret = {model: 'm', agent: {build: {steps: 3}}, mcp: {knowledge, other, off: {enabled: false}}}

    const {config} = mergedIn(secret)

    expect(config).toStrictEqual({...secret, mcp: {...secret.mcp, ...expectedServers()}})
  })

  it('keeps every server of a native map, adds both trace servers to it, and writes no legacy entry', () => {
    const secret = {model: 'm', mcp: {servers: {knowledge, other}}}

    const {config} = mergedIn(secret)

    expect(config).toStrictEqual({model: 'm', mcp: {servers: {knowledge, other, ...expectedServers()}}})
  })

  it('starts the legacy layout for an empty config, as replace does, and adds no timeout', () => {
    expect(mergedIn({}).config).toStrictEqual({mcp: expectedServers()})
    expect(merged({mode: 'merge'}).config).toStrictEqual({mcp: expectedServers()})
    expect(mergedIn({mcp: {servers: {}}}).config).toStrictEqual({mcp: {servers: expectedServers()}})
  })

  it('adds to the legacy layout when servers is itself a server named servers', () => {
    const servers = {type: 'remote', url: 'https://example.com/servers'}

    const {config} = mergedIn({mcp: {servers}})

    expect(config.mcp).toStrictEqual({servers, ...expectedServers()})
  })

  it('lets a trace entry win a name collision in the legacy layout', () => {
    const old = {type: 'remote', url: 'https://old.example.test', oauth: {}}

    const {config} = mergedIn({mcp: {'traces-langfuse': old, 'traces-grafana': {enabled: false}, knowledge}})

    expect(config.mcp).toStrictEqual({knowledge, ...expectedServers()})
  })

  it('lets a trace entry win a name collision in the native layout, including a legacy entry beside the map', () => {
    const old = {type: 'remote', url: 'https://old.example.test'}

    const {config} = mergedIn({mcp: {servers: {'traces-langfuse': old, knowledge}, 'traces-grafana': old}})

    expect(config.mcp).toStrictEqual({servers: {knowledge, ...expectedServers()}})
  })

  it.each([
    ['no timeout, none is added', {}, undefined],
    ['a longer execution, it is not capped', {timeout: {execution: 43_200_000}}, {execution: 43_200_000}],
    ['a bare number, it is kept as it is', {timeout: 600_000}, 600_000],
    [
      'a timeout block the replace mode would drop, it is kept as it is',
      {timeout: {connect: '{env:T}'}},
      {connect: '{env:T}'},
    ],
  ])('leaves mcp.timeout alone, so the caller owns the call bound: with %s', (_label, mcp, timeout) => {
    const legacy = (mergedIn({mcp: {...mcp, knowledge}}).config.mcp as Json).timeout
    const native = (mergedIn({mcp: {...mcp, servers: {knowledge}}}).config.mcp as Json).timeout

    expect(legacy).toStrictEqual(timeout)
    expect(native).toStrictEqual(timeout)
  })

  it('is idempotent in both layouts', () => {
    for (const secret of [{mcp: {knowledge}}, {mcp: {servers: {knowledge}}}]) {
      const first = mergedIn(secret)
      const second = merged({config: first.result.outputs['opencode-config'] ?? '', mode: 'merge'})

      expect(second.result.outputs['opencode-config']).toBe(first.result.outputs['opencode-config'])
    }
  })

  it('gives a block the agent accepts: the operator servers and the two trace servers, brokered', () => {
    for (const mcp of [{docs: other, other}, {servers: {docs: other, other}}]) {
      const accepted = agentAccepts(mergedIn({mcp}).config.mcp)

      expect('fault' in accepted ? accepted.fault : '').toBe('')
      if ('fault' in accepted) return
      expect(accepted.servers.map(entry => entry.name).toSorted()).toStrictEqual(
        ['docs', 'other', ...SERVER_NAMES].toSorted(),
      )
    }
  })

  it('masks the merged value on one line and writes one output line, as replace does', () => {
    const result = runMerge({config: JSON.stringify({model: SENTINEL, mcp: {knowledge}}), mode: 'merge'})

    expect(result.status).toBe(0)
    expect(maskLines(result.stdout)).toHaveLength(1)
    expect(decodeCommandData((maskLines(result.stdout)[0] ?? '').slice('::add-mask::'.length))).toBe(
      result.outputs['opencode-config'],
    )
    const outsideMask = result.stdout
      .split('\n')
      .filter(line => !line.startsWith('::add-mask::'))
      .join('\n')
    expect(outsideMask + result.stderr).not.toContain(SENTINEL)
    expect(outsideMask + result.stderr).not.toContain(TOKEN)
    expect(result.githubOutput.split('\n').filter(line => line !== '')).toHaveLength(1)
  })

  it('keeps the config and token refusals of replace mode', () => {
    const badConfig = runMerge({config: JSON.stringify({mcp: false}), mode: 'merge'})
    const badToken = runMerge({mode: 'merge', token: ''})

    expect(badConfig.status).not.toBe(0)
    expect(badConfig.stderr).toBe('::error::traces-mcp-config: opencode-config mcp must be a JSON object\n')
    expect(badToken.status).not.toBe(0)
    expect(badToken.stderr).toBe('::error::traces-mcp-config: traces-token is empty\n')
  })

  it('differs from replace: the same input drops its servers under replace and keeps them under merge', () => {
    const secret = JSON.stringify({mcp: {knowledge}})

    expect((merged({config: secret}).config.mcp as Json).knowledge).toBeUndefined()
    expect((merged({config: secret, mode: 'merge'}).config.mcp as Json).knowledge).toStrictEqual(knowledge)
  })
})

describe('traces-mcp-config action: refusals', () => {
  it.each([
    ['an unknown word', 'append'],
    ['the wrong case', 'Merge'],
    ['empty', ''],
    ['padded', ' merge'],
  ])('refuses a mode that is %s, with a fixed message, no output and no part of the config', (_label, mode) => {
    const result = runMerge({config: JSON.stringify({model: SENTINEL}), mode})

    expect(result.status).not.toBe(0)
    expect(result.stderr).toBe('::error::traces-mcp-config: mode must be replace or merge\n')
    expect(result.stdout).toBe('')
    expect(result.githubOutput).toBe('')
    expect(result.stdout + result.stderr).not.toContain(SENTINEL)
  })

  const FAILURES = {
    json: '::error::traces-mcp-config: opencode-config is not valid JSON\n',
    object: '::error::traces-mcp-config: opencode-config must be a JSON object\n',
    mcp: '::error::traces-mcp-config: opencode-config mcp must be a JSON object\n',
    empty: '::error::traces-mcp-config: traces-token is empty\n',
    space: '::error::traces-mcp-config: traces-token must not hold whitespace or control characters\n',
  } as const

  it.each([
    ['malformed JSON', `{"mcp": {"x": "${SENTINEL}"`, FAILURES.json],
    ['a bare word', SENTINEL, FAILURES.json],
    ['an array', JSON.stringify([SENTINEL]), FAILURES.object],
    ['a string', JSON.stringify(SENTINEL), FAILURES.object],
    ['a number', '7', FAILURES.object],
    ['null', 'null', FAILURES.object],
    ['an mcp string', JSON.stringify({mcp: SENTINEL}), FAILURES.mcp],
    ['an mcp array', JSON.stringify({mcp: [SENTINEL]}), FAILURES.mcp],
    ['an mcp false', JSON.stringify({mcp: false}), FAILURES.mcp],
    ['an mcp null', JSON.stringify({mcp: null}), FAILURES.mcp],
  ])(
    '%s: exits non-zero with a fixed message, writes no output and prints no part of the input',
    (_label, config, message) => {
      const result = runMerge({config})

      expect(result.status).not.toBe(0)
      expect(result.stderr).toBe(message)
      expect(result.stdout).toBe('')
      expect(result.githubOutput).toBe('')
      expect(result.stdout + result.stderr).not.toContain(SENTINEL)
      expect(result.stdout + result.stderr).not.toContain(TOKEN)
    },
  )

  it.each([
    ['empty', ''],
    ['spaces', '   '],
    ['whitespace of every kind', ' \t\r\n '],
  ])('refuses a token that is %s, with a fixed message and no output', (_label, token) => {
    const result = runMerge({config: JSON.stringify({model: SENTINEL}), token})

    expect(result.status).not.toBe(0)
    expect(result.stderr).toBe(FAILURES.empty)
    expect(result.stdout).toBe('')
    expect(result.githubOutput).toBe('')
    expect(result.stdout + result.stderr).not.toContain(SENTINEL)
  })

  it.each([
    ['a trailing newline', `${TOKEN}\n`],
    ['a leading space', ` ${TOKEN}`],
    ['an inner space', `${TOKEN} x`],
    ['a tab', `${TOKEN}\tx`],
    ['a carriage return', `${TOKEN}\rx`],
    ['an inner newline', `${TOKEN}\nx`],
    ['a control character', `${TOKEN}\u0001x`],
  ])('refuses a token with %s, which the broker would refuse later, naming no part of it', (_label, token) => {
    const result = runMerge({token})

    expect(result.status).not.toBe(0)
    expect(result.stderr).toBe(FAILURES.space)
    expect(result.stdout).toBe('')
    expect(result.githubOutput).toBe('')
    expect(result.stdout + result.stderr).not.toContain(TOKEN)
  })

  it('judges the config before the token, so a bad config with an empty token reports the config', () => {
    const result = runMerge({config: SENTINEL, token: ''})

    expect(result.status).not.toBe(0)
    expect(result.stderr).toBe(FAILURES.json)
    expect(result.githubOutput).toBe('')
  })
})

describe('traces-mcp-config action: the secrets stay out of the log', () => {
  it('prints the merged value only on its mask line, and writes the output only on one output line', () => {
    const secret = JSON.stringify({model: SENTINEL, mcp: {other: {type: 'remote', url: `https://${SENTINEL}.test`}}})

    const result = runMerge({config: secret})

    expect(result.status).toBe(0)
    const outsideMask = result.stdout
      .split('\n')
      .filter(line => !line.startsWith('::add-mask::'))
      .join('\n')
    expect(outsideMask).not.toContain(SENTINEL)
    expect(outsideMask).not.toContain(TOKEN)
    expect(result.stderr).toBe('')
    expect(result.githubOutput.split('\n').filter(line => line.includes(SENTINEL))).toHaveLength(1)
    expect(result.githubOutput.split('\n').filter(line => line.includes(TOKEN))).toHaveLength(1)
    expect(maskLines(result.stdout)).toHaveLength(1)
  })

  it('shows the token only inside the one mask line, and the mask holds the whole merged value', () => {
    const result = runMerge({config: JSON.stringify({model: 'm'})})

    expect(result.status).toBe(0)
    const [line] = maskLines(result.stdout)
    expect(line).toContain(TOKEN)
    expect(result.stdout.split('\n').filter(entry => entry.includes(TOKEN))).toHaveLength(1)
    expect(decodeCommandData((line ?? '').slice('::add-mask::'.length))).toBe(result.outputs['opencode-config'])
  })

  it('masks a value whose decoded form equals the emitted output, through %-sequences in the secret', () => {
    const secret = JSON.stringify({note: '100%25 literal %0A and %0D and %', model: 'm'})

    const result = runMerge({config: secret})

    expect(result.status).toBe(0)
    const [line] = maskLines(result.stdout)
    expect(line).toBeDefined()
    expect(decodeCommandData((line ?? '').slice('::add-mask::'.length))).toBe(result.outputs['opencode-config'])
    expect(line).toContain('%2525')
  })

  it('masks a value that carries a newline-bearing escape sequence without breaking the command line', () => {
    const secret = JSON.stringify({note: 'line one\nline two\r\nline three'})

    const result = runMerge({config: secret})

    expect(result.status).toBe(0)
    expect(maskLines(result.stdout)).toHaveLength(1)
    expect(result.stdout.trimEnd().split('\n')).toHaveLength(1)
    expect(decodeCommandData((maskLines(result.stdout)[0] ?? '').slice('::add-mask::'.length))).toBe(
      result.outputs['opencode-config'],
    )
  })

  it('never prints the sentinel from a wrong-typed mcp value', () => {
    const result = runMerge({config: JSON.stringify({mcp: SENTINEL})})

    expect(result.status).not.toBe(0)
    expect(result.stdout + result.stderr + result.githubOutput).not.toContain(SENTINEL)
  })
})
