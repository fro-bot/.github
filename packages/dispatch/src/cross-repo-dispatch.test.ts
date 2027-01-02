import type {
  CrossRepoDispatchOctokitClient,
  CrossRepoResult,
  DispatchItem,
  DispatchOctokitClient,
  DispatchTarget,
  GateEntry,
  GoalState,
  IssueEvent,
  TrackerComment,
} from './dispatch-model.ts'
import type {DispatchPolicy} from './dispatch-policy.ts'
import type {LabeledEventPayload, OpenGoalIssue, RunDispatchResult} from './dispatch-run.ts'
import process from 'node:process'
import {describe, expect, it, vi} from 'vitest'

import {FRO_BOT_POLICY, FRO_BOT_POLICY_ENV} from '../fixtures/fro-bot-policy.ts'
import {runDispatchCli, runTrackCli} from './dispatch-cli.ts'
import {
  createTargetClientResolver,
  loadOpenGoalIssues,
  loadOtherOpenGoalMarkers,
  parseTargetTokens,
} from './dispatch-github.ts'
import {
  buildMarkerComment,
  computeApprovalFingerprint,
  extractMarker,
  selectStateMarker,
  serializeMarker,
} from './dispatch-marker.ts'
import {
  CAS_MAX_RETRIES,
  CROSS_REPO_GOAL_LABEL,
  MARKER_PREFIX,
  MAX_ITEMS_PER_GOAL,
  MAX_PROMPT_LENGTH,
  RECEIPT_SLA_MS,
} from './dispatch-model.ts'
import {
  buildDispatchPrompt,
  classifyReceiptCapability,
  gateTarget,
  isPromptSafe,
  planDispatch,
  planSnapshot,
} from './dispatch-plan.ts'
import {
  buildResultMarker,
  extractItemPrompts,
  hashNonce,
  itemOutcomeForReceipt,
  linksDeliveredPullRequest,
  parseDecomposition,
  parseResult,
  repairJsonStringEscapes,
  resolveReceipts,
  settleItem,
  withReceiptDeadline,
} from './dispatch-receipts.ts'
import {readLatestMarker, runDispatch, runTrack} from './dispatch-run.ts'

/** What the tests that run a CLI body set: the policy, and the target tokens it requires before its injected clients. */
const CLI_ENV = {
  ...FRO_BOT_POLICY_ENV,
  CROSS_REPO_DISPATCH_TARGET_TOKENS: JSON.stringify({'fro-bot': 'test-target', marcusrbrown: 'test-target'}),
}

function makeItem(overrides: Partial<DispatchItem> = {}): DispatchItem {
  return {
    id: 'item-1',
    target: {owner: 'fro-bot', name: 'agent'},
    promptHash: 'abc123abc123abcd',
    status: 'pending',
    ...overrides,
  }
}

function makeState(overrides: Partial<GoalState> = {}): GoalState {
  return {
    goal: 'goal-1',
    items: [makeItem()],
    markerHash: '',
    ...overrides,
  }
}

describe('marker round-trip', () => {
  it('serializes and extracts the same state', () => {
    const state = makeState()
    const comment = buildMarkerComment(state)
    expect(comment.startsWith(`<!-- ${MARKER_PREFIX}`)).toBe(true)
    const extracted = extractMarker(comment)
    expect(extracted).not.toBeNull()
    expect(extracted?.state.goal).toBe('goal-1')
    expect(extracted?.state.items).toHaveLength(1)
  })

  it('returns null for absent marker', () => {
    expect(extractMarker('just a regular comment')).toBeNull()
  })

  it('returns null for malformed marker JSON', () => {
    expect(extractMarker(`<!-- ${MARKER_PREFIX}{not json} -->`)).toBeNull()
  })

  it('takes the last marker when multiple are present', () => {
    const first = serializeMarker(makeState({goal: 'first'}))
    const second = serializeMarker(makeState({goal: 'second'}))
    const body = `<!-- ${MARKER_PREFIX}${JSON.stringify(first)} -->\n<!-- ${MARKER_PREFIX}${JSON.stringify(second)} -->`
    expect(extractMarker(body)?.state.goal).toBe('second')
  })

  it.each([
    ['no whitespace after the opening', (m: string) => `<!--${MARKER_PREFIX}${m}-->`, 'g'],
    ['any whitespace after the opening', (m: string) => `<!--\n\t ${MARKER_PREFIX}${m} -->`, 'g'],
    ['after another comment', (m: string) => `<!-- other --><!-- ${MARKER_PREFIX}${m} -->`, 'g'],
    ['inside a stray opening', (m: string) => `<!--<!-- ${MARKER_PREFIX}${m} -->`, 'g'],
    [
      'followed by an unclosed marker',
      (m: string) => `<!-- ${MARKER_PREFIX}${m} --> <!-- ${MARKER_PREFIX}{"x":1}`,
      'g',
    ],
    [
      'followed by a closed malformed marker',
      (m: string) => `<!-- ${MARKER_PREFIX}${m} --> <!-- ${MARKER_PREFIX}{"x":1} -->`,
      null,
    ],
    ['unclosed only', (m: string) => `<!-- ${MARKER_PREFIX}${m}`, null],
    [
      'nested openings closed by one arrow: the outer opening owns the payload, which is malformed',
      (m: string) => `<!-- ${MARKER_PREFIX}{"x":1 <!-- ${MARKER_PREFIX}${m} -->`,
      null,
    ],
    [
      'a nested opening after a complete marker',
      (m: string) => `<!-- ${MARKER_PREFIX}${m} --> <!-- <!-- ${MARKER_PREFIX}{"x":1}`,
      'g',
    ],
    [
      'a malformed marker before a good one',
      (m: string) => `<!-- ${MARKER_PREFIX}{not json} --> <!-- ${MARKER_PREFIX}${m} -->`,
      'g',
    ],
    [
      'three complete markers with a malformed one in the middle',
      (m: string) =>
        `<!-- ${MARKER_PREFIX}${m.replace('"g"', '"first"')} --> <!-- ${MARKER_PREFIX}{oops} --> <!-- ${MARKER_PREFIX}${m} -->`,
      'g',
    ],
    ['a payload that is JSON but not a marker', () => `<!-- ${MARKER_PREFIX}{"hash":1,"state":{}} -->`, null],
    ['an empty payload', () => `<!-- ${MARKER_PREFIX}-->`, null],
    ['prefix without its colon', (m: string) => `<!-- cross-repo-dispatch ${m} -->`, null],
  ])('finds the last closed marker: %s', (_name, build, goal) => {
    const body = build(JSON.stringify(serializeMarker(makeState({goal: 'g'}))))
    expect(extractMarker(body)?.state.goal ?? null).toBe(goal)
  })

  it('matches the regex it replaced on seeded random bodies', () => {
    const referencePayload = /<!--\s*cross-repo-dispatch:([\s\S]*?)-->/g
    function referenceGoal(body: string): string | null {
      let last: string | undefined
      referencePayload.lastIndex = 0
      for (;;) {
        const match = referencePayload.exec(body)
        if (match === null) break
        last = match[1]
      }
      if (last === undefined) return null
      try {
        const parsed = JSON.parse(last) as {hash?: unknown; state?: {goal?: unknown; items?: unknown}}
        if (typeof parsed.hash !== 'string' || parsed.state?.goal === undefined || !Array.isArray(parsed.state.items))
          return null
        return typeof parsed.state.goal === 'string' ? parsed.state.goal : null
      } catch {
        return null
      }
    }

    const good = (goal: string) => JSON.stringify({hash: 'h', state: {goal, items: []}})
    const tokens = [
      `<!-- ${MARKER_PREFIX}${good('a')} -->`,
      `<!-- ${MARKER_PREFIX}${good('b')} -->`,
      `<!--${MARKER_PREFIX}${good('c')}-->`,
      `<!--\n ${MARKER_PREFIX}${good('d')}\n-->`,
      `<!-- ${MARKER_PREFIX}`,
      `<!-- ${MARKER_PREFIX}{not json} -->`,
      `<!-- ${MARKER_PREFIX}{"hash":1} -->`,
      '<!--',
      '<!-- ',
      '-->',
      '--',
      '>',
      ' ',
      '\n',
      'text',
      `${MARKER_PREFIX} `,
    ]
    let state = 0x4087
    const next = () => {
      state = (Math.imul(state, 1_664_525) + 1_013_904_223) >>> 0
      return state / 4_294_967_296
    }

    let found = 0
    for (let index = 0; index < 20_000; index++) {
      let body = ''
      for (let count = Math.floor(next() * 12); count > 0; count--)
        body += tokens[Math.floor(next() * tokens.length)] ?? ''
      const expected = referenceGoal(body)
      if (expected !== null) found += 1
      expect(extractMarker(body)?.state.goal ?? null, JSON.stringify(body)).toBe(expected)
    }
    expect(found).toBeGreaterThan(5000)
  })

  it('stays fast on many unclosed marker openings', () => {
    const body = `<!-- ${MARKER_PREFIX}${JSON.stringify(serializeMarker(makeState()))} -->${`<!--${MARKER_PREFIX}a`.repeat(20_000)}`
    const startedAt = performance.now()
    expect(extractMarker(body)?.state.goal).toBe('goal-1')
    expect(performance.now() - startedAt).toBeLessThan(500)
  })
})

describe('selectStateMarker author filter', () => {
  it('accepts fro-bot and fro-bot[bot]', () => {
    const state = makeState()
    const body = buildMarkerComment(state)
    for (const login of ['fro-bot', 'fro-bot[bot]']) {
      const comments: TrackerComment[] = [{author: {login}, body}]
      expect(selectStateMarker(comments, FRO_BOT_POLICY.stateAuthors)?.state.goal).toBe('goal-1')
    }
  })

  it('rejects a spoofed marker from marcusrbrown', () => {
    const state = makeState({goal: 'spoofed'})
    const body = buildMarkerComment(state)
    const comments: TrackerComment[] = [{author: {login: 'marcusrbrown'}, body}]
    expect(selectStateMarker(comments, FRO_BOT_POLICY.stateAuthors)).toBeNull()
  })

  it('rejects any other non-bot author', () => {
    const state = makeState({goal: 'spoofed'})
    const body = buildMarkerComment(state)
    const comments: TrackerComment[] = [{author: {login: 'random-user'}, body}]
    expect(selectStateMarker(comments, FRO_BOT_POLICY.stateAuthors)).toBeNull()
  })

  it('picks the latest bot marker via findLast semantics', () => {
    const older = buildMarkerComment(makeState({goal: 'older'}))
    const newer = buildMarkerComment(makeState({goal: 'newer'}))
    const comments: TrackerComment[] = [
      {author: {login: 'fro-bot'}, body: older},
      {author: {login: 'marcusrbrown'}, body: buildMarkerComment(makeState({goal: 'ignored'}))},
      {author: {login: 'fro-bot[bot]'}, body: newer},
    ]
    expect(selectStateMarker(comments, FRO_BOT_POLICY.stateAuthors)?.state.goal).toBe('newer')
  })
})

describe('parseDecomposition', () => {
  it('parses a valid checklist', () => {
    const result = parseDecomposition('- [ ] fro-bot/agent: do the thing\n- [x] marcusrbrown/dotfiles: fix the config')
    expect(result.ok).toBe(true)
    expect(result.items).toHaveLength(2)
    expect(result.items[0]?.target).toEqual({owner: 'fro-bot', name: 'agent'})
    expect(result.items[0]?.status).toBe('pending')
  })

  it('returns no-items for prose with no checklist-shaped lines (tolerant parser skips prose)', () => {
    const result = parseDecomposition('this is not a checklist line')
    expect(result.ok).toBe(false)
    expect(result.items).toHaveLength(0)
    expect(result.reason).toBe('no-items')
    expect(result.error).toBeDefined()
  })

  it('returns malformed for a task-list-shaped line that fails the strict grammar', () => {
    const result = parseDecomposition('- [ ] not-a-valid-target-format do the thing')
    expect(result.ok).toBe(false)
    expect(result.items).toHaveLength(0)
    expect(result.reason).toBe('malformed')
  })

  it('tolerates surrounding prose, headers, and an HTML details block around a valid checklist', () => {
    const body = [
      'This is a clean cross-repo goal: confirm each target README opens with an H1.',
      '',
      '## Proposed per-repo work items',
      '',
      '- [ ] fro-bot/agent: do the thing',
      '- [x] marcusrbrown/dotfiles: fix the config',
      '',
      '---',
      '',
      '<details>',
      '<summary>Run Summary</summary>',
      '',
      '| Field | Value |',
      '|-------|-------|',
      '| Event | issues |',
      '',
      '</details>',
    ].join('\n')
    const result = parseDecomposition(body)
    expect(result.ok).toBe(true)
    expect(result.items).toHaveLength(2)
    expect(result.items[0]?.id).toBe('item-1')
    expect(result.items[1]?.id).toBe('item-2')
  })

  it('prefers the delimited region when present, ignoring prose-adjacent noise outside it', () => {
    const body = [
      'Prose intro that is not part of the checklist.',
      '<!-- fro-bot:cross-repo-items:start -->',
      '- [ ] fro-bot/agent: do the thing',
      '<!-- fro-bot:cross-repo-items:end -->',
      'Prose footer, also not part of the checklist.',
    ].join('\n')
    const result = parseDecomposition(body)
    expect(result.ok).toBe(true)
    expect(result.items).toHaveLength(1)
    expect(result.items[0]?.target).toEqual({owner: 'fro-bot', name: 'agent'})
  })

  it('assigns ids by ordinal among collected items, not source line index', () => {
    const body = [
      'Some prose above the first item.',
      '- [ ] fro-bot/agent: first item',
      'Some prose between items.',
      '- [ ] fro-bot/wiki: second item',
    ].join('\n')
    const result = parseDecomposition(body)
    expect(result.ok).toBe(true)
    expect(result.items[0]?.id).toBe('item-1')
    expect(result.items[1]?.id).toBe('item-2')
  })

  it('returns a parse error on empty body', () => {
    const result = parseDecomposition('')
    expect(result.ok).toBe(false)
    expect(result.items).toHaveLength(0)
  })

  it('rejects when item count exceeds the cap', () => {
    const lines = Array.from({length: MAX_ITEMS_PER_GOAL + 1}, (_, i) => `- [ ] fro-bot/repo-${i}: do thing ${i}`)
    const result = parseDecomposition(lines.join('\n'))
    expect(result.ok).toBe(false)
    expect(result.items).toHaveLength(0)
  })

  it('accepts exactly the cap', () => {
    const lines = Array.from({length: MAX_ITEMS_PER_GOAL}, (_, i) => `- [ ] fro-bot/repo-${i}: do thing ${i}`)
    const result = parseDecomposition(lines.join('\n'))
    expect(result.ok).toBe(true)
    expect(result.items).toHaveLength(MAX_ITEMS_PER_GOAL)
  })

  it('never lets free text into item fields on partial match failure', () => {
    const result = parseDecomposition('- [ ] not-a-valid-target-format do the thing')
    expect(result.ok).toBe(false)
    expect(result.items).toHaveLength(0)
  })

  it('accepts `*` and `+` task-list bullets identically to `-`', () => {
    const body = [
      'Some prose introducing the plan.',
      '* [ ] marcusrbrown/sparkle: do thing',
      'More prose in between items.',
      '+ [ ] marcusrbrown/renovate-config: do thing',
      'Trailing prose.',
    ].join('\n')
    const result = parseDecomposition(body)
    expect(result.ok).toBe(true)
    expect(result.items).toHaveLength(2)
    expect(result.items[0]?.target).toEqual({owner: 'marcusrbrown', name: 'sparkle'})
    expect(result.items[1]?.target).toEqual({owner: 'marcusrbrown', name: 'renovate-config'})
  })
})

/** A pull request URL on `target`: the link a `success` receipt carries to count as delivered. */
function prUrlFor(target: DispatchTarget): string {
  return `https://github.com/${target.owner}/${target.name}/pull/1`
}

function makeReceipt(overrides: Partial<CrossRepoResult> = {}): CrossRepoResult {
  return {
    correlationId: 'abc123correlation',
    nonce: 'raw-nonce-value-1234567890',
    status: 'success',
    summary: 'did the thing',
    // A `success` completes an item only with a pull request on its target; most fixtures target `fro-bot/agent` (`TARGET_A`).
    pr: 'https://github.com/fro-bot/agent/pull/1',
    ...overrides,
  }
}

describe('buildResultMarker / parseResult round-trip', () => {
  it.each(['success', 'noop', 'failed'] as const)(
    'round-trips a %s receipt through region + marker + prose',
    status => {
      const receipt = makeReceipt({status})
      const body = ['Some prose before the receipt.', buildResultMarker(receipt), 'Some prose after the receipt.'].join(
        '\n',
      )
      const outcome = parseResult(body)
      expect(outcome.ok).toBe(true)
      expect(outcome.result).toEqual(receipt)
    },
  )

  it('emits the documented delimited-region shape', () => {
    const body = buildResultMarker(makeReceipt())
    const lines = body.split('\n')
    expect(lines[0]).toBe('<!-- fro-bot:cross-repo-result:start -->')
    expect(lines[1]).toMatch(/^<!-- fro-bot:cross-repo-result \{.*\} -->$/)
    expect(lines[2]).toBe('<!-- fro-bot:cross-repo-result:end -->')
  })

  it('round-trips the optional pr field when present', () => {
    const receipt = makeReceipt({pr: 'https://github.com/fro-bot/agent/pull/1'})
    const outcome = parseResult(buildResultMarker(receipt))
    expect(outcome.ok).toBe(true)
    expect(outcome.result).toEqual(receipt)
  })

  it('omits pr from the parsed result when the receipt has none', () => {
    const outcome = parseResult(buildResultMarker(makeReceipt({pr: undefined})))
    expect(outcome.ok).toBe(true)
    expect(outcome.result?.pr).toBeUndefined()
  })

  it('prefers the delimited region, ignoring an unrelated marker-shaped string outside it', () => {
    const receipt = makeReceipt({correlationId: 'inside-region'})
    const body = [
      '<!-- fro-bot:cross-repo-result {"correlation_id":"outside-region","nonce":"n","status":"failed","summary":"x"} -->',
      buildResultMarker(receipt),
    ].join('\n')
    // Region-preference only applies once a region exists; here the bare
    // marker precedes the region. extractResultMarkerJson takes the LAST
    // match within the selected scope (region body when present), so the
    // in-region receipt wins once the region is extracted.
    const outcome = parseResult(body)
    expect(outcome.ok).toBe(true)
    expect(outcome.result?.correlationId).toBe('inside-region')
  })

  it('parses a marker inside a fenced code block with adjacent prose, region present', () => {
    const receipt = makeReceipt({status: 'noop', summary: 'nothing to do'})
    const body = [
      'Worker report:',
      '<!-- fro-bot:cross-repo-result:start -->',
      '```',
      JSON.stringify({
        correlation_id: receipt.correlationId,
        nonce: receipt.nonce,
        status: 'noop',
        summary: 'nothing to do',
      }),
      '```',
      '<!-- fro-bot:cross-repo-result:end -->',
      'End of report.',
    ].join('\n')
    // The fenced block above deliberately omits the marker HTML comment
    // itself (workers sometimes wrap only the JSON) — exercised instead via
    // the canonical marker-inside-region path below for the parseable case.
    const canonicalBody = ['Worker report:', buildResultMarker(receipt), 'End of report.'].join('\n')
    const outcome = parseResult(canonicalBody)
    expect(outcome.ok).toBe(true)
    expect(outcome.result).toEqual(receipt)
    // The malformed fenced-only variant (no marker comment) is `absent`.
    expect(parseResult(body).reason).toBe('absent')
  })

  it('parses a bare marker without the region via body-scan fallback', () => {
    const receipt = makeReceipt()
    const marker = `<!-- fro-bot:cross-repo-result ${JSON.stringify({
      correlation_id: receipt.correlationId,
      nonce: receipt.nonce,
      status: receipt.status,
      summary: receipt.summary,
      pr: receipt.pr,
    })} -->`
    const body = `Some prose.\n${marker}\nMore prose.`
    const outcome = parseResult(body)
    expect(outcome.ok).toBe(true)
    expect(outcome.result).toEqual(receipt)
  })

  it('round-trips a nonce/summary containing characters that could break JSON quoting', () => {
    const receipt = makeReceipt({
      nonce: 'n"o\\nce\nwith\tquotes"and\\backslashes',
      summary: 'summary with "quotes", \\backslashes\\, and\nnewlines',
    })
    const outcome = parseResult(buildResultMarker(receipt))
    expect(outcome.ok).toBe(true)
    expect(outcome.result).toEqual(receipt)
  })

  it('parses a receipt whose summary contains a literal --> without truncating the payload', () => {
    const receipt = makeReceipt({summary: 'see the arrow --> here; no change'})
    const outcome = parseResult(buildResultMarker(receipt))
    expect(outcome.ok).toBe(true)
    expect(outcome.result).toEqual(receipt)
  })

  it('tracks string scope correctly when an escaped quote precedes an in-string -->', () => {
    const receipt = makeReceipt({summary: String.raw`note \"quoted\" then --> an arrow`})
    const outcome = parseResult(buildResultMarker(receipt))
    expect(outcome.ok).toBe(true)
    expect(outcome.result).toEqual(receipt)
  })

  it('still applies last-marker-wins when the winning payload contains a literal -->', () => {
    const bareMarker = (receipt: CrossRepoResult) =>
      `<!-- fro-bot:cross-repo-result ${JSON.stringify({
        correlation_id: receipt.correlationId,
        nonce: receipt.nonce,
        status: receipt.status,
        summary: receipt.summary,
      })} -->`
    const first = makeReceipt({correlationId: 'first-marker', summary: 'first'})
    const second = makeReceipt({correlationId: 'second-marker', summary: 'second --> arrow'})
    const body = `Some prose.\n${bareMarker(first)}\n${bareMarker(second)}\nMore prose.`
    const outcome = parseResult(body)
    expect(outcome.ok).toBe(true)
    expect(outcome.result?.correlationId).toBe('second-marker')
    expect(outcome.result?.summary).toBe('second --> arrow')
  })

  it('treats a marker with no closing --> at all as absent', () => {
    const body = `<!-- fro-bot:cross-repo-result ${JSON.stringify({
      correlation_id: 'abc',
      nonce: 'n',
      status: 'success',
      summary: 'unterminated',
    })}`
    const outcome = parseResult(body)
    expect(outcome.ok).toBe(false)
    expect(outcome.reason).toBe('absent')
  })
})

describe('parseResult — malformed vs absent', () => {
  it('returns absent when no receipt marker is present at all', () => {
    const outcome = parseResult('just a regular comment with no receipt')
    expect(outcome.ok).toBe(false)
    expect(outcome.reason).toBe('absent')
    expect(outcome.result).toBeUndefined()
  })

  it('returns absent for an empty body', () => {
    const outcome = parseResult('')
    expect(outcome.ok).toBe(false)
    expect(outcome.reason).toBe('absent')
  })

  it('returns malformed for invalid JSON in the marker', () => {
    const outcome = parseResult('<!-- fro-bot:cross-repo-result {not json} -->')
    expect(outcome.ok).toBe(false)
    expect(outcome.reason).toBe('malformed')
  })

  it('returns malformed when nonce is missing', () => {
    const body = `<!-- fro-bot:cross-repo-result ${JSON.stringify({
      correlation_id: 'abc',
      status: 'success',
      summary: 'done',
    })} -->`
    const outcome = parseResult(body)
    expect(outcome.ok).toBe(false)
    expect(outcome.reason).toBe('malformed')
  })

  it('returns malformed when correlation_id is missing', () => {
    const body = `<!-- fro-bot:cross-repo-result ${JSON.stringify({
      nonce: 'n',
      status: 'success',
      summary: 'done',
    })} -->`
    const outcome = parseResult(body)
    expect(outcome.ok).toBe(false)
    expect(outcome.reason).toBe('malformed')
  })

  it('returns malformed when status is outside the closed vocabulary', () => {
    const body = `<!-- fro-bot:cross-repo-result ${JSON.stringify({
      correlation_id: 'abc',
      nonce: 'n',
      status: 'blocked',
      summary: 'done',
    })} -->`
    const outcome = parseResult(body)
    expect(outcome.ok).toBe(false)
    expect(outcome.reason).toBe('malformed')
  })

  it('returns malformed when summary is missing', () => {
    const body = `<!-- fro-bot:cross-repo-result ${JSON.stringify({
      correlation_id: 'abc',
      nonce: 'n',
      status: 'success',
    })} -->`
    const outcome = parseResult(body)
    expect(outcome.ok).toBe(false)
    expect(outcome.reason).toBe('malformed')
  })

  it('never returns a partial result on a malformed marker', () => {
    const outcome = parseResult('<!-- fro-bot:cross-repo-result {"correlation_id":"abc"} -->')
    expect(outcome.ok).toBe(false)
    expect(outcome.result).toBeUndefined()
  })
})

describe('repairJsonStringEscapes', () => {
  it('drops the backslash from markdown-style escapes inside a string', () => {
    expect(repairJsonStringEscapes(String.raw`"\# Renovate Config Presets"`)).toBe('"# Renovate Config Presets"')
    expect(repairJsonStringEscapes(String.raw`"a \*bold\* b"`)).toBe('"a *bold* b"')
    expect(repairJsonStringEscapes(String.raw`"a \_em\_ b"`)).toBe('"a _em_ b"')
    expect(repairJsonStringEscapes(String.raw`"a \[link\] b"`)).toBe('"a [link] b"')
  })

  it('preserves valid JSON escapes unchanged, including a well-formed unicode escape', () => {
    const raw = String.raw`"line\nbreak\ttab\"quote\\backslash\u00e9"`
    expect(repairJsonStringEscapes(raw)).toBe(raw)
  })

  it('leaves a malformed unicode escape untouched (does not over-tolerate)', () => {
    expect(repairJsonStringEscapes(String.raw`"bad\uxeee"`)).toBe(String.raw`"bad\uxeee"`)
    expect(repairJsonStringEscapes(String.raw`"bad\u12"`)).toBe(String.raw`"bad\u12"`)
  })

  it('leaves a trailing lone backslash before the closing quote untouched', () => {
    expect(repairJsonStringEscapes(String.raw`"trailing\"`)).toBe(String.raw`"trailing\"`)
  })

  it('does not touch a backslash outside a string literal', () => {
    expect(repairJsonStringEscapes(String.raw`{\#not-a-string}`)).toBe(String.raw`{\#not-a-string}`)
  })

  it('does not toggle string state on an escaped quote', () => {
    // Without \" being recognized as non-toggling, the markdown escape after
    // it would incorrectly be treated as outside a string.
    expect(repairJsonStringEscapes(String.raw`"a\"b\#c"`)).toBe(String.raw`"a\"b#c"`)
  })
})

describe('parseResult — tolerant escape repair (markdown-escape drift)', () => {
  it('repairs the real-world failing case: backslash-hash inside summary', () => {
    const body = String.raw`<!-- fro-bot:cross-repo-result {"correlation_id":"abc123correlation","nonce":"raw-nonce-value-1234567890","status":"success","summary":"\# Renovate Config Presets"} -->`
    const outcome = parseResult(body)
    expect(outcome.ok).toBe(true)
    expect(outcome.result).toEqual({
      correlationId: 'abc123correlation',
      nonce: 'raw-nonce-value-1234567890',
      status: 'success',
      summary: '# Renovate Config Presets',
    })
  })

  it('repairs asterisk, underscore, and bracket escapes in summary', () => {
    const body = String.raw`<!-- fro-bot:cross-repo-result {"correlation_id":"c","nonce":"n","status":"success","summary":"\*bold\* \_em\_ \[link\]"} -->`
    const outcome = parseResult(body)
    expect(outcome.ok).toBe(true)
    expect(outcome.result?.summary).toBe('*bold* _em_ [link]')
  })

  it('leaves a valid escape sequence unaffected by the repair path (still parses via strict JSON.parse)', () => {
    const payload = {
      correlation_id: 'c',
      nonce: 'n',
      status: 'success' as const,
      summary: 'line\nbreak\ttab"quote\\backslash\u00E9',
    }
    const body = `<!-- fro-bot:cross-repo-result ${JSON.stringify(payload)} -->`
    const outcome = parseResult(body)
    expect(outcome.ok).toBe(true)
    expect(outcome.result?.summary).toBe('line\nbreak\ttab"quote\\backslash\u00E9')
  })

  it('does not repair a malformed unicode escape — still malformed', () => {
    const body = String.raw`<!-- fro-bot:cross-repo-result {"correlation_id":"c","nonce":"n","status":"success","summary":"bad\uxeee"} -->`
    const outcome = parseResult(body)
    expect(outcome.ok).toBe(false)
    expect(outcome.reason).toBe('malformed')
  })

  it('a genuinely broken marker (unterminated string) remains malformed after repair attempt', () => {
    const body =
      '<!-- fro-bot:cross-repo-result {"correlation_id":"c","nonce":"n","status":"success","summary":"unterminated -->'
    const outcome = parseResult(body)
    expect(outcome.ok).toBe(false)
    expect(outcome.reason).toBe('malformed')
  })

  it('a canonical buildResultMarker receipt with no bad escapes parses via the strict-first path unchanged', () => {
    const receipt = makeReceipt({summary: 'clean summary, no markdown escapes here'})
    const outcome = parseResult(buildResultMarker(receipt))
    expect(outcome.ok).toBe(true)
    expect(outcome.result).toEqual(receipt)
  })
})

describe('parseResult — nonce never logged/printed (R12 discipline check)', () => {
  it('parseResult itself performs no console output', () => {
    const spy = vi.spyOn(console, 'log').mockImplementation(() => {})
    const errSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    parseResult(buildResultMarker(makeReceipt({nonce: 'super-secret-nonce-value'})))
    expect(spy).not.toHaveBeenCalled()
    expect(errSpy).not.toHaveBeenCalled()
    spy.mockRestore()
    errSpy.mockRestore()
  })
})

describe('extractItemPrompts', () => {
  it('round-trips prompts for `*` and `+` bulleted items, matching parseDecomposition hashes', () => {
    const body = [
      'Some prose introducing the plan.',
      '* [ ] marcusrbrown/sparkle: do thing',
      'More prose in between items.',
      '+ [ ] marcusrbrown/renovate-config: do thing',
      'Trailing prose.',
    ].join('\n')
    const parsed = parseDecomposition(body)
    expect(parsed.ok).toBe(true)
    const prompts = extractItemPrompts(body)
    for (const item of parsed.items) {
      expect(prompts.get(item.promptHash)).toBeDefined()
    }
    expect(prompts.get(parsed.items[0]?.promptHash ?? '')).toBe('do thing')
    expect(prompts.get(parsed.items[1]?.promptHash ?? '')).toBe('do thing')
  })

  it('agrees with parseDecomposition on a checklist-shaped but strictly invalid line: no prompts extracted', () => {
    const body = '- [ ] bad-target-no-slash do thing'
    const parsed = parseDecomposition(body)
    expect(parsed.ok).toBe(false)
    expect(parsed.reason).toBe('malformed')

    const prompts = extractItemPrompts(body)
    expect(prompts.size).toBe(0)
  })

  it('agrees with parseDecomposition when a valid item is mixed with a malformed item: neither is emitted', () => {
    const body = ['- [ ] fro-bot/agent: do the thing', '- [ ] bad-target-no-slash do the other thing'].join('\n')
    const parsed = parseDecomposition(body)
    expect(parsed.ok).toBe(false)
    expect(parsed.reason).toBe('malformed')

    const prompts = extractItemPrompts(body)
    expect(prompts.size).toBe(0)
  })
})

describe('computeApprovalFingerprint', () => {
  it('is stable under reordering', () => {
    const a = makeItem({id: 'a', target: {owner: 'fro-bot', name: 'agent'}, promptHash: 'hash-a'})
    const b = makeItem({id: 'b', target: {owner: 'marcusrbrown', name: 'dotfiles'}, promptHash: 'hash-b'})
    expect(computeApprovalFingerprint([a, b])).toBe(computeApprovalFingerprint([b, a]))
  })

  it('changes when an item is added', () => {
    const a = makeItem({id: 'a', target: {owner: 'fro-bot', name: 'agent'}, promptHash: 'hash-a'})
    const b = makeItem({id: 'b', target: {owner: 'marcusrbrown', name: 'dotfiles'}, promptHash: 'hash-b'})
    expect(computeApprovalFingerprint([a])).not.toBe(computeApprovalFingerprint([a, b]))
  })

  it('changes when an item is removed', () => {
    const a = makeItem({id: 'a', target: {owner: 'fro-bot', name: 'agent'}, promptHash: 'hash-a'})
    const b = makeItem({id: 'b', target: {owner: 'marcusrbrown', name: 'dotfiles'}, promptHash: 'hash-b'})
    expect(computeApprovalFingerprint([a, b])).not.toBe(computeApprovalFingerprint([b]))
  })

  it('is unaffected by cosmetic id changes but changes on target/promptHash change', () => {
    const a = makeItem({id: 'a', target: {owner: 'fro-bot', name: 'agent'}, promptHash: 'hash-a'})
    const aRenamed = makeItem({id: 'z', target: {owner: 'fro-bot', name: 'agent'}, promptHash: 'hash-a'})
    expect(computeApprovalFingerprint([a])).toBe(computeApprovalFingerprint([aRenamed]))
  })
})

