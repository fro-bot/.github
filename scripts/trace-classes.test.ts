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
const KEBAB_KEY = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/
const RESERVED_KEY = 'other'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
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
  for (const field of ['repository_attribute', 'job_attribute', 'self_job'] as const) {
    if (!isNonEmptyString(parsed[field])) problems.push(`${field} is not a non-empty string`)
  }
  const services = parsed.exclude_services
  if (!Array.isArray(services) || services.length === 0 || !services.every(isNonEmptyString)) {
    problems.push('exclude_services is not a non-empty array of non-empty strings')
  }

  const classes = parsed.classes
  if (!Array.isArray(classes)) return [...problems, 'classes is not an array']

  const seen = new Set<string>()
  const excluded: unknown[] = Array.isArray(services) ? services : []
  const filterTokens = [parsed.repository_attribute, parsed.job_attribute, parsed.self_job, ...excluded].filter(
    isNonEmptyString,
  )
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
  return problems
}

function validFile(): {
  repository_attribute: string
  job_attribute: string
  self_job: string
  exclude_services: string[]
  classes: Record<string, unknown>[]
} {
  return {
    repository_attribute: 'span.example.repository',
    job_attribute: 'span.example.job',
    self_job: 'example-audit',
    exclude_services: ['example-canary'],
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

  it.each(['repository_attribute', 'job_attribute', 'self_job'])('rejects a missing shared field %s', field => {
    const file: Record<string, unknown> = {...validFile()}
    delete file[field]
    expect(validateTraceClasses(JSON.stringify(file))).toContain(`${field} is not a non-empty string`)
  })

  it.each([[[]], [['']], ['example-canary'], [[1]]])('rejects exclude_services %j', services => {
    const file = {...validFile(), exclude_services: services}
    expect(validateTraceClasses(JSON.stringify(file))).toContain(
      'exclude_services is not a non-empty array of non-empty strings',
    )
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
    expect(parsed.self_job).toBe('fro-bot-trace-audit')
    expect(parsed.exclude_services).toEqual(['health-reporter-canary'])
  })

  it('counts the repeated-identical-call class by trace search and every other class by span count', () => {
    const parsed = JSON.parse(text) as {classes: {key: string; count: string}[]}
    for (const entry of parsed.classes) {
      expect(entry.count, entry.key).toBe(entry.key === 'repeated-identical-call' ? 'trace-search' : 'span-count')
    }
  })

  it('points the agent-side classes at fro-bot/agent and leaves the other two unknown', () => {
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
      'token-outlier': 'unknown',
    })
  })
})
