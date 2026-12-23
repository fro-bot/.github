import {readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {describe, expect, it} from 'vitest'

// The class list is a plain committed JSON file read by prompt from the checkout; no module parses it at runtime,
// so the shape contract lives here and is proven against fixtures that each carry one fault.

const EXPECTED_KEYS = [
  'tool-permission-refused',
  'tool-invalid-arguments',
  'unknown-tool',
  'subagent-reuse-refused',
  'phase-failed-on-success',
  'missing-path',
  'repeated-identical-call',
  'token-outlier',
] as const

const SOURCES = ['tempo', 'langfuse'] as const
const COUNTS = ['span-count', 'trace-search'] as const
const CLASS_FIELDS = ['key', 'meaning', 'source', 'query', 'fix_home', 'count'] as const
const DISCOVERY_FIELDS = ['name', 'meaning', 'source', 'query', 'count'] as const
const KEBAB_KEY = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/
const RESERVED_KEY = 'other'
/** The fixed fold row of the Context and Cost table; a job kind cannot take its name. */
const FOLD_ROW = 'other jobs'
const USAGE_ATTRIBUTE_FIELDS = [
  'input_tokens_attribute',
  'cache_read_tokens_attribute',
  'output_tokens_attribute',
] as const

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function asList(value: unknown): unknown[] {
  return Array.isArray(value) ? (value as unknown[]) : []
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim() !== ''
}

function validateTraceClasses(text: string): string[] {
  let parsed: unknown
  try {
    parsed = JSON.parse(text)
  } catch {
    return ['not valid JSON']
  }
  if (!isRecord(parsed)) return ['top level is not an object']

  const problems: string[] = []
  for (const field of ['repository_attribute', 'job_attribute', 'run_id_attribute', 'self_job'] as const) {
    if (!isNonEmptyString(parsed[field])) problems.push(`${field} is not a non-empty string`)
  }
  for (const field of ['exclude_services', 'exclude_environments'] as const) {
    const values = parsed[field]
    if (!Array.isArray(values) || values.length === 0 || !values.every(isNonEmptyString)) {
      problems.push(`${field} is not a non-empty array of non-empty strings`)
    }
  }
  const services = parsed.exclude_services
  const environments = parsed.exclude_environments

  problems.push(...validateContextCost(parsed.context_cost))

  const classes = parsed.classes
  if (!Array.isArray(classes)) return [...problems, 'classes is not an array']

  const seen = new Set<string>()
  const excluded: unknown[] = [...asList(services), ...asList(environments)]
  const filterTokens = [
    parsed.repository_attribute,
    parsed.job_attribute,
    parsed.run_id_attribute,
    parsed.self_job,
    ...excluded,
  ].filter(isNonEmptyString)
  for (const [index, entry] of classes.entries()) {
    if (!isRecord(entry)) {
      problems.push(`classes[${index}] is not an object`)
      continue
    }
    for (const field of CLASS_FIELDS) {
      if (!isNonEmptyString(entry[field])) problems.push(`classes[${index}].${field} is not a non-empty string`)
    }
    const {key, meaning, source, query, count} = entry
    if (isNonEmptyString(key)) {
      if (key === RESERVED_KEY) problems.push(`classes[${index}].key lists the reserved key ${RESERVED_KEY}`)
      else if (!KEBAB_KEY.test(key)) problems.push(`classes[${index}].key ${key} is not kebab-case`)
      if (seen.has(key)) problems.push(`classes[${index}].key ${key} is a duplicate`)
      seen.add(key)
    }
    if (isNonEmptyString(source) && !(SOURCES as readonly string[]).includes(source)) {
      problems.push(`classes[${index}].source ${source} is not tempo or langfuse`)
    }
    if (isNonEmptyString(count) && !(COUNTS as readonly string[]).includes(count)) {
      problems.push(`classes[${index}].count ${count} is not span-count or trace-search`)
    }
    if (isNonEmptyString(meaning) && /[\r\n]/.test(meaning)) problems.push(`classes[${index}].meaning is not one line`)
    if (isNonEmptyString(query) && filterTokens.some(token => query.includes(token))) {
      problems.push(`classes[${index}].query carries a filter the prompt composes`)
    }
  }
  problems.push(...validateDiscovery(parsed.discovery, filterTokens, seen))
  return problems
}

/** The context-cost block names the job kinds the Context and Cost table reports and the usage attributes it sums. */
function validateContextCost(contextCost: unknown): string[] {
  if (!isRecord(contextCost)) return ['context_cost is not an object']
  const problems: string[] = []
  const kinds = contextCost.job_kinds
  if (!Array.isArray(kinds) || kinds.length === 0 || !kinds.every(isNonEmptyString)) {
    problems.push('context_cost.job_kinds is not a non-empty array of non-empty strings')
  } else {
    if (new Set(kinds).size !== kinds.length) problems.push('context_cost.job_kinds holds a duplicate')
    if (kinds.includes(FOLD_ROW)) problems.push(`context_cost.job_kinds lists the fixed row ${FOLD_ROW}`)
  }
  for (const field of USAGE_ATTRIBUTE_FIELDS) {
    if (!isNonEmptyString(contextCost[field])) problems.push(`context_cost.${field} is not a non-empty string`)
  }
  return problems
}

/** The discovery queries find failures no class names; they share the class fields except the key, which is a name. */
function validateDiscovery(
  discovery: unknown,
  filterTokens: readonly string[],
  classKeys: ReadonlySet<string>,
): string[] {
  if (!Array.isArray(discovery) || discovery.length === 0) return ['discovery is not a non-empty array']
  const problems: string[] = []
  const names = new Set<string>()
  for (const [index, entry] of discovery.entries()) {
    if (!isRecord(entry)) {
      problems.push(`discovery[${index}] is not an object`)
      continue
    }
    for (const field of DISCOVERY_FIELDS) {
      if (!isNonEmptyString(entry[field])) problems.push(`discovery[${index}].${field} is not a non-empty string`)
    }
    const {name, source, query, count} = entry
    if (isNonEmptyString(name)) {
      if (!KEBAB_KEY.test(name)) problems.push(`discovery[${index}].name ${name} is not kebab-case`)
      if (names.has(name) || classKeys.has(name)) problems.push(`discovery[${index}].name ${name} is a duplicate`)
      names.add(name)
    }
    if (isNonEmptyString(source) && !(SOURCES as readonly string[]).includes(source)) {
      problems.push(`discovery[${index}].source ${source} is not tempo or langfuse`)
    }
    if (isNonEmptyString(count) && !(COUNTS as readonly string[]).includes(count)) {
      problems.push(`discovery[${index}].count ${count} is not span-count or trace-search`)
    }
    if (isNonEmptyString(query) && filterTokens.some(token => query.includes(token))) {
      problems.push(`discovery[${index}].query carries a filter the prompt composes`)
    }
  }
  return problems
}

function validFile(): {
  repository_attribute: string
  job_attribute: string
  run_id_attribute: string
  self_job: string
  exclude_services: string[]
  exclude_environments: string[]
  context_cost: Record<string, unknown>
  classes: Record<string, unknown>[]
  discovery: Record<string, unknown>[]
} {
  return {
    repository_attribute: 'span.example.repository',
    job_attribute: 'span.example.job',
    run_id_attribute: 'span.example.run_id',
    self_job: 'example-audit',
    exclude_services: ['example-canary'],
    exclude_environments: ['example-env'],
    context_cost: {
      job_kinds: ['example-job', 'example-audit'],
      input_tokens_attribute: 'span.example.input',
      cache_read_tokens_attribute: 'span.example.cache_read',
      output_tokens_attribute: 'span.example.output',
    },
    discovery: [
      {
        name: 'one-discovery',
        meaning: 'A failure no class names.',
        source: 'tempo',
        query: '{ span.error.type != nil }',
        count: 'span-count',
      },
    ],
    classes: [
      {
        key: 'one-class',
        meaning: 'A thing that fails.',
        source: 'tempo',
        query: '{ span.error.type = "x" }',
        fix_home: 'unknown',
        count: 'span-count',
      },
      {
        key: 'two-class',
        meaning: 'Another thing that fails.',
        source: 'langfuse',
        query: '{ span.error.type = "y" }',
        fix_home: 'owner/repo',
        count: 'trace-search',
      },
    ],
  }
}

function withClass(overrides: Record<string, unknown>, index = 1): string {
  const file = validFile()
  file.classes[index] = {...file.classes[index], ...overrides}
  return JSON.stringify(file)
}

describe('validateTraceClasses: fault fixtures', () => {
  it('accepts a valid file', () => {
    expect(validateTraceClasses(JSON.stringify(validFile()))).toEqual([])
  })

  it('rejects a duplicate key', () => {
    expect(validateTraceClasses(withClass({key: 'one-class'}))).toContain('classes[1].key one-class is a duplicate')
  })

  it.each(['Not-Kebab', 'snake_case', '-leading', 'trailing-', 'double--dash', '1starts-with-digit'])(
    'rejects the non-kebab key %s',
    key => {
      expect(validateTraceClasses(withClass({key}))).toContain(`classes[1].key ${key} is not kebab-case`)
    },
  )

  it('rejects a listed other', () => {
    expect(validateTraceClasses(withClass({key: 'other'}))).toContain('classes[1].key lists the reserved key other')
  })

  it('rejects a source outside the enum', () => {
    expect(validateTraceClasses(withClass({source: 'prometheus'}))).toContain(
      'classes[1].source prometheus is not tempo or langfuse',
    )
  })

  it('rejects a count outside the enum', () => {
    expect(validateTraceClasses(withClass({count: 'sum'}))).toContain(
      'classes[1].count sum is not span-count or trace-search',
    )
  })

  it.each(CLASS_FIELDS)('rejects a missing %s', field => {
    const file = validFile()
    delete file.classes[1]?.[field]
    expect(validateTraceClasses(JSON.stringify(file))).toContain(`classes[1].${field} is not a non-empty string`)
  })

  it.each(CLASS_FIELDS)('rejects an empty %s', field => {
    expect(validateTraceClasses(withClass({[field]: '  '}))).toContain(`classes[1].${field} is not a non-empty string`)
  })

  it('rejects a non-string field', () => {
    expect(validateTraceClasses(withClass({fix_home: 3}))).toContain('classes[1].fix_home is not a non-empty string')
  })

  it('rejects a multi-line meaning', () => {
    expect(validateTraceClasses(withClass({meaning: 'one\ntwo'}))).toContain('classes[1].meaning is not one line')
  })

  it.each(['span.example.repository', 'span.example.job', 'example-audit', 'example-canary'])(
    'rejects a query that already carries the filter %s',
    token => {
      expect(validateTraceClasses(withClass({query: `{ ${token} = "x" }`}))).toContain(
        'classes[1].query carries a filter the prompt composes',
      )
    },
  )

  it.each(['repository_attribute', 'job_attribute', 'run_id_attribute', 'self_job'])(
    'rejects a missing shared field %s',
    field => {
      const file: Record<string, unknown> = {...validFile()}
      delete file[field]
      expect(validateTraceClasses(JSON.stringify(file))).toContain(`${field} is not a non-empty string`)
    },
  )

  it.each(['exclude_services', 'exclude_environments'])('rejects a malformed %s', field => {
    for (const values of [[], [''], 'example-canary', [1]]) {
      const file = {...validFile(), [field]: values}
      expect(validateTraceClasses(JSON.stringify(file))).toContain(
        `${field} is not a non-empty array of non-empty strings`,
      )
    }
  })

  it.each(['span.example.run_id', 'example-env'])('rejects a query that already carries the filter %s', token => {
    expect(validateTraceClasses(withClass({query: `{ ${token} = "x" }`}))).toContain(
      'classes[1].query carries a filter the prompt composes',
    )
  })

  describe('the context_cost block', () => {
    const withContextCost = (overrides: Record<string, unknown>): string => {
      const file = validFile()
      file.context_cost = {...file.context_cost, ...overrides}
      return JSON.stringify(file)
    }
    const listProblem = 'context_cost.job_kinds is not a non-empty array of non-empty strings'

    it('accepts a self job among the job kinds', () => {
      expect(validateTraceClasses(withContextCost({job_kinds: ['example-audit']}))).toEqual([])
    })

    it.each([[[]], [['']], [['  ']], ['example-job'], [[1]], [undefined]])('rejects the job kinds %j', kinds => {
      expect(validateTraceClasses(withContextCost({job_kinds: kinds}))).toContain(listProblem)
    })

    it('rejects a duplicate job kind', () => {
      expect(validateTraceClasses(withContextCost({job_kinds: ['example-job', 'example-job']}))).toContain(
        'context_cost.job_kinds holds a duplicate',
      )
    })

    it('rejects the fixed other jobs row as a job kind', () => {
      expect(validateTraceClasses(withContextCost({job_kinds: ['example-job', 'other jobs']}))).toContain(
        'context_cost.job_kinds lists the fixed row other jobs',
      )
    })

    it.each(USAGE_ATTRIBUTE_FIELDS)('rejects a missing, blank or non-string %s', field => {
      for (const value of [undefined, '', '  ', 3]) {
        expect(validateTraceClasses(withContextCost({[field]: value}))).toContain(
          `context_cost.${field} is not a non-empty string`,
        )
      }
    })

    it.each([[undefined], [null], [[]], ['x']])('rejects a context_cost of %j', contextCost => {
      const file: Record<string, unknown> = {...validFile(), context_cost: contextCost}
      expect(validateTraceClasses(JSON.stringify(file))).toContain('context_cost is not an object')
    })
  })

  it.each([[[]], [{}], ['x'], [undefined]])('rejects discovery %j', discovery => {
    const file: Record<string, unknown> = {...validFile(), discovery}
    expect(validateTraceClasses(JSON.stringify(file))).toContain('discovery is not a non-empty array')
  })

  describe('a discovery entry', () => {
    const withDiscovery = (overrides: Record<string, unknown>): string => {
      const file = validFile()
      file.discovery[0] = {...file.discovery[0], ...overrides}
      return JSON.stringify(file)
    }

    it('is accepted when valid', () => {
      expect(validateTraceClasses(withDiscovery({}))).toEqual([])
    })

    it.each(DISCOVERY_FIELDS)('rejects an empty %s', field => {
      expect(validateTraceClasses(withDiscovery({[field]: ' '}))).toContain(
        `discovery[0].${field} is not a non-empty string`,
      )
    })

    it('rejects a non-kebab name, a name that repeats a class key, a bad source, a bad count and a composed filter', () => {
      expect(validateTraceClasses(withDiscovery({name: 'Not_Kebab'}))).toContain(
        'discovery[0].name Not_Kebab is not kebab-case',
      )
      expect(validateTraceClasses(withDiscovery({name: 'one-class'}))).toContain(
        'discovery[0].name one-class is a duplicate',
      )
      expect(validateTraceClasses(withDiscovery({source: 'prometheus'}))).toContain(
        'discovery[0].source prometheus is not tempo or langfuse',
      )
      expect(validateTraceClasses(withDiscovery({count: 'sum'}))).toContain(
        'discovery[0].count sum is not span-count or trace-search',
      )
      expect(validateTraceClasses(withDiscovery({query: '{ example-canary }'}))).toContain(
        'discovery[0].query carries a filter the prompt composes',
      )
    })

    it('rejects a duplicate discovery name and a non-object entry', () => {
      const file = validFile()
      file.discovery.push({...file.discovery[0]})
      expect(validateTraceClasses(JSON.stringify(file))).toContain('discovery[1].name one-discovery is a duplicate')
      expect(validateTraceClasses(JSON.stringify({...validFile(), discovery: [3]}))).toContain(
        'discovery[0] is not an object',
      )
    })
  })

  it('rejects text that is not JSON, not an object, or without a class array', () => {
    expect(validateTraceClasses('{')).toEqual(['not valid JSON'])
    expect(validateTraceClasses('[]')).toEqual(['top level is not an object'])
    expect(validateTraceClasses(JSON.stringify({...validFile(), classes: {}}))).toContain('classes is not an array')
    expect(validateTraceClasses(JSON.stringify({...validFile(), classes: [3]}))).toContain(
      'classes[0] is not an object',
    )
  })
})

describe('the committed trace-classes.json', () => {
  const text = readFileSync(fileURLToPath(new URL('../trace-classes.json', import.meta.url)), 'utf8')

  it('passes the shape check', () => {
    expect(validateTraceClasses(text)).toEqual([])
  })

  it('lists exactly the eight first classes and never other', () => {
    const parsed = JSON.parse(text) as {classes: {key: string}[]}
    const keys = parsed.classes.map(entry => entry.key)
    expect([...keys].sort()).toEqual([...EXPECTED_KEYS].sort())
    expect(keys).not.toContain(RESERVED_KEY)
  })

  it('names the shared attributes the prompt composes filters from', () => {
    const parsed = JSON.parse(text) as Record<string, unknown>
    expect(parsed.repository_attribute).toBe('span.langfuse.trace.metadata.repository')
    expect(parsed.job_attribute).toBe('span.langfuse.trace.metadata.job')
    expect(parsed.run_id_attribute).toBe('span.langfuse.trace.metadata.run_id')
    expect(parsed.self_job).toBe('fro-bot-trace-audit')
  })

  it('names the ten job kinds the Context and Cost table reports and the three Tempo usage attributes', () => {
    const parsed = JSON.parse(text) as {context_cost: Record<string, unknown>}
    expect(parsed.context_cost).toEqual({
      job_kinds: [
        'fro-bot',
        'fro-bot-observe',
        'fro-bot-remediate',
        'fro-bot-trace-audit',
        'survey-repo',
        'test-action',
        'run',
        'fro-bot-content',
        'fro-bot-scheduled',
        'fro-bot-storage',
      ],
      input_tokens_attribute: 'span.gen_ai.usage.input_tokens',
      cache_read_tokens_attribute: 'span.gen_ai.usage.cache_read.input_tokens',
      output_tokens_attribute: 'span.gen_ai.usage.output_tokens',
    })
  })

  it('excludes the canary service from Tempo reads and the canary environment from Langfuse reads', () => {
    const parsed = JSON.parse(text) as Record<string, unknown>
    expect(parsed.exclude_services).toEqual(['health-reporter-canary'])
    expect(parsed.exclude_environments).toEqual(['canary'])
  })

  it('describes the repeated-identical-call class as the same error message, three times, in one trace', () => {
    const parsed = JSON.parse(text) as {classes: {key: string; meaning: string; query: string}[]}
    const entry = parsed.classes.find(candidate => candidate.key === 'repeated-identical-call')
    expect(entry?.meaning).toBe(
      'Three or more failing tool calls with the same error message inside one trace, a loop the run did not break out of.',
    )
    expect(entry?.query).toBe('{ span.error.type = "tool.execution" } | by(span:statusMessage) | count() >= 3')
  })

  it('counts the repeated-identical-call class by trace search and every other class by span count', () => {
    const parsed = JSON.parse(text) as {classes: {key: string; count: string}[]}
    for (const entry of parsed.classes) {
      expect(entry.count, entry.key).toBe(entry.key === 'repeated-identical-call' ? 'trace-search' : 'span-count')
    }
  })

  it('sets the token-outlier limit above long reading sessions, so it flags a session resumed with a huge history', () => {
    const parsed = JSON.parse(text) as {classes: {key: string; query: string}[]}
    expect(parsed.classes.find(entry => entry.key === 'token-outlier')?.query).toBe(
      '{ span.gen_ai.usage.input_tokens > 300000 }',
    )
  })

  it('points the agent-side classes at fro-bot/agent and leaves missing-path unknown', () => {
    const parsed = JSON.parse(text) as {classes: {key: string; fix_home: string}[]}
    const homes = Object.fromEntries(parsed.classes.map(entry => [entry.key, entry.fix_home]))
    expect(homes).toEqual({
      'tool-permission-refused': 'fro-bot/agent',
      'subagent-reuse-refused': 'fro-bot/agent',
      'unknown-tool': 'fro-bot/agent',
      'tool-invalid-arguments': 'fro-bot/agent',
      'phase-failed-on-success': 'fro-bot/agent',
      'repeated-identical-call': 'fro-bot/agent',
      'missing-path': 'unknown',
      'token-outlier': 'fro-bot/agent',
    })
  })
})

describe('the committed discovery queries', () => {
  const parsed = JSON.parse(readFileSync(fileURLToPath(new URL('../trace-classes.json', import.meta.url)), 'utf8')) as {
    classes: {key: string; query: string}[]
    discovery: {name: string; meaning: string; source: string; query: string; count: string}[]
  }
  const discovery = Object.fromEntries(parsed.discovery.map(entry => [entry.name, entry]))
  const classQueries = parsed.classes.map(entry => entry.query)
  const captures = (pattern: RegExp): string[] => [
    ...new Set(
      classQueries.flatMap(query =>
        [...query.matchAll(pattern)].flatMap(match => (match[1] === undefined ? [] : [match[1]])),
      ),
    ),
  ]
  const errorTypes = captures(/span\.error\.type = "([^"]+)"/g)
  const messageRegexes = captures(/span:statusMessage =~ "([^"]+)"/g)

  it('has the two complements, both read from Tempo and counted by span', () => {
    expect(Object.keys(discovery)).toEqual(['error-type-complement', 'tool-message-complement'])
    for (const entry of parsed.discovery) {
      expect(entry.source, entry.name).toBe('tempo')
      expect(entry.count, entry.name).toBe('span-count')
    }
  })

  it('writes the error-type complement exactly', () => {
    expect(discovery['error-type-complement']?.query).toBe(
      '{ span.error.type != nil && span.error.type != "permission.rejected" && span.error.type != "plugin.reuse-guard" && span.error.type != "tool.execution" }',
    )
  })

  it('writes the message complement exactly', () => {
    expect(discovery['tool-message-complement']?.query).toBe(
      '{ span.error.type = "tool.execution" && !(span:statusMessage =~ "No tool named.*" || span:statusMessage =~ "Invalid arguments for tool.*" || span:statusMessage =~ "(Search path does not exist|File not found).*") }',
    )
  })

  it('describes the message complement as what no class matches and no repeated group already counts', () => {
    expect(parsed.discovery.find(entry => entry.name === 'tool-message-complement')?.meaning).toBe(
      'A failed tool call whose error message matches no class and that is not part of a repeated-identical-call group.',
    )
  })

  it('excludes every error type a class query names, so a new class cannot leave a hole', () => {
    expect(errorTypes.toSorted((a, b) => a.localeCompare(b))).toEqual([
      'permission.rejected',
      'plugin.reuse-guard',
      'tool.execution',
    ])
    for (const type of errorTypes) {
      expect(discovery['error-type-complement']?.query, type).toContain(`span.error.type != "${type}"`)
    }
  })

  it('excludes every status-message pattern a class query matches', () => {
    expect(messageRegexes).toHaveLength(3)
    for (const regex of messageRegexes) {
      expect(discovery['tool-message-complement']?.query, regex).toContain(`span:statusMessage =~ "${regex}"`)
    }
  })
})