describe('gateTarget', () => {
  const base: GateEntry = {owner: 'fro-bot', name: 'agent', has_fro_bot_workflow: true, private: false}

  it('allows an owner repo with the workflow and definitively public', () => {
    expect(gateTarget(base, FRO_BOT_POLICY.eligibleOwners)).toBe('ok')
  })

  it('allows marcusrbrown-owned repos too', () => {
    expect(gateTarget({...base, owner: 'marcusrbrown'}, FRO_BOT_POLICY.eligibleOwners)).toBe('ok')
  })

  it('blocks a non-owner repo as ineligible', () => {
    expect(gateTarget({...base, owner: 'some-other-org'}, FRO_BOT_POLICY.eligibleOwners)).toBe('blocked-ineligible')
  })

  it('blocks a private repo as ineligible', () => {
    expect(gateTarget({...base, private: true}, FRO_BOT_POLICY.eligibleOwners)).toBe('blocked-ineligible')
  })

  it('blocks an indeterminate-privacy repo (private undefined) as ineligible, fail-closed', () => {
    expect(gateTarget({...base, private: undefined}, FRO_BOT_POLICY.eligibleOwners)).toBe('blocked-ineligible')
  })

  it('blocks missing has_fro_bot_workflow as not-onboarded', () => {
    expect(gateTarget({...base, has_fro_bot_workflow: false}, FRO_BOT_POLICY.eligibleOwners)).toBe(
      'blocked-not-onboarded',
    )
  })

  it('blocks a missing registry entry as ineligible', () => {
    expect(gateTarget(undefined, FRO_BOT_POLICY.eligibleOwners)).toBe('blocked-ineligible')
  })

  it('blocks an archived row with its own reason and allows the same row onboarded', () => {
    expect(gateTarget({...base, onboarding_status: 'archived'}, FRO_BOT_POLICY.eligibleOwners)).toBe('blocked-archived')
    expect(gateTarget({...base, onboarding_status: 'onboarded'}, FRO_BOT_POLICY.eligibleOwners)).toBe('ok')
    expect(gateTarget({...base, onboarding_status: 'pending'}, FRO_BOT_POLICY.eligibleOwners)).toBe('ok')
  })

  it('reports an archived row as archived whatever else would block it', () => {
    expect(
      gateTarget({...base, onboarding_status: 'archived', has_fro_bot_workflow: false}, FRO_BOT_POLICY.eligibleOwners),
    ).toBe('blocked-archived')
    expect(
      gateTarget({...base, onboarding_status: 'archived', owner: 'some-other-org'}, FRO_BOT_POLICY.eligibleOwners),
    ).toBe('blocked-archived')
  })
})

describe('classifyReceiptCapability', () => {
  const base: GateEntry = {owner: 'fro-bot', name: 'agent', has_fro_bot_workflow: true, private: false}

  it('classifies a target with the receipt capability as receipt-accountable', () => {
    expect(classifyReceiptCapability({...base, cross_repo_receipts: 'coordination-issue-v1'})).toBe(
      'receipt-accountable',
    )
  })

  it('classifies a target without the field as best-effort/legacy, not verified receipt-capable', () => {
    expect(classifyReceiptCapability(base)).toBe('legacy-best-effort')
  })

  it('classifies a missing registry entry as legacy/best-effort', () => {
    expect(classifyReceiptCapability(undefined)).toBe('legacy-best-effort')
  })

  it('fails closed on an unknown capability value', () => {
    expect(() => classifyReceiptCapability({...base, cross_repo_receipts: 'bogus-value'})).toThrow(
      /cross_repo_receipts/,
    )
  })
})

describe('planDispatch', () => {
  it('skips already-dispatched and terminal items', () => {
    const state = makeState({
      items: [
        makeItem({id: 'a', status: 'dispatched'}),
        makeItem({id: 'b', status: 'completed'}),
        makeItem({id: 'c', status: 'pending'}),
      ],
    })
    const result = planDispatch({state, fingerprint: 'fp', otherOpenGoalMarkers: []})
    expect(result.toDispatch.map(i => i.id)).toEqual(['c'])
    expect(result.toDispatchCount).toBe(1)
  })

  it('defers items whose target has an in-flight item in another open goal', () => {
    const target = {owner: 'fro-bot', name: 'agent'}
    const state = makeState({items: [makeItem({id: 'a', target, status: 'pending'})]})
    const otherGoal = makeState({
      goal: 'other',
      items: [makeItem({id: 'x', target, status: 'dispatched'})],
    })
    const result = planDispatch({state, fingerprint: 'fp', otherOpenGoalMarkers: [otherGoal]})
    expect(result.toDispatch).toHaveLength(0)
    expect(result.deferred.map(i => i.id)).toEqual(['a'])
    expect(result.deferredCount).toBe(1)
  })

  it('does not defer when other goal item for same target is already terminal', () => {
    const target = {owner: 'fro-bot', name: 'agent'}
    const state = makeState({items: [makeItem({id: 'a', target, status: 'pending'})]})
    const otherGoal = makeState({
      goal: 'other',
      items: [makeItem({id: 'x', target, status: 'completed'})],
    })
    const result = planDispatch({state, fingerprint: 'fp', otherOpenGoalMarkers: [otherGoal]})
    expect(result.toDispatch.map(i => i.id)).toEqual(['a'])
  })

  it('counts blocked items separately from dispatch/defer', () => {
    const state = makeState({items: [makeItem({id: 'a', status: 'blocked'})]})
    const result = planDispatch({state, fingerprint: 'fp', otherOpenGoalMarkers: []})
    expect(result.blocked.map(i => i.id)).toEqual(['a'])
    expect(result.blockedCount).toBe(1)
    expect(result.toDispatch).toHaveLength(0)
  })

  it('leaves needs-attention items out of toDispatch and deferred', () => {
    const target = {owner: 'fro-bot', name: 'agent'}
    const state = makeState({
      items: [
        makeItem({id: 'a', target, status: 'needs-attention', needsAttentionReason: 'no-receipt'}),
        makeItem({id: 'b', target, status: 'pending'}),
      ],
    })
    const otherGoal = makeState({goal: 'other', items: [makeItem({id: 'x', target, status: 'dispatched'})]})

    const free = planDispatch({state, fingerprint: 'fp', otherOpenGoalMarkers: []})
    expect(free.toDispatch.map(i => i.id)).toEqual(['b'])
    expect(free.toDispatchCount).toBe(1)
    expect(free.deferredCount).toBe(0)

    const contended = planDispatch({state, fingerprint: 'fp', otherOpenGoalMarkers: [otherGoal]})
    expect(contended.toDispatchCount).toBe(0)
    expect(contended.deferred.map(i => i.id)).toEqual(['b'])
    expect(contended.deferredCount).toBe(1)
  })

  it('reports zero dispatch, defer, and block counts when every item is needs-attention or completed', () => {
    const state = makeState({
      items: [
        makeItem({id: '1', status: 'needs-attention', needsAttentionReason: 'no-receipt'}),
        makeItem({id: '2', status: 'needs-attention', needsAttentionReason: 'no-receipt'}),
        makeItem({id: '3', status: 'needs-attention', needsAttentionReason: 'no-receipt'}),
        makeItem({id: '4', status: 'completed'}),
        makeItem({id: '5', status: 'completed'}),
      ],
    })
    const result = planDispatch({state, fingerprint: 'fp', otherOpenGoalMarkers: []})
    expect(result.toDispatchCount).toBe(0)
    expect(result.deferredCount).toBe(0)
    expect(result.blockedCount).toBe(0)
    expect(result.toDispatch).toHaveLength(0)
    expect(result.deferred).toHaveLength(0)
  })

  describe('a #4050-shaped goal: five report-only targets, past the receipt SLA', () => {
    const targets = ['agent', 'dashboard', 'infra', 'gateway', 'docs'].map(name => ({owner: 'fro-bot', name}))
    const [agent, dashboard, infra, gateway, docs] = targets as [
      DispatchTarget,
      DispatchTarget,
      DispatchTarget,
      DispatchTarget,
      DispatchTarget,
    ]
    const goal = () =>
      makeState({
        goal: 'issue-4050',
        items: [
          makeItem({id: 'item-1', target: agent, status: 'dispatched', receiptContract: 'receipt-accountable'}),
          makeItem({id: 'item-2', target: dashboard, status: 'dispatched', receiptContract: 'receipt-accountable'}),
          makeItem({
            id: 'item-3',
            target: infra,
            status: 'needs-attention',
            needsAttentionReason: 'no-receipt',
            noReceiptDiagnostic: 'dispatch-accepted-no-receipt',
          }),
          makeItem({
            id: 'item-4',
            target: gateway,
            status: 'needs-attention',
            needsAttentionReason: 'no-receipt',
            noReceiptDiagnostic: 'run-observed-no-receipt',
          }),
          makeItem({
            id: 'item-5',
            target: docs,
            status: 'needs-attention',
            needsAttentionReason: 'unparseable-receipt',
          }),
        ],
      })

    it('plans nothing: dispatched items are in flight and needs-attention items are never re-dispatched (#4049)', () => {
      const result = planDispatch({state: goal(), fingerprint: 'fp', otherOpenGoalMarkers: []})

      expect(result).toStrictEqual({
        toDispatch: [],
        deferred: [],
        blocked: [],
        toDispatchCount: 0,
        deferredCount: 0,
        blockedCount: 0,
      })
    })

    it('stays empty when another open goal holds the same targets in flight', () => {
      const other = makeState({
        goal: 'other',
        items: targets.map((target, index) => makeItem({id: `x${index}`, target, status: 'dispatched'})),
      })
      const result = planDispatch({state: goal(), fingerprint: 'fp', otherOpenGoalMarkers: [other]})

      expect(result.toDispatchCount).toBe(0)
      expect(result.deferredCount).toBe(0)
      expect(result.blockedCount).toBe(0)
    })

    it('dispatches only the pending item when the goal is re-approved with one more item added', () => {
      const state = goal()
      const extra = makeItem({id: 'item-6', target: {owner: 'fro-bot', name: 'wiki'}, status: 'pending'})
      const result = planDispatch({
        state: {...state, items: [...state.items, extra]},
        fingerprint: 'fp',
        otherOpenGoalMarkers: [],
      })

      expect(result.toDispatch.map(item => item.id)).toStrictEqual(['item-6'])
      expect(result.toDispatchCount).toBe(1)
      expect(result.deferredCount).toBe(0)
      expect(result.blockedCount).toBe(0)
    })
  })

  describe('a goal with mixed statuses', () => {
    it('splits pending, deferred and blocked items and leaves the rest out', () => {
      const busy = {owner: 'fro-bot', name: 'agent'}
      const state = makeState({
        items: [
          makeItem({id: 'pending-free', target: {owner: 'fro-bot', name: 'dashboard'}, status: 'pending'}),
          makeItem({id: 'pending-busy', target: busy, status: 'pending'}),
          makeItem({id: 'blocked', target: {owner: 'fro-bot', name: 'legacy'}, status: 'blocked'}),
          makeItem({id: 'intent', target: {owner: 'fro-bot', name: 'infra'}, status: 'intent'}),
          makeItem({id: 'dispatched', target: {owner: 'fro-bot', name: 'gateway'}, status: 'dispatched'}),
          makeItem({
            id: 'attention',
            target: {owner: 'fro-bot', name: 'docs'},
            status: 'needs-attention',
            needsAttentionReason: 'no-receipt',
          }),
          makeItem({id: 'completed', target: {owner: 'fro-bot', name: 'wiki'}, status: 'completed'}),
          makeItem({id: 'failed', target: {owner: 'fro-bot', name: 'tools'}, status: 'failed'}),
        ],
      })
      const other = makeState({goal: 'other', items: [makeItem({id: 'x', target: busy, status: 'intent'})]})

      const result = planDispatch({state, fingerprint: 'fp', otherOpenGoalMarkers: [other]})

      expect(result.toDispatch.map(item => item.id)).toStrictEqual(['pending-free'])
      expect(result.deferred.map(item => item.id)).toStrictEqual(['pending-busy'])
      expect(result.blocked.map(item => item.id)).toStrictEqual(['blocked'])
      expect([result.toDispatchCount, result.deferredCount, result.blockedCount]).toStrictEqual([1, 1, 1])
    })
  })
})

describe('planSnapshot', () => {
  it('applies a gate-block signal per dispatched item and flags allTerminal', () => {
    const state = makeState({items: [makeItem({id: 'a', status: 'dispatched'})], markerHash: 'old'})
    const result = planSnapshot({state, signals: {a: {gateBlocked: true}}})
    expect(result.state.items[0]?.status).toBe('blocked')
    expect(result.allTerminal).toBe(true)
    expect(result.shouldWrite).toBe(true)
  })

  it('stays open when not all items are terminal', () => {
    const state = makeState({
      items: [makeItem({id: 'a', status: 'dispatched'}), makeItem({id: 'b', status: 'dispatched'})],
      markerHash: 'old',
    })
    const result = planSnapshot({state, signals: {a: {gateBlocked: true}}})
    expect(result.allTerminal).toBe(false)
  })

  it('is idempotent — identical resulting hash yields shouldWrite false', () => {
    const item = makeItem({id: 'a', status: 'completed'})
    const state = makeState({items: [item]})
    const marker = serializeMarker(state)
    const stateWithHash = {...state, markerHash: marker.hash}
    const result = planSnapshot({state: stateWithHash, signals: {}})
    expect(result.shouldWrite).toBe(false)
  })
})

// ─── Shell tests ──────────────────────────────────────────────────────────────

interface MockComment {
  id: number
  body: string
  login: string
}

function mockOctokit(
  overrides: {
    comments?: MockComment[]
    createComment?: ReturnType<typeof vi.fn>
    updateComment?: ReturnType<typeof vi.fn>
    createWorkflowDispatch?: ReturnType<typeof vi.fn>
    removeLabel?: ReturnType<typeof vi.fn>
    update?: ReturnType<typeof vi.fn>
    listForRepo?: ReturnType<typeof vi.fn>
    getWorkflowRun?: ReturnType<typeof vi.fn>
    listEvents?: ReturnType<typeof vi.fn>
  } = {},
): {octokit: DispatchOctokitClient; comments: MockComment[]} {
  const comments = overrides.comments ?? []
  let nextId = comments.length + 1

  const createComment =
    overrides.createComment ??
    vi.fn(async (params: {owner: string; repo: string; issue_number: number; body: string}) => {
      const comment = {id: nextId, body: params.body, login: 'fro-bot'}
      nextId += 1
      comments.push(comment)
      return {data: {id: comment.id}}
    })

  const updateComment =
    overrides.updateComment ??
    vi.fn(async (params: {comment_id: number; body: string}) => {
      const existing = comments.find(c => c.id === params.comment_id)
      if (existing !== undefined) existing.body = params.body
      return {}
    })

  const octokit: DispatchOctokitClient = {
    rest: {
      issues: {
        // The approver added the approval label, and nothing happened to it since.
        listEvents: (overrides.listEvents ??
          vi.fn(async () => ({
            data: [labelEvent('labeled', 1)],
          }))) as DispatchOctokitClient['rest']['issues']['listEvents'],
        // Like GitHub: a page of `per_page` comments (30 when the caller asks for none), oldest first.
        listComments: async params => {
          const perPage = params.per_page ?? 30
          const page = params.page ?? 1
          return {
            data: comments
              .slice((page - 1) * perPage, page * perPage)
              .map(c => ({id: c.id, body: c.body, user: {login: c.login}})),
          }
        },
        createComment: createComment as CrossRepoDispatchOctokitClient['rest']['issues']['createComment'],
        updateComment: updateComment as CrossRepoDispatchOctokitClient['rest']['issues']['updateComment'],
        update: (overrides.update ??
          vi.fn(async () => ({data: {}}))) as CrossRepoDispatchOctokitClient['rest']['issues']['update'],
        removeLabel: (overrides.removeLabel ??
          vi.fn(async () => ({}))) as CrossRepoDispatchOctokitClient['rest']['issues']['removeLabel'],
        listForRepo: (overrides.listForRepo ??
          vi.fn(async () => ({data: []}))) as CrossRepoDispatchOctokitClient['rest']['issues']['listForRepo'],
      },
      actions: {
        createWorkflowDispatch: (overrides.createWorkflowDispatch ??
          vi.fn(async () => ({}))) as CrossRepoDispatchOctokitClient['rest']['actions']['createWorkflowDispatch'],
        getWorkflowRun: (overrides.getWorkflowRun ??
          vi.fn(async () => ({
            data: {status: null, conclusion: null},
          }))) as CrossRepoDispatchOctokitClient['rest']['actions']['getWorkflowRun'],
      },
    },
  }

  return {octokit, comments}
}

function seedMarkerComment(comments: MockComment[], state: GoalState): void {
  comments.push({id: comments.length + 1, body: buildMarkerComment(state), login: 'fro-bot'})
}

function makeDecompositionBody(items: {owner: string; name: string; prompt: string}[]): string {
  return items.map(item => `- [ ] ${item.owner}/${item.name}: ${item.prompt}`).join('\n')
}

function makeLabeledEvent(overrides: Partial<LabeledEventPayload> = {}): LabeledEventPayload {
  return {
    label: {name: 'dispatch-approved'},
    sender: {login: FRO_BOT_POLICY.approver},
    issue: {number: 42},
    ...overrides,
  }
}

const REPO = {owner: 'fro-bot', repo: '.github'}
const TARGET_A = {owner: 'fro-bot', name: 'agent'}
const TARGET_MARCUSRBROWN = {owner: 'marcusrbrown', name: 'sparkle'}

function gateEntryFor(target: DispatchTarget): GateEntry {
  return {owner: target.owner, name: target.name, has_fro_bot_workflow: true, private: false}
}

/**
 * Test-only single-client resolver: every owner routes to the SAME fake
 * client — legacy single-client wiring adapted minimally so existing tests
 * that don't care about owner routing keep passing.
 */
function singleOwnerResolver(client: CrossRepoDispatchOctokitClient) {
  return async () =>
    createTargetClientResolver(
      new Map([
        ['fro-bot', client],
        ['marcusrbrown', client],
      ]),
    )
}

/** Records the name of every request `octokit` is asked to make from here on. */
function recordRequests(octokit: CrossRepoDispatchOctokitClient): string[] {
  const requested: string[] = []
  for (const group of Object.values(octokit.rest) as Record<string, (params: unknown) => Promise<unknown>>[]) {
    for (const [name, request] of Object.entries(group)) {
      group[name] = async params => {
        requested.push(name)
        return request(params)
      }
    }
  }
  return requested
}

describe('runDispatch — actor gate', () => {
  it('refuses and removes the label when sender is not marcusrbrown, even if workflow gate bypassed', async () => {
    const removeLabel = vi.fn(async () => ({}))
    const {octokit} = mockOctokit({removeLabel})
    const createWorkflowDispatch = vi.fn(async (_params: unknown) => ({}))

    const result = await runDispatch({
      policy: FRO_BOT_POLICY,
      octokit,
      event: makeLabeledEvent({sender: {login: 'some-attacker'}}),
      repo: REPO,
      approveLabel: 'dispatch-approved',
      loadRegistry: async () => [],
      loadOtherOpenGoalMarkers: async () => [],
      createWorkflowDispatch: async params => {
        await createWorkflowDispatch(params)
      },
      nonceSource: () => 'nonce-1',
    })

    expect(result.counts.refused).toBe(1)
    expect(removeLabel).toHaveBeenCalledOnce()
    expect(removeLabel).toHaveBeenCalledWith({
      owner: REPO.owner,
      repo: REPO.repo,
      issue_number: 42,
      name: 'dispatch-approved',
    })
    expect(createWorkflowDispatch).not.toHaveBeenCalled()
  })

  it.each([FRO_BOT_POLICY.approver, 'some-attacker'])(
    'makes no request for a label that is not the approval label, added by %s',
    async login => {
      const {octokit} = mockOctokit()
      const requested = recordRequests(octokit)
      const loadRegistry = vi.fn(async () => [])
      const createWorkflowDispatch = vi.fn(async () => undefined)

      const result = await runDispatch({
        policy: FRO_BOT_POLICY,
        octokit,
        event: makeLabeledEvent({label: {name: 'wrong-label'}, sender: {login}}),
        repo: REPO,
        approveLabel: 'dispatch-approved',
        loadRegistry,
        loadOtherOpenGoalMarkers: async () => [],
        createWorkflowDispatch,
        nonceSource: () => 'nonce-1',
      })

      expect(result.counts).toMatchObject({refused: 1, dispatched: 0})
      expect(requested).toStrictEqual([])
      expect(loadRegistry).not.toHaveBeenCalled()
      expect(createWorkflowDispatch).not.toHaveBeenCalled()
    },
  )
})

/** A `labeled` or `unlabeled` event on the approval label, `second` seconds into the day, by the approver. */
function labelEvent(
  event: 'labeled' | 'unlabeled',
  second: number,
  changes: {login?: string | null; label?: string | null} = {},
): IssueEvent {
  const login = changes.login === undefined ? FRO_BOT_POLICY.approver : changes.login
  const label = changes.label === undefined ? 'dispatch-approved' : changes.label
  return {
    event,
    created_at: new Date(Date.UTC(2027, 0, 2, 0, 0, second)).toISOString(),
    actor: login === null ? null : {login},
    ...(label === null ? {} : {label: {name: label}}),
  }
}

/** A goal with a checklist for one target and no state comment yet, run against an issue whose events `listEvents` answers. */
function dispatchAgainstEvents(listEvents: ReturnType<typeof vi.fn>) {
  const removeLabel = vi.fn(async () => ({}))
  const createWorkflowDispatch = vi.fn(async () => undefined)
  const checklist = makeDecompositionBody([{...TARGET_A, prompt: 'do the work'}])
  const body = `<!-- fro-bot:cross-repo-items:start -->\n${checklist}\n<!-- fro-bot:cross-repo-items:end -->`
  // Passed in, not pushed afterwards: the fake numbers the comments it creates after the ones it starts with.
  const {octokit} = mockOctokit({listEvents, removeLabel, comments: [{id: 1, body, login: 'fro-bot'}]})
  const requested = recordRequests(octokit)
  const run = async () =>
    runDispatch({
      policy: FRO_BOT_POLICY,
      octokit,
      event: makeLabeledEvent(),
      repo: REPO,
      approveLabel: 'dispatch-approved',
      loadRegistry: async () => [gateEntryFor(TARGET_A)],
      loadOtherOpenGoalMarkers: async () => [],
      createWorkflowDispatch,
      nonceSource: () => 'nonce-1',
    })
  return {run, requested, removeLabel, createWorkflowDispatch}
}

describe('runDispatch — the approval is still the approver\u2019s when the run starts', () => {
  const answering = (events: IssueEvent[]) => vi.fn(async () => ({data: events}))

  it.each<[string, IssueEvent[]]>([
    [
      'another account added the label again after the approver removed it',
      [labelEvent('labeled', 1), labelEvent('unlabeled', 2), labelEvent('labeled', 3, {login: 'someone'})],
    ],
    ['the label was removed', [labelEvent('labeled', 1), labelEvent('unlabeled', 2)]],
    [
      'no event touches the approval label',
      [labelEvent('labeled', 1, {label: 'bug'}), labelEvent('labeled', 2, {label: null})],
    ],
    ['there is no event', []],
    ['the label differs in case', [labelEvent('labeled', 1, {label: 'Dispatch-Approved'})]],
    ['the login differs in case', [labelEvent('labeled', 1, {login: 'MarcusRBrown'})]],
    ['the newest labeling has no actor', [labelEvent('labeled', 1), labelEvent('labeled', 2, {login: null})]],
    ['the removal is newest by time and first by position', [labelEvent('unlabeled', 3), labelEvent('labeled', 1)]],
    ['the removal is newest by time and last by position', [labelEvent('labeled', 1), labelEvent('unlabeled', 3)]],
    ['a removal in the same second comes later', [labelEvent('labeled', 1), labelEvent('unlabeled', 1)]],
  ])('dispatches nothing and writes nothing when %s', async (_name, events) => {
    const stderr = vi.spyOn(process.stderr, 'write').mockImplementation(() => true)
    const {run, requested, removeLabel, createWorkflowDispatch} = dispatchAgainstEvents(answering(events))

    const result = await run()
    const written = stderr.mock.calls.map(([chunk]) => String(chunk))
    stderr.mockRestore()

    expect(result.counts).toMatchObject({refused: 1, dispatched: 0})
    expect(requested).toStrictEqual(['listEvents'])
    expect(removeLabel).not.toHaveBeenCalled()
    expect(createWorkflowDispatch).not.toHaveBeenCalled()
    expect(written).toStrictEqual([
      "cross-repo-dispatch: the approval label is no longer the approver's; nothing dispatched\n",
    ])
  })

  it.each<[string, IssueEvent[]]>([
    [
      'the approver added the label again after removing it',
      [labelEvent('labeled', 1), labelEvent('unlabeled', 2), labelEvent('labeled', 3)],
    ],
    [
      'the approver\u2019s labeling is newest by time and neither first nor last by position',
      [labelEvent('labeled', 1, {login: 'someone'}), labelEvent('labeled', 3), labelEvent('unlabeled', 2)],
    ],
    [
      'the approver\u2019s labeling comes later in the same second',
      [labelEvent('unlabeled', 1), labelEvent('labeled', 1)],
    ],
    [
      'a newer event carries no label or another one',
      [labelEvent('labeled', 1), labelEvent('unlabeled', 2, {label: null}), labelEvent('unlabeled', 3, {label: 'bug'})],
    ],
  ])('dispatches when %s', async (_name, events) => {
    const {run, createWorkflowDispatch} = dispatchAgainstEvents(answering(events))

    const result = await run()

    expect(result.counts).toMatchObject({refused: 0, dispatched: 1})
    expect(createWorkflowDispatch).toHaveBeenCalledOnce()
  })

  /** A full page: `events`, then unrelated events up to the page size. */
  const fullPage = (...events: IssueEvent[]) => [
    ...events,
    ...Array.from({length: 100 - events.length}, () => labelEvent('labeled', 0, {label: 'bug'})),
  ]

  it('reads every page of events before it decides', async () => {
    const listEvents = vi.fn(async ({page}: {page: number}) => ({
      data: page === 1 ? fullPage(labelEvent('labeled', 1)) : [labelEvent('unlabeled', 2)],
    }))
    const {run, createWorkflowDispatch} = dispatchAgainstEvents(listEvents)

    const result = await run()

    expect(result.counts).toMatchObject({refused: 1, dispatched: 0})
    expect(listEvents.mock.calls.map(([params]) => params)).toStrictEqual(
      [1, 2].map(page => ({owner: REPO.owner, repo: REPO.repo, issue_number: 42, per_page: 100, page})),
    )
    expect(createWorkflowDispatch).not.toHaveBeenCalled()
  })

  it('fails the run, with nothing written or dispatched, when the history fills the page limit', async () => {
    // Fifteen full pages and then none, so a run that reads past the limit ends and dispatches.
    const listEvents = vi.fn(async ({page}: {page: number}) => ({
      data: page <= 15 ? fullPage(labelEvent('labeled', 1)) : [],
    }))
    const {run, requested, createWorkflowDispatch} = dispatchAgainstEvents(listEvents)

    await expect(run()).rejects.toThrow(
      'cross-repo-dispatch: the goal issue has 1000 events or more; nothing dispatched',
    )
    expect(listEvents).toHaveBeenCalledTimes(10)
    expect(new Set(requested)).toStrictEqual(new Set(['listEvents']))
    expect(createWorkflowDispatch).not.toHaveBeenCalled()
  })

  it.each([1, 2])(
    'fails the run, with nothing written or dispatched, when page %d of the events cannot be read',
    async bad => {
      const listEvents = vi.fn(async ({page}: {page: number}) => {
        if (page === bad) throw new Error('events read failed')
        return {data: fullPage(labelEvent('labeled', 1))}
      })
      const {run, requested, createWorkflowDispatch} = dispatchAgainstEvents(listEvents)

      await expect(run()).rejects.toThrow('events read failed')
      expect(new Set(requested)).toStrictEqual(new Set(['listEvents']))
      expect(createWorkflowDispatch).not.toHaveBeenCalled()
    },
  )
})

describe('runDispatch — happy sequential dispatch', () => {
  it('dispatches 3 items sequentially with the correct createWorkflowDispatch shape', async () => {
    const targets = [
      {owner: 'fro-bot', name: 'agent'},
      {owner: 'fro-bot', name: 'wiki'},
      {owner: 'marcusrbrown', name: 'dotfiles'},
    ]
    const decomposition = makeDecompositionBody(targets.map(t => ({...t, prompt: `do work in ${t.name}`})))
    const items: DispatchItem[] = targets.map((target, index) => ({
      id: `item-${index + 1}`,
      target,
      promptHash: extractPromptHash(decomposition, target),
      status: 'pending',
    }))
    const state: GoalState = {goal: 'goal-1', items, markerHash: ''}

    const {octokit, comments} = mockOctokit()
    comments.push({id: 1, body: decomposition, login: 'fro-bot'})
    seedMarkerComment(comments, state)

    const createWorkflowDispatch = vi.fn(
      async (_params: {
        owner: string
        repo: string
        workflow_id: string
        ref: string
        inputs: {prompt: string}
      }) => ({}),
    )

    const result = await runDispatch({
      policy: FRO_BOT_POLICY,
      octokit,
      event: makeLabeledEvent(),
      repo: REPO,
      approveLabel: 'dispatch-approved',
      loadRegistry: async () => targets.map(t => gateEntryFor(t)),
      loadOtherOpenGoalMarkers: async () => [],
      createWorkflowDispatch: async params => {
        await createWorkflowDispatch(params)
      },
      nonceSource: (() => {
        let n = 0
        return () => `nonce-${++n}`
      })(),
    })

    expect(result.counts.dispatched).toBe(3)
    expect(createWorkflowDispatch).toHaveBeenCalledTimes(3)
    for (const [index, target] of targets.entries()) {
      const call = createWorkflowDispatch.mock.calls[index]?.[0]
      expect(call?.owner).toBe(target.owner)
      expect(call?.repo).toBe(target.name)
      expect(call?.workflow_id).toBe('fro-bot.yaml')
      expect(call?.ref).toBe('main')
      expect(call?.inputs.prompt).toContain(`do work in ${target.name}`)
      expect(call?.inputs).not.toHaveProperty('correlation_id')
      expect(Object.keys(call?.inputs ?? {})).toEqual(['prompt'])
    }
  })
})

describe('runDispatch — an archived target', () => {
  it('moves the item to blocked and dispatches nothing, and dispatches the same target once it is onboarded', async () => {
    const target = {owner: 'fro-bot', name: 'agent'}
    const decomposition = makeDecompositionBody([{...target, prompt: 'do the thing'}])
    const item: DispatchItem = {
      id: 'item-1',
      target,
      promptHash: extractPromptHash(decomposition, target),
      status: 'pending',
    }

    async function dispatchWith(entry: GateEntry) {
      const {octokit, comments} = mockOctokit()
      comments.push({id: 1, body: decomposition, login: 'fro-bot'})
      seedMarkerComment(comments, {goal: 'goal-1', items: [item], markerHash: ''})
      const createWorkflowDispatch = vi.fn(async (_params: unknown) => ({}))
      const result = await runDispatch({
        policy: FRO_BOT_POLICY,
        octokit,
        event: makeLabeledEvent(),
        repo: REPO,
        approveLabel: 'dispatch-approved',
        loadRegistry: async () => [entry],
        loadOtherOpenGoalMarkers: async () => [],
        createWorkflowDispatch: async params => {
          await createWorkflowDispatch(params)
        },
        nonceSource: () => 'nonce-1',
      })
      return {result, createWorkflowDispatch}
    }

    const archived = await dispatchWith({...gateEntryFor(target), onboarding_status: 'archived'})
    expect(archived.createWorkflowDispatch).not.toHaveBeenCalled()
    expect(archived.result.counts.dispatched).toBe(0)

    const onboarded = await dispatchWith({...gateEntryFor(target), onboarding_status: 'onboarded'})
    expect(onboarded.createWorkflowDispatch).toHaveBeenCalledTimes(1)
  })

  it('refuses a target that has no row under its name, as a renamed archived repository does', async () => {
    const stored = {owner: 'fro-bot', name: 'agent'}
    const renamed = {owner: 'fro-bot', name: 'agent-renamed'}
    const decomposition = makeDecompositionBody([{...renamed, prompt: 'do the thing'}])
    const item: DispatchItem = {
      id: 'item-1',
      target: renamed,
      promptHash: extractPromptHash(decomposition, renamed),
      status: 'pending',
    }
    const {octokit, comments} = mockOctokit()
    comments.push({id: 1, body: decomposition, login: 'fro-bot'})
    seedMarkerComment(comments, {goal: 'goal-1', items: [item], markerHash: ''})
    const createWorkflowDispatch = vi.fn(async (_params: unknown) => ({}))

    await runDispatch({
      policy: FRO_BOT_POLICY,
      octokit,
      event: makeLabeledEvent(),
      repo: REPO,
      approveLabel: 'dispatch-approved',
      loadRegistry: async () => [{...gateEntryFor(stored), onboarding_status: 'archived'}],
      loadOtherOpenGoalMarkers: async () => [],
      createWorkflowDispatch: async params => {
        await createWorkflowDispatch(params)
      },
      nonceSource: () => 'nonce-1',
    })

    expect(createWorkflowDispatch).not.toHaveBeenCalled()
  })
})

describe('runDispatch — nonce mint + receipt-carrying prompt', () => {
  it('stores a full-SHA-256 nonceHash and builds a prompt with correlation id, raw nonce, issue ref, and a literal receipt example', async () => {
    const target = {owner: 'fro-bot', name: 'agent'}
    const decomposition = makeDecompositionBody([{...target, prompt: 'do the thing'}])
    const item: DispatchItem = {
      id: 'item-1',
      target,
      promptHash: extractPromptHash(decomposition, target),
      status: 'pending',
    }
    const state: GoalState = {goal: 'goal-1', items: [item], markerHash: ''}

    const {octokit, comments} = mockOctokit()
    comments.push({id: 1, body: decomposition, login: 'fro-bot'})
    seedMarkerComment(comments, state)

    const createWorkflowDispatch = vi.fn(async (_params: unknown) => ({}))

    await runDispatch({
      policy: FRO_BOT_POLICY,
      octokit,
      event: makeLabeledEvent(),
      repo: REPO,
      approveLabel: 'dispatch-approved',
      loadRegistry: async () => [gateEntryFor(target)],
      loadOtherOpenGoalMarkers: async () => [],
      createWorkflowDispatch: async params => {
        await createWorkflowDispatch(params)
      },
      nonceSource: () => 'raw-nonce-abc',
    })

    const call = createWorkflowDispatch.mock.calls[0]?.[0] as {
      inputs: {prompt: string}
    }
    expect(call.inputs).not.toHaveProperty('correlation_id')
    expect(Object.keys(call.inputs)).toEqual(['prompt'])
    const prompt = call.inputs.prompt
    const correlationIdMatch = /correlation_id: (\S+)/.exec(prompt)
    const correlationId = correlationIdMatch?.[1]
    expect(correlationId).toBeDefined()

    expect(prompt).toContain(correlationId as string)
    expect(prompt).toContain('raw-nonce-abc')
    expect(prompt).toContain(`owner: ${REPO.owner}`)
    expect(prompt).toContain(`repo: ${REPO.repo}`)
    expect(prompt).toContain('number: 42')
    expect(prompt).toContain(`https://github.com/${REPO.owner}/${REPO.repo}/issues/42`)
    expect(prompt).toContain('fro-bot:cross-repo-result')
    expect(prompt).toContain('"status":"success"')
    expect(prompt).toContain('"status":"noop"')

    const finalMarker = selectStateMarker(
      comments.map(c => ({author: {login: c.login}, body: c.body})),
      FRO_BOT_POLICY.stateAuthors,
    )
    const storedItem = finalMarker?.state.items.find(i => i.id === 'item-1')
    expect(storedItem?.nonceHash).toBeDefined()
    expect(storedItem?.nonceHash).toMatch(/^[a-f0-9]{64}$/)
  })

  it('never stores the raw nonce in the marker, and the stored hash is not the 64-bit hashState truncation', async () => {
    const target = {owner: 'fro-bot', name: 'agent'}
    const decomposition = makeDecompositionBody([{...target, prompt: 'do the thing'}])
    const item: DispatchItem = {
      id: 'item-1',
      target,
      promptHash: extractPromptHash(decomposition, target),
      status: 'pending',
    }
    const state: GoalState = {goal: 'goal-1', items: [item], markerHash: ''}

    const {octokit, comments} = mockOctokit()
    comments.push({id: 1, body: decomposition, login: 'fro-bot'})
    seedMarkerComment(comments, state)

    await runDispatch({
      policy: FRO_BOT_POLICY,
      octokit,
      event: makeLabeledEvent(),
      repo: REPO,
      approveLabel: 'dispatch-approved',
      loadRegistry: async () => [gateEntryFor(target)],
      loadOtherOpenGoalMarkers: async () => [],
      createWorkflowDispatch: async () => undefined,
      nonceSource: () => 'super-secret-raw-nonce',
    })

    const markerBodies = comments.map(c => c.body).join('\n')
    expect(markerBodies).not.toContain('super-secret-raw-nonce')

    const finalMarker = selectStateMarker(
      comments.map(c => ({author: {login: c.login}, body: c.body})),
      FRO_BOT_POLICY.stateAuthors,
    )
    const storedItem = finalMarker?.state.items.find(i => i.id === 'item-1')
    expect(storedItem?.nonceHash).toBeDefined()
    // Full SHA-256 hex is 64 chars; hashState truncates to 16.
    expect(storedItem?.nonceHash).toHaveLength(64)
  })

  it('gives two items in one goal distinct nonces and distinct hashes', async () => {
    const targets = [
      {owner: 'fro-bot', name: 'agent'},
      {owner: 'fro-bot', name: 'wiki'},
    ]
    const decomposition = makeDecompositionBody(targets.map(t => ({...t, prompt: `do work in ${t.name}`})))
    const items: DispatchItem[] = targets.map((target, index) => ({
      id: `item-${index + 1}`,
      target,
      promptHash: extractPromptHash(decomposition, target),
      status: 'pending',
    }))
    const state: GoalState = {goal: 'goal-1', items, markerHash: ''}

    const {octokit, comments} = mockOctokit()
    comments.push({id: 1, body: decomposition, login: 'fro-bot'})
    seedMarkerComment(comments, state)

    const createWorkflowDispatch = vi.fn(async (_params: unknown) => ({}))
    const seenNonces: string[] = []

    await runDispatch({
      policy: FRO_BOT_POLICY,
      octokit,
      event: makeLabeledEvent(),
      repo: REPO,
      approveLabel: 'dispatch-approved',
      loadRegistry: async () => targets.map(t => gateEntryFor(t)),
      loadOtherOpenGoalMarkers: async () => [],
      createWorkflowDispatch: async params => {
        await createWorkflowDispatch(params)
      },
      nonceSource: (() => {
        let n = 0
        return () => {
          const nonce = `distinct-nonce-${++n}`
          seenNonces.push(nonce)
          return nonce
        }
      })(),
    })

    expect(new Set(seenNonces).size).toBe(2)

    const finalMarker = selectStateMarker(
      comments.map(c => ({author: {login: c.login}, body: c.body})),
      FRO_BOT_POLICY.stateAuthors,
    )
    const hashes = finalMarker?.state.items.map(i => i.nonceHash) ?? []
    expect(hashes).toHaveLength(2)
    expect(new Set(hashes).size).toBe(2)
  })

  it('mint↔prompt consistency: sha256hex(raw nonce embedded in the prompt) equals the stored nonceHash', async () => {
    const target = {owner: 'fro-bot', name: 'agent'}
    const decomposition = makeDecompositionBody([{...target, prompt: 'do the thing'}])
    const item: DispatchItem = {
      id: 'item-1',
      target,
      promptHash: extractPromptHash(decomposition, target),
      status: 'pending',
    }
    const state: GoalState = {goal: 'goal-1', items: [item], markerHash: ''}

    const {octokit, comments} = mockOctokit()
    comments.push({id: 1, body: decomposition, login: 'fro-bot'})
    seedMarkerComment(comments, state)

    const createWorkflowDispatch = vi.fn(async (_params: unknown) => ({}))

    await runDispatch({
      policy: FRO_BOT_POLICY,
      octokit,
      event: makeLabeledEvent(),
      repo: REPO,
      approveLabel: 'dispatch-approved',
      loadRegistry: async () => [gateEntryFor(target)],
      loadOtherOpenGoalMarkers: async () => [],
      createWorkflowDispatch: async params => {
        await createWorkflowDispatch(params)
      },
      nonceSource: () => 'consistency-check-nonce',
    })

    const call = createWorkflowDispatch.mock.calls[0]?.[0] as {inputs: {prompt: string}}
    const nonceLine = call.inputs.prompt.split('\n').find(line => line.startsWith('nonce: '))
    const rawNonceFromPrompt = nonceLine?.slice('nonce: '.length)
    expect(rawNonceFromPrompt).toBe('consistency-check-nonce')

    const finalMarker = selectStateMarker(
      comments.map(c => ({author: {login: c.login}, body: c.body})),
      FRO_BOT_POLICY.stateAuthors,
    )
    const storedItem = finalMarker?.state.items.find(i => i.id === 'item-1')

    expect(rawNonceFromPrompt).toBeDefined()
    const {createHash} = await import('node:crypto')
    const computedHash = createHash('sha256')
      .update(rawNonceFromPrompt as string)
      .digest('hex')
    expect(storedItem?.nonceHash).toBe(computedHash)
  })

  it('sets epoch only at confirmed dispatch; an item left at intent has no SLA-eligible epoch', async () => {
    const target = {owner: 'fro-bot', name: 'agent'}
    const decomposition = makeDecompositionBody([{...target, prompt: 'do the thing'}])
    const item: DispatchItem = {
      id: 'item-1',
      target,
      promptHash: extractPromptHash(decomposition, target),
      status: 'pending',
    }
    const state: GoalState = {goal: 'goal-1', items: [item], markerHash: ''}

    const {octokit, comments} = mockOctokit()
    comments.push({id: 1, body: decomposition, login: 'fro-bot'})
    seedMarkerComment(comments, state)

    // The approval-fingerprint write (1st updateComment call) and the intent
    // write (2nd call) are allowed to land normally; the confirm write (3rd
    // call, which would set 'dispatched' + epoch) is accepted by the mock (no
    // throw) but silently discarded — simulating a crash-after-confirm
    // scenario where the item is stranded at 'intent'.
    let writeCount = 0
    const originalUpdateComment = octokit.rest.issues.updateComment
    const droppingUpdateComment = async (params: {owner: string; repo: string; comment_id: number; body: string}) => {
      writeCount += 1
      if (writeCount >= 3) {
        return {}
      }
      return originalUpdateComment(params)
    }

    const patchedOctokit = {
      ...octokit,
      rest: {
        ...octokit.rest,
        issues: {
          ...octokit.rest.issues,
          updateComment: droppingUpdateComment,
        },
      },
    }

    await runDispatch({
      policy: FRO_BOT_POLICY,
      octokit: patchedOctokit,
      event: makeLabeledEvent(),
      repo: REPO,
      approveLabel: 'dispatch-approved',
      loadRegistry: async () => [gateEntryFor(target)],
      loadOtherOpenGoalMarkers: async () => [],
      createWorkflowDispatch: async () => undefined,
      nonceSource: () => 'intent-only-nonce',
    })

    const finalMarker = selectStateMarker(
      comments.map(c => ({author: {login: c.login}, body: c.body})),
      FRO_BOT_POLICY.stateAuthors,
    )
    const storedItem = finalMarker?.state.items.find(i => i.id === 'item-1')
    expect(storedItem?.status).toBe('intent')
    expect(storedItem?.epoch).toBeUndefined()
  })

  it('a createWorkflowDispatch throw for one target does not abort the cohort: counts dispatchError, still dispatches the rest, leaves the failed item at intent', async () => {
    const targetA = {owner: 'fro-bot', name: 'agent'}
    const targetB = {owner: 'fro-bot', name: 'wiki'}
    const decomposition = makeDecompositionBody([
      {...targetA, prompt: 'work-a'},
      {...targetB, prompt: 'work-b'},
    ])
    const items: DispatchItem[] = [
      {id: 'item-1', target: targetA, promptHash: extractPromptHash(decomposition, targetA), status: 'pending'},
      {id: 'item-2', target: targetB, promptHash: extractPromptHash(decomposition, targetB), status: 'pending'},
    ]
    const state: GoalState = {goal: 'goal-1', items, markerHash: ''}

    const {octokit, comments} = mockOctokit()
    comments.push({id: 1, body: decomposition, login: 'fro-bot'})
    seedMarkerComment(comments, state)

    const createWorkflowDispatch = vi.fn(async (params: {owner: string; repo: string}): Promise<void> => {
      if (params.owner === targetA.owner && params.repo === targetA.name) {
        throw new Error('simulated transient dispatch failure')
      }
    })

    let result: RunDispatchResult | undefined
    let thrown: unknown
    try {
      result = await runDispatch({
        policy: FRO_BOT_POLICY,
        octokit,
        event: makeLabeledEvent(),
        repo: REPO,
        approveLabel: 'dispatch-approved',
        loadRegistry: async () => [gateEntryFor(targetA), gateEntryFor(targetB)],
        loadOtherOpenGoalMarkers: async () => [],
        createWorkflowDispatch,
        nonceSource: (() => {
          let n = 0
          return () => `nonce-${++n}`
        })(),
      })
    } catch (error) {
      thrown = error
    }

    // The createWorkflowDispatch throw must never propagate out of runDispatch.
    expect(thrown).toBeUndefined()
    expect(result).toBeDefined()
    expect(result?.counts.dispatchError).toBe(1)
    expect(result?.counts.dispatched).toBe(1)

    const finalMarker = selectStateMarker(
      comments.map(c => ({author: {login: c.login}, body: c.body})),
      FRO_BOT_POLICY.stateAuthors,
    )
    const failedItem = finalMarker?.state.items.find(i => i.id === 'item-1')
    const succeededItem = finalMarker?.state.items.find(i => i.id === 'item-2')
    expect(failedItem?.status).toBe('intent')
    expect(failedItem?.epoch).toBeUndefined()
    expect(succeededItem?.status).toBe('dispatched')
    expect(succeededItem?.epoch).toBeDefined()

    // The loop completed and writeResult still ran (both items were attempted).
    expect(createWorkflowDispatch).toHaveBeenCalledTimes(2)
  })

  it('telemetry: counts output for a dispatch run contains neither the raw nonce nor the hash', async () => {
    const target = {owner: 'fro-bot', name: 'agent'}
    const decomposition = makeDecompositionBody([{...target, prompt: 'do the thing'}])
    const item: DispatchItem = {
      id: 'item-1',
      target,
      promptHash: extractPromptHash(decomposition, target),
      status: 'pending',
    }
    const state: GoalState = {goal: 'goal-1', items: [item], markerHash: ''}

    const {octokit, comments} = mockOctokit()
    comments.push({id: 1, body: decomposition, login: 'fro-bot'})
    seedMarkerComment(comments, state)

    const result = await runDispatch({
      policy: FRO_BOT_POLICY,
      octokit,
      event: makeLabeledEvent(),
      repo: REPO,
      approveLabel: 'dispatch-approved',
      loadRegistry: async () => [gateEntryFor(target)],
      loadOtherOpenGoalMarkers: async () => [],
      createWorkflowDispatch: async () => undefined,
      nonceSource: () => 'telemetry-check-nonce',
    })

    const countsJson = JSON.stringify(result.counts)
    expect(countsJson).not.toContain('telemetry-check-nonce')
    // No field on RunDispatchCounts carries nonce material at all — it's counts-only.
    expect(Object.keys(result.counts).every(key => !key.toLowerCase().includes('nonce'))).toBe(true)
  })
})

describe('runDispatch — snapshots receiptContract per item at dispatch', () => {
  it('stores receiptContract "receipt-accountable" when the target registry entry declares cross_repo_receipts', async () => {
    const target = {owner: 'fro-bot', name: 'agent'}
    const decomposition = makeDecompositionBody([{...target, prompt: 'do the thing'}])
    const item: DispatchItem = {
      id: 'item-1',
      target,
      promptHash: extractPromptHash(decomposition, target),
      status: 'pending',
    }
    const state: GoalState = {goal: 'goal-1', items: [item], markerHash: ''}

    const {octokit, comments} = mockOctokit()
    comments.push({id: 1, body: decomposition, login: 'fro-bot'})
    seedMarkerComment(comments, state)

    await runDispatch({
      policy: FRO_BOT_POLICY,
      octokit,
      event: makeLabeledEvent(),
      repo: REPO,
      approveLabel: 'dispatch-approved',
      loadRegistry: async () => [{...gateEntryFor(target), cross_repo_receipts: 'coordination-issue-v1'}],
      loadOtherOpenGoalMarkers: async () => [],
      createWorkflowDispatch: async () => undefined,
      nonceSource: () => 'nonce-1',
    })

    const finalMarker = selectStateMarker(
      comments.map(c => ({author: {login: c.login}, body: c.body})),
      FRO_BOT_POLICY.stateAuthors,
    )
    const storedItem = finalMarker?.state.items.find(i => i.id === 'item-1')
    expect(storedItem?.receiptContract).toBe('receipt-accountable')
  })

  it('stores receiptContract "legacy-best-effort" when the target registry entry lacks cross_repo_receipts', async () => {
    const target = {owner: 'fro-bot', name: 'agent'}
    const decomposition = makeDecompositionBody([{...target, prompt: 'do the thing'}])
    const item: DispatchItem = {
      id: 'item-1',
      target,
      promptHash: extractPromptHash(decomposition, target),
      status: 'pending',
    }
    const state: GoalState = {goal: 'goal-1', items: [item], markerHash: ''}

    const {octokit, comments} = mockOctokit()
    comments.push({id: 1, body: decomposition, login: 'fro-bot'})
    seedMarkerComment(comments, state)

    await runDispatch({
      policy: FRO_BOT_POLICY,
      octokit,
      event: makeLabeledEvent(),
      repo: REPO,
      approveLabel: 'dispatch-approved',
      loadRegistry: async () => [gateEntryFor(target)],
      loadOtherOpenGoalMarkers: async () => [],
      createWorkflowDispatch: async () => undefined,
      nonceSource: () => 'nonce-1',
    })

    const finalMarker = selectStateMarker(
      comments.map(c => ({author: {login: c.login}, body: c.body})),
      FRO_BOT_POLICY.stateAuthors,
    )
    const storedItem = finalMarker?.state.items.find(i => i.id === 'item-1')
    expect(storedItem?.receiptContract).toBe('legacy-best-effort')
  })

  it('a legacy marker without receiptContract still parses and tracks under legacy semantics', async () => {
    // Production-shaped legacy marker (#3652-era): no `receiptContract` field
    // at all on the item. Must still parse via isDispatchItem and track.
    const item: DispatchItem = {
      id: 'item-1',
      target: TARGET_A,
      promptHash: 'h',
      status: 'dispatched',
      correlationId: 'c1',
      epoch: 0,
    }
    const goalIssue = makeOpenGoal({goal: 'g', items: [item], markerHash: ''})
    const {octokit, comments} = mockOctokitForGoal(goalIssue)

    const result = await runTrack({
      policy: FRO_BOT_POLICY,
      octokit,
      repo: REPO,
      loadOpenGoalIssues: async () => [goalIssue],
      loadRegistry: async () => [{...gateEntryFor(TARGET_A), cross_repo_receipts: 'coordination-issue-v1'}],
      getRunConclusion: async () => undefined,
      now: () => RECEIPT_SLA_MS + 1,
    })

    // Legacy marker (no receiptContract) tracks as needs-attention/no-receipt
    // like any other best-effort item — it does not error, and it is not
    // retroactively treated as receipt-accountable just because current
    // metadata now declares the capability.
    expect(result.counts.itemsNeedsAttention).toBe(1)
    const markerComment = comments.find(c => c.body.includes('cross-repo-dispatch'))
    const marker = markerComment === undefined ? null : extractMarker(markerComment.body)
    const updatedItem = marker?.state.items.find(candidate => candidate.id === 'item-1')
    expect(updatedItem?.needsAttentionReason).toBe('no-receipt')
  })

  it("metadata changes after dispatch do not change an already-seeded item's receiptContract", async () => {
    const target = {owner: 'fro-bot', name: 'agent'}
    const decomposition = makeDecompositionBody([{...target, prompt: 'do the thing'}])
    const item: DispatchItem = {
      id: 'item-1',
      target,
      promptHash: extractPromptHash(decomposition, target),
      status: 'pending',
    }
    const state: GoalState = {goal: 'goal-1', items: [item], markerHash: ''}

    const {octokit, comments} = mockOctokit()
    comments.push({id: 1, body: decomposition, login: 'fro-bot'})
    seedMarkerComment(comments, state)

    // Dispatch-time metadata has NO receipt capability -> item snapshots legacy-best-effort.
    await runDispatch({
      policy: FRO_BOT_POLICY,
      octokit,
      event: makeLabeledEvent(),
      repo: REPO,
      approveLabel: 'dispatch-approved',
      loadRegistry: async () => [gateEntryFor(target)],
      loadOtherOpenGoalMarkers: async () => [],
      createWorkflowDispatch: async () => undefined,
      nonceSource: () => 'nonce-1',
    })

    const seededMarker = selectStateMarker(
      comments.map(c => ({author: {login: c.login}, body: c.body})),
      FRO_BOT_POLICY.stateAuthors,
    )
    const seededItem = seededMarker?.state.items.find(i => i.id === 'item-1')
    expect(seededItem?.receiptContract).toBe('legacy-best-effort')

    // Metadata drift AFTER dispatch: target now declares the capability. A
    // later track pass must not reread current metadata to change the
    // already-seeded item's snapshotted contract.
    const goalIssue: OpenGoalIssue = {
      issueNumber: 42,
      marker: {hash: seededMarker?.hash ?? '', state: seededMarker?.state ?? state},
    }
    await runTrack({
      policy: FRO_BOT_POLICY,
      octokit,
      repo: REPO,
      loadOpenGoalIssues: async () => [goalIssue],
      loadRegistry: async () => [{...gateEntryFor(target), cross_repo_receipts: 'coordination-issue-v1'}],
      getRunConclusion: async () => undefined,
      now: () => 0,
    })

    const afterMarker = selectStateMarker(
      comments.map(c => ({author: {login: c.login}, body: c.body})),
      FRO_BOT_POLICY.stateAuthors,
    )
    const afterItem = afterMarker?.state.items.find(i => i.id === 'item-1')
    expect(afterItem?.receiptContract).toBe('legacy-best-effort')
  })

  it('#3652-shaped marker (dispatched, no receiptContract) is not retroactively made receipt-accountable by later metadata population', async () => {
    // Same shape as the legacy-marker test above but explicitly named for
    // the #3652 regression: past-SLA, no receipt, and current metadata NOW
    // declares receipt capability for this target. The snapshot (absent)
    // must win — the item is diagnosed as legacy/best-effort no-receipt,
    // never as a receipt-contract violation or a stronger claim.
    const item: DispatchItem = {
      id: 'item-1',
      target: TARGET_A,
      promptHash: 'h',
      status: 'dispatched',
      correlationId: 'c1',
      epoch: 0,
    }
    const goalIssue = makeOpenGoal({goal: 'g', items: [item], markerHash: ''})
    const {octokit, comments} = mockOctokitForGoal(goalIssue)

    await runTrack({
      policy: FRO_BOT_POLICY,
      octokit,
      repo: REPO,
      loadOpenGoalIssues: async () => [goalIssue],
      loadRegistry: async () => [{...gateEntryFor(TARGET_A), cross_repo_receipts: 'coordination-issue-v1'}],
      getRunConclusion: async () => undefined,
      now: () => RECEIPT_SLA_MS + 1,
    })

    const markerComment = comments.find(c => c.body.includes('cross-repo-dispatch'))
    const marker = markerComment === undefined ? null : extractMarker(markerComment.body)
    const updatedItem = marker?.state.items.find(candidate => candidate.id === 'item-1')
    expect(updatedItem?.status).toBe('needs-attention')
    expect(updatedItem?.needsAttentionReason).toBe('no-receipt')
    expect(updatedItem?.receiptContract).toBeUndefined()
  })
})

describe('runDispatch — seeds marker from decomposition checklist', () => {
  it('seeds a marker from the checklist, gates+dispatches items, and recovers prompts when no marker exists', async () => {
    const targets = [
      {owner: 'fro-bot', name: 'agent'},
      {owner: 'fro-bot', name: 'wiki'},
    ]
    const decomposition = makeDecompositionBody(targets.map(t => ({...t, prompt: `do work in ${t.name}`})))

    const {octokit, comments} = mockOctokit()
    // Only the bot-authored decomposition checklist exists — no state marker yet.
    comments.push({id: 1, body: decomposition, login: 'fro-bot'})

    const createComment = vi.fn(async (params: {owner: string; repo: string; issue_number: number; body: string}) => {
      const comment = {id: comments.length + 1, body: params.body, login: 'fro-bot'}
      comments.push(comment)
      return {data: {id: comment.id}}
    })

    const createWorkflowDispatch = vi.fn(
      async (_params: {
        owner: string
        repo: string
        workflow_id: string
        ref: string
        inputs: {prompt: string}
      }) => ({}),
    )

    const result = await runDispatch({
      policy: FRO_BOT_POLICY,
      octokit: {...octokit, rest: {...octokit.rest, issues: {...octokit.rest.issues, createComment}}},
      event: makeLabeledEvent(),
      repo: REPO,
      approveLabel: 'dispatch-approved',
      loadRegistry: async () => targets.map(t => gateEntryFor(t)),
      loadOtherOpenGoalMarkers: async () => [],
      createWorkflowDispatch: async params => {
        await createWorkflowDispatch(params)
      },
      nonceSource: (() => {
        let n = 0
        return () => `nonce-${++n}`
      })(),
    })

    expect(result.counts.dispatched).toBe(2)
    expect(createComment).toHaveBeenCalledOnce()
    expect(createWorkflowDispatch).toHaveBeenCalledTimes(2)
    for (const [index, target] of targets.entries()) {
      const call = createWorkflowDispatch.mock.calls[index]?.[0]
      expect(call?.owner).toBe(target.owner)
      expect(call?.repo).toBe(target.name)
      expect(call?.inputs.prompt).toContain(`do work in ${target.name}`)
    }
  })

  describe('a goal whose checklist was revised', () => {
    const target = {owner: 'fro-bot', name: 'agent'}
    const otherTarget = {owner: 'fro-bot', name: 'wiki'}
    const checklist = (prompt: string, to = target): string =>
      [
        '<!-- fro-bot:cross-repo-items:start -->',
        makeDecompositionBody([{...to, prompt}]),
        '<!-- fro-bot:cross-repo-items:end -->',
      ].join('\n')

    /** The state a run that skipped the item leaves: seeded from `prompt`, approval fingerprint persisted, item pending. */
    function seededState(prompt: string, overrides: Partial<DispatchItem> = {}): GoalState {
      const parsed = parseDecomposition(checklist(prompt)).items[0]
      if (parsed === undefined) throw new Error('fixture checklist did not parse')
      const item = {...parsed, ...overrides}
      return {goal: 'issue-42', items: [item], markerHash: '', approvalFingerprint: computeApprovalFingerprint([item])}
    }

    async function approve(comments: MockComment[]) {
      const createComment = vi.fn(async (params: {body: string}) => {
        comments.push({id: comments.length + 1, body: params.body, login: 'fro-bot'})
        return {data: {id: comments.length}}
      })
      const updateComment = vi.fn(async (params: {comment_id: number; body: string}) => {
        const existing = comments.find(c => c.id === params.comment_id)
        if (existing !== undefined) existing.body = params.body
        return {}
      })
      const createWorkflowDispatch = vi.fn(
        async (_params: {
          owner: string
          repo: string
          workflow_id: string
          ref: string
          inputs: {prompt: string}
        }) => ({}),
      )
      const {octokit} = mockOctokit({comments, createComment, updateComment})
      const result = await runDispatch({
        policy: FRO_BOT_POLICY,
        octokit,
        event: makeLabeledEvent(),
        repo: REPO,
        approveLabel: 'dispatch-approved',
        loadRegistry: async () => [gateEntryFor(target), gateEntryFor(otherTarget)],
        loadOtherOpenGoalMarkers: async () => [],
        createWorkflowDispatch: async params => {
          await createWorkflowDispatch(params)
        },
        nonceSource: () => 'nonce-1',
      })
      const marker = selectStateMarker(
        comments.map(c => ({author: {login: c.login}, body: c.body})),
        FRO_BOT_POLICY.stateAuthors,
      )
      return {
        result,
        createComment,
        updateComment,
        createWorkflowDispatch,
        statuses: marker?.state.items.map(i => i.status),
        holds: marker?.state.items.map(i => i.hold),
      }
    }

    it('seeds from the latest checklist and dispatches the revised prompt when no marker exists yet', async () => {
      const {result, createWorkflowDispatch, statuses} = await approve([
        {id: 1, body: checklist('original prompt: do the first thing'), login: 'fro-bot'},
        {id: 2, body: 'revising as asked', login: 'fro-bot'},
        {id: 3, body: checklist('revised prompt: do the second thing'), login: 'fro-bot'},
      ])

      expect(result.counts).toMatchObject({dispatched: 1, skippedUnsafePrompt: 0})
      const prompt = createWorkflowDispatch.mock.calls[0]?.[0]?.inputs.prompt
      expect(prompt).toContain('revised prompt: do the second thing')
      expect(prompt).not.toContain('original prompt')
      expect(statuses).toStrictEqual(['dispatched'])
    })

    it('re-dispatches a pending item seeded from the latest checklist when the label is reapplied', async () => {
      const comments: MockComment[] = [
        {id: 1, body: checklist('original prompt: do the first thing'), login: 'fro-bot'},
        {id: 2, body: checklist('revised prompt: do the second thing'), login: 'fro-bot'},
      ]
      seedMarkerComment(comments, seededState('revised prompt: do the second thing'))

      const {result, createWorkflowDispatch, statuses} = await approve(comments)

      expect(result.counts).toMatchObject({dispatched: 1, skippedUnsafePrompt: 0})
      expect(createWorkflowDispatch.mock.calls[0]?.[0]?.inputs.prompt).toContain('revised prompt: do the second thing')
      expect(statuses).toStrictEqual(['dispatched'])
    })

    it('dispatches nothing when a newer bot checklist has replaced the one the pending item was seeded from', async () => {
      const comments: MockComment[] = [
        {id: 1, body: checklist('revision 2 prompt: do the second thing'), login: 'fro-bot'},
      ]
      seedMarkerComment(comments, seededState('revision 2 prompt: do the second thing'))
      comments.push({
        id: comments.length + 1,
        body: checklist('revision 3 prompt: do the third thing'),
        login: 'fro-bot',
      })

      const {result, createComment, updateComment, createWorkflowDispatch, statuses} = await approve(comments)

      expect(result.counts).toMatchObject({dispatched: 0, skippedUnsafePrompt: 1})
      expect(createWorkflowDispatch).not.toHaveBeenCalled()
      expect(createComment).not.toHaveBeenCalled()
      expect(updateComment).not.toHaveBeenCalled()
      expect(statuses).toStrictEqual(['pending'])
    })

    it('ignores a checklist in a non-bot comment even when its text matches the pending item', async () => {
      const comments: MockComment[] = [
        {id: 1, body: checklist('latest bot prompt: do the other thing'), login: 'fro-bot'},
      ]
      seedMarkerComment(comments, seededState('seeded prompt: do the first thing'))
      comments.push({id: comments.length + 1, body: checklist('seeded prompt: do the first thing'), login: 'someone'})

      const {result, createComment, updateComment, createWorkflowDispatch, statuses} = await approve(comments)

      expect(result.counts).toMatchObject({dispatched: 0, skippedUnsafePrompt: 1})
      expect(createWorkflowDispatch).not.toHaveBeenCalled()
      expect(createComment).not.toHaveBeenCalled()
      expect(updateComment).not.toHaveBeenCalled()
      expect(statuses).toStrictEqual(['pending'])
    })

    it('dispatches nothing when the latest checklist moves the same prompt to another target', async () => {
      const comments: MockComment[] = [{id: 1, body: checklist('same prompt: do the thing'), login: 'fro-bot'}]
      seedMarkerComment(comments, seededState('same prompt: do the thing'))
      comments.push({
        id: comments.length + 1,
        body: checklist('same prompt: do the thing', otherTarget),
        login: 'fro-bot',
      })

      const {result, createComment, updateComment, createWorkflowDispatch, statuses} = await approve(comments)

      expect(result.counts).toMatchObject({dispatched: 0, skippedUnsafePrompt: 1})
      expect(createWorkflowDispatch).not.toHaveBeenCalled()
      expect(createComment).not.toHaveBeenCalled()
      expect(updateComment).not.toHaveBeenCalled()
      expect(statuses).toStrictEqual(['pending'])
    })

    it('dispatches nothing when a newer bot checklist is malformed on the line that opens its region', async () => {
      const comments: MockComment[] = [
        {id: 1, body: makeDecompositionBody([{...target, prompt: 'older prompt: do the thing'}]), login: 'fro-bot'},
      ]
      seedMarkerComment(comments, seededState('older prompt: do the thing'))
      comments.push({
        id: comments.length + 1,
        body: '<!-- fro-bot:cross-repo-items:start --> - [ ] not-a-valid-target\n<!-- fro-bot:cross-repo-items:end -->',
        login: 'fro-bot',
      })

      const {result, createComment, updateComment, createWorkflowDispatch, statuses} = await approve(comments)

      expect(result.counts).toMatchObject({dispatched: 0, skippedUnsafePrompt: 1})
      expect(createWorkflowDispatch).not.toHaveBeenCalled()
      expect(createComment).not.toHaveBeenCalled()
      expect(updateComment).not.toHaveBeenCalled()
      expect(statuses).toStrictEqual(['pending'])
    })

    it('keeps the hold on a held item the latest checklist no longer holds', async () => {
      const comments: MockComment[] = []
      seedMarkerComment(comments, seededState('held prompt: do the first thing', {hold: 'brief-read-failed'}))
      comments.push({
        id: comments.length + 1,
        body: checklist('replacement prompt: do the other thing'),
        login: 'fro-bot',
      })

      const {result, createComment, updateComment, createWorkflowDispatch, statuses, holds} = await approve(comments)

      expect(result.counts).toMatchObject({dispatched: 0, blocked: 0})
      expect(createWorkflowDispatch).not.toHaveBeenCalled()
      expect(createComment).not.toHaveBeenCalled()
      expect(updateComment).not.toHaveBeenCalled()
      expect(statuses).toStrictEqual(['pending'])
      expect(holds).toStrictEqual(['brief-read-failed'])
    })
  })

  it('bails without dispatching when no marker exists and no decomposition checklist is found', async () => {
    const {octokit, comments} = mockOctokit()
    // A bot comment exists but it is not a valid decomposition checklist.
    comments.push({id: 1, body: 'just a status update, nothing structured here', login: 'fro-bot'})

    const createWorkflowDispatch = vi.fn(async (_params: unknown) => ({}))

    const result = await runDispatch({
      policy: FRO_BOT_POLICY,
      octokit,
      event: makeLabeledEvent(),
      repo: REPO,
      approveLabel: 'dispatch-approved',
      loadRegistry: async () => [],
      loadOtherOpenGoalMarkers: async () => [],
      createWorkflowDispatch: async params => {
        await createWorkflowDispatch(params)
      },
      nonceSource: () => 'nonce-1',
    })

    expect(result.counts.dispatched).toBe(0)
    expect(result.counts.refused).toBe(0)
    expect(result.counts.seedRejected).toBe(0)
    expect(createWorkflowDispatch).not.toHaveBeenCalled()
  })

  it('is a clean no-op when dispatch-approved lands on an issue with no comments at all (an attention-tracking issue the operator delegates): no write of any kind', async () => {
    const createComment = vi.fn()
    const updateComment = vi.fn()
    const update = vi.fn()
    const removeLabel = vi.fn()
    const createWorkflowDispatch = vi.fn()
    const {octokit} = mockOctokit({createComment, updateComment, update, removeLabel, createWorkflowDispatch})
    const loadRegistry = vi.fn(async () => [])

    const result = await runDispatch({
      policy: FRO_BOT_POLICY,
      octokit,
      event: makeLabeledEvent(),
      repo: REPO,
      approveLabel: 'dispatch-approved',
      loadRegistry,
      loadOtherOpenGoalMarkers: async () => [],
      createWorkflowDispatch: async params => {
        await createWorkflowDispatch(params)
      },
      nonceSource: () => 'nonce-1',
    })

    expect(result.counts).toStrictEqual({
      refused: 0,
      dispatched: 0,
      deferred: 0,
      blocked: 0,
      reconciled: 0,
      skippedUnsafePrompt: 0,
      casDeferred: 0,
      seedRejected: 0,
      dispatchError: 0,
      held: 0,
    })
    expect(createComment).not.toHaveBeenCalled()
    expect(updateComment).not.toHaveBeenCalled()
    expect(update).not.toHaveBeenCalled()
    expect(removeLabel).not.toHaveBeenCalled()
    expect(createWorkflowDispatch).not.toHaveBeenCalled()
    expect(loadRegistry).not.toHaveBeenCalled()
  })

  it('bails with seedRejected:1 when the latest checklist exceeds the item cap', async () => {
    const targets = Array.from({length: MAX_ITEMS_PER_GOAL + 1}, (_, i) => ({
      owner: 'fro-bot',
      name: `repo-${i}`,
      prompt: `do thing ${i}`,
    }))
    const decomposition = makeDecompositionBody(targets)

    const {octokit, comments} = mockOctokit()
    // Over-cap checklist, no existing state marker.
    comments.push({id: 1, body: decomposition, login: 'fro-bot'})

    const createWorkflowDispatch = vi.fn(async (_params: unknown) => ({}))

    const result = await runDispatch({
      policy: FRO_BOT_POLICY,
      octokit,
      event: makeLabeledEvent(),
      repo: REPO,
      approveLabel: 'dispatch-approved',
      loadRegistry: async () => [],
      loadOtherOpenGoalMarkers: async () => [],
      createWorkflowDispatch: async params => {
        await createWorkflowDispatch(params)
      },
      nonceSource: () => 'nonce-1',
    })

    expect(result.counts.dispatched).toBe(0)
    expect(result.counts.seedRejected).toBe(1)
    expect(createWorkflowDispatch).not.toHaveBeenCalled()
  })

  it('bails with seedRejected:1 when the latest checklist-shaped comment fails the strict grammar', async () => {
    const {octokit, comments} = mockOctokit()
    // Task-list-shaped but the target/prompt grammar is invalid — a visible
    // rejected seed, not a silent no-op indistinguishable from "no checklist".
    comments.push({id: 1, body: '- [ ] not-a-valid-target-format do the thing', login: 'fro-bot'})

    const createWorkflowDispatch = vi.fn(async (_params: unknown) => ({}))

    const result = await runDispatch({
      policy: FRO_BOT_POLICY,
      octokit,
      event: makeLabeledEvent(),
      repo: REPO,
      approveLabel: 'dispatch-approved',
      loadRegistry: async () => [],
      loadOtherOpenGoalMarkers: async () => [],
      createWorkflowDispatch: async params => {
        await createWorkflowDispatch(params)
      },
      nonceSource: () => 'nonce-1',
    })

    expect(result.counts.dispatched).toBe(0)
    expect(result.counts.seedRejected).toBe(1)
    expect(createWorkflowDispatch).not.toHaveBeenCalled()
  })
})

describe('runDispatch — marker comment upsert (no comment spam)', () => {
  it('writes exactly one marker comment (created once) and updates it in place thereafter', async () => {
    const targets = [
      {owner: 'fro-bot', name: 'agent'},
      {owner: 'fro-bot', name: 'wiki'},
      {owner: 'marcusrbrown', name: 'dotfiles'},
    ]
    const decomposition = makeDecompositionBody(targets.map(t => ({...t, prompt: `do work in ${t.name}`})))
    const items: DispatchItem[] = targets.map((target, index) => ({
      id: `item-${index + 1}`,
      target,
      promptHash: extractPromptHash(decomposition, target),
      status: 'pending',
    }))
    const state: GoalState = {goal: 'goal-1', items, markerHash: ''}

    // Marker comment already exists (decomposition committed it) — the seeded
    // comment id is the single marker comment every subsequent write targets.
    const {octokit, comments} = mockOctokit()
    comments.push({id: 1, body: decomposition, login: 'fro-bot'})
    seedMarkerComment(comments, state)
    const markerCommentId = comments.at(-1)?.id

    const createComment = vi.fn(async (params: {owner: string; repo: string; issue_number: number; body: string}) => {
      const comment = {id: comments.length + 1, body: params.body, login: 'fro-bot'}
      comments.push(comment)
      return {data: {id: comment.id}}
    })
    const updateComment = vi.fn(async (params: {comment_id: number; body: string}) => {
      const existing = comments.find(c => c.id === params.comment_id)
      if (existing !== undefined) existing.body = params.body
      return {}
    })

    const result = await runDispatch({
      policy: FRO_BOT_POLICY,
      octokit: {
        ...octokit,
        rest: {...octokit.rest, issues: {...octokit.rest.issues, createComment, updateComment}},
      },
      event: makeLabeledEvent(),
      repo: REPO,
      approveLabel: 'dispatch-approved',
      loadRegistry: async () => targets.map(t => gateEntryFor(t)),
      loadOtherOpenGoalMarkers: async () => [],
      createWorkflowDispatch: async () => undefined,
      nonceSource: (() => {
        let n = 0
        return () => `nonce-${++n}`
      })(),
    })

    expect(result.counts.dispatched).toBe(3)
    // The marker comment already existed, so no new marker comment is ever created.
    expect(createComment).not.toHaveBeenCalled()
    // Every state transition (approval + intent/confirm x 3 items = 7 writes)
    // updates that same comment in place instead of appending a new one.
    expect(updateComment).toHaveBeenCalledTimes(7)
    for (const call of updateComment.mock.calls) {
      expect(call[0]?.comment_id).toBe(markerCommentId)
    }
    // Only the single seeded marker comment exists on the issue — no spam.
    const markerComments = comments.filter(c => c.login === 'fro-bot' && extractMarker(c.body) !== null)
    expect(markerComments).toHaveLength(1)
  })

  it('creates the marker comment once on cold start (approval write, no prior bot marker), then updates it', async () => {
    const decomposition = '- [ ] fro-bot/agent: do the thing'
    const item: DispatchItem = {
      id: 'item-1',
      target: TARGET_A,
      promptHash: extractPromptHash(decomposition, TARGET_A),
      status: 'pending',
    }
    // Seed only a bare marker with no approvalFingerprint yet, authored by the bot,
    // so runDispatch's very first CAS write (the approval record) is a cold-start
    // create against this single comment id, then all following writes update it.
    const state: GoalState = {goal: 'goal-1', items: [item], markerHash: ''}

    const {octokit, comments} = mockOctokit()
    comments.push({id: 1, body: decomposition, login: 'fro-bot'})
    seedMarkerComment(comments, state)
    const seededCommentId = comments.at(-1)?.id

    const createComment = vi.fn(async (params: {owner: string; repo: string; issue_number: number; body: string}) => {
      const comment = {id: comments.length + 1, body: params.body, login: 'fro-bot'}
      comments.push(comment)
      return {data: {id: comment.id}}
    })
    const updateComment = vi.fn(async (params: {comment_id: number; body: string}) => {
      const existing = comments.find(c => c.id === params.comment_id)
      if (existing !== undefined) existing.body = params.body
      return {}
    })

    const result = await runDispatch({
      policy: FRO_BOT_POLICY,
      octokit: {
        ...octokit,
        rest: {...octokit.rest, issues: {...octokit.rest.issues, createComment, updateComment}},
      },
      event: makeLabeledEvent(),
      repo: REPO,
      approveLabel: 'dispatch-approved',
      loadRegistry: async () => [gateEntryFor(TARGET_A)],
      loadOtherOpenGoalMarkers: async () => [],
      createWorkflowDispatch: async () => undefined,
      nonceSource: () => 'nonce-1',
    })

    expect(result.counts.dispatched).toBe(1)
    // A single bot marker comment already existed, so every write (approval,
    // intent, confirm) updates it in place — no createComment at all.
    expect(createComment).not.toHaveBeenCalled()
    expect(updateComment).toHaveBeenCalledTimes(3)
    for (const call of updateComment.mock.calls) {
      expect(call[0]?.comment_id).toBe(seededCommentId)
    }
  })
})

function extractPromptHash(decompositionBody: string, target: DispatchTarget): string {
  const parsed = parseDecomposition(decompositionBody)
  const found = parsed.items.find(item => item.target.owner === target.owner && item.target.name === target.name)
  if (found === undefined) throw new Error('fixture error: target not found in decomposition')
  return found.promptHash
}

describe('runDispatch — fingerprint halt on mid-loop edit', () => {
  it('halts remaining dispatch when the marker fingerprint mismatches mid-loop', async () => {
    const targets = [TARGET_A, {owner: 'fro-bot', name: 'wiki'}]
    const decomposition = makeDecompositionBody(targets.map(t => ({...t, prompt: `work-${t.name}`})))
    const items: DispatchItem[] = targets.map((target, index) => ({
      id: `item-${index + 1}`,
      target,
      promptHash: extractPromptHash(decomposition, target),
      status: 'pending',
    }))
    const state: GoalState = {goal: 'goal-1', items, markerHash: ''}

    const {octokit, comments} = mockOctokit()
    comments.push({id: 1, body: decomposition, login: 'fro-bot'})
    seedMarkerComment(comments, state)

    // Simulate a human edit landing mid-loop: after item-1's own three marker
    // writes (approval + intent + confirm) land, inject an edited marker with
    // a different fingerprint before item-2's pre-check read. The marker
    // comment already exists (seeded), so all three writes are in-place
    // updates, not new comments.
    let writeCount = 0
    const baseUpdateComment = vi.fn(async (params: {comment_id: number; body: string}) => {
      const existing = comments.find(c => c.id === params.comment_id)
      if (existing !== undefined) existing.body = params.body
      writeCount += 1
      if (writeCount === 3) {
        const editedState: GoalState = {
          goal: 'goal-1',
          items: [...items, {id: 'item-3', target: TARGET_A, promptHash: 'zzzz000011112222', status: 'pending'}],
          markerHash: '',
        }
        comments.push({id: comments.length + 1, body: buildMarkerComment(editedState), login: 'fro-bot'})
      }
      return {}
    })

    const createWorkflowDispatch = vi.fn(async (_params: unknown) => ({}))

    const result = await runDispatch({
      policy: FRO_BOT_POLICY,
      octokit: {
        ...octokit,
        rest: {...octokit.rest, issues: {...octokit.rest.issues, updateComment: baseUpdateComment}},
      },
      event: makeLabeledEvent(),
      repo: REPO,
      approveLabel: 'dispatch-approved',
      loadRegistry: async () => targets.map(t => gateEntryFor(t)),
      loadOtherOpenGoalMarkers: async () => [],
      createWorkflowDispatch: async params => {
        await createWorkflowDispatch(params)
      },
      nonceSource: (() => {
        let n = 0
        return () => `nonce-${++n}`
      })(),
    })

    expect(result.counts.dispatched).toBe(1)
    expect(createWorkflowDispatch).toHaveBeenCalledTimes(1)
  })
})

describe('runDispatch — blocked target dispatches the rest', () => {
  it('skips a blocked target and dispatches the eligible one', async () => {
    const blockedTarget = {owner: 'some-other-org', name: 'private-thing'}
    const okTarget = TARGET_A
    const decomposition = makeDecompositionBody([
      {...blockedTarget, prompt: 'blocked work'},
      {...okTarget, prompt: 'ok work'},
    ])
    const items: DispatchItem[] = [
      {
        id: 'item-1',
        target: blockedTarget,
        promptHash: extractPromptHash(decomposition, blockedTarget),
        status: 'pending',
      },
      {id: 'item-2', target: okTarget, promptHash: extractPromptHash(decomposition, okTarget), status: 'pending'},
    ]
    const state: GoalState = {goal: 'goal-1', items, markerHash: ''}

    const {octokit, comments} = mockOctokit()
    comments.push({id: 1, body: decomposition, login: 'fro-bot'})
    seedMarkerComment(comments, state)

    const createWorkflowDispatch = vi.fn(async (_params: unknown) => ({}))

    const result = await runDispatch({
      policy: FRO_BOT_POLICY,
      octokit,
      event: makeLabeledEvent(),
      repo: REPO,
      approveLabel: 'dispatch-approved',
      // blockedTarget is absent from the registry → blocked-ineligible.
      loadRegistry: async () => [gateEntryFor(okTarget)],
      loadOtherOpenGoalMarkers: async () => [],
      createWorkflowDispatch: async params => {
        await createWorkflowDispatch(params)
      },
      nonceSource: () => 'nonce-1',
    })

    expect(result.counts.dispatched).toBe(1)
    expect(result.counts.blocked).toBe(1)
    expect(createWorkflowDispatch).toHaveBeenCalledOnce()
    expect(createWorkflowDispatch).toHaveBeenCalledWith(
      expect.objectContaining({owner: okTarget.owner, repo: okTarget.name}),
    )
  })
})

describe('runDispatch — malformed cross_repo_receipts fails closed before dispatch', () => {
  it('never calls createWorkflowDispatch when a registry entry has an unrecognized cross_repo_receipts value', async () => {
    const target = TARGET_A
    const decomposition = makeDecompositionBody([{...target, prompt: 'do work'}])
    const item: DispatchItem = {
      id: 'item-1',
      target,
      promptHash: extractPromptHash(decomposition, target),
      status: 'pending',
    }
    const state: GoalState = {goal: 'goal-1', items: [item], markerHash: ''}

    const {octokit, comments} = mockOctokit()
    comments.push({id: 1, body: decomposition, login: 'fro-bot'})
    seedMarkerComment(comments, state)

    const createWorkflowDispatch = vi.fn(async (_params: unknown) => ({}))

    await expect(
      runDispatch({
        policy: FRO_BOT_POLICY,
        octokit,
        event: makeLabeledEvent(),
        repo: REPO,
        approveLabel: 'dispatch-approved',
        loadRegistry: async () => [{...gateEntryFor(target), cross_repo_receipts: 'bogus'}],
        loadOtherOpenGoalMarkers: async () => [],
        createWorkflowDispatch: async params => {
          await createWorkflowDispatch(params)
        },
        nonceSource: () => 'nonce-1',
      }),
    ).rejects.toThrow(/cross_repo_receipts/)

    expect(createWorkflowDispatch).not.toHaveBeenCalled()
  })
})

describe('runDispatch — CAS mismatch defers', () => {
  it('defers when the marker changes underneath a concurrent write, after bounded retries', async () => {
    const decomposition = '- [ ] fro-bot/agent: do the thing'
    const item: DispatchItem = {
      id: 'item-1',
      target: TARGET_A,
      promptHash: extractPromptHash(decomposition, TARGET_A),
      status: 'pending',
    }
    const fingerprint = computeApprovalFingerprint([item])
    const state: GoalState = {goal: 'goal-1', items: [item], approvalFingerprint: fingerprint, markerHash: ''}

    const {octokit, comments} = mockOctokit()
    comments.push({id: 1, body: decomposition, login: 'fro-bot'})
    seedMarkerComment(comments, state)

    // Every read returns a marker with a freshly rotated (unpredictable) hash,
    // so the CAS write's expected-prior-hash never matches — simulating a
    // marker that keeps changing underneath a concurrent writer.
    let spin = 0
    const rotatingListComments = async () => {
      spin += 1
      const spinning: GoalState = {
        goal: 'goal-1',
        items: [{...item, nonceHash: `spin-${spin}`}],
        approvalFingerprint: fingerprint,
        markerHash: '',
      }
      return {
        data: [
          {id: 1, body: decomposition, user: {login: 'fro-bot'}},
          {id: 2, body: buildMarkerComment(spinning), user: {login: 'fro-bot'}},
        ],
      }
    }

    const result = await runDispatch({
      policy: FRO_BOT_POLICY,
      octokit: {
        ...octokit,
        rest: {...octokit.rest, issues: {...octokit.rest.issues, listComments: rotatingListComments}},
      },
      event: makeLabeledEvent(),
      repo: REPO,
      approveLabel: 'dispatch-approved',
      loadRegistry: async () => [gateEntryFor(TARGET_A)],
      loadOtherOpenGoalMarkers: async () => [],
      createWorkflowDispatch: async () => undefined,
      nonceSource: () => 'nonce-1',
    })

    expect(result.counts.casDeferred).toBeGreaterThan(0)
  })
})

describe('runDispatch — the cold-start marker write retries its compare-and-swap exactly CAS_MAX_RETRIES times', () => {
  const decomposition = '- [ ] fro-bot/agent: do the thing'
  const item: DispatchItem = {
    id: 'item-1',
    target: TARGET_A,
    promptHash: extractPromptHash(decomposition, TARGET_A),
    status: 'pending',
  }
  const botDecomposition = {id: 1, body: decomposition, user: {login: 'fro-bot'}}
  const foreignMarker = {
    id: 2,
    body: buildMarkerComment({goal: 'goal-1', items: [item], markerHash: ''}),
    user: {login: 'fro-bot'},
  }

  async function runColdStart(readsAfterTheFirst: (read: number) => 'marker' | 'live') {
    const listed: {id: number; body: string; user: {login: string}}[] = [botDecomposition]
    let reads = 0
    let readsWhenCreated: number | undefined
    const createComment = vi.fn(async (params: {body: string}) => {
      readsWhenCreated = reads
      listed.push({id: listed.length + 1, body: params.body, user: {login: 'fro-bot'}})
      return {data: {id: listed.length}}
    })
    const updateComment = vi.fn(async (params: {comment_id: number; body: string}) => {
      const existing = listed.find(c => c.id === params.comment_id)
      if (existing !== undefined) existing.body = params.body
      return {}
    })
    const {octokit} = mockOctokit()
    const result = await runDispatch({
      policy: FRO_BOT_POLICY,
      octokit: {
        ...octokit,
        rest: {
          ...octokit.rest,
          issues: {
            ...octokit.rest.issues,
            // Read 1 is the dispatch shell's own read (no marker yet). Every later read is a CAS read.
            listComments: async () => {
              reads += 1
              if (reads === 1) return {data: [botDecomposition]}
              return readsAfterTheFirst(reads) === 'marker' ? {data: [botDecomposition, foreignMarker]} : {data: listed}
            },
            createComment,
            updateComment,
          },
        },
      },
      event: makeLabeledEvent(),
      repo: REPO,
      approveLabel: 'dispatch-approved',
      loadRegistry: async () => [gateEntryFor(TARGET_A)],
      loadOtherOpenGoalMarkers: async () => [],
      createWorkflowDispatch: async () => undefined,
      nonceSource: () => 'nonce-1',
    })
    return {result, reads: () => reads, readsWhenCreated: () => readsWhenCreated, createComment, updateComment}
  }

  it('reads the marker exactly CAS_MAX_RETRIES times when every read disagrees, then defers without writing', async () => {
    const run = await runColdStart(() => 'marker')
    expect(CAS_MAX_RETRIES).toBe(3)
    // One read by the dispatch shell, then one per compare-and-swap attempt.
    expect(run.reads()).toBe(1 + CAS_MAX_RETRIES)
    expect(run.result.counts.casDeferred).toBe(1)
    expect(run.createComment).not.toHaveBeenCalled()
    expect(run.updateComment).not.toHaveBeenCalled()
  })

  it('writes once, on the attempt whose read finally matches, and stops reading', async () => {
    const run = await runColdStart(read => (read < 4 ? 'marker' : 'live'))
    // CAS reads 2 and 3 disagree; read 4 (the third and last attempt) sees no marker and writes.
    expect(run.createComment).toHaveBeenCalledTimes(1)
    expect(run.readsWhenCreated()).toBe(4)
    expect(run.result.counts.casDeferred).toBe(0)
  })

  it('writes on the second attempt when the first read disagrees, without a third read', async () => {
    const run = await runColdStart(read => (read < 3 ? 'marker' : 'live'))
    expect(run.createComment).toHaveBeenCalledTimes(1)
    expect(run.readsWhenCreated()).toBe(3)
    expect(run.result.counts.casDeferred).toBe(0)
  })
})

/** A cold start whose `createComment` stores the marker and answers with `user`. */
function coldStartAnsweredBy(user: {login: string} | null | undefined) {
  const comments: MockComment[] = [{id: 1, body: '- [ ] fro-bot/agent: do the thing', login: 'fro-bot'}]
  const createComment = vi.fn(async (params: {body: string}) => {
    const login = user?.login ?? ''
    comments.push({id: 2, body: params.body, login: login === '' ? 'fro-bot' : login})
    return {data: {id: 2, user}}
  })
  const createWorkflowDispatch = vi.fn(async (_params: unknown) => ({}))
  const {octokit} = mockOctokit({comments, createComment})
  const run = async () =>
    runDispatch({
      policy: FRO_BOT_POLICY,
      octokit,
      event: makeLabeledEvent(),
      repo: REPO,
      approveLabel: 'dispatch-approved',
      loadRegistry: async () => [gateEntryFor(TARGET_A)],
      loadOtherOpenGoalMarkers: async () => [],
      createWorkflowDispatch,
      nonceSource: () => 'nonce-1',
    })
  return {run, createComment, createWorkflowDispatch}
}

describe('runDispatch — the login GitHub answers the cold-start marker write with', () => {
  it('fails naming a login that is not a state author, after one comment and no dispatch', async () => {
    const goal = coldStartAnsweredBy({login: 'some-token-owner'})

    await expect(goal.run()).rejects.toThrow(
      /^cross-repo-dispatch: the state comment was created by some-token-owner, which is not a state author$/u,
    )
    expect(goal.createComment).toHaveBeenCalledOnce()
    expect(goal.createWorkflowDispatch).not.toHaveBeenCalled()
  })

  it.each<[string, {login: string} | null | undefined]>([
    ['a state author', {login: 'fro-bot[bot]'}],
    ['an empty login', {login: ''}],
    ['a null user', null],
    ['no user', undefined],
  ])('goes on to dispatch when the answer carries %s', async (_name, user) => {
    const goal = coldStartAnsweredBy(user)

    const {counts} = await goal.run()

    expect(counts).toMatchObject({dispatched: 1, casDeferred: 0})
    expect(goal.createComment).toHaveBeenCalledOnce()
    expect(goal.createWorkflowDispatch).toHaveBeenCalledOnce()
  })
})

function makeOpenGoal(state: GoalState): OpenGoalIssue {
  const marker = serializeMarker(state)
  return {issueNumber: 7, marker: {hash: marker.hash, state: marker.state}}
}

function mockOctokitForGoal(goalIssue: OpenGoalIssue, overrides: Parameters<typeof mockOctokit>[0] = {}) {
  return mockOctokit({
    ...overrides,
    comments: [
      {
        id: 1,
        body: buildMarkerComment({...goalIssue.marker.state, markerHash: goalIssue.marker.hash}),
        login: 'fro-bot',
      },
      ...(overrides.comments ?? []),
    ],
  })
}

describe('runTrack — run-lookup is diagnostic-only, never authoritative', () => {
  it('a dispatched item with no receipt and pre-SLA is untouched — the recorded run is not read at all', async () => {
    const item: DispatchItem = {
      id: 'item-1',
      target: TARGET_A,
      promptHash: 'h',
      status: 'dispatched',
      correlationId: 'c1',
      runId: 4242,
      epoch: 0,
    }
    const goalIssue = makeOpenGoal({goal: 'g', items: [item], markerHash: ''})
    const {octokit} = mockOctokitForGoal(goalIssue)
    const getRunConclusion = vi.fn(async () => 'success' as const)
    const result = await runTrack({
      policy: FRO_BOT_POLICY,
      octokit,
      repo: REPO,
      loadOpenGoalIssues: async () => [goalIssue],
      loadRegistry: async () => [gateEntryFor(TARGET_A)],
      getRunConclusion,
      now: () => RECEIPT_SLA_MS - 1,
    })
    // Pre-SLA, no receipt: item stays dispatched (non-terminal), and
    // run-lookup is never called — it only fires once an item is already
    // needs-attention/no-receipt.
    expect(getRunConclusion).not.toHaveBeenCalled()
    expect(result.counts.idempotentNoop).toBe(1)
    expect(result.counts.itemsCompleted).toBe(0)
    expect(result.counts.itemsFailed).toBe(0)
    expect(result.counts.goalsClosed).toBe(0)
  })

  it('a concluded run for a no-receipt needs-attention item never flips it terminal, even on run success', async () => {
    const item: DispatchItem = {
      id: 'item-1',
      target: TARGET_A,
      promptHash: 'h',
      status: 'dispatched',
      correlationId: 'c1',
      epoch: 0,
    }
    const goalIssue = makeOpenGoal({goal: 'g', items: [item], markerHash: ''})
    const {octokit} = mockOctokitForGoal(goalIssue)
    const result = await runTrack({
      policy: FRO_BOT_POLICY,
      octokit,
      repo: REPO,
      loadOpenGoalIssues: async () => [goalIssue],
      loadRegistry: async () => [gateEntryFor(TARGET_A)],
      getRunConclusion: async () => 'success',
      now: () => RECEIPT_SLA_MS + 1,
    })
    // Past SLA, no receipt -> needs-attention, NOT completed, regardless of
    // the run-lookup's (diagnostic-only) success conclusion.
    expect(result.counts.itemsCompleted).toBe(0)
    expect(result.counts.itemsNeedsAttention).toBe(1)
    expect(result.counts.goalsClosed).toBe(0)
  })

  it('diagnostic: a no-receipt needs-attention item whose recorded run completed is annotated "run-observed-no-receipt"', async () => {
    const item: DispatchItem = {
      id: 'item-1',
      target: TARGET_A,
      promptHash: 'h',
      status: 'dispatched',
      correlationId: 'c1',
      runId: 4242,
      epoch: 0,
    }
    const goalIssue = makeOpenGoal({goal: 'g', items: [item], markerHash: ''})
    const {octokit, comments} = mockOctokitForGoal(goalIssue)
    const getRunConclusion = vi.fn(async () => 'success' as const)
    await runTrack({
      policy: FRO_BOT_POLICY,
      octokit,
      repo: REPO,
      loadOpenGoalIssues: async () => [goalIssue],
      loadRegistry: async () => [gateEntryFor(TARGET_A)],
      getRunConclusion,
      now: () => RECEIPT_SLA_MS + 1,
    })
    expect(getRunConclusion).toHaveBeenCalledWith(TARGET_A, 4242)
    const markerComment = comments.find(c => c.body.includes('cross-repo-dispatch'))
    const marker = markerComment === undefined ? null : extractMarker(markerComment.body)
    const updatedItem = marker?.state.items.find(candidate => candidate.id === 'item-1')
    expect(updatedItem?.status).toBe('needs-attention')
    expect(updatedItem?.needsAttentionReason).toBe('no-receipt')
    expect(updatedItem?.noReceiptDiagnostic).toBe('run-observed-no-receipt')
  })

  it('diagnostic: a no-receipt needs-attention item whose recorded run is not completed gets the conservative default, never claims the worker never ran', async () => {
    const item: DispatchItem = {
      id: 'item-1',
      target: TARGET_A,
      promptHash: 'h',
      status: 'dispatched',
      correlationId: 'c1',
      runId: 4242,
      epoch: 0,
    }
    const goalIssue = makeOpenGoal({goal: 'g', items: [item], markerHash: ''})
    const {octokit, comments} = mockOctokitForGoal(goalIssue)
    const getRunConclusion = vi.fn(async () => undefined)
    await runTrack({
      policy: FRO_BOT_POLICY,
      octokit,
      repo: REPO,
      loadOpenGoalIssues: async () => [goalIssue],
      loadRegistry: async () => [gateEntryFor(TARGET_A)],
      getRunConclusion,
      now: () => RECEIPT_SLA_MS + 1,
    })
    expect(getRunConclusion).toHaveBeenCalledWith(TARGET_A, 4242)
    const markerComment = comments.find(c => c.body.includes('cross-repo-dispatch'))
    const marker = markerComment === undefined ? null : extractMarker(markerComment.body)
    const updatedItem = marker?.state.items.find(candidate => candidate.id === 'item-1')
    expect(updatedItem?.status).toBe('needs-attention')
    expect(updatedItem?.needsAttentionReason).toBe('no-receipt')
    expect(updatedItem?.noReceiptDiagnostic).toBe('dispatch-accepted-no-receipt')
  })

  it('run-failure for a no-receipt needs-attention item does not resolve it to failed', async () => {
    const item: DispatchItem = {
      id: 'item-1',
      target: TARGET_A,
      promptHash: 'h',
      status: 'dispatched',
      correlationId: 'c1',
      runId: 4242,
      epoch: 0,
    }
    const goalIssue = makeOpenGoal({goal: 'g', items: [item], markerHash: ''})
    const {octokit, comments} = mockOctokitForGoal(goalIssue)
    const getRunConclusion = vi.fn(async () => 'failure' as const)
    const result = await runTrack({
      policy: FRO_BOT_POLICY,
      octokit,
      repo: REPO,
      loadOpenGoalIssues: async () => [goalIssue],
      loadRegistry: async () => [gateEntryFor(TARGET_A)],
      getRunConclusion,
      now: () => RECEIPT_SLA_MS + 1,
    })
    expect(getRunConclusion).toHaveBeenCalledExactlyOnceWith(TARGET_A, 4242)
    expect(result.counts.itemsFailed).toBe(0)
    expect(result.counts.itemsNeedsAttention).toBe(1)
    const markerComment = comments.find(c => c.body.includes('cross-repo-dispatch'))
    const marker = markerComment === undefined ? null : extractMarker(markerComment.body)
    const updatedItem = marker?.state.items.find(candidate => candidate.id === 'item-1')
    expect(updatedItem?.status).toBe('needs-attention')
    expect(updatedItem?.needsAttentionReason).toBe('no-receipt')
    expect(updatedItem?.noReceiptDiagnostic).toBe('run-observed-no-receipt')
  })

  it('gate-blocked item resolves to blocked without ever consulting run-lookup', async () => {
    const item: DispatchItem = {
      id: 'item-1',
      target: TARGET_A,
      promptHash: 'h',
      status: 'dispatched',
      correlationId: 'c1',
      epoch: 0,
    }
    const goalIssue = makeOpenGoal({goal: 'g', items: [item], markerHash: ''})
    const {octokit} = mockOctokitForGoal(goalIssue)
    const getRunConclusion = vi.fn(async () => 'success' as const)
    const result = await runTrack({
      policy: FRO_BOT_POLICY,
      octokit,
      repo: REPO,
      loadOpenGoalIssues: async () => [goalIssue],
      loadRegistry: async () => [], // TARGET_A not registered -> ineligible
      getRunConclusion,
      now: () => 0,
    })
    expect(getRunConclusion).not.toHaveBeenCalled()
    expect(result.counts.itemsBlocked).toBe(1)
    expect(result.counts.goalsClosed).toBe(1)
  })

  describe('a target the gate refuses is not read with a target token', () => {
    interface Refusal {
      registry?: GateEntry[]
      policy?: DispatchPolicy
      hasToken?: boolean
    }

    const listed = gateEntryFor(TARGET_A)
    const refusals: [string, string, Refusal][] = [
      ['not in the list', 'blocked-ineligible', {registry: []}],
      ['archived', 'blocked-archived', {registry: [{...listed, onboarding_status: 'archived'}]}],
      ['private', 'blocked-ineligible', {registry: [{...listed, private: true}]}],
      [
        'of an owner that is not eligible',
        'blocked-ineligible',
        {policy: {...FRO_BOT_POLICY, eligibleOwners: new Set(['bfra-me'])}},
      ],
      ['of an owner with no token', 'no-target-token', {hasToken: false}],
    ]

    const NONCE = 'raw-nonce-for-refused-item'
    const noop = makeReceiptComment(makeReceipt({correlationId: 'c1', nonce: NONCE, status: 'noop'}))

    /** Tracks one overdue item with a recorded run, and returns it as the marker then holds it. */
    async function track(changes: Partial<DispatchItem>, refusal: Refusal, receipts: (typeof noop)[] = []) {
      const item: DispatchItem = {
        id: 'item-1',
        target: TARGET_A,
        promptHash: 'h',
        status: 'dispatched',
        correlationId: 'c1',
        nonceHash: hashNonce(NONCE),
        runId: 4242,
        epoch: 0,
        ...changes,
      }
      const goalIssue = makeOpenGoal({goal: 'g', items: [item], markerHash: ''})
      const {octokit, comments} = mockOctokitForGoal(goalIssue, {comments: receipts})
      const getRunConclusion = vi.fn(async () => 'success' as const)
      const {counts} = await runTrack({
        policy: refusal.policy ?? FRO_BOT_POLICY,
        octokit,
        repo: REPO,
        loadOpenGoalIssues: async () => [goalIssue],
        loadRegistry: async () => refusal.registry ?? [listed],
        getRunConclusion,
        hasTargetToken: () => refusal.hasToken ?? true,
        now: () => RECEIPT_SLA_MS + 1,
      })
      const marker = extractMarker(comments[0]?.body ?? '')
      return {counts, getRunConclusion, item: marker?.state.items[0]}
    }

    it.each(refusals)('blocks an overdue dispatched item whose target is %s', async (_name, reason, refusal) => {
      const {counts, getRunConclusion, item} = await track({}, refusal)

      expect(getRunConclusion).not.toHaveBeenCalled()
      expect(item).toMatchObject({status: 'blocked', refusalReason: reason})
      expect(item).not.toHaveProperty('needsAttentionReason')
      expect(counts).toMatchObject({itemsBlocked: 1, itemsNeedsAttention: 0})
    })

    it.each(refusals)(
      'leaves a needs-attention item whose target is %s in needs-attention',
      async (_name, _reason, refusal) => {
        const {counts, getRunConclusion, item} = await track(
          {status: 'needs-attention', needsAttentionReason: 'no-receipt'},
          refusal,
        )

        expect(getRunConclusion).not.toHaveBeenCalled()
        expect(item).toMatchObject({
          status: 'needs-attention',
          needsAttentionReason: 'no-receipt',
          noReceiptDiagnostic: 'dispatch-accepted-no-receipt',
        })
        expect(item).not.toHaveProperty('refusalReason')
        expect(counts).toMatchObject({itemsBlocked: 0, itemsStillOpen: 1})
      },
    )

    it.each(refusals)(
      'completes an overdue dispatched item with a noop receipt whose target is %s',
      async (_name, _reason, refusal) => {
        const {counts, getRunConclusion, item} = await track({}, refusal, [noop])

        expect(getRunConclusion).not.toHaveBeenCalled()
        expect(item).toMatchObject({status: 'completed'})
        expect(item).not.toHaveProperty('refusalReason')
        expect(counts).toMatchObject({itemsCompleted: 1, itemsBlocked: 0})
      },
    )

    it.each(refusals)(
      'completes a needs-attention item with a noop receipt whose target is %s',
      async (_name, _reason, refusal) => {
        const {counts, getRunConclusion, item} = await track(
          {status: 'needs-attention', needsAttentionReason: 'no-receipt'},
          refusal,
          [noop],
        )

        expect(getRunConclusion).not.toHaveBeenCalled()
        expect(item).toMatchObject({status: 'completed'})
        expect(item).not.toHaveProperty('needsAttentionReason')
        expect(counts).toMatchObject({itemsCompleted: 1, itemsStillOpen: 0})
      },
    )

    // `constructor` is a property every plain object inherits.
    it('ages an eligible overdue dispatched item whose id is constructor', async () => {
      const {counts, item} = await track({id: 'constructor'}, {})

      expect(item).toMatchObject({status: 'needs-attention', needsAttentionReason: 'no-receipt'})
      expect(counts).toMatchObject({itemsNeedsAttention: 1, itemsBlocked: 0})
    })
  })

  it('is idempotent — no signal change yields no write and no comment', async () => {
    const item: DispatchItem = {id: 'item-1', target: TARGET_A, promptHash: 'h', status: 'completed'}
    const state: GoalState = {goal: 'g', items: [item], markerHash: ''}
    const marker = serializeMarker(state)
    const goalIssue: OpenGoalIssue = {issueNumber: 7, marker: {hash: marker.hash, state: marker.state}}

    const createComment = vi.fn(async () => ({data: {id: 1}}))
    const {octokit} = mockOctokit({createComment})
    const result = await runTrack({
      policy: FRO_BOT_POLICY,
      octokit,
      repo: REPO,
      loadOpenGoalIssues: async () => [goalIssue],
      loadRegistry: async () => [gateEntryFor(TARGET_A)],
      getRunConclusion: async () => 'success',
    })
    expect(result.counts.idempotentNoop).toBe(1)
    expect(createComment).not.toHaveBeenCalled()
  })
})

// ─── Receipt-driven terminal-state resolution + 24h SLA ─────────────────────

function makeReceiptComment(receipt: CrossRepoResult, login = 'fro-bot'): {id: number; body: string; login: string} {
  return {id: 0, body: buildResultMarker(receipt), login}
}

function makeDispatchedItem(overrides: Partial<DispatchItem> = {}): DispatchItem {
  const rawNonce = overrides.nonceHash === null ? undefined : 'raw-nonce-for-item'
  return {
    id: 'item-1',
    target: TARGET_A,
    promptHash: 'h',
    status: 'dispatched',
    correlationId: 'corr-1',
    epoch: 1_000_000,
    nonceHash: rawNonce === undefined ? undefined : hashNonce(rawNonce),
    ...overrides,
  }
}

describe('withReceiptDeadline — the one 24h receipt rule runTrack and the rollout tracker share', () => {
  const epoch = 1_000_000

  it('marks a dispatched item with a confirm epoch needs-attention/no-receipt only once now is strictly past epoch + SLA', () => {
    const item = makeDispatchedItem({epoch})

    expect(withReceiptDeadline(item, epoch + RECEIPT_SLA_MS)).toBe(item)
    expect(withReceiptDeadline(item, epoch + RECEIPT_SLA_MS + 1)).toStrictEqual({
      ...item,
      status: 'needs-attention',
      needsAttentionReason: 'no-receipt',
    })
  })

  it.each([
    ['a NaN clock', Number.NaN, epoch, RECEIPT_SLA_MS],
    ['a NaN epoch', epoch + RECEIPT_SLA_MS * 2, Number.NaN, RECEIPT_SLA_MS],
    ['a NaN window', epoch + RECEIPT_SLA_MS * 2, epoch, Number.NaN],
  ])('leaves the item unchanged for %s: overdue needs a true positive comparison', (_name, now, itemEpoch, slaMs) => {
    const item = makeDispatchedItem({epoch: itemEpoch})

    expect(withReceiptDeadline(item, now, slaMs)).toBe(item)
  })

  it('never ages an item that was not confirmed: no epoch, no deadline', () => {
    const item = makeDispatchedItem({epoch: undefined})

    expect(withReceiptDeadline(item, Number.MAX_SAFE_INTEGER)).toBe(item)
  })

  it.each(['pending', 'needs-attention', 'completed', 'failed', 'blocked'] as const)(
    'leaves a %s item as it is, however late',
    status => {
      const item = makeDispatchedItem({epoch, status})

      expect(withReceiptDeadline(item, epoch + RECEIPT_SLA_MS * 10)).toBe(item)
    },
  )

  it('takes the window from the caller when one is given, and does not change the item it was handed', () => {
    const item = makeDispatchedItem({epoch})
    const frozen = structuredClone(item)

    expect(withReceiptDeadline(item, epoch + 11, 10)).toMatchObject({status: 'needs-attention'})
    expect(withReceiptDeadline(item, epoch + 10, 10)).toBe(item)
    expect(item).toStrictEqual(frozen)
  })
})

describe('resolveReceipts — three-gate trust + earliest-wins (pure core)', () => {
  const RAW_NONCE = 'raw-nonce-for-item'
  const item: DispatchItem = {
    id: 'item-1',
    target: TARGET_A,
    promptHash: 'h',
    status: 'dispatched',
    correlationId: 'corr-1',
    epoch: 1_000_000,
    nonceHash: hashNonce(RAW_NONCE),
  }

  it('authentic success resolves to terminal success', () => {
    const comments: TrackerComment[] = [
      {
        author: {login: 'fro-bot'},
        body: buildResultMarker(makeReceipt({correlationId: 'corr-1', nonce: RAW_NONCE, status: 'success'})),
      },
    ]
    const resolutions = resolveReceipts([item], comments, FRO_BOT_POLICY.receiptAuthors)
    expect(resolutions.get('item-1')?.terminal).toBe('success')
  })

  it('authentic noop resolves to terminal noop', () => {
    const comments: TrackerComment[] = [
      {
        author: {login: 'fro-bot'},
        body: buildResultMarker(makeReceipt({correlationId: 'corr-1', nonce: RAW_NONCE, status: 'noop'})),
      },
    ]
    const resolutions = resolveReceipts([item], comments, FRO_BOT_POLICY.receiptAuthors)
    expect(resolutions.get('item-1')?.terminal).toBe('noop')
  })

  it('authentic failed resolves to terminal failed', () => {
    const comments: TrackerComment[] = [
      {
        author: {login: 'fro-bot'},
        body: buildResultMarker(makeReceipt({correlationId: 'corr-1', nonce: RAW_NONCE, status: 'failed'})),
      },
    ]
    const resolutions = resolveReceipts([item], comments, FRO_BOT_POLICY.receiptAuthors)
    expect(resolutions.get('item-1')?.terminal).toBe('failed')
  })

  it('security: a receipt whose raw nonce does not hash to the stored nonceHash is rejected', () => {
    const comments: TrackerComment[] = [
      {
        author: {login: 'fro-bot'},
        body: buildResultMarker(makeReceipt({correlationId: 'corr-1', nonce: 'wrong-nonce', status: 'success'})),
      },
    ]
    const resolutions = resolveReceipts([item], comments, FRO_BOT_POLICY.receiptAuthors)
    expect(resolutions.get('item-1')?.terminal).toBeUndefined()
  })

  it('security: tolerant escape repair does not bypass the nonce hash gate — a repaired nonce that still mismatches nonceHash is rejected', () => {
    // The nonce field itself contains a markdown-style escape that repairJsonStringEscapes
    // will strip (\# -> #), so JSON.parse succeeds on the repaired copy. The repaired,
    // human-readable nonce does NOT hash to this item's stored nonceHash (which was
    // computed over the real raw nonce), so the receipt must still be rejected outright.
    const body = String.raw`<!-- fro-bot:cross-repo-result {"correlation_id":"corr-1","nonce":"\# not-the-real-nonce","status":"success","summary":"done"} -->`
    const comments: TrackerComment[] = [{author: {login: 'fro-bot'}, body}]
    // Sanity: the repair does make this parseable at all (parseResult succeeds).
    expect(parseResult(body).ok).toBe(true)
    const resolutions = resolveReceipts([item], comments, FRO_BOT_POLICY.receiptAuthors)
    expect(resolutions.get('item-1')?.terminal).toBeUndefined()
  })

  it('security: a receipt carrying item A correlation id but item B nonce is rejected — cannot resolve A', () => {
    const itemB: DispatchItem = {
      id: 'item-2',
      target: TARGET_A,
      promptHash: 'h2',
      status: 'dispatched',
      correlationId: 'corr-2',
      epoch: 1_000_000,
      nonceHash: hashNonce('raw-nonce-for-item-b'),
    }
    const comments: TrackerComment[] = [
      // Forged: correlation id points at item A, but the nonce is item B's raw nonce.
      {
        author: {login: 'fro-bot'},
        body: buildResultMarker(
          makeReceipt({correlationId: 'corr-1', nonce: 'raw-nonce-for-item-b', status: 'success'}),
        ),
      },
    ]
    const resolutions = resolveReceipts([item, itemB], comments, FRO_BOT_POLICY.receiptAuthors)
    expect(resolutions.get('item-1')?.terminal).toBeUndefined()
    expect(resolutions.get('item-2')?.terminal).toBeUndefined()
  })

  it('error path: a non-Fro-Bot-authored comment with a valid-looking marker is ignored', () => {
    const comments: TrackerComment[] = [
      {
        author: {login: 'random-user'},
        body: buildResultMarker(makeReceipt({correlationId: 'corr-1', nonce: RAW_NONCE, status: 'success'})),
      },
    ]
    const resolutions = resolveReceipts([item], comments, FRO_BOT_POLICY.receiptAuthors)
    expect(resolutions.get('item-1')?.terminal).toBeUndefined()
  })

  it('a bot-authored comment whose id matches no item is ignored for state', () => {
    const comments: TrackerComment[] = [
      {
        author: {login: 'fro-bot'},
        body: buildResultMarker(makeReceipt({correlationId: 'no-such-item', nonce: RAW_NONCE, status: 'success'})),
      },
    ]
    const resolutions = resolveReceipts([item], comments, FRO_BOT_POLICY.receiptAuthors)
    expect(resolutions.size).toBe(0)
  })

  it('R6b: bot-authored malformed marker for a dispatched item -> unparseable-receipt (non-terminal)', () => {
    const comments: TrackerComment[] = [
      {
        author: {login: 'fro-bot'},
        body: `<!-- fro-bot:cross-repo-result {"correlation_id":"corr-1","nonce":"x"} -->`, // missing status/summary
      },
    ]
    const resolutions = resolveReceipts([item], comments, FRO_BOT_POLICY.receiptAuthors)
    expect(resolutions.get('item-1')?.terminal).toBeUndefined()
    expect(resolutions.get('item-1')?.attentionReason).toBe('unparseable-receipt')
  })

  it('early-receipt tolerance: an authentic receipt for a not-yet-confirmed item (no epoch) is retained, not dropped', () => {
    const unconfirmed: DispatchItem = {...item, epoch: undefined}
    const comments: TrackerComment[] = [
      {
        author: {login: 'fro-bot'},
        body: buildResultMarker(makeReceipt({correlationId: 'corr-1', nonce: RAW_NONCE, status: 'success'})),
      },
    ]
    const resolutions = resolveReceipts([unconfirmed], comments, FRO_BOT_POLICY.receiptAuthors)
    expect(resolutions.get('item-1')?.terminal).toBeUndefined()
    expect(resolutions.get('item-1')?.retainedUnconfirmed).toBe(true)

    // Next pass, once confirmed (epoch set): the SAME receipt now resolves it.
    const resolutionsNextPass = resolveReceipts([item], comments, FRO_BOT_POLICY.receiptAuthors)
    expect(resolutionsNextPass.get('item-1')?.terminal).toBe('success')
  })

  it('earliest-wins/replay: authentic failed then later authentic success stays failed (never flips)', () => {
    const comments: TrackerComment[] = [
      {
        author: {login: 'fro-bot'},
        body: buildResultMarker(makeReceipt({correlationId: 'corr-1', nonce: RAW_NONCE, status: 'failed'})),
      },
      {
        author: {login: 'fro-bot'},
        body: buildResultMarker(makeReceipt({correlationId: 'corr-1', nonce: RAW_NONCE, status: 'success'})),
      },
    ]
    const resolutions = resolveReceipts([item], comments, FRO_BOT_POLICY.receiptAuthors)
    expect(resolutions.get('item-1')?.terminal).toBe('failed')
  })

  it('earliest-wins/replay: a second authentic receipt reusing the now-public nonce after resolution never flips the item', () => {
    const comments: TrackerComment[] = [
      {
        author: {login: 'fro-bot'},
        body: buildResultMarker(makeReceipt({correlationId: 'corr-1', nonce: RAW_NONCE, status: 'success'})),
      },
      // Attacker/replay: posted AFTER the raw nonce became public in the first receipt.
      {
        author: {login: 'fro-bot'},
        body: buildResultMarker(makeReceipt({correlationId: 'corr-1', nonce: RAW_NONCE, status: 'failed'})),
      },
    ]
    const resolutions = resolveReceipts([item], comments, FRO_BOT_POLICY.receiptAuthors)
    expect(resolutions.get('item-1')?.terminal).toBe('success')
  })
})

describe('runTrack — receipt-driven resolution integration', () => {
  it('happy path: authentic success/noop/failed receipts resolve to completed/completed/failed', async () => {
    const RAW = 'raw-nonce-happy'
    const items: DispatchItem[] = [
      {
        id: 'item-1',
        target: TARGET_A,
        promptHash: 'h1',
        status: 'dispatched',
        correlationId: 'c1',
        epoch: 1000,
        nonceHash: hashNonce(`${RAW}-1`),
      },
      {
        id: 'item-2',
        target: {owner: 'fro-bot', name: 'wiki'},
        promptHash: 'h2',
        status: 'dispatched',
        correlationId: 'c2',
        epoch: 1000,
        nonceHash: hashNonce(`${RAW}-2`),
      },
      {
        id: 'item-3',
        target: {owner: 'fro-bot', name: 'sparkle'},
        promptHash: 'h3',
        status: 'dispatched',
        correlationId: 'c3',
        epoch: 1000,
        nonceHash: hashNonce(`${RAW}-3`),
      },
    ]
    const goalIssue = makeOpenGoal({goal: 'g', items, markerHash: ''})
    const {octokit} = mockOctokitForGoal(goalIssue, {
      comments: [
        makeReceiptComment(makeReceipt({correlationId: 'c1', nonce: `${RAW}-1`, status: 'success'})),
        makeReceiptComment(makeReceipt({correlationId: 'c2', nonce: `${RAW}-2`, status: 'noop'})),
        makeReceiptComment(makeReceipt({correlationId: 'c3', nonce: `${RAW}-3`, status: 'failed'})),
      ],
    })
    const result = await runTrack({
      policy: FRO_BOT_POLICY,
      octokit,
      repo: REPO,
      loadOpenGoalIssues: async () => [goalIssue],
      loadRegistry: async () => [
        gateEntryFor(TARGET_A),
        gateEntryFor({owner: 'fro-bot', name: 'wiki'}),
        gateEntryFor({owner: 'fro-bot', name: 'sparkle'}),
      ],
      getRunConclusion: async () => undefined,
      now: () => 1000,
    })
    expect(result.counts.itemsCompleted).toBe(2)
    expect(result.counts.itemsFailed).toBe(1)
    expect(result.counts.goalsClosed).toBe(1)
  })

  it('security: a receipt whose nonce mishashes is rejected — item stays unresolved', async () => {
    const item = makeDispatchedItem()
    const goalIssue = makeOpenGoal({goal: 'g', items: [item], markerHash: ''})
    const {octokit} = mockOctokitForGoal(goalIssue, {
      comments: [makeReceiptComment(makeReceipt({correlationId: 'corr-1', nonce: 'forged-nonce', status: 'success'}))],
    })
    const result = await runTrack({
      policy: FRO_BOT_POLICY,
      octokit,
      repo: REPO,
      loadOpenGoalIssues: async () => [goalIssue],
      loadRegistry: async () => [gateEntryFor(TARGET_A)],
      getRunConclusion: async () => undefined,
      now: () => 1000,
    })
    expect(result.counts.itemsCompleted).toBe(0)
    expect(result.counts.itemsFailed).toBe(0)
    expect(result.counts.goalsClosed).toBe(0)
  })

  it('security: a receipt carrying item A id but item B nonce cannot resolve A', async () => {
    const itemA = makeDispatchedItem({id: 'item-a', correlationId: 'corr-a', nonceHash: hashNonce('nonce-a')})
    const itemB = makeDispatchedItem({id: 'item-b', correlationId: 'corr-b', nonceHash: hashNonce('nonce-b')})
    const goalIssue = makeOpenGoal({goal: 'g', items: [itemA, itemB], markerHash: ''})
    const {octokit} = mockOctokitForGoal(goalIssue, {
      comments: [makeReceiptComment(makeReceipt({correlationId: 'corr-a', nonce: 'nonce-b', status: 'success'}))],
    })
    const result = await runTrack({
      policy: FRO_BOT_POLICY,
      octokit,
      repo: REPO,
      loadOpenGoalIssues: async () => [goalIssue],
      loadRegistry: async () => [gateEntryFor(TARGET_A)],
      getRunConclusion: async () => undefined,
      now: () => 1000,
    })
    expect(result.counts.itemsCompleted).toBe(0)
  })

  it('error path: non-Fro-Bot-authored comment with a valid-looking marker is ignored', async () => {
    const item = makeDispatchedItem()
    const goalIssue = makeOpenGoal({goal: 'g', items: [item], markerHash: ''})
    const {octokit} = mockOctokitForGoal(goalIssue, {
      comments: [
        makeReceiptComment(
          makeReceipt({correlationId: 'corr-1', nonce: 'raw-nonce-for-item', status: 'success'}),
          'random-user',
        ),
      ],
    })
    const result = await runTrack({
      policy: FRO_BOT_POLICY,
      octokit,
      repo: REPO,
      loadOpenGoalIssues: async () => [goalIssue],
      loadRegistry: async () => [gateEntryFor(TARGET_A)],
      getRunConclusion: async () => undefined,
      now: () => 1000,
    })
    expect(result.counts.itemsCompleted).toBe(0)
  })

  it('error path: bot-authored malformed marker for a dispatched item pre-SLA -> unparseable-receipt, non-terminal, goal stays open', async () => {
    const item = makeDispatchedItem()
    const goalIssue = makeOpenGoal({goal: 'g', items: [item], markerHash: ''})
    const {octokit} = mockOctokitForGoal(goalIssue, {
      comments: [
        {id: 0, login: 'fro-bot', body: '<!-- fro-bot:cross-repo-result {"correlation_id":"corr-1","nonce":"x"} -->'},
      ],
    })
    const result = await runTrack({
      policy: FRO_BOT_POLICY,
      octokit,
      repo: REPO,
      loadOpenGoalIssues: async () => [goalIssue],
      loadRegistry: async () => [gateEntryFor(TARGET_A)],
      getRunConclusion: async () => undefined,
      now: () => item.epoch ?? 0, // pre-SLA
    })
    expect(result.counts.itemsNeedsAttention).toBe(1)
    expect(result.counts.goalsClosed).toBe(0)
    const updatedItems = result.counts.itemsNeedsAttention
    expect(updatedItems).toBeGreaterThan(0)
  })

  it('clears a stale noReceiptDiagnostic when a later pass resolves to unparseable-receipt', async () => {
    // Seed an item already needs-attention/no-receipt carrying a diagnostic from a prior pass.
    const item = makeDispatchedItem({
      status: 'needs-attention',
      needsAttentionReason: 'no-receipt',
      noReceiptDiagnostic: 'dispatch-accepted-no-receipt',
    })
    const goalIssue = makeOpenGoal({goal: 'g', items: [item], markerHash: ''})
    const {octokit} = mockOctokitForGoal(goalIssue, {
      comments: [
        {id: 0, login: 'fro-bot', body: '<!-- fro-bot:cross-repo-result {"correlation_id":"corr-1","nonce":"x"} -->'},
      ],
    })
    await runTrack({
      policy: FRO_BOT_POLICY,
      octokit,
      repo: REPO,
      loadOpenGoalIssues: async () => [goalIssue],
      loadRegistry: async () => [gateEntryFor(TARGET_A)],
      getRunConclusion: async () => undefined,
      now: () => item.epoch ?? 0,
    })

    const latestMarker = selectStateMarker(
      (
        await octokit.rest.issues.listComments({
          owner: REPO.owner,
          repo: REPO.repo,
          issue_number: goalIssue.issueNumber,
        })
      ).data.map(comment => ({author: {login: comment.user?.login ?? ''}, body: comment.body ?? ''})),
      FRO_BOT_POLICY.stateAuthors,
    )
    const updatedItem = latestMarker?.state.items.find(candidate => candidate.id === 'item-1')
    expect(updatedItem?.needsAttentionReason).toBe('unparseable-receipt')
    expect(updatedItem?.noReceiptDiagnostic).toBeUndefined()
  })

  it('edge case (early-receipt): authentic receipt for a not-yet-confirmed item is retained, resolves once confirmed next pass', async () => {
    const RAW = 'raw-nonce-early'
    // Pass 1: item still 'intent' (no epoch yet) — receipt authentic but item unconfirmed.
    const unconfirmedItem: DispatchItem = {
      id: 'item-1',
      target: TARGET_A,
      promptHash: 'h',
      status: 'intent',
      correlationId: 'corr-1',
      nonceHash: hashNonce(RAW),
    }
    const goalIssue1 = makeOpenGoal({goal: 'g', items: [unconfirmedItem], markerHash: ''})
    const {octokit: octokit1} = mockOctokitForGoal(goalIssue1, {
      comments: [makeReceiptComment(makeReceipt({correlationId: 'corr-1', nonce: RAW, status: 'success'}))],
    })
    const result1 = await runTrack({
      policy: FRO_BOT_POLICY,
      octokit: octokit1,
      repo: REPO,
      loadOpenGoalIssues: async () => [goalIssue1],
      loadRegistry: async () => [gateEntryFor(TARGET_A)],
      getRunConclusion: async () => undefined,
      now: () => 1000,
    })
    expect(result1.counts.itemsCompleted).toBe(0)
    expect(result1.counts.goalsClosed).toBe(0)

    // Pass 2: item confirmed (epoch set, status dispatched) — the SAME receipt now resolves it.
    const confirmedItem: DispatchItem = {...unconfirmedItem, status: 'dispatched', epoch: 1000}
    const goalIssue2 = makeOpenGoal({goal: 'g', items: [confirmedItem], markerHash: ''})
    const {octokit: octokit2} = mockOctokitForGoal(goalIssue2, {
      comments: [makeReceiptComment(makeReceipt({correlationId: 'corr-1', nonce: RAW, status: 'success'}))],
    })
    const result2 = await runTrack({
      policy: FRO_BOT_POLICY,
      octokit: octokit2,
      repo: REPO,
      loadOpenGoalIssues: async () => [goalIssue2],
      loadRegistry: async () => [gateEntryFor(TARGET_A)],
      getRunConclusion: async () => undefined,
      now: () => 1000,
    })
    expect(result2.counts.itemsCompleted).toBe(1)
    expect(result2.counts.goalsClosed).toBe(1)
  })

  it('edge case (SLA): no receipt & confirm-age > 24h -> needs-attention/no-receipt; < 24h -> still pending; never-confirmed -> not SLA-aged', async () => {
    const staleItem: DispatchItem = {
      id: 'item-stale',
      target: TARGET_A,
      promptHash: 'h1',
      status: 'dispatched',
      correlationId: 'c-stale',
      epoch: 0,
    }
    const goalStale = makeOpenGoal({goal: 'g1', items: [staleItem], markerHash: ''})
    const {octokit: octokitStale} = mockOctokitForGoal(goalStale)
    const resultStale = await runTrack({
      policy: FRO_BOT_POLICY,
      octokit: octokitStale,
      repo: REPO,
      loadOpenGoalIssues: async () => [goalStale],
      loadRegistry: async () => [gateEntryFor(TARGET_A)],
      getRunConclusion: async () => undefined,
      now: () => RECEIPT_SLA_MS + 1,
    })
    expect(resultStale.counts.itemsNeedsAttention).toBe(1)
    expect(resultStale.counts.goalsClosed).toBe(0)

    const freshItem: DispatchItem = {
      id: 'item-fresh',
      target: TARGET_A,
      promptHash: 'h2',
      status: 'dispatched',
      correlationId: 'c-fresh',
      epoch: 0,
    }
    const goalFresh = makeOpenGoal({goal: 'g2', items: [freshItem], markerHash: ''})
    const {octokit: octokitFresh} = mockOctokitForGoal(goalFresh)
    const resultFresh = await runTrack({
      policy: FRO_BOT_POLICY,
      octokit: octokitFresh,
      repo: REPO,
      loadOpenGoalIssues: async () => [goalFresh],
      loadRegistry: async () => [gateEntryFor(TARGET_A)],
      getRunConclusion: async () => undefined,
      now: () => RECEIPT_SLA_MS - 1,
    })
    expect(resultFresh.counts.itemsNeedsAttention).toBe(0)

    const neverConfirmedItem: DispatchItem = {
      id: 'item-never',
      target: TARGET_A,
      promptHash: 'h3',
      status: 'intent',
      correlationId: 'c-never',
    }
    const goalNever = makeOpenGoal({goal: 'g3', items: [neverConfirmedItem], markerHash: ''})
    const {octokit: octokitNever} = mockOctokitForGoal(goalNever)
    const resultNever = await runTrack({
      policy: FRO_BOT_POLICY,
      octokit: octokitNever,
      repo: REPO,
      loadOpenGoalIssues: async () => [goalNever],
      loadRegistry: async () => [gateEntryFor(TARGET_A)],
      getRunConclusion: async () => undefined,
      now: () => RECEIPT_SLA_MS * 100,
    })
    expect(resultNever.counts.itemsNeedsAttention).toBe(0)
  })

  it('reversible (R10): needs-attention item then a later authentic success resolves to completed, flag cleared', async () => {
    const item: DispatchItem = {
      id: 'item-1',
      target: TARGET_A,
      promptHash: 'h',
      status: 'needs-attention',
      needsAttentionReason: 'no-receipt',
      correlationId: 'corr-1',
      epoch: 0,
      nonceHash: hashNonce('raw-nonce-reversible'),
    }
    const goalIssue = makeOpenGoal({goal: 'g', items: [item], markerHash: ''})
    const {octokit} = mockOctokitForGoal(goalIssue, {
      comments: [
        makeReceiptComment(makeReceipt({correlationId: 'corr-1', nonce: 'raw-nonce-reversible', status: 'success'})),
      ],
    })
    const result = await runTrack({
      policy: FRO_BOT_POLICY,
      octokit,
      repo: REPO,
      loadOpenGoalIssues: async () => [goalIssue],
      loadRegistry: async () => [gateEntryFor(TARGET_A)],
      getRunConclusion: async () => undefined,
      now: () => 0,
    })
    expect(result.counts.itemsCompleted).toBe(1)
    expect(result.counts.goalsClosed).toBe(1)
  })

  it('earliest-wins/replay (integration): authentic failed then later authentic success stays failed; a later replay never flips', async () => {
    const item = makeDispatchedItem()
    const goalIssue = makeOpenGoal({goal: 'g', items: [item], markerHash: ''})
    const {octokit} = mockOctokitForGoal(goalIssue, {
      comments: [
        makeReceiptComment(makeReceipt({correlationId: 'corr-1', nonce: 'raw-nonce-for-item', status: 'failed'})),
        makeReceiptComment(makeReceipt({correlationId: 'corr-1', nonce: 'raw-nonce-for-item', status: 'success'})),
      ],
    })
    const result = await runTrack({
      policy: FRO_BOT_POLICY,
      octokit,
      repo: REPO,
      loadOpenGoalIssues: async () => [goalIssue],
      loadRegistry: async () => [gateEntryFor(TARGET_A)],
      getRunConclusion: async () => undefined,
      now: () => 1_000_000,
    })
    expect(result.counts.itemsFailed).toBe(1)
    expect(result.counts.itemsCompleted).toBe(0)
    expect(result.counts.goalsClosed).toBe(1)
  })

  it('R11: all-terminal goal closes; one needs-attention item keeps it open', async () => {
    const RAW = 'raw-nonce-r11'
    const resolvedItem: DispatchItem = {
      id: 'item-1',
      target: TARGET_A,
      promptHash: 'h1',
      status: 'dispatched',
      correlationId: 'c1',
      epoch: 0,
      nonceHash: hashNonce(RAW),
    }
    const staleItem: DispatchItem = {
      id: 'item-2',
      target: {owner: 'fro-bot', name: 'wiki'},
      promptHash: 'h2',
      status: 'dispatched',
      correlationId: 'c2',
      epoch: 0,
    }
    const goalIssue = makeOpenGoal({goal: 'g', items: [resolvedItem, staleItem], markerHash: ''})
    const {octokit} = mockOctokitForGoal(goalIssue, {
      comments: [makeReceiptComment(makeReceipt({correlationId: 'c1', nonce: RAW, status: 'success'}))],
    })
    const result = await runTrack({
      policy: FRO_BOT_POLICY,
      octokit,
      repo: REPO,
      loadOpenGoalIssues: async () => [goalIssue],
      loadRegistry: async () => [gateEntryFor(TARGET_A), gateEntryFor({owner: 'fro-bot', name: 'wiki'})],
      getRunConclusion: async () => undefined,
      now: () => RECEIPT_SLA_MS + 1,
    })
    expect(result.counts.itemsCompleted).toBe(1)
    expect(result.counts.itemsNeedsAttention).toBe(1)
    expect(result.counts.goalsClosed).toBe(0)
  })
})

describe('counts-only leak check', () => {
  it('runDispatch result contains no repo names or prompt text', async () => {
    const item: DispatchItem = {id: 'item-1', target: TARGET_A, promptHash: 'abcd1234abcd1234', status: 'pending'}
    const state: GoalState = {goal: 'goal-1', items: [item], markerHash: ''}
    const decomposition = '- [ ] fro-bot/agent: super secret prompt text'

    const {octokit, comments} = mockOctokit()
    comments.push({id: 1, body: decomposition, login: 'fro-bot'})
    seedMarkerComment(comments, state)

    const result = await runDispatch({
      policy: FRO_BOT_POLICY,
      octokit,
      event: makeLabeledEvent(),
      repo: REPO,
      approveLabel: 'dispatch-approved',
      loadRegistry: async () => [gateEntryFor(TARGET_A)],
      loadOtherOpenGoalMarkers: async () => [],
      createWorkflowDispatch: async () => undefined,
      nonceSource: () => 'nonce-1',
    })

    const serialized = JSON.stringify(result.counts)
    expect(serialized).not.toContain('agent')
    expect(serialized).not.toContain('secret')
  })
})

// ─── Production collaborator tests ─────────────────────────────────────────────

describe('loadOpenGoalIssues', () => {
  it('enumerates open cross-repo-goal issues and resolves each marker', async () => {
    const state = makeState({goal: 'goal-a'})
    const listForRepo = vi.fn(async () => ({data: [{number: 10}]}))
    const listComments = vi.fn(async () => ({
      data: [{id: 1, body: buildMarkerComment(state), user: {login: 'fro-bot'}}],
    }))
    const {octokit} = mockOctokit({listForRepo})
    const patched = {...octokit, rest: {...octokit.rest, issues: {...octokit.rest.issues, listComments}}}

    const result = await loadOpenGoalIssues(patched, REPO, FRO_BOT_POLICY.stateAuthors)
    expect(listForRepo).toHaveBeenCalledWith(
      expect.objectContaining({owner: REPO.owner, repo: REPO.repo, labels: CROSS_REPO_GOAL_LABEL, state: 'open'}),
    )
    expect(result).toHaveLength(1)
    expect(result[0]?.issueNumber).toBe(10)
    expect(result[0]?.marker.state.goal).toBe('goal-a')
  })

  it('skips issues without a readable bot marker', async () => {
    const listForRepo = vi.fn(async () => ({data: [{number: 11}]}))
    const listComments = vi.fn(async () => ({data: [{id: 1, body: 'no marker here', user: {login: 'fro-bot'}}]}))
    const {octokit} = mockOctokit({listForRepo})
    const patched = {...octokit, rest: {...octokit.rest, issues: {...octokit.rest.issues, listComments}}}
    expect(await loadOpenGoalIssues(patched, REPO, FRO_BOT_POLICY.stateAuthors)).toHaveLength(0)
  })
})

describe('loadOtherOpenGoalMarkers', () => {
  it('excludes the current issue and returns other open goal markers', async () => {
    const stateOther = makeState({goal: 'goal-other'})
    const listForRepo = vi.fn(async () => ({data: [{number: 42}, {number: 99}]}))
    const listComments = vi.fn(async (params: {issue_number: number}) => ({
      data:
        params.issue_number === 99
          ? [{id: 1, body: buildMarkerComment(stateOther), user: {login: 'fro-bot'}}]
          : [{id: 2, body: buildMarkerComment(makeState({goal: 'current'})), user: {login: 'fro-bot'}}],
    }))
    const {octokit} = mockOctokit({listForRepo})
    const patched = {octokit: {...octokit, rest: {...octokit.rest, issues: {...octokit.rest.issues, listComments}}}}

    const result = await loadOtherOpenGoalMarkers(patched.octokit, REPO, 42, FRO_BOT_POLICY)
    expect(result).toHaveLength(1)
    expect(result[0]?.goal).toBe('goal-other')
  })
})

describe('the same-target guard reads another goal as the tracker does, not as its marker last recorded it', () => {
  const NOW = 10 * RECEIPT_SLA_MS
  const NONCE = 'prior-nonce'
  const OLD_EPOCH = NOW - RECEIPT_SLA_MS - 1
  const prior = (changes: Partial<DispatchItem> = {}): DispatchItem => ({
    id: 'old-item',
    target: TARGET_A,
    promptHash: 'h',
    status: 'dispatched',
    correlationId: 'corr-old',
    nonceHash: hashNonce(NONCE),
    epoch: OLD_EPOCH,
    ...changes,
  })
  const receiptFrom = (status: CrossRepoResult['status'], id = 5): MockComment => ({
    id,
    login: 'fro-bot',
    body: buildResultMarker({correlationId: 'corr-old', nonce: NONCE, status, summary: 'x', pr: prUrlFor(TARGET_A)}),
  })
  const goalComments = (item: DispatchItem, ...extra: MockComment[]): MockComment[] => [
    {id: 1, login: 'fro-bot', body: buildMarkerComment({goal: 'old', items: [item], markerHash: ''})},
    ...extra,
  ]

  /** Goal 99 is the old attempt, as its marker last recorded it; goal 42 is the approved revision with one pending item. */
  async function approveRevision(old: MockComment[], now = NOW, policy: DispatchPolicy = FRO_BOT_POLICY) {
    const decomposition = makeDecompositionBody([{...TARGET_A, prompt: 'do the revised thing'}])
    const fresh: DispatchItem = {
      id: 'new-item',
      target: TARGET_A,
      promptHash: extractPromptHash(decomposition, TARGET_A),
      status: 'pending',
    }
    const listForRepo = vi.fn(async () => ({data: [{number: 42}, {number: 99}]}))
    const {octokit, comments} = mockOctokit({listForRepo})
    comments.push({id: 1, body: decomposition, login: 'fro-bot'})
    seedMarkerComment(comments, {goal: 'new', items: [fresh], markerHash: ''})
    const routed = {
      ...octokit,
      rest: {
        ...octokit.rest,
        issues: {
          ...octokit.rest.issues,
          listComments: async (params: {
            owner: string
            repo: string
            issue_number: number
            per_page?: number
            page?: number
          }) =>
            params.issue_number === 99
              ? {data: old.map(c => ({id: c.id, body: c.body, user: {login: c.login}}))}
              : octokit.rest.issues.listComments(params),
        },
      },
    }
    const before = JSON.stringify(old)
    const createWorkflowDispatch = vi.fn(async (_params: unknown) => ({}))
    const result = await runDispatch({
      policy,
      octokit: routed,
      event: makeLabeledEvent(),
      repo: REPO,
      approveLabel: 'dispatch-approved',
      loadRegistry: async () => [gateEntryFor(TARGET_A)],
      loadOtherOpenGoalMarkers: async () => loadOtherOpenGoalMarkers(routed, REPO, 42, policy, () => now),
      createWorkflowDispatch: async params => {
        await createWorkflowDispatch(params)
      },
      nonceSource: () => 'nonce-new',
    })
    // Dispatch never writes another goal's marker: the old goal's comments are exactly what they were.
    expect(JSON.stringify(old)).toBe(before)
    return {result, createWorkflowDispatch}
  }

  it('sends the revision when the old goal marker still says dispatched past its receipt deadline', async () => {
    const {result, createWorkflowDispatch} = await approveRevision(goalComments(prior()))

    expect(result.counts.dispatched).toBe(1)
    expect(result.counts.deferred).toBe(0)
    expect(createWorkflowDispatch).toHaveBeenCalledTimes(1)
  })

  it.each(['declined', 'countered', 'success', 'failed'] as const)(
    'sends the revision when the old goal marker still says dispatched and its authentic %s receipt is there',
    async status => {
      // Within the SLA, so only the receipt can settle it.
      const fresh = prior({epoch: NOW - 1000})
      const {result, createWorkflowDispatch} = await approveRevision(goalComments(fresh, receiptFrom(status)))

      expect(result.counts.dispatched).toBe(1)
      expect(createWorkflowDispatch).toHaveBeenCalledTimes(1)
    },
  )

  it('releases the target for a receipt of a receipt author, not of a login that is only a state author', async () => {
    const policy: DispatchPolicy = {
      ...FRO_BOT_POLICY,
      stateAuthors: new Set(['fro-bot']),
      receiptAuthors: new Set(['worker']),
    }
    const old = (receiptBy: string) =>
      goalComments(prior({epoch: NOW - 1000}), {...receiptFrom('success'), login: receiptBy})

    const byReceiptAuthor = await approveRevision(old('worker'), NOW, policy)
    const byStateAuthor = await approveRevision(old('fro-bot'), NOW, policy)

    expect(byReceiptAuthor.result.counts).toMatchObject({dispatched: 1, deferred: 0})
    expect(byStateAuthor.result.counts).toMatchObject({dispatched: 0, deferred: 1})
    expect(byStateAuthor.createWorkflowDispatch).not.toHaveBeenCalled()
  })

  it('still defers the revision while the old item is genuinely in flight: inside the SLA, no receipt', async () => {
    const {result, createWorkflowDispatch} = await approveRevision(goalComments(prior({epoch: NOW - 1000})))

    expect(result.counts.dispatched).toBe(0)
    expect(result.counts.deferred).toBe(1)
    expect(createWorkflowDispatch).not.toHaveBeenCalled()
  })

  it('still defers it exactly at the deadline, and for a forged receipt', async () => {
    const atDeadline = await approveRevision(goalComments(prior({epoch: NOW - RECEIPT_SLA_MS})))
    const forged: MockComment = {
      id: 5,
      login: 'fro-bot',
      body: buildResultMarker({correlationId: 'corr-old', nonce: 'not-the-nonce', status: 'success', summary: 'x'}),
    }
    const forgedReceipt = await approveRevision(goalComments(prior({epoch: NOW - 1000}), forged))

    expect(atDeadline.createWorkflowDispatch).not.toHaveBeenCalled()
    expect(forgedReceipt.createWorkflowDispatch).not.toHaveBeenCalled()
  })

  it('still defers it for an old item that was never confirmed (no epoch): it is not aged', async () => {
    const {createWorkflowDispatch} = await approveRevision(goalComments(prior({epoch: undefined})))

    expect(createWorkflowDispatch).not.toHaveBeenCalled()
  })

  it('reads each other goal through the comments the marker read already fetched: no read beyond the comments', async () => {
    const listComments = vi.fn(async (params: {issue_number: number}) => ({
      data:
        params.issue_number === 99
          ? [{id: 1, body: buildMarkerComment(makeState({goal: 'o', items: [prior()]})), user: {login: 'fro-bot'}}]
          : [],
    }))
    const listForRepo = vi.fn(async () => ({data: [{number: 42}, {number: 99}]}))
    const {octokit} = mockOctokit({listForRepo})
    const patched = {...octokit, rest: {...octokit.rest, issues: {...octokit.rest.issues, listComments}}}

    const [settled] = await loadOtherOpenGoalMarkers(patched, REPO, 42, FRO_BOT_POLICY, () => NOW)

    expect(settled?.items[0]).toMatchObject({status: 'needs-attention', needsAttentionReason: 'no-receipt'})
    expect(listComments).toHaveBeenCalledTimes(1)
    expect(listForRepo).toHaveBeenCalledTimes(1)
  })
})

describe('parseTargetTokens', () => {
  it('parses a well-formed owner→token JSON map', () => {
    expect(parseTargetTokens('{"fro-bot":"tok-a","marcusrbrown":"tok-b"}')).toEqual({
      'fro-bot': 'tok-a',
      marcusrbrown: 'tok-b',
    })
  })

  it('returns an empty map for missing, empty, or malformed input', () => {
    expect(parseTargetTokens(undefined)).toEqual({})
    expect(parseTargetTokens('')).toEqual({})
    expect(parseTargetTokens('not json')).toEqual({})
    expect(parseTargetTokens('[]')).toEqual({})
    expect(parseTargetTokens('null')).toEqual({})
  })

  it('drops non-string or empty-string token values', () => {
    expect(parseTargetTokens('{"fro-bot":"","marcusrbrown":42,"good":"tok"}')).toEqual({good: 'tok'})
  })

  it('drops a blank token value, and stores any other value as given', () => {
    expect(parseTargetTokens(String.raw`{"owner":" ","other":"\n\t "}`)).toStrictEqual({})
    expect(parseTargetTokens('{"owner":" tok "}')).toStrictEqual({owner: ' tok '})
  })

  it('returns an empty map when every owner mint failed (both tokens empty)', () => {
    // Mirrors the workflow's inline JSON when both per-owner mint steps
    // continue-on-error past a failure (App not installed on either owner).
    expect(parseTargetTokens('{"fro-bot":"","marcusrbrown":""}')).toEqual({})
  })
})

describe('createTargetClientResolver — fail-closed owner routing', () => {
  it('throws for an owner with no minted client', () => {
    const {octokit} = mockOctokit()
    const resolver = createTargetClientResolver(new Map([['fro-bot', octokit]]))
    expect(resolver.hasTargetToken('fro-bot')).toBe(true)
    expect(resolver.hasTargetToken('marcusrbrown')).toBe(false)
    expect(() => resolver.targetClientFor('marcusrbrown')).toThrow(/no dispatch token minted/)
  })
})

describe('owner-aware dispatch/track routing — fro-bot and marcusrbrown are separate App installations', () => {
  it('routes a marcusrbrown target createWorkflowDispatch through the marcusrbrown client, not the control-plane client', async () => {
    const originalEnv = {...process.env}
    const {writeFile, mkdtemp} = await import('node:fs/promises')
    const {tmpdir} = await import('node:os')
    const path = await import('node:path')
    const dir = await mkdtemp(path.join(tmpdir(), 'cross-repo-dispatch-owner-'))
    const eventPath = path.join(dir, 'event.json')
    await writeFile(eventPath, JSON.stringify(makeLabeledEvent()))

    process.env.GITHUB_TOKEN = 'test-token'
    process.env.GITHUB_REPOSITORY = 'fro-bot/.github'
    Object.assign(process.env, CLI_ENV)
    process.env.GITHUB_EVENT_PATH = eventPath
    process.env.CROSS_REPO_DISPATCH_RESULT_PATH = ''
    try {
      const decomposition = makeDecompositionBody([
        {owner: 'marcusrbrown', name: 'sparkle', prompt: 'do the marcusrbrown thing'},
      ])
      const {octokit: controlPlaneOctokit} = mockOctokit({
        comments: [{id: 1, body: decomposition, login: 'fro-bot'}],
      })

      const controlPlaneDispatch = vi.fn(async (_params: unknown) => ({}))
      const marcusrbrownDispatch = vi.fn(async (_params: unknown) => ({}))

      const controlPlane: DispatchOctokitClient = {
        ...controlPlaneOctokit,
        rest: {
          ...controlPlaneOctokit.rest,
          actions: {...controlPlaneOctokit.rest.actions, createWorkflowDispatch: controlPlaneDispatch},
        },
      }
      const marcusrbrownClient: CrossRepoDispatchOctokitClient = {
        ...controlPlaneOctokit,
        rest: {
          ...controlPlaneOctokit.rest,
          actions: {...controlPlaneOctokit.rest.actions, createWorkflowDispatch: marcusrbrownDispatch},
        },
      }

      await runDispatchCli(
        async () => controlPlane,
        async () =>
          createTargetClientResolver(
            new Map([
              ['fro-bot', controlPlane],
              ['marcusrbrown', marcusrbrownClient],
            ]),
          ),
      )

      expect(marcusrbrownDispatch).toHaveBeenCalledOnce()
      expect(marcusrbrownDispatch).toHaveBeenCalledWith(
        expect.objectContaining({owner: 'marcusrbrown', repo: 'sparkle'}),
      )
      expect(controlPlaneDispatch).not.toHaveBeenCalled()
    } finally {
      process.env = originalEnv
    }
  })

  it("dispatches a mixed goal (fro-bot + marcusrbrown targets) via each target owner's own client", async () => {
    const originalEnv = {...process.env}
    const {writeFile, mkdtemp} = await import('node:fs/promises')
    const {tmpdir} = await import('node:os')
    const path = await import('node:path')
    const dir = await mkdtemp(path.join(tmpdir(), 'cross-repo-dispatch-mixed-'))
    const eventPath = path.join(dir, 'event.json')
    await writeFile(eventPath, JSON.stringify(makeLabeledEvent()))

    process.env.GITHUB_TOKEN = 'test-token'
    process.env.GITHUB_REPOSITORY = 'fro-bot/.github'
    Object.assign(process.env, CLI_ENV)
    process.env.GITHUB_EVENT_PATH = eventPath
    process.env.CROSS_REPO_DISPATCH_RESULT_PATH = ''
    try {
      const decomposition = makeDecompositionBody([
        {owner: TARGET_A.owner, name: TARGET_A.name, prompt: 'do the fro-bot thing'},
        {owner: TARGET_MARCUSRBROWN.owner, name: TARGET_MARCUSRBROWN.name, prompt: 'do the marcusrbrown thing'},
      ])
      const {octokit: controlPlaneOctokit} = mockOctokit({
        comments: [{id: 1, body: decomposition, login: 'fro-bot'}],
      })

      const froBotDispatch = vi.fn(async (_params: unknown) => ({}))
      const marcusrbrownDispatch = vi.fn(async (_params: unknown) => ({}))

      const froBotClient: DispatchOctokitClient = {
        ...controlPlaneOctokit,
        rest: {
          ...controlPlaneOctokit.rest,
          actions: {...controlPlaneOctokit.rest.actions, createWorkflowDispatch: froBotDispatch},
        },
      }
      const marcusrbrownClient: CrossRepoDispatchOctokitClient = {
        ...controlPlaneOctokit,
        rest: {
          ...controlPlaneOctokit.rest,
          actions: {...controlPlaneOctokit.rest.actions, createWorkflowDispatch: marcusrbrownDispatch},
        },
      }

      await runDispatchCli(
        async () => froBotClient,
        async () =>
          createTargetClientResolver(
            new Map([
              ['fro-bot', froBotClient],
              ['marcusrbrown', marcusrbrownClient],
            ]),
          ),
      )

      expect(froBotDispatch).toHaveBeenCalledOnce()
      expect(froBotDispatch).toHaveBeenCalledWith(expect.objectContaining({owner: TARGET_A.owner, repo: TARGET_A.name}))
      expect(marcusrbrownDispatch).toHaveBeenCalledOnce()
      expect(marcusrbrownDispatch).toHaveBeenCalledWith(
        expect.objectContaining({owner: TARGET_MARCUSRBROWN.owner, repo: TARGET_MARCUSRBROWN.name}),
      )
    } finally {
      process.env = originalEnv
    }
  })

  it('an eligible target owner with no minted token is blocked; other targets in the same goal still dispatch', async () => {
    const item: DispatchItem = {
      id: 'item-1',
      target: TARGET_A,
      promptHash: 'abcd1234abcd1234',
      status: 'pending',
    }
    const missingTokenItem: DispatchItem = {
      id: 'item-2',
      target: TARGET_MARCUSRBROWN,
      promptHash: 'ffff5678ffff5678',
      status: 'pending',
    }
    const decomposition = makeDecompositionBody([
      {owner: TARGET_A.owner, name: TARGET_A.name, prompt: 'do the fro-bot thing'},
      {owner: TARGET_MARCUSRBROWN.owner, name: TARGET_MARCUSRBROWN.name, prompt: 'do the marcusrbrown thing'},
    ])
    const state: GoalState = {
      goal: 'goal-mixed',
      items: [
        {...item, promptHash: extractPromptHash(decomposition, TARGET_A)},
        {...missingTokenItem, promptHash: extractPromptHash(decomposition, TARGET_MARCUSRBROWN)},
      ],
      markerHash: '',
    }
    const {octokit, comments} = mockOctokit()
    comments.push({id: 1, body: decomposition, login: 'fro-bot'})
    seedMarkerComment(comments, state)

    const createWorkflowDispatch = vi.fn(async (_params: unknown) => ({}))

    const result = await runDispatch({
      policy: FRO_BOT_POLICY,
      octokit,
      event: makeLabeledEvent(),
      repo: REPO,
      approveLabel: 'dispatch-approved',
      loadRegistry: async () => [gateEntryFor(TARGET_A), gateEntryFor(TARGET_MARCUSRBROWN)],
      loadOtherOpenGoalMarkers: async () => [],
      createWorkflowDispatch: async params => {
        await createWorkflowDispatch(params)
      },
      nonceSource: () => 'nonce-owner-gap',
      // Only fro-bot has a minted token — marcusrbrown is eligible per the
      // registry gate but ops forgot to mint its dispatch token.
      hasTargetToken: owner => owner === 'fro-bot',
    })

    expect(createWorkflowDispatch).toHaveBeenCalledOnce()
    expect(createWorkflowDispatch).toHaveBeenCalledWith(expect.objectContaining({owner: 'fro-bot', repo: 'agent'}))
    expect(result.counts.dispatched).toBe(1)

    const finalMarker = selectStateMarker(
      comments.map(c => ({author: {login: c.login}, body: c.body})),
      FRO_BOT_POLICY.stateAuthors,
    )
    const marcusrbrownItem = finalMarker?.state.items.find(candidate => candidate.id === 'item-2')
    expect(marcusrbrownItem?.status).toBe('blocked')
  })

  it('all eligible targets blocked when the token map is empty (both owner mints failed); no crash, no dispatches', async () => {
    const decomposition = makeDecompositionBody([
      {owner: TARGET_A.owner, name: TARGET_A.name, prompt: 'do the fro-bot thing'},
      {owner: TARGET_MARCUSRBROWN.owner, name: TARGET_MARCUSRBROWN.name, prompt: 'do the marcusrbrown thing'},
    ])
    const state: GoalState = {
      goal: 'goal-all-blocked',
      items: [
        {id: 'item-1', target: TARGET_A, promptHash: extractPromptHash(decomposition, TARGET_A), status: 'pending'},
        {
          id: 'item-2',
          target: TARGET_MARCUSRBROWN,
          promptHash: extractPromptHash(decomposition, TARGET_MARCUSRBROWN),
          status: 'pending',
        },
      ],
      markerHash: '',
    }

    const {octokit, comments} = mockOctokit()
    comments.push({id: 1, body: decomposition, login: 'fro-bot'})
    seedMarkerComment(comments, state)

    const createWorkflowDispatch = vi.fn(async (_params: unknown) => ({}))

    const result = await runDispatch({
      policy: FRO_BOT_POLICY,
      octokit,
      event: makeLabeledEvent(),
      repo: REPO,
      approveLabel: 'dispatch-approved',
      loadRegistry: async () => [gateEntryFor(TARGET_A), gateEntryFor(TARGET_MARCUSRBROWN)],
      loadOtherOpenGoalMarkers: async () => [],
      createWorkflowDispatch: async params => {
        await createWorkflowDispatch(params)
      },
      nonceSource: () => 'nonce-all-blocked',
      // Simulates parseTargetTokens('{"fro-bot":"","marcusrbrown":""}') → {}
      // → every owner lookup misses → every eligible item blocked.
      hasTargetToken: () => false,
    })

    expect(createWorkflowDispatch).not.toHaveBeenCalled()
    expect(result.counts.dispatched).toBe(0)
    expect(result.counts.blocked).toBe(2)
  })

  it('track: getWorkflowRun (diagnostic read of the recorded run) for a marcusrbrown target goes through the marcusrbrown client', async () => {
    const item: DispatchItem = {
      id: 'item-1',
      target: TARGET_MARCUSRBROWN,
      promptHash: 'abcd1234abcd1234',
      status: 'dispatched',
      correlationId: 'corr-track-owner-1',
      runId: 5501,
      // Past SLA with no receipt so the diagnostic read of the recorded run actually fires.
      // It is never consulted for a non-needs-attention item.
      epoch: 0,
    }
    const goalIssue: OpenGoalIssue = {
      issueNumber: 77,
      marker: serializeMarker({goal: 'goal-track', items: [item], markerHash: ''}),
    }

    const {octokit: controlPlaneOctokit} = mockOctokit()
    const listForRepo = vi.fn(async () => ({data: [{number: 77}]}))
    const controlPlaneListComments = vi.fn(async () => ({
      data: [
        {
          id: 1,
          body: buildMarkerComment({...goalIssue.marker.state, markerHash: goalIssue.marker.hash}),
          user: {login: 'fro-bot'},
        },
      ],
    }))
    const controlPlane: CrossRepoDispatchOctokitClient = {
      ...controlPlaneOctokit,
      rest: {
        ...controlPlaneOctokit.rest,
        issues: {...controlPlaneOctokit.rest.issues, listForRepo, listComments: controlPlaneListComments},
      },
    }

    const froBotGetWorkflowRun = vi.fn(async () => ({data: {status: 'completed', conclusion: 'success'}}))
    const froBotClient: CrossRepoDispatchOctokitClient = {
      ...controlPlaneOctokit,
      rest: {
        ...controlPlaneOctokit.rest,
        actions: {...controlPlaneOctokit.rest.actions, getWorkflowRun: froBotGetWorkflowRun},
      },
    }
    const marcusrbrownGetWorkflowRun = vi.fn(async () => ({data: {status: 'completed', conclusion: 'success'}}))
    const marcusrbrownClient: CrossRepoDispatchOctokitClient = {
      ...controlPlaneOctokit,
      rest: {
        ...controlPlaneOctokit.rest,
        actions: {
          ...controlPlaneOctokit.rest.actions,
          getWorkflowRun: marcusrbrownGetWorkflowRun,
        },
      },
    }

    const originalEnv = {...process.env}
    process.env.GITHUB_TOKEN = 'test-token'
    process.env.GITHUB_REPOSITORY = 'fro-bot/.github'
    Object.assign(process.env, CLI_ENV)
    process.env.CROSS_REPO_DISPATCH_RESULT_PATH = ''
    try {
      await runTrackCli(
        async () => controlPlane,
        async () =>
          createTargetClientResolver(
            new Map([
              ['fro-bot', froBotClient],
              ['marcusrbrown', marcusrbrownClient],
            ]),
          ),
      )
    } finally {
      process.env = originalEnv
    }

    expect(marcusrbrownGetWorkflowRun).toHaveBeenCalledWith({
      owner: TARGET_MARCUSRBROWN.owner,
      repo: TARGET_MARCUSRBROWN.name,
      run_id: 5501,
    })
    expect(froBotGetWorkflowRun).not.toHaveBeenCalled()
  })
})

describe('CLI wiring — real collaborators, not stubs', () => {
  it('runTrackCli invokes octokit issue enumeration (wired loadOpenGoalIssues)', async () => {
    const originalEnv = {...process.env}
    process.env.GITHUB_TOKEN = 'test-token'
    process.env.GITHUB_REPOSITORY = 'fro-bot/.github'
    Object.assign(process.env, CLI_ENV)
    process.env.CROSS_REPO_DISPATCH_RESULT_PATH = ''
    try {
      const listForRepo = vi.fn(async () => ({data: []}))
      const {octokit} = mockOctokit({listForRepo})
      await runTrackCli(async () => octokit, singleOwnerResolver(octokit))
      expect(listForRepo).toHaveBeenCalled()
    } finally {
      process.env = originalEnv
    }
  })

  it('runDispatchCli leaves an intent item alone: no run is read and nothing is dispatched', async () => {
    const originalEnv = {...process.env}
    const {writeFile, mkdtemp} = await import('node:fs/promises')
    const {tmpdir} = await import('node:os')
    const path = await import('node:path')
    const dir = await mkdtemp(path.join(tmpdir(), 'cross-repo-dispatch-'))
    const eventPath = path.join(dir, 'event.json')
    await writeFile(
      eventPath,
      JSON.stringify({
        label: {name: 'dispatch-approved'},
        sender: {login: FRO_BOT_POLICY.approver},
        issue: {number: 42},
      }),
    )

    process.env.GITHUB_TOKEN = 'test-token'
    process.env.GITHUB_REPOSITORY = 'fro-bot/.github'
    Object.assign(process.env, CLI_ENV)
    process.env.GITHUB_EVENT_PATH = eventPath
    process.env.CROSS_REPO_DISPATCH_RESULT_PATH = ''
    try {
      const item: DispatchItem = {
        id: 'item-1',
        target: TARGET_A,
        promptHash: 'abcd1234abcd1234',
        status: 'intent',
        correlationId: 'corr-resume-1',
        nonceHash: 'nonce-hash-1',
      }
      const state: GoalState = {
        goal: 'goal-1',
        items: [item],
        approvalFingerprint: computeApprovalFingerprint([item]),
        markerHash: '',
      }
      const decomposition = '- [ ] fro-bot/agent: do the thing'
      const {octokit, comments} = mockOctokit()
      comments.push({id: 1, body: decomposition, login: 'fro-bot'})
      seedMarkerComment(comments, state)

      const getWorkflowRun = vi.fn(async () => ({data: {status: null, conclusion: null}}))
      const createWorkflowDispatch = vi.fn(async () => ({}))
      const patched = {
        ...octokit,
        rest: {...octokit.rest, actions: {...octokit.rest.actions, getWorkflowRun, createWorkflowDispatch}},
      }

      await runDispatchCli(async () => patched, singleOwnerResolver(patched))
      expect(getWorkflowRun).not.toHaveBeenCalled()
      expect(createWorkflowDispatch).not.toHaveBeenCalled()
    } finally {
      process.env = originalEnv
    }
  })
})

describe('golden path — real production composition (runDispatchCli then runTrackCli)', () => {
  // Captured shape of a real planner comment: prose intro, a checklist, prose
  // footer, and a `<details><summary>Run Summary</summary></details>` block.
  // This is the exact structure that broke the strict line-by-line parser —
  // this test drives the REAL production wiring (runDispatchCli/runTrackCli),
  // not runDispatch with hand-picked collaborators, so a prompt/parser
  // contract mismatch here can't hide behind a unit-tested island again.
  const PLANNER_COMMENT = [
    'This is a clean cross-repo goal: confirm each target README opens with an H1 ... (prose intro paragraph)',
    '',
    'Both targets resolve to valid owner-repo entries ... (second prose paragraph)',
    '',
    'Proposed per-repo work items:',
    '',
    '- [ ] marcusrbrown/sparkle: Read README.md at the repo root. If the first non-blank line is already a top-level # H1, make no change. If no H1 is present, insert a minimal one (# sparkle) as the first line. Open a PR titled docs: ensure README H1 heading; do not touch other content.',
    '- [ ] marcusrbrown/renovate-config: Read README.md at the repo root. If absent, insert # renovate-config as the first line. Open a PR titled docs: ensure README H1 heading; do not touch other content.',
    '',
    'This is a proposal only—no dispatch happened and this run has no dispatch capability.',
    '',
    '---',
    '',
    '<!-- fro-bot-agent -->',
    '<details>',
    '<summary>Run Summary</summary>',
    '',
    '| Field | Value |',
    '|-------|-------|',
    '| Event | issues |',
    '| Repository | fro-bot/.github |',
    '| Run ID | 0000000000 |',
    '| Cache | hit |',
    '',
    '</details>',
  ].join('\n')

  const GOLDEN_TARGETS: DispatchTarget[] = [
    {owner: 'marcusrbrown', name: 'sparkle'},
    {owner: 'marcusrbrown', name: 'renovate-config'},
  ]

  it('parses the real planner comment shape, seeds+gates+dispatches both items, then closes the issue on success', async () => {
    const originalEnv = {...process.env}
    const {writeFile, mkdtemp} = await import('node:fs/promises')
    const {tmpdir} = await import('node:os')
    const path = await import('node:path')
    const dir = await mkdtemp(path.join(tmpdir(), 'cross-repo-dispatch-golden-'))
    const eventPath = path.join(dir, 'event.json')
    await writeFile(
      eventPath,
      JSON.stringify({
        label: {name: 'dispatch-approved'},
        sender: {login: FRO_BOT_POLICY.approver},
        issue: {number: 42},
      }),
    )

    process.env.GITHUB_TOKEN = 'test-token'
    process.env.GITHUB_REPOSITORY = 'fro-bot/.github'
    Object.assign(process.env, CLI_ENV)
    process.env.GITHUB_EVENT_PATH = eventPath
    process.env.CROSS_REPO_DISPATCH_RESULT_PATH = ''

    try {
      // ─── Phase 1: runDispatchCli against a fake octokit factory ──────────
      const {octokit, comments} = mockOctokit()
      comments.push({id: 1, body: PLANNER_COMMENT, login: 'fro-bot'})

      const createComment = vi.fn(async (params: {owner: string; repo: string; issue_number: number; body: string}) => {
        const comment = {id: comments.length + 1, body: params.body, login: 'fro-bot'}
        comments.push(comment)
        return {data: {id: comment.id}}
      })
      const updateComment = vi.fn(async (params: {comment_id: number; body: string}) => {
        const existing = comments.find(c => c.id === params.comment_id)
        if (existing !== undefined) existing.body = params.body
        return {}
      })
      const createWorkflowDispatch = vi.fn(async (_params: unknown) => ({}))
      const listForRepo = vi.fn(async () => ({data: [{number: 42}]}))

      const dispatchOctokit = {
        ...octokit,
        rest: {
          ...octokit.rest,
          issues: {...octokit.rest.issues, createComment, updateComment, listForRepo},
          actions: {...octokit.rest.actions, createWorkflowDispatch},
        },
      }

      await runDispatchCli(async () => dispatchOctokit, singleOwnerResolver(dispatchOctokit))

      expect(createComment).toHaveBeenCalledOnce()
      const seededBody = createComment.mock.calls[0]?.[0]?.body as string
      expect(seededBody.startsWith(`<!-- ${MARKER_PREFIX}`)).toBe(true)

      expect(createWorkflowDispatch).toHaveBeenCalledTimes(2)
      for (const target of GOLDEN_TARGETS) {
        const call = createWorkflowDispatch.mock.calls.find(
          c =>
            (c[0] as {owner: string; repo: string}).owner === target.owner &&
            (c[0] as {repo: string}).repo === target.name,
        )
        expect(call).toBeDefined()
      }
      const sparkleCall = createWorkflowDispatch.mock.calls.find(
        c => (c[0] as {repo: string}).repo === 'sparkle',
      )?.[0] as {inputs: {prompt: string}} | undefined
      expect(sparkleCall?.inputs.prompt).toContain('insert a minimal one (# sparkle)')

      const renovateCall = createWorkflowDispatch.mock.calls.find(
        c => (c[0] as {repo: string}).repo === 'renovate-config',
      )?.[0] as {inputs: {prompt: string}} | undefined
      expect(renovateCall?.inputs.prompt).toContain('insert # renovate-config')

      // dispatch result is what runDispatchCli wrote via writeResult (stdout);
      // re-derive counts from the marker state left on the issue instead.
      const finalMarker = selectStateMarker(
        comments.map(c => ({author: {login: c.login}, body: c.body})),
        FRO_BOT_POLICY.stateAuthors,
      )
      expect(finalMarker).not.toBeNull()
      const dispatchedItems = finalMarker?.state.items.filter(item => item.status === 'dispatched') ?? []
      expect(dispatchedItems).toHaveLength(2)

      // ─── Phase 2: runTrackCli against the seeded+dispatched marker ───────
      // The receipt is the SOLE completion oracle — run-lookup no
      // longer resolves terminal state. Simulate each worker posting an
      // authentic receipt (extracting the correlation id + raw nonce that
      // were embedded in its dispatch prompt, exactly as a real worker would
      // read them) instead of relying on the (now diagnostic-only) run/PR path.
      for (const target of GOLDEN_TARGETS) {
        const call = createWorkflowDispatch.mock.calls.find(c => (c[0] as {repo: string}).repo === target.name)?.[0] as
          {inputs: {prompt: string}} | undefined
        const prompt = call?.inputs.prompt ?? ''
        const correlationId = /correlation_id: (\S+)/.exec(prompt)?.[1]
        const nonce = /^nonce: (\S+)$/m.exec(prompt)?.[1]
        expect(correlationId).toBeDefined()
        expect(nonce).toBeDefined()
        comments.push({
          id: comments.length + 1,
          login: 'fro-bot',
          body: buildResultMarker({
            correlationId: correlationId as string,
            nonce: nonce as string,
            status: 'success',
            summary: `Confirmed README H1 for ${target.name}.`,
            pr: prUrlFor(target),
          }),
        })
      }

      // Diagnostic run-lookup collaborator: still wired (R8 keeps `actions:
      // read`), but never consulted here since every item resolves from its
      // receipt before it can ever become `needs-attention`/`no-receipt`.
      const getWorkflowRun = vi.fn(async () => ({data: {status: null, conclusion: null}}))
      const update = vi.fn(async (_params: unknown) => ({data: {}}))

      const trackListForRepo = vi.fn(async () => ({data: [{number: 42}]}))
      const trackOctokit = {
        ...octokit,
        rest: {
          ...octokit.rest,
          issues: {...octokit.rest.issues, listForRepo: trackListForRepo, update},
          actions: {...octokit.rest.actions, getWorkflowRun},
        },
      }

      await runTrackCli(async () => trackOctokit, singleOwnerResolver(trackOctokit))
      expect(getWorkflowRun).not.toHaveBeenCalled()

      expect(update).toHaveBeenCalledWith(expect.objectContaining({issue_number: 42, state: 'closed'}))

      const closedMarker = selectStateMarker(
        comments.map(c => ({author: {login: c.login}, body: c.body})),
        FRO_BOT_POLICY.stateAuthors,
      )
      // A no-op receipt closes its item too, same as success (R7).
      expect(closedMarker?.state.items.find(item => item.target.name === 'sparkle')?.status).toBe('completed')
      expect(closedMarker?.state.items.find(item => item.target.name === 'renovate-config')?.status).toBe('completed')
    } finally {
      process.env = originalEnv
    }
  })

  it('hostile: a cross-item forgery receipt (correct correlation id, wrong/guessed nonce) never resolves the item — real receipt still can', async () => {
    // This is the standing anti-recurrence contract for R6/R6c: an attacker
    // who reads the PUBLIC marker only ever learns `nonceHash`, never the raw
    // nonce, so a forged receipt can only ever GUESS at the raw nonce. This
    // test drives the real dispatch->track composition and proves the guess
    // never moves state, then proves the genuine receipt (extracted from the
    // dispatch prompt exactly as a real worker would read it) still resolves
    // the item afterward — forgery attempts don't poison the item permanently.
    const originalEnv = {...process.env}
    const {writeFile, mkdtemp} = await import('node:fs/promises')
    const {tmpdir} = await import('node:os')
    const path = await import('node:path')
    const dir = await mkdtemp(path.join(tmpdir(), 'cross-repo-dispatch-golden-hostile-'))
    const eventPath = path.join(dir, 'event.json')
    await writeFile(
      eventPath,
      JSON.stringify({
        label: {name: 'dispatch-approved'},
        sender: {login: FRO_BOT_POLICY.approver},
        issue: {number: 42},
      }),
    )

    process.env.GITHUB_TOKEN = 'test-token'
    process.env.GITHUB_REPOSITORY = 'fro-bot/.github'
    Object.assign(process.env, CLI_ENV)
    process.env.GITHUB_EVENT_PATH = eventPath
    process.env.CROSS_REPO_DISPATCH_RESULT_PATH = ''

    try {
      const {octokit, comments} = mockOctokit()
      comments.push({id: 1, body: PLANNER_COMMENT, login: 'fro-bot'})

      const createComment = vi.fn(async (params: {owner: string; repo: string; issue_number: number; body: string}) => {
        const comment = {id: comments.length + 1, body: params.body, login: 'fro-bot'}
        comments.push(comment)
        return {data: {id: comment.id}}
      })
      const updateComment = vi.fn(async (params: {comment_id: number; body: string}) => {
        const existing = comments.find(c => c.id === params.comment_id)
        if (existing !== undefined) existing.body = params.body
        return {}
      })
      const createWorkflowDispatch = vi.fn(async (_params: unknown) => ({}))
      const listForRepo = vi.fn(async () => ({data: [{number: 42}]}))

      const dispatchOctokit = {
        ...octokit,
        rest: {
          ...octokit.rest,
          issues: {...octokit.rest.issues, createComment, updateComment, listForRepo},
          actions: {...octokit.rest.actions, createWorkflowDispatch},
        },
      }

      await runDispatchCli(async () => dispatchOctokit, singleOwnerResolver(dispatchOctokit))
      expect(createWorkflowDispatch).toHaveBeenCalledTimes(2)

      const correlationIdFor = (repoName: string): string => {
        const call = createWorkflowDispatch.mock.calls.find(c => (c[0] as {repo: string}).repo === repoName)?.[0] as
          {inputs: {prompt: string}} | undefined
        const prompt = call?.inputs.prompt ?? ''
        const correlationId = /correlation_id: (\S+)/.exec(prompt)?.[1]
        expect(correlationId).toBeDefined()
        return correlationId as string
      }

      // ─── Phase 2a: post ONLY forged receipts (correct correlation id, a
      // guessed/wrong raw nonce — the only thing a forger reading the public
      // marker could ever attempt, since the marker stores nonceHash, not the
      // raw nonce). Neither item may resolve.
      for (const target of GOLDEN_TARGETS) {
        comments.push({
          id: comments.length + 1,
          login: 'fro-bot',
          body: buildResultMarker({
            correlationId: correlationIdFor(target.name),
            nonce: 'forged-guessed-nonce-does-not-hash',
            status: 'success',
            summary: 'Forged: I read the marker and guessed at a nonce.',
          }),
        })
      }

      const getWorkflowRunHostile = vi.fn(async () => ({data: {status: null, conclusion: null}}))
      const updateHostile = vi.fn(async (_params: unknown) => ({data: {}}))
      const trackListForRepoHostile = vi.fn(async () => ({data: [{number: 42}]}))
      const trackOctokitHostile = {
        ...octokit,
        rest: {
          ...octokit.rest,
          issues: {...octokit.rest.issues, listForRepo: trackListForRepoHostile, update: updateHostile},
          actions: {...octokit.rest.actions, getWorkflowRun: getWorkflowRunHostile},
        },
      }
      await runTrackCli(async () => trackOctokitHostile, singleOwnerResolver(trackOctokitHostile))

      expect(updateHostile).not.toHaveBeenCalledWith(expect.objectContaining({state: 'closed'}))
      const markerAfterForgery = selectStateMarker(
        comments.map(c => ({author: {login: c.login}, body: c.body})),
        FRO_BOT_POLICY.stateAuthors,
      )
      expect(markerAfterForgery?.state.items.every(item => item.status !== 'completed')).toBe(true)
      expect(markerAfterForgery?.state.items.every(item => item.status !== 'failed')).toBe(true)

      // ─── Phase 2b: the REAL workers post their genuine receipts (correct
      // raw nonce extracted from their own dispatch prompt). The earlier
      // forgery attempts must not have poisoned the item — it resolves now.
      for (const target of GOLDEN_TARGETS) {
        const call = createWorkflowDispatch.mock.calls.find(c => (c[0] as {repo: string}).repo === target.name)?.[0] as
          {inputs: {prompt: string}} | undefined
        const prompt = call?.inputs.prompt ?? ''
        const correlationId = /correlation_id: (\S+)/.exec(prompt)?.[1]
        const nonce = /^nonce: (\S+)$/m.exec(prompt)?.[1]
        comments.push({
          id: comments.length + 1,
          login: 'fro-bot',
          body: buildResultMarker({
            correlationId: correlationId as string,
            nonce: nonce as string,
            status: 'success',
            summary: `Confirmed README H1 for ${target.name}.`,
            pr: prUrlFor(target),
          }),
        })
      }

      const getWorkflowRunReal = vi.fn(async () => ({data: {status: null, conclusion: null}}))
      const updateReal = vi.fn(async (_params: unknown) => ({data: {}}))
      const trackListForRepoReal = vi.fn(async () => ({data: [{number: 42}]}))
      const trackOctokitReal = {
        ...octokit,
        rest: {
          ...octokit.rest,
          issues: {...octokit.rest.issues, listForRepo: trackListForRepoReal, update: updateReal},
          actions: {...octokit.rest.actions, getWorkflowRun: getWorkflowRunReal},
        },
      }
      await runTrackCli(async () => trackOctokitReal, singleOwnerResolver(trackOctokitReal))

      expect(updateReal).toHaveBeenCalledWith(expect.objectContaining({issue_number: 42, state: 'closed'}))
      const finalMarker = selectStateMarker(
        comments.map(c => ({author: {login: c.login}, body: c.body})),
        FRO_BOT_POLICY.stateAuthors,
      )
      expect(finalMarker?.state.items.every(item => item.status === 'completed')).toBe(true)
    } finally {
      process.env = originalEnv
    }
  })

  it('early-receipt: a genuine receipt posted before the item is confirmed is retained, then resolves once confirmed (real runTrackCli composition)', async () => {
    const originalEnv = {...process.env}
    process.env.GITHUB_TOKEN = 'test-token'
    process.env.GITHUB_REPOSITORY = 'fro-bot/.github'
    Object.assign(process.env, CLI_ENV)
    process.env.CROSS_REPO_DISPATCH_RESULT_PATH = ''
    try {
      const RAW = 'raw-nonce-early-golden'
      const target = GOLDEN_TARGETS[0] as DispatchTarget

      // Pass 1: item is still 'intent' — confirmedAt (`epoch`) has not landed
      // yet, but `correlationId`/`nonceHash` were already persisted at the
      // preceding intent write (mirroring the real two-phase dispatch). A
      // fast worker's genuine receipt arrives before confirm.
      const unconfirmedItem: DispatchItem = {
        id: 'item-1',
        target,
        promptHash: 'h',
        status: 'intent',
        correlationId: 'corr-early-golden',
        nonceHash: hashNonce(RAW),
      }
      const goalUnconfirmed = makeOpenGoal({goal: 'g-early', items: [unconfirmedItem], markerHash: ''})
      const {octokit: octokit1, comments: comments1} = mockOctokitForGoal(goalUnconfirmed, {
        comments: [
          makeReceiptComment(
            makeReceipt({correlationId: 'corr-early-golden', nonce: RAW, status: 'success', pr: prUrlFor(target)}),
          ),
        ],
        listForRepo: vi.fn(async () => ({data: [{number: goalUnconfirmed.issueNumber}]})),
      })
      await runTrackCli(async () => octokit1, singleOwnerResolver(octokit1))

      const markerAfterPass1 = selectStateMarker(
        comments1.map(c => ({author: {login: c.login}, body: c.body})),
        FRO_BOT_POLICY.stateAuthors,
      )
      expect(markerAfterPass1?.state.items.find(candidate => candidate.id === 'item-1')?.status).toBe('intent')

      // Pass 2: confirm has now landed (status 'dispatched', epoch set). The
      // SAME genuine receipt — never dropped — resolves the item this pass.
      const confirmedItem: DispatchItem = {...unconfirmedItem, status: 'dispatched', epoch: 0}
      const goalConfirmed = makeOpenGoal({goal: 'g-early', items: [confirmedItem], markerHash: ''})
      const {octokit: octokit2, comments: comments2} = mockOctokitForGoal(goalConfirmed, {
        comments: [
          makeReceiptComment(
            makeReceipt({correlationId: 'corr-early-golden', nonce: RAW, status: 'success', pr: prUrlFor(target)}),
          ),
        ],
        listForRepo: vi.fn(async () => ({data: [{number: goalConfirmed.issueNumber}]})),
      })
      await runTrackCli(async () => octokit2, singleOwnerResolver(octokit2))

      const markerAfterPass2 = selectStateMarker(
        comments2.map(c => ({author: {login: c.login}, body: c.body})),
        FRO_BOT_POLICY.stateAuthors,
      )
      expect(markerAfterPass2?.state.items.find(candidate => candidate.id === 'item-1')?.status).toBe('completed')
    } finally {
      process.env = originalEnv
    }
  })

  it('SLA + diagnostic: a no-receipt item past 24h surfaces needs-attention with conservative diagnostics', async () => {
    const target = GOLDEN_TARGETS[0] as DispatchTarget
    const itemRan: DispatchItem = {
      id: 'item-ran',
      target,
      promptHash: 'h1',
      status: 'dispatched',
      correlationId: 'c-ran-golden',
      runId: 101,
      epoch: 0,
    }
    const itemNeverRan: DispatchItem = {
      id: 'item-never',
      target,
      promptHash: 'h2',
      status: 'dispatched',
      correlationId: 'c-never-golden',
      runId: 102,
      epoch: 0,
    }
    const goalIssue = makeOpenGoal({goal: 'g-sla-golden', items: [itemRan, itemNeverRan], markerHash: ''})
    const {octokit, comments} = mockOctokitForGoal(goalIssue)
    const getRunConclusion = vi.fn(async (_t: DispatchTarget, runId: number) =>
      runId === 101 ? ('success' as const) : undefined,
    )

    const result = await runTrack({
      policy: FRO_BOT_POLICY,
      octokit,
      repo: REPO,
      loadOpenGoalIssues: async () => [goalIssue],
      loadRegistry: async () => [gateEntryFor(target)],
      getRunConclusion,
      now: () => RECEIPT_SLA_MS + 1,
    })

    // No receipt past SLA -> needs-attention for both; goal stays open (R9,
    // R11). The diagnostic run-lookup ONLY annotates a reason, never flips
    // either item terminal (R8: run-lookup is non-authoritative).
    expect(result.counts.itemsNeedsAttention).toBe(2)
    expect(result.counts.itemsCompleted).toBe(0)
    expect(result.counts.goalsClosed).toBe(0)

    const marker = selectStateMarker(
      comments.map(c => ({author: {login: c.login}, body: c.body})),
      FRO_BOT_POLICY.stateAuthors,
    )
    const ran = marker?.state.items.find(candidate => candidate.id === 'item-ran')
    const neverRan = marker?.state.items.find(candidate => candidate.id === 'item-never')
    expect(ran?.status).toBe('needs-attention')
    expect(ran?.needsAttentionReason).toBe('no-receipt')
    expect(ran?.noReceiptDiagnostic).toBe('run-observed-no-receipt')
    expect(neverRan?.status).toBe('needs-attention')
    expect(neverRan?.needsAttentionReason).toBe('no-receipt')
    expect(neverRan?.noReceiptDiagnostic).toBe('dispatch-accepted-no-receipt')
  })

  it('a late valid receipt after needs-attention/no-receipt resolves the item and clears the no-receipt diagnostic', async () => {
    const target = GOLDEN_TARGETS[0] as DispatchTarget
    const rawNonce = 'raw-nonce-late-clear'
    const item: DispatchItem = {
      id: 'item-late',
      target,
      promptHash: 'h1',
      status: 'needs-attention',
      needsAttentionReason: 'no-receipt',
      noReceiptDiagnostic: 'dispatch-accepted-no-receipt',
      correlationId: 'c-late-clear',
      epoch: 0,
      nonceHash: hashNonce(rawNonce),
    }
    const goalIssue = makeOpenGoal({goal: 'g-late-clear', items: [item], markerHash: ''})
    const {octokit, comments} = mockOctokitForGoal(goalIssue, {
      comments: [
        makeReceiptComment(
          makeReceipt({correlationId: 'c-late-clear', nonce: rawNonce, status: 'success', pr: prUrlFor(target)}),
        ),
      ],
    })

    const result = await runTrack({
      policy: FRO_BOT_POLICY,
      octokit,
      repo: REPO,
      loadOpenGoalIssues: async () => [goalIssue],
      loadRegistry: async () => [gateEntryFor(target)],
      getRunConclusion: async () => undefined,
      now: () => 0,
    })

    expect(result.counts.itemsCompleted).toBe(1)
    const marker = selectStateMarker(
      comments.map(c => ({author: {login: c.login}, body: c.body})),
      FRO_BOT_POLICY.stateAuthors,
    )
    const resolved = marker?.state.items.find(candidate => candidate.id === 'item-late')
    expect(resolved?.status).toBe('completed')
    expect(resolved?.needsAttentionReason).toBeUndefined()
    expect(resolved?.noReceiptDiagnostic).toBeUndefined()
  })
})

describe('runTrack — production fixture regression (#3652: five targets, two without an accepted receipt)', () => {
  it('three accepted receipts settle their items; a local-only comment and a fully silent target both stay non-terminal needs-attention/no-receipt, and the goal never closes', async () => {
    const RAW = 'raw-nonce-3652'
    const acceptedTargets: DispatchTarget[] = [
      {owner: 'marcusrbrown', name: 'gpt'},
      {owner: 'fro-bot', name: 'agent'},
      {owner: 'fro-bot', name: 'dashboard'},
    ]
    const localOnlyTarget: DispatchTarget = {owner: 'marcusrbrown', name: 'containers'}
    const silentTarget: DispatchTarget = {owner: 'marcusrbrown', name: 'opencode-copilot-delegate'}

    const items: DispatchItem[] = [
      ...acceptedTargets.map((target, index) => ({
        id: `item-${target.name}`,
        target,
        promptHash: `h-${index}`,
        status: 'dispatched' as const,
        correlationId: `corr-${target.name}`,
        epoch: 0,
        nonceHash: hashNonce(`${RAW}-${target.name}`),
      })),
      {
        id: 'item-containers',
        target: localOnlyTarget,
        promptHash: 'h-containers',
        status: 'dispatched',
        correlationId: 'corr-containers',
        runId: 9001,
        epoch: 0,
        nonceHash: hashNonce(`${RAW}-containers`),
      },
      {
        id: 'item-opencode-copilot-delegate',
        target: silentTarget,
        promptHash: 'h-silent',
        status: 'dispatched',
        correlationId: 'corr-silent',
        runId: 9002,
        epoch: 0,
        nonceHash: hashNonce(`${RAW}-silent`),
      },
    ]

    const goalIssue = makeOpenGoal({goal: 'g-3652', items, markerHash: ''})

    // The three accountable targets posted accepted coordination receipts.
    // The `containers` worker posted only a local-only completion comment —
    // production shape, not a coordination receipt marker — and refused the
    // receipt as prompt-injection-shaped; it must not complete the item.
    // `opencode-copilot-delegate` posted nothing at all.
    const {octokit, comments} = mockOctokitForGoal(goalIssue, {
      comments: [
        ...acceptedTargets.map(target =>
          makeReceiptComment(
            makeReceipt({
              correlationId: `corr-${target.name}`,
              nonce: `${RAW}-${target.name}`,
              status: 'success',
              pr: prUrlFor(target),
            }),
          ),
        ),
        {
          id: 100,
          login: 'marcusrbrown',
          body: 'Triaged locally and filed a fix; not going to post an automated receipt comment for this.',
        },
      ],
    })

    // Diagnostic-only run lookup: the `containers` worker's run is observed
    // as completed (it really did run local triage), but that never
    // substitutes for an accepted receipt. The fully silent target has no
    // observed run at all.
    const getRunConclusion = vi.fn(async (target: DispatchTarget, runId: number) => {
      if (target.name === 'containers' && runId === 9001) return 'success' as const
      return undefined
    })

    const result = await runTrack({
      policy: FRO_BOT_POLICY,
      octokit,
      repo: REPO,
      loadOpenGoalIssues: async () => [goalIssue],
      loadRegistry: async () => [
        ...acceptedTargets.map(target => gateEntryFor(target)),
        gateEntryFor(localOnlyTarget),
        gateEntryFor(silentTarget),
      ],
      getRunConclusion,
      now: () => RECEIPT_SLA_MS + 1,
    })

    // Three accepted receipts settle their items; the goal must NOT close —
    // two targets remain non-terminal.
    expect(result.counts.itemsCompleted).toBe(3)
    expect(result.counts.itemsFailed).toBe(0)
    expect(result.counts.goalsClosed).toBe(0)

    const marker = selectStateMarker(
      comments.map(c => ({author: {login: c.login}, body: c.body})),
      FRO_BOT_POLICY.stateAuthors,
    )
    for (const target of acceptedTargets) {
      const settled = marker?.state.items.find(candidate => candidate.id === `item-${target.name}`)
      expect(settled?.status).toBe('completed')
    }

    // Local-only completion comment does not complete the item: it stays
    // needs-attention/no-receipt, with the run-observed diagnostic since a
    // completed correlated run really was found.
    const localOnly = marker?.state.items.find(candidate => candidate.id === 'item-containers')
    expect(localOnly?.status).toBe('needs-attention')
    expect(localOnly?.needsAttentionReason).toBe('no-receipt')
    expect(localOnly?.noReceiptDiagnostic).toBe('run-observed-no-receipt')

    // Fully silent target: same non-terminal state, conservative diagnostic
    // — never claims the worker never ran.
    const silent = marker?.state.items.find(candidate => candidate.id === 'item-opencode-copilot-delegate')
    expect(silent?.status).toBe('needs-attention')
    expect(silent?.needsAttentionReason).toBe('no-receipt')
    expect(silent?.noReceiptDiagnostic).toBe('dispatch-accepted-no-receipt')
  })
})

// ─── Receipt statuses and the SLA, pinned before decline/counter joined the vocabulary ───

const RAW = 'raw-nonce-statuses'
const EPOCH = 1_000_000
const HOUR_MS = 60 * 60 * 1000

function pinnedItem(overrides: Partial<DispatchItem> = {}): DispatchItem {
  return makeDispatchedItem({
    id: 'item-1',
    correlationId: 'c1',
    epoch: EPOCH,
    nonceHash: hashNonce(RAW),
    ...overrides,
  })
}

async function track(items: DispatchItem[], receipts: CrossRepoResult[], now: number, login = 'fro-bot') {
  const goalIssue = makeOpenGoal({goal: 'g', items, markerHash: ''})
  const {octokit, comments} = mockOctokitForGoal(goalIssue, {comments: receipts.map(r => makeReceiptComment(r, login))})
  const update = vi.fn(async () => ({data: {}}))
  const result = await runTrack({
    policy: FRO_BOT_POLICY,
    octokit: {
      ...octokit,
      rest: {...octokit.rest, issues: {...octokit.rest.issues, update}},
    },
    repo: REPO,
    loadOpenGoalIssues: async () => [goalIssue],
    loadRegistry: async () => [gateEntryFor(TARGET_A)],
    getRunConclusion: async () => undefined,
    now: () => now,
  })
  const written = extractMarker(comments[0]?.body ?? '')
  return {result, written: written?.state.items ?? [], update, comments}
}

/** 120 ordinary comments: more than the 100 a page the loop asks for, so what follows them is on page 2. */
const chatter = (): MockComment[] =>
  Array.from({length: 120}, (_, index) => ({id: 1000 + index, body: `ordinary comment ${index}`, login: 'someone'}))

describe('goal comments past the first page', () => {
  it('runTrack resolves an authentic receipt written after 120 ordinary comments', async () => {
    const goalIssue = makeOpenGoal({goal: 'g', items: [pinnedItem()], markerHash: ''})
    const receipt = makeReceiptComment(makeReceipt({correlationId: 'c1', nonce: RAW, status: 'declined'}))
    const {octokit, comments} = mockOctokitForGoal(goalIssue, {comments: [...chatter(), receipt]})

    const result = await runTrack({
      policy: FRO_BOT_POLICY,
      octokit,
      repo: REPO,
      loadOpenGoalIssues: async () => [goalIssue],
      loadRegistry: async () => [gateEntryFor(TARGET_A)],
      getRunConclusion: async () => undefined,
      now: () => EPOCH + HOUR_MS,
    })

    const written = extractMarker(comments[0]?.body ?? '')?.state.items ?? []
    expect(written[0]).toMatchObject({status: 'blocked', blockedReason: 'declined'})
    expect(result.counts.itemsBlocked).toBe(1)
  })

  it('runTrack writes nothing and closes nothing, and the error propagates, when page two of the comments fails', async () => {
    const goalIssue = makeOpenGoal({goal: 'g', items: [pinnedItem()], markerHash: ''})
    // An authentic receipt on page one: a read that stopped there would resolve the item and close the goal.
    const receipt = makeReceiptComment(makeReceipt({correlationId: 'c1', nonce: RAW, status: 'success'}))
    const createComment = vi.fn(async () => ({data: {id: 0}}))
    const updateComment = vi.fn(async () => ({}))
    const update = vi.fn(async () => ({data: {}}))
    const {octokit, comments} = mockOctokitForGoal(goalIssue, {
      comments: [receipt, ...chatter()],
      createComment,
      updateComment,
      update,
    })
    const before = comments.map(comment => comment.body)
    const failing: CrossRepoDispatchOctokitClient = {
      ...octokit,
      rest: {
        ...octokit.rest,
        issues: {
          ...octokit.rest.issues,
          listComments: async params => {
            if (params.page === 2) throw new Error('page two failed')
            return octokit.rest.issues.listComments(params)
          },
        },
      },
    }

    await expect(
      runTrack({
        policy: FRO_BOT_POLICY,
        octokit: failing,
        repo: REPO,
        loadOpenGoalIssues: async () => [goalIssue],
        loadRegistry: async () => [gateEntryFor(TARGET_A)],
        getRunConclusion: async () => undefined,
        now: () => EPOCH + HOUR_MS,
      }),
    ).rejects.toThrow('page two failed')

    expect(updateComment).not.toHaveBeenCalled()
    expect(createComment).not.toHaveBeenCalled()
    expect(update).not.toHaveBeenCalled()
    expect(comments.map(comment => comment.body)).toStrictEqual(before)
  })

  it('readLatestMarker and loadOpenGoalIssues find a marker written after 120 ordinary comments', async () => {
    const state = makeState({goal: 'goal-late'})
    const listForRepo = vi.fn(async () => ({data: [{number: 7}]}))
    const {octokit, comments} = mockOctokit({listForRepo})
    comments.push(...chatter())
    seedMarkerComment(comments, state)

    expect((await readLatestMarker(octokit, REPO, 7, FRO_BOT_POLICY.stateAuthors))?.state.goal).toBe('goal-late')
    expect(
      (await loadOpenGoalIssues(octokit, REPO, FRO_BOT_POLICY.stateAuthors)).map(entry => entry.marker.state.goal),
    ).toStrictEqual(['goal-late'])
  })

  it('runDispatch reads the checklist and the marker that follow 120 ordinary comments', async () => {
    const target = {owner: 'fro-bot', name: 'agent'}
    const decomposition = makeDecompositionBody([{...target, prompt: 'do the thing'}])
    const item: DispatchItem = {
      id: 'item-1',
      target,
      promptHash: extractPromptHash(decomposition, target),
      status: 'pending',
    }
    const {octokit, comments} = mockOctokit()
    comments.push(...chatter(), {id: 1, body: decomposition, login: 'fro-bot'})
    seedMarkerComment(comments, {goal: 'goal-1', items: [item], markerHash: ''})
    const createWorkflowDispatch = vi.fn(async (_params: unknown) => ({}))

    const result = await runDispatch({
      policy: FRO_BOT_POLICY,
      octokit,
      event: makeLabeledEvent(),
      repo: REPO,
      approveLabel: 'dispatch-approved',
      loadRegistry: async () => [gateEntryFor(target)],
      loadOtherOpenGoalMarkers: async () => [],
      createWorkflowDispatch: async params => {
        await createWorkflowDispatch(params)
      },
      nonceSource: () => 'nonce-1',
    })

    expect(result.counts.dispatched).toBe(1)
    expect(createWorkflowDispatch).toHaveBeenCalledOnce()
  })
})

describe('runTrack — receipt status mapping and the receipt SLA (characterization)', () => {
  it.each([
    ['success', 'completed'],
    ['noop', 'completed'],
    ['failed', 'failed'],
  ] as const)('an authentic %s receipt moves the item to %s and nothing else', async (status, expected) => {
    const {result, written, update} = await track(
      [pinnedItem()],
      [makeReceipt({correlationId: 'c1', nonce: RAW, status})],
      EPOCH + HOUR_MS,
    )
    expect(written).toHaveLength(1)
    expect(written[0]?.status).toBe(expected)
    expect(written[0]?.needsAttentionReason).toBeUndefined()
    expect(written[0]).not.toHaveProperty('blockedReason')
    expect(result.counts.goalsClosed).toBe(1)
    expect(update).toHaveBeenCalledWith(expect.objectContaining({state: 'closed'}))
  })

  it('a receipt of any status outside the vocabulary is malformed, so the item is flagged unparseable-receipt and stays open', async () => {
    const goalIssue = makeOpenGoal({goal: 'g', items: [pinnedItem()], markerHash: ''})
    const {octokit, comments} = mockOctokitForGoal(goalIssue, {
      comments: [
        {
          id: 0,
          login: 'fro-bot',
          body: `<!-- fro-bot:cross-repo-result ${JSON.stringify({correlation_id: 'c1', nonce: RAW, status: 'bogus', summary: 's'})} -->`,
        },
      ],
    })
    const result = await runTrack({
      policy: FRO_BOT_POLICY,
      octokit,
      repo: REPO,
      loadOpenGoalIssues: async () => [goalIssue],
      loadRegistry: async () => [gateEntryFor(TARGET_A)],
      getRunConclusion: async () => undefined,
      now: () => EPOCH + HOUR_MS,
    })
    const item = extractMarker(comments[0]?.body ?? '')?.state.items[0]
    expect(item?.status).toBe('needs-attention')
    expect(item?.needsAttentionReason).toBe('unparseable-receipt')
    expect(result.counts.goalsClosed).toBe(0)
  })

  it('with no receipt, an item inside the SLA stays dispatched and past it needs attention (no-receipt)', async () => {
    const inside = await track([pinnedItem()], [], EPOCH + RECEIPT_SLA_MS)
    expect(inside.written[0]?.status).toBe('dispatched')
    expect(inside.result.counts.idempotentNoop).toBe(1)

    const past = await track([pinnedItem()], [], EPOCH + RECEIPT_SLA_MS + 1)
    expect(past.written[0]?.status).toBe('needs-attention')
    expect(past.written[0]?.needsAttentionReason).toBe('no-receipt')
    expect(past.result.counts.itemsNeedsAttention).toBe(1)
    expect(past.result.counts.goalsClosed).toBe(0)
  })

  it('a receipt resolves an item the SLA had already flagged: the receipt clears the attention fields', async () => {
    const flagged = pinnedItem({
      status: 'needs-attention',
      needsAttentionReason: 'no-receipt',
      noReceiptDiagnostic: 'dispatch-accepted-no-receipt',
    })
    const {written} = await track(
      [flagged],
      [makeReceipt({correlationId: 'c1', nonce: RAW, status: 'success'})],
      EPOCH + 48 * HOUR_MS,
    )
    expect(written[0]?.status).toBe('completed')
    expect(written[0]?.needsAttentionReason).toBeUndefined()
    expect(written[0]?.noReceiptDiagnostic).toBeUndefined()
  })

  it('a later receipt never flips an earlier one: failed then success stays failed', async () => {
    const {written} = await track(
      [pinnedItem()],
      [
        makeReceipt({correlationId: 'c1', nonce: RAW, status: 'failed'}),
        makeReceipt({correlationId: 'c1', nonce: RAW, status: 'success'}),
      ],
      EPOCH + HOUR_MS,
    )
    expect(written[0]?.status).toBe('failed')
  })
})

// ─── A success receipt completes an item only when it links the delivered change ───

describe('a success receipt completes the item only when it links a pull request on the item target', () => {
  const PR = prUrlFor(TARGET_A)
  const receiptsOf = (...receipts: CrossRepoResult[]): TrackerComment[] =>
    receipts.map(receipt => ({author: {login: 'fro-bot'}, body: buildResultMarker(receipt)}))
  const linkless = (overrides: Partial<CrossRepoResult> = {}) =>
    makeReceipt({correlationId: 'c1', nonce: RAW, status: 'success', pr: undefined, ...overrides})

  it('completes the item when the receipt links a pull request on its target', async () => {
    const {written, result} = await track(
      [pinnedItem()],
      [makeReceipt({correlationId: 'c1', nonce: RAW, status: 'success', pr: PR})],
      EPOCH + HOUR_MS,
    )
    expect(written[0]?.status).toBe('completed')
    expect(result.counts.goalsClosed).toBe(1)
  })

  it('ends a success that links nothing as failed, in runTrack and in settleItem, before and after the marker write', async () => {
    const item = pinnedItem()
    const comments = receiptsOf(linkless())

    // Before the marker write: settleItem reads the receipt over the dispatched marker.
    expect(settleItem(item, comments, EPOCH + HOUR_MS, FRO_BOT_POLICY.receiptAuthors).status).toBe('failed')

    const {written, result} = await track([item], [linkless()], EPOCH + HOUR_MS)
    expect(written[0]?.status).toBe('failed')
    expect(written[0]?.needsAttentionReason).toBeUndefined()
    expect(result.counts.itemsFailed).toBe(1)
    expect(result.counts.itemsCompleted).toBe(0)
    expect(result.counts.itemsNeedsAttention).toBe(0)

    // After the marker write: the terminal item is read as it was written.
    const after = written[0] as DispatchItem
    expect(settleItem(after, comments, EPOCH + HOUR_MS, FRO_BOT_POLICY.receiptAuthors)).toBe(after)
  })

  it.each([
    ['a pull request on another repository', 'https://github.com/fro-bot/other/pull/1'],
    ['a pull request under another owner', 'https://github.com/marcusrbrown/agent/pull/1'],
    ['a commit URL, which is not parsed anywhere', 'https://github.com/fro-bot/agent/commit/0123456789abcdef'],
    ['an issue URL', 'https://github.com/fro-bot/agent/issues/1'],
    ['a pull request URL with a path after the number', 'https://github.com/fro-bot/agent/pull/1/files'],
    ['a pull request URL over http', 'http://github.com/fro-bot/agent/pull/1'],
    ['a pull request number that is not a number', 'https://github.com/fro-bot/agent/pull/abc'],
    ['a lookalike host', 'https://github.com.evil.example/fro-bot/agent/pull/1'],
    ['the empty string', ''],
    ['prose', 'opened a PR, trust me'],
  ])('ends a success that links %s as failed in both readers', async (_name, pr) => {
    const receipt = makeReceipt({correlationId: 'c1', nonce: RAW, status: 'success', pr})
    const {written, result} = await track([pinnedItem()], [receipt], EPOCH + HOUR_MS)
    expect(written[0]?.status).toBe('failed')
    expect(result.counts.itemsCompleted).toBe(0)
    expect(settleItem(pinnedItem(), receiptsOf(receipt), EPOCH + HOUR_MS, FRO_BOT_POLICY.receiptAuthors).status).toBe(
      'failed',
    )
  })

  it('consumes the receipt like any terminal one: a second receipt under the same nonce is not accepted', async () => {
    const later = [
      makeReceipt({correlationId: 'c1', nonce: RAW, status: 'success', pr: PR}),
      makeReceipt({correlationId: 'c1', nonce: RAW, status: 'noop'}),
    ]
    for (const second of later) {
      const receipts = [linkless(), second]
      const {written} = await track([pinnedItem()], receipts, EPOCH + HOUR_MS)
      expect(written[0]?.status).toBe('failed')
      expect(
        settleItem(pinnedItem(), receiptsOf(...receipts), EPOCH + HOUR_MS, FRO_BOT_POLICY.receiptAuthors).status,
      ).toBe('failed')
      expect(
        resolveReceipts([pinnedItem()], receiptsOf(...receipts), FRO_BOT_POLICY.receiptAuthors).get('item-1')?.terminal,
      ).toBe('success')
    }
  })

  it('compares the owner and repository without regard to case, as GitHub does', async () => {
    const {written} = await track(
      [pinnedItem()],
      [
        makeReceipt({
          correlationId: 'c1',
          nonce: RAW,
          status: 'success',
          pr: 'https://github.com/Fro-Bot/AGENT/pull/12',
        }),
      ],
      EPOCH + HOUR_MS,
    )
    expect(written[0]?.status).toBe('completed')
  })

  it('leaves noop as it was: it completes the item with no link, in both readers', async () => {
    const receipt = makeReceipt({correlationId: 'c1', nonce: RAW, status: 'noop', pr: undefined})
    const {written} = await track([pinnedItem()], [receipt], EPOCH + HOUR_MS)
    expect(written[0]?.status).toBe('completed')
    expect(settleItem(pinnedItem(), receiptsOf(receipt), EPOCH + HOUR_MS, FRO_BOT_POLICY.receiptAuthors).status).toBe(
      'completed',
    )
  })

  it('itemOutcomeForReceipt is the one mapping: success needs a link on the target, nothing else changes', () => {
    expect(itemOutcomeForReceipt({status: 'success', pr: PR}, TARGET_A)).toStrictEqual({status: 'completed'})
    expect(itemOutcomeForReceipt({status: 'success'}, TARGET_A)).toStrictEqual({status: 'failed'})
    expect(itemOutcomeForReceipt({status: 'success', pr: PR}, {owner: 'fro-bot', name: 'wiki'})).toStrictEqual({
      status: 'failed',
    })
    expect(itemOutcomeForReceipt({status: 'noop'}, TARGET_A)).toStrictEqual({status: 'completed'})
    expect(itemOutcomeForReceipt({status: 'failed'}, TARGET_A)).toStrictEqual({status: 'failed'})
    expect(itemOutcomeForReceipt({status: 'declined'}, TARGET_A)).toStrictEqual({
      status: 'blocked',
      blockedReason: 'declined',
    })
  })

  it('linksDeliveredPullRequest accepts only an https pull request URL on the target', () => {
    expect(linksDeliveredPullRequest(PR, TARGET_A)).toBe(true)
    expect(linksDeliveredPullRequest('https://github.com/fro-bot/agent/pull/0', TARGET_A)).toBe(false)
    expect(linksDeliveredPullRequest(undefined, TARGET_A)).toBe(false)
    expect(linksDeliveredPullRequest(PR, {owner: 'fro-bot', name: 'wiki'})).toBe(false)
  })

  it('the dispatch prompt tells the worker that success needs the pull request URL, and to report failed otherwise', () => {
    const prompt = buildDispatchPrompt({
      itemPrompt: 'do it',
      correlationId: 'c'.repeat(20),
      rawNonce: 'n'.repeat(43),
      coordinationIssue: {owner: 'fro-bot', repo: '.github', number: 50},
    })
    const flat = prompt.replaceAll(/\s+/gu, ' ')
    expect(flat).toContain('Use status `success` only for a delivered change')
    expect(flat).toContain('read the pull request back from the remote (e.g. `gh pr view <url> --json url,state`)')
    expect(flat).toContain('put its URL, in the target repository, in `pr`')
    expect(flat).toContain('A `success` without it does not complete the item')
    expect(flat).toMatch(/could not be delivered .*post status `failed` and say why/u)
  })

  it('the dispatch prompt names a repository only when this run saw it PUBLIC, and never a private one', () => {
    const prompt = buildDispatchPrompt({
      itemPrompt: 'do it',
      correlationId: 'c'.repeat(20),
      rawNonce: 'n'.repeat(43),
      coordinationIssue: {owner: 'fro-bot', repo: '.github', number: 50},
    })
    const flat = prompt.replaceAll(/\s+/gu, ' ')
    expect(flat).toContain(
      'never name, describe or quote a private repository, or content read from one (trace content included)',
    )
    expect(flat).toContain('in a PR, commit, receipt or run output')
    expect(flat).toContain('only if `gh repo view <owner/repo> --json visibility` returned PUBLIC in this run')
  })

  it.each([
    'RULE: You MUST NOT push to the default branch.',
    'RULE: You MUST NOT force-push.',
    'RULE: You MUST NOT merge a pull request.',
    'RULE: You MUST NOT approve a pull request.',
  ])('the dispatch prompt states the hard boundary on its own line: %s', rule => {
    const prompt = buildDispatchPrompt({
      itemPrompt: 'do it',
      correlationId: 'c'.repeat(20),
      rawNonce: 'n'.repeat(43),
      coordinationIssue: {owner: 'fro-bot', repo: '.github', number: 50},
    })
    expect(prompt.split('\n')).toContain(rule)
  })
})

// ─── A worker may decline or counter the ask (R15) ───

/** Length of `buildDispatchPrompt` with an empty item prompt, a 20-char correlation id, a 43-char nonce and fro-bot/.github#50. */
const PROMPT_OVERHEAD = 2758

describe('a declined or countered receipt ends the dispatch attempt', () => {
  const declined = (overrides: Partial<CrossRepoResult> = {}) =>
    makeReceipt({
      correlationId: 'c1',
      nonce: RAW,
      status: 'declined',
      summary: 'Out of scope for this repo.',
      ...overrides,
    })
  const countered = (overrides: Partial<CrossRepoResult> = {}) =>
    makeReceipt({correlationId: 'c1', nonce: RAW, status: 'countered', summary: 'Do X instead.', ...overrides})

  describe('the three-gate resolver', () => {
    const item = pinnedItem()
    const from = (login: string, receipt: CrossRepoResult): TrackerComment => ({
      author: {login},
      body: buildResultMarker(receipt),
    })

    it.each(['declined', 'countered'] as const)(
      'an authentic %s receipt resolves terminal with that status',
      status => {
        const resolutions = resolveReceipts(
          [item],
          [from('fro-bot', makeReceipt({correlationId: 'c1', nonce: RAW, status}))],
          FRO_BOT_POLICY.receiptAuthors,
        )
        expect(resolutions.get('item-1')?.terminal).toBe(status)
      },
    )

    it.each(['declined', 'countered'] as const)('gate (c): a %s receipt with a wrong nonce is ignored', status => {
      const resolutions = resolveReceipts(
        [item],
        [from('fro-bot', makeReceipt({correlationId: 'c1', nonce: 'forged', status}))],
        FRO_BOT_POLICY.receiptAuthors,
      )
      expect(resolutions.get('item-1')).toBeUndefined()
    })

    it.each(['declined', 'countered'] as const)('gate (a): a %s receipt from an unlisted author is ignored', status => {
      const resolutions = resolveReceipts(
        [item],
        [from('someone-else', makeReceipt({correlationId: 'c1', nonce: RAW, status}))],
        FRO_BOT_POLICY.receiptAuthors,
      )
      expect(resolutions.get('item-1')).toBeUndefined()
    })

    it.each(['declined', 'countered'] as const)(
      'gate (b): a %s receipt whose correlation id maps to no item is ignored',
      status => {
        const resolutions = resolveReceipts(
          [item],
          [from('fro-bot', makeReceipt({correlationId: 'other', nonce: RAW, status}))],
          FRO_BOT_POLICY.receiptAuthors,
        )
        expect(resolutions.size).toBe(0)
      },
    )

    it('the earliest authentic receipt is final: a success after a declined is ignored, and the reverse', () => {
      const first = resolveReceipts(
        [item],
        [
          from('fro-bot', declined()),
          from('fro-bot', makeReceipt({correlationId: 'c1', nonce: RAW, status: 'success'})),
        ],
        FRO_BOT_POLICY.receiptAuthors,
      )
      expect(first.get('item-1')?.terminal).toBe('declined')
      const second = resolveReceipts(
        [item],
        [
          from('fro-bot', makeReceipt({correlationId: 'c1', nonce: RAW, status: 'success'})),
          from('fro-bot', countered()),
        ],
        FRO_BOT_POLICY.receiptAuthors,
      )
      expect(second.get('item-1')?.terminal).toBe('success')
    })
  })

  describe('runTrack', () => {
    it.each([
      ['declined', declined],
      ['countered', countered],
    ] as const)(
      'a %s receipt blocks the item with that reason, and the goal closes when every item is terminal',
      async (reason, make) => {
        const {result, written, update, comments} = await track([pinnedItem()], [make()], EPOCH + HOUR_MS)
        expect(written[0]).toMatchObject({status: 'blocked', blockedReason: reason})
        expect(written[0]?.needsAttentionReason).toBeUndefined()
        expect(result.counts.itemsBlocked).toBe(1)
        expect(result.counts.itemsCompleted).toBe(0)
        expect(result.counts.goalsClosed).toBe(1)
        expect(update).toHaveBeenCalledWith(expect.objectContaining({state: 'closed'}))
        // The marker the track wrote reloads with its reason, and the next pass leaves the goal alone.
        const reloaded = selectStateMarker(
          comments.map(c => ({author: {login: c.login}, body: c.body})),
          FRO_BOT_POLICY.stateAuthors,
        )
        expect(reloaded?.state.items[0]).toMatchObject({status: 'blocked', blockedReason: reason})
      },
    )

    it('a goal with a declined item and a still-dispatched item stays open', async () => {
      const other = pinnedItem({id: 'item-2', correlationId: 'c2', nonceHash: hashNonce('other-raw')})
      const {result, written, update} = await track([pinnedItem(), other], [declined()], EPOCH + HOUR_MS)
      expect(written.map(item => item.status)).toStrictEqual(['blocked', 'dispatched'])
      expect(result.counts.goalsClosed).toBe(0)
      expect(update).not.toHaveBeenCalled()
    })

    it('a countered receipt before the SLA stops the aging: no needs-attention at +48 h', async () => {
      const first = await track([pinnedItem()], [countered()], EPOCH + HOUR_MS)
      const settled = first.written[0]
      expect(settled?.status).toBe('blocked')

      // A later pass, two days on, sees the blocked item in the marker and the same comments.
      const later = await track(settled === undefined ? [] : [settled], [countered()], EPOCH + 48 * HOUR_MS)
      expect(later.written[0]).toMatchObject({status: 'blocked', blockedReason: 'countered'})
      expect(later.result.counts.itemsNeedsAttention).toBe(0)
      expect(later.result.counts.idempotentNoop).toBe(1)
    })

    it('a declined receipt seen only after the SLA already fired resolves the item and clears the attention flag', async () => {
      const flagged = pinnedItem({
        status: 'needs-attention',
        needsAttentionReason: 'no-receipt',
        noReceiptDiagnostic: 'dispatch-accepted-no-receipt',
      })
      const {written} = await track([flagged], [declined()], EPOCH + 48 * HOUR_MS)
      expect(written[0]).toMatchObject({status: 'blocked', blockedReason: 'declined'})
      expect(written[0]?.needsAttentionReason).toBeUndefined()
      expect(written[0]?.noReceiptDiagnostic).toBeUndefined()
    })

    it.each(['declined', 'countered'] as const)(
      'a %s receipt with the wrong nonce is ignored and the item ages as before',
      async status => {
        const receipt = makeReceipt({correlationId: 'c1', nonce: 'forged', status})
        const early = await track([pinnedItem()], [receipt], EPOCH + HOUR_MS)
        expect(early.written[0]?.status).toBe('dispatched')
        expect(early.result.counts.idempotentNoop).toBe(1)

        const late = await track([pinnedItem()], [receipt], EPOCH + RECEIPT_SLA_MS + 1)
        expect(late.written[0]).toMatchObject({status: 'needs-attention', needsAttentionReason: 'no-receipt'})
        expect(late.written[0]).not.toHaveProperty('blockedReason')
      },
    )

    it.each(['declined', 'countered'] as const)(
      'a %s receipt from an unlisted author is ignored and the item ages as before',
      async status => {
        const receipt = makeReceipt({correlationId: 'c1', nonce: RAW, status})
        const late = await track([pinnedItem()], [receipt], EPOCH + RECEIPT_SLA_MS + 1, 'random-user')
        expect(late.written[0]).toMatchObject({status: 'needs-attention', needsAttentionReason: 'no-receipt'})
      },
    )

    it('a success receipt after a declined one is ignored: the item stays blocked', async () => {
      const {written, result} = await track(
        [pinnedItem()],
        [declined(), makeReceipt({correlationId: 'c1', nonce: RAW, status: 'success'})],
        EPOCH + HOUR_MS,
      )
      expect(written[0]).toMatchObject({status: 'blocked', blockedReason: 'declined'})
      expect(result.counts.itemsCompleted).toBe(0)
    })
  })

  describe('the marker', () => {
    it('round-trips blockedReason through serialize and extract', () => {
      for (const blockedReason of ['declined', 'countered'] as const) {
        const state = makeState({items: [makeItem({status: 'blocked', blockedReason})]})
        const extracted = extractMarker(buildMarkerComment(state))
        expect(extracted?.state.items[0]).toMatchObject({status: 'blocked', blockedReason})
      }
    })

    it('a marker written before the field existed still loads', () => {
      const legacy = `<!-- ${MARKER_PREFIX}${JSON.stringify({
        hash: 'h',
        state: {goal: 'g', items: [{id: 'item-1', target: TARGET_A, promptHash: 'p', status: 'blocked'}]},
      })} -->`
      const extracted = extractMarker(legacy)
      expect(extracted?.state.items[0]?.status).toBe('blocked')
      expect(extracted?.state.items[0]?.blockedReason).toBeUndefined()
    })

    it.each(['bogus', '', 'blocked', 1, null])('rejects blockedReason %j', blockedReason => {
      const body = `<!-- ${MARKER_PREFIX}${JSON.stringify({
        hash: 'h',
        state: {
          goal: 'g',
          items: [{id: 'item-1', target: TARGET_A, promptHash: 'p', status: 'blocked', blockedReason}],
        },
      })} -->`
      expect(extractMarker(body)).toBeNull()
    })
  })

  describe('the dispatch prompt', () => {
    const base = {
      itemPrompt: '',
      correlationId: 'a'.repeat(20),
      rawNonce: 'n'.repeat(43),
      coordinationIssue: {owner: 'fro-bot', repo: '.github', number: 50},
    }

    it('names both statuses, with the reason or proposal in the summary and an instruction to post before any work', () => {
      const prompt = buildDispatchPrompt(base)
      expect(prompt).toContain('`declined`')
      expect(prompt).toContain('`countered`')
      expect(prompt).toMatch(/declined[^\n]*will not do/u)
      expect(prompt).toMatch(/countered[^\n]*different change/u)
      expect(prompt).toMatch(/before (?:doing )?any work/u)
    })

    it('says to stop after posting either: neither the ask nor the alternative is done, and a revised ask needs a fresh approved dispatch', () => {
      const prompt = buildDispatchPrompt(base)
      expect(prompt).toContain(
        'After posting either, stop: do not do the original ask or the proposed alternative. A revised ask needs a fresh approved dispatch.',
      )
    })

    it('keeps the item-prompt limit as it was and the fixed overhead pinned', () => {
      expect(isPromptSafe('x'.repeat(MAX_PROMPT_LENGTH))).toBe(true)
      expect(isPromptSafe('x'.repeat(MAX_PROMPT_LENGTH + 1))).toBe(false)
      expect(buildDispatchPrompt(base).length).toBe(PROMPT_OVERHEAD)
    })
  })
})

// Another control plane: other owners, approver, workflow and ref, and two author lists that do not overlap.
const OTHER_POLICY: DispatchPolicy = {
  eligibleOwners: new Set(['bfra-me']),
  approver: 'other-approver',
  stateAuthors: new Set(['other-app[bot]']),
  receiptAuthors: new Set(['other-user']),
  targetWorkflow: 'agent.yaml',
  targetRef: 'trunk',
  repositoryListPath: 'lists/repos.yaml',
}
const OTHER_REPO = {owner: 'bfra-me', repo: '.github'}
const OTHER_TARGET = {owner: 'bfra-me', name: 'works'}

/** A goal of `OTHER_POLICY` with no state marker yet: one checklist by `author` naming `targets`. */
function otherGoal(targets: readonly DispatchTarget[], author = 'other-app[bot]') {
  const comments: MockComment[] = [
    {
      id: 1,
      body: makeDecompositionBody(targets.map(target => ({...target, prompt: `update ${target.name}`}))),
      login: author,
    },
  ]
  const createComment = vi.fn(async (params: {body: string}) => {
    const comment = {id: comments.length + 1, body: params.body, login: 'other-app[bot]'}
    comments.push(comment)
    return {data: {id: comment.id}}
  })
  const createWorkflowDispatch = vi.fn(async (_params: unknown) => ({}))
  // This control plane's approver added the label.
  const listEvents = vi.fn(async () => ({data: [labelEvent('labeled', 1, {login: OTHER_POLICY.approver})]}))
  const {octokit} = mockOctokit({comments, createComment, listEvents})
  const run = async (overrides: {registry?: GateEntry[]; tokens?: readonly string[]; others?: GoalState[]} = {}) =>
    runDispatch({
      policy: OTHER_POLICY,
      octokit,
      event: makeLabeledEvent({sender: {login: 'other-approver'}}),
      repo: OTHER_REPO,
      approveLabel: 'dispatch-approved',
      loadRegistry: async () => overrides.registry ?? targets.map(gateEntryFor),
      loadOtherOpenGoalMarkers: async () => overrides.others ?? [],
      createWorkflowDispatch,
      nonceSource: () => 'nonce-1',
      hasTargetToken: owner => (overrides.tokens ?? [...OTHER_POLICY.eligibleOwners]).includes(owner),
    })
  const state = () =>
    selectStateMarker(
      comments.map(comment => ({author: {login: comment.login}, body: comment.body})),
      OTHER_POLICY.stateAuthors,
    )?.state
  const items = (): DispatchItem[] => state()?.items ?? []
  return {run, state, items, comments, createComment, createWorkflowDispatch}
}

describe('runDispatch — the caller policy', () => {
  it('dispatches a listed repository of an eligible owner on the configured workflow and ref', async () => {
    const goal = otherGoal([OTHER_TARGET])

    const {counts} = await goal.run()

    expect(counts).toMatchObject({dispatched: 1, blocked: 0})
    expect(goal.createWorkflowDispatch).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({owner: 'bfra-me', repo: 'works', workflow_id: 'agent.yaml', ref: 'trunk'}),
    )
    expect(goal.items()[0]).not.toHaveProperty('refusalReason')
  })

  it('refuses a listed repository of another owner, dispatches nothing to it and records why', async () => {
    const goal = otherGoal([TARGET_A, OTHER_TARGET])

    const {counts} = await goal.run()

    expect(counts).toMatchObject({dispatched: 1, blocked: 1})
    expect(goal.createWorkflowDispatch).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({owner: 'bfra-me'}))
    expect(goal.items().map(item => [item.target.owner, item.status, item.refusalReason])).toStrictEqual([
      ['fro-bot', 'blocked', 'blocked-ineligible'],
      ['bfra-me', 'dispatched', undefined],
    ])
  })

  const listed = gateEntryFor(OTHER_TARGET)
  it.each<[string, {registry?: GateEntry[]; tokens?: string[]}]>([
    ['blocked-ineligible', {registry: []}],
    ['blocked-not-onboarded', {registry: [{...listed, has_fro_bot_workflow: false}]}],
    ['blocked-archived', {registry: [{...listed, onboarding_status: 'archived'}]}],
    ['no-target-token', {tokens: []}],
  ])('records %s on the part it refuses', async (reason, overrides) => {
    const goal = otherGoal([OTHER_TARGET])

    const {counts} = await goal.run(overrides)

    expect(counts).toMatchObject({dispatched: 0, blocked: 1})
    expect(goal.createWorkflowDispatch).not.toHaveBeenCalled()
    expect(goal.items()[0]).toMatchObject({status: 'blocked', refusalReason: reason})
    expect(goal.items()[0]).not.toHaveProperty('gateReason')
  })

  it('ignores a checklist written by a login that is only a receipt author', async () => {
    const goal = otherGoal([OTHER_TARGET], 'other-user')

    const {counts} = await goal.run()

    expect(counts).toMatchObject({dispatched: 0, seedRejected: 0})
    expect(goal.createComment).not.toHaveBeenCalled()
    expect(goal.createWorkflowDispatch).not.toHaveBeenCalled()
  })

  it('refuses the approver of another control plane', async () => {
    const removeLabel = vi.fn(async () => ({}))
    const {octokit} = mockOctokit({removeLabel})

    const {counts} = await runDispatch({
      policy: OTHER_POLICY,
      octokit,
      event: makeLabeledEvent(),
      repo: OTHER_REPO,
      approveLabel: 'dispatch-approved',
      loadRegistry: async () => [],
      loadOtherOpenGoalMarkers: async () => [],
      createWorkflowDispatch: async () => ({}),
      nonceSource: () => 'nonce-1',
    })

    expect(counts.refused).toBe(1)
    expect(removeLabel).toHaveBeenCalledOnce()
  })
})

describe('runDispatch — a refusal that only a later approval finds', () => {
  const holder: GoalState = {
    goal: 'issue-7',
    markerHash: '',
    items: [{id: 'item-1', target: OTHER_TARGET, promptHash: 'held', status: 'dispatched'}],
  }
  const listed = gateEntryFor(OTHER_TARGET)

  it.each<[string, {registry?: GateEntry[]; tokens?: string[]}]>([
    ['blocked-archived', {registry: [{...listed, onboarding_status: 'archived'}]}],
    ['no-target-token', {tokens: []}],
  ])('writes %s to the marker although the approval fingerprint is unchanged', async (reason, overrides) => {
    const goal = otherGoal([OTHER_TARGET])
    // Another open goal holds the target, so the approved item stays pending.
    await goal.run({others: [holder]})
    const fingerprint = goal.state()?.approvalFingerprint
    expect(fingerprint).toBeDefined()
    expect(goal.items()[0]).toMatchObject({status: 'pending'})

    const {counts} = await goal.run(overrides)

    expect(counts).toMatchObject({dispatched: 0, blocked: 1})
    expect(goal.createWorkflowDispatch).not.toHaveBeenCalled()
    expect(goal.state()?.approvalFingerprint).toBe(fingerprint)
    expect(goal.items()[0]).toMatchObject({status: 'blocked', refusalReason: reason})
  })
})

describe('runTrack — the caller policy', () => {
  const dispatched: DispatchItem = {
    id: 'item-1',
    target: OTHER_TARGET,
    promptHash: 'abcd1234abcd1234',
    status: 'dispatched',
    correlationId: 'corr-1',
    nonceHash: hashNonce('nonce-1'),
    epoch: 1_000,
  }

  async function track(options: {receiptBy?: string; registry?: GateEntry[]; tokens?: boolean} = {}) {
    const state: GoalState = {goal: 'goal-1', items: [dispatched], markerHash: ''}
    const marker = buildMarkerComment(state)
    const comments: MockComment[] = [{id: 1, body: marker, login: 'other-app[bot]'}]
    if (options.receiptBy !== undefined) {
      const body = buildResultMarker({correlationId: 'corr-1', nonce: 'nonce-1', status: 'noop', summary: 'Done.'})
      comments.push({id: 2, body, login: options.receiptBy})
    }
    const {octokit} = mockOctokit({comments})
    const stored = selectStateMarker([{author: {login: 'other-app[bot]'}, body: marker}], OTHER_POLICY.stateAuthors)
    if (stored === null) throw new TypeError('the fixture marker did not parse')
    await runTrack({
      policy: OTHER_POLICY,
      octokit,
      repo: OTHER_REPO,
      loadOpenGoalIssues: async () => [{issueNumber: 42, marker: stored}],
      loadRegistry: async () => options.registry ?? [gateEntryFor(OTHER_TARGET)],
      getRunConclusion: async () => undefined,
      hasTargetToken: () => options.tokens ?? true,
      now: () => 2_000,
    })
    return selectStateMarker(
      comments.map(comment => ({author: {login: comment.login}, body: comment.body})),
      OTHER_POLICY.stateAuthors,
    )?.state.items[0]
  }

  it('completes the item on a receipt of a receipt author', async () => {
    expect(await track({receiptBy: 'other-user'})).toMatchObject({status: 'completed'})
  })

  it('ignores a receipt written by a login that is only a state author', async () => {
    expect(await track({receiptBy: 'other-app[bot]'})).toStrictEqual(dispatched)
  })

  it('records why the registry gate refused a dispatched item', async () => {
    const item = await track({registry: [{...gateEntryFor(OTHER_TARGET), private: true}]})

    expect(item).toMatchObject({status: 'blocked', refusalReason: 'blocked-ineligible'})
  })

  it('records a missing target token as the reason', async () => {
    expect(await track({tokens: false})).toMatchObject({status: 'blocked', refusalReason: 'no-target-token'})
  })
})

describe('the state marker and the refusal reason', () => {
  const body = (item: Record<string, unknown>) =>
    `<!-- cross-repo-dispatch:${JSON.stringify({hash: 'h', state: {goal: 'goal-1', items: [item]}})} -->`
  const stored = {id: 'item-1', target: TARGET_A, promptHash: 'abcd1234abcd1234', status: 'blocked'}

  it('parses a marker written without the field', () => {
    expect(extractMarker(body(stored))?.state.items[0]).toStrictEqual(stored)
  })

  it.each(['blocked-not-onboarded', 'blocked-ineligible', 'blocked-archived', 'no-target-token'])(
    'parses the reason %s',
    refusalReason => {
      expect(extractMarker(body({...stored, refusalReason}))?.state.items[0]).toMatchObject({refusalReason})
    },
  )

  it.each(['ok', 'free text', 7])('rejects %j as a reason', refusalReason => {
    expect(extractMarker(body({...stored, refusalReason}))).toBeNull()
  })
})
