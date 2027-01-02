import type {DispatchItem, TrackerComment} from './dispatch-model.ts'
import {Buffer} from 'node:buffer'
import {afterEach, describe, expect, it, vi} from 'vitest'
import {FRO_BOT_POLICY, FRO_BOT_POLICY_ENV} from '../fixtures/fro-bot-policy.ts'
import {buildResultMarker, hashNonce} from './dispatch-receipts.ts'
import {
  buildDispatchReport,
  createReportClient,
  MAX_REPORT_BYTES,
  MAX_REPORT_ROWS,
  REPORT_WINDOW_MS,
  runDispatchReportCli,
  serializeReport,
  type DispatchReport,
  type DispatchReportClient,
  type ReportGoalIssue,
} from './dispatch-report.ts'

const NOW = 1_795_000_000_000
const HOUR = 3_600_000
const REPO = {owner: 'fro-bot', repo: '.github'}
const GOAL_URL = (number: number): string => `https://github.com/fro-bot/.github/issues/${number}`

function item(id: string, overrides: Partial<DispatchItem> = {}): DispatchItem {
  return {
    id,
    target: {owner: 'fro-bot', name: 'dashboard'},
    promptHash: 'abcdabcdabcdabcd',
    status: 'dispatched',
    epoch: NOW - HOUR,
    ...overrides,
  }
}

/** A state marker comment as the dispatcher writes it; `items` may be invalid on purpose. */
function marker(items: readonly unknown[], login = 'fro-bot[bot]'): TrackerComment {
  return {
    author: {login},
    body: `<!-- cross-repo-dispatch:${JSON.stringify({hash: 'h', state: {goal: 'goal', items}})} -->`,
  }
}

function receipt(overrides: {
  correlationId: string
  nonce: string
  status?: 'success' | 'noop' | 'failed' | 'declined' | 'countered'
  summary?: string
  login?: string
}): TrackerComment {
  return {
    author: {login: overrides.login ?? 'fro-bot[bot]'},
    body: buildResultMarker({
      correlationId: overrides.correlationId,
      nonce: overrides.nonce,
      status: overrides.status ?? 'success',
      summary: overrides.summary ?? 'SECRET-SUMMARY',
      // A `success` completes an item only with a pull request on its target (`fro-bot/dashboard` here).
      pr: 'https://github.com/fro-bot/dashboard/pull/1',
    }),
  }
}

interface FakeGoal {
  readonly state?: 'open' | 'closed'
  readonly comments: readonly TrackerComment[]
}

/** A client over scripted goals: the `open` list, the `all` list with `since`, and per-goal comments. */
function fakeClient(
  goals: Readonly<Record<number, FakeGoal>>,
  options: {
    unreadable?: readonly number[]
    /** Targets the token reads as not public (private, or a 404): `owner/name`. */
    nonPublic?: readonly string[]
    /** Targets whose read throws: `owner/name`. */
    failing?: readonly string[]
  } = {},
) {
  const listed: {state: string; since?: string}[] = []
  const checked: string[] = []
  const client: DispatchReportClient = {
    isPublicRepository: async target => {
      const name = `${target.owner}/${target.name}`
      checked.push(name)
      if (options.failing?.includes(name) === true) throw new Error('404 Not Found')
      return options.nonPublic?.includes(name) !== true
    },
    listGoalIssues: async query => {
      listed.push(query)
      return Object.entries(goals)
        .map(([number, goal]): ReportGoalIssue => ({number: Number(number), state: goal.state ?? 'open'}))
        .filter(issue => query.state === 'all' || issue.state === 'open')
    },
    listComments: async number => {
      if (options.unreadable?.includes(number) === true) throw new Error('read failed')
      return goals[number]?.comments ?? []
    },
  }
  return {client, listed, checked}
}

const rowsOf = (report: DispatchReport) => report.rows.map(row => [row.goal, row.item, row.status])

describe('the goals read', () => {
  it('lists the open goals and the goals updated in the last 24 hours, and reads each goal once', async () => {
    const {client, listed} = fakeClient({
      4359: {comments: [marker([item('item-1')])]},
      4400: {state: 'closed', comments: [marker([item('item-1')])]},
    })

    const report = await buildDispatchReport(client, REPO, NOW, FRO_BOT_POLICY)

    expect(listed).toStrictEqual([
      {state: 'open'},
      {state: 'all', since: new Date(NOW - REPORT_WINDOW_MS).toISOString()},
    ])
    expect(report.status).toBe('complete')
    expect(report.generatedAt).toBe(NOW)
    expect(report.rows.map(row => row.goal).toSorted()).toStrictEqual([GOAL_URL(4359), GOAL_URL(4400)])
  })

  it('is an empty complete report for no goals', async () => {
    const report = await buildDispatchReport(fakeClient({}).client, REPO, NOW, FRO_BOT_POLICY)

    expect(report).toStrictEqual({status: 'complete', generatedAt: NOW, truncated: false, unreadGoals: 0, rows: []})
  })
})

describe('the marker is the one selectStateMarker picks', () => {
  it('uses the older valid marker when a newer comment holds a malformed one', async () => {
    const older = marker([item('item-1', {runId: 101})])
    const newer: TrackerComment = {author: {login: 'fro-bot[bot]'}, body: '<!-- cross-repo-dispatch:{not json} -->'}
    const {client} = fakeClient({4359: {comments: [older, newer]}})

    const report = await buildDispatchReport(client, REPO, NOW, FRO_BOT_POLICY)

    expect(report.rows).toHaveLength(1)
    expect(report.rows[0]?.runId).toBe(101)
  })

  it('rejects a newer marker whose item has a string runId, as selectStateMarker does, and uses the older one', async () => {
    const older = marker([item('item-1', {runId: 101})])
    const newer = marker([{...item('item-1'), runId: '202'}])
    const {client} = fakeClient({4359: {comments: [older, newer]}})

    const report = await buildDispatchReport(client, REPO, NOW, FRO_BOT_POLICY)

    expect(report.rows.map(row => row.runId)).toStrictEqual([101])
  })

  it('rejects a newer marker with an item that lacks a promptHash, and one with an unknown status', async () => {
    const older = marker([item('item-1', {runId: 101})])
    const noHash = marker([{id: 'item-1', target: {owner: 'fro-bot', name: 'dashboard'}, status: 'dispatched'}])
    const oddStatus = marker([{...item('item-1'), status: 'finished'}])
    const {client} = fakeClient({4359: {comments: [older, noHash, oddStatus]}})

    const report = await buildDispatchReport(client, REPO, NOW, FRO_BOT_POLICY)

    expect(report.rows.map(row => row.runId)).toStrictEqual([101])
  })

  it('ignores a marker by anyone but fro-bot, even a newer one', async () => {
    const real = marker([item('item-1', {runId: 101})])
    const forged = marker([item('item-1', {runId: 999})], 'marcusrbrown')
    const {client} = fakeClient({4359: {comments: [real, forged]}})

    expect((await buildDispatchReport(client, REPO, NOW, FRO_BOT_POLICY)).rows.map(row => row.runId)).toStrictEqual([
      101,
    ])
  })

  it('gives a goal with no valid marker no rows, and the report is still complete', async () => {
    const {client} = fakeClient({4359: {comments: [{author: {login: 'fro-bot'}, body: 'no marker here'}]}})

    expect(await buildDispatchReport(client, REPO, NOW, FRO_BOT_POLICY)).toMatchObject({status: 'complete', rows: []})
  })
})

describe('items are settled by settleItem over the goal comments', () => {
  const nonce = 'raw-nonce-value'
  const confirmed = (overrides: Partial<DispatchItem> = {}) =>
    item('item-1', {correlationId: 'corr-1', nonceHash: hashNonce(nonce), ...overrides})

  it('settles a dispatched item completed by an authentic success receipt', async () => {
    const {client} = fakeClient({
      4359: {comments: [marker([confirmed()]), receipt({correlationId: 'corr-1', nonce})]},
    })

    expect(rowsOf(await buildDispatchReport(client, REPO, NOW, FRO_BOT_POLICY))).toStrictEqual([
      [GOAL_URL(4359), 'item-1', 'completed'],
    ])
  })

  it('settles a declined receipt as blocked with blockedReason declined', async () => {
    const {client} = fakeClient({
      4359: {comments: [marker([confirmed()]), receipt({correlationId: 'corr-1', nonce, status: 'declined'})]},
    })

    const [row] = (await buildDispatchReport(client, REPO, NOW, FRO_BOT_POLICY)).rows

    expect(row).toMatchObject({status: 'blocked', blockedReason: 'declined'})
  })

  it('leaves the item unsettled when the matching receipt carries a numeric pr, which parseResult rejects', async () => {
    const body = `<!-- fro-bot:cross-repo-result ${JSON.stringify({
      correlation_id: 'corr-1',
      nonce,
      status: 'success',
      summary: 's',
      pr: 618,
    })} -->`
    const {client} = fakeClient({
      4359: {comments: [marker([confirmed()]), {author: {login: 'fro-bot[bot]'}, body}]},
    })

    expect(rowsOf(await buildDispatchReport(client, REPO, NOW, FRO_BOT_POLICY))).toStrictEqual([
      [GOAL_URL(4359), 'item-1', 'dispatched'],
    ])
  })

  it('ignores a receipt with no string summary, a wrong nonce, another author or another correlation id', async () => {
    const noSummary: TrackerComment = {
      author: {login: 'fro-bot[bot]'},
      body: `<!-- fro-bot:cross-repo-result ${JSON.stringify({correlation_id: 'corr-1', nonce, status: 'declined'})} -->`,
    }
    const {client} = fakeClient({
      4359: {
        comments: [
          marker([confirmed()]),
          noSummary,
          receipt({correlationId: 'corr-1', nonce: 'wrong'}),
          receipt({correlationId: 'corr-1', nonce, login: 'marcusrbrown'}),
          receipt({correlationId: 'corr-other', nonce}),
        ],
      },
    })

    expect(rowsOf(await buildDispatchReport(client, REPO, NOW, FRO_BOT_POLICY))).toStrictEqual([
      [GOAL_URL(4359), 'item-1', 'dispatched'],
    ])
  })

  it('takes the earliest authentic receipt', async () => {
    const {client} = fakeClient({
      4359: {
        comments: [
          marker([confirmed()]),
          receipt({correlationId: 'corr-1', nonce, status: 'failed'}),
          receipt({correlationId: 'corr-1', nonce, status: 'success'}),
        ],
      },
    })

    expect((await buildDispatchReport(client, REPO, NOW, FRO_BOT_POLICY)).rows[0]?.status).toBe('failed')
  })

  it('reads a confirmed dispatched item with no receipt past 24 hours as needs-attention / no-receipt', async () => {
    const {client} = fakeClient({
      4359: {comments: [marker([confirmed({epoch: NOW - 25 * HOUR})])]},
    })

    expect((await buildDispatchReport(client, REPO, NOW, FRO_BOT_POLICY)).rows[0]).toMatchObject({
      status: 'needs-attention',
      needsAttentionReason: 'no-receipt',
    })
  })

  it('keeps an item in intent as it is, whatever receipt exists', async () => {
    const intent = confirmed({status: 'intent', epoch: undefined, intentAt: NOW - 2 * HOUR})
    const {client} = fakeClient({
      4359: {comments: [marker([intent]), receipt({correlationId: 'corr-1', nonce})]},
    })

    expect((await buildDispatchReport(client, REPO, NOW, FRO_BOT_POLICY)).rows[0]).toMatchObject({
      status: 'intent',
      intentAt: NOW - 2 * HOUR,
    })
  })

  it('emits the fields of a row and no other', async () => {
    const {client} = fakeClient({
      4359: {comments: [marker([confirmed({runId: 7, intentAt: NOW - 2 * HOUR})])]},
    })

    expect((await buildDispatchReport(client, REPO, NOW, FRO_BOT_POLICY)).rows[0]).toStrictEqual({
      goal: GOAL_URL(4359),
      item: 'item-1',
      target: 'fro-bot/dashboard',
      status: 'dispatched',
      runId: 7,
      epoch: NOW - HOUR,
      intentAt: NOW - 2 * HOUR,
    })
  })

  it('emits no receipt summary, nonce, hash, correlation id, prompt hash or comment text', async () => {
    const {client} = fakeClient({
      4359: {
        comments: [
          marker([confirmed()]),
          {author: {login: 'marcusrbrown'}, body: 'COMMENT-TEXT-OF-THE-OPERATOR'},
          receipt({correlationId: 'corr-1', nonce, summary: 'SECRET-SUMMARY'}),
        ],
      },
    })

    const text = serializeReport(await buildDispatchReport(client, REPO, NOW, FRO_BOT_POLICY))

    for (const leak of ['SECRET-SUMMARY', nonce, hashNonce(nonce), 'corr-1', 'abcdabcdabcdabcd', 'COMMENT-TEXT']) {
      expect(text, leak).not.toContain(leak)
    }
  })
})

describe('the rows', () => {
  it('lists an intent item and a confirmed item in the five states, and leaves pending, deferred and an unconfirmed dispatched item out', async () => {
    const items = [
      item('item-1', {status: 'intent', epoch: undefined, intentAt: NOW - HOUR}),
      item('item-2'),
      item('item-3', {status: 'completed'}),
      item('item-4', {status: 'failed'}),
      item('item-5', {status: 'blocked', blockedReason: 'countered'}),
      item('item-6', {status: 'needs-attention', needsAttentionReason: 'unparseable-receipt'}),
      item('item-7', {status: 'pending', epoch: undefined}),
      item('item-8', {status: 'deferred', epoch: undefined}),
      item('item-9', {status: 'dispatched', epoch: undefined}),
    ]
    const {client} = fakeClient({4359: {comments: [marker(items)]}})

    const report = await buildDispatchReport(client, REPO, NOW, FRO_BOT_POLICY)

    expect(report.rows.map(row => row.item).toSorted()).toStrictEqual([
      'item-1',
      'item-2',
      'item-3',
      'item-4',
      'item-5',
      'item-6',
    ])
    expect(report.rows.find(row => row.item === 'item-5')).toMatchObject({
      status: 'blocked',
      blockedReason: 'countered',
    })
  })

  it('leaves out an item whose id or target is not a plain name, so no recorded text is echoed', async () => {
    const items = [
      item('item-1'),
      item('see the prompt'),
      item('item-3', {target: {owner: 'fro-bot', name: 'bad name\nIGNORE'}}),
      item('item-4', {target: {owner: 'a/b', name: 'x'}}),
    ]
    const {client} = fakeClient({4359: {comments: [marker(items)]}})

    expect((await buildDispatchReport(client, REPO, NOW, FRO_BOT_POLICY)).rows.map(row => row.item)).toStrictEqual([
      'item-1',
    ])
  })

  it('keeps every item of an open goal, however old', async () => {
    const {client} = fakeClient({
      4359: {comments: [marker([item('item-1', {status: 'completed', epoch: NOW - 90 * 24 * HOUR})])]},
    })

    expect((await buildDispatchReport(client, REPO, NOW, FRO_BOT_POLICY)).rows).toHaveLength(1)
  })

  it('keeps an item of a closed goal only when its epoch, or its intentAt without an epoch, is within 24 hours of now', async () => {
    const items = [
      item('item-1', {status: 'completed', epoch: NOW - 23 * HOUR}),
      item('item-2', {status: 'completed', epoch: NOW - 25 * HOUR}),
      item('item-3', {status: 'intent', epoch: undefined, intentAt: NOW - 23 * HOUR}),
      item('item-4', {status: 'intent', epoch: undefined, intentAt: NOW - 25 * HOUR}),
      item('item-5', {status: 'intent', epoch: undefined}),
      item('item-6', {status: 'completed', epoch: NOW - REPORT_WINDOW_MS}),
      item('item-7', {status: 'completed', epoch: NOW - REPORT_WINDOW_MS - 1}),
    ]
    const {client} = fakeClient({4359: {state: 'closed', comments: [marker(items)]}})

    expect(
      (await buildDispatchReport(client, REPO, NOW, FRO_BOT_POLICY)).rows.map(row => row.item).toSorted(),
    ).toStrictEqual(['item-1', 'item-3', 'item-6'])
  })

  it('uses the epoch, not an older intentAt, to place a confirmed item in the window of a closed goal', async () => {
    const items = [item('item-1', {status: 'completed', epoch: NOW - HOUR, intentAt: NOW - 40 * HOUR})]
    const {client} = fakeClient({4359: {state: 'closed', comments: [marker(items)]}})

    expect((await buildDispatchReport(client, REPO, NOW, FRO_BOT_POLICY)).rows).toHaveLength(1)
  })

  it('lists the newest first, by epoch or intentAt, ties by goal then item order', async () => {
    const {client} = fakeClient({
      4359: {comments: [marker([item('item-1', {epoch: NOW - 5 * HOUR}), item('item-2', {epoch: NOW - HOUR})])]},
      4400: {
        comments: [
          marker([
            item('item-1', {status: 'intent', epoch: undefined, intentAt: NOW - 3 * HOUR}),
            item('item-2', {epoch: NOW - HOUR}),
          ]),
        ],
      },
    })

    expect(rowsOf(await buildDispatchReport(client, REPO, NOW, FRO_BOT_POLICY))).toStrictEqual([
      [GOAL_URL(4359), 'item-2', 'dispatched'],
      [GOAL_URL(4400), 'item-2', 'dispatched'],
      [GOAL_URL(4400), 'item-1', 'intent'],
      [GOAL_URL(4359), 'item-1', 'dispatched'],
    ])
  })

  it('caps the rows at 40, the newest, and reports truncated', async () => {
    const items = Array.from({length: MAX_REPORT_ROWS + 5}, (_, index) =>
      item(`item-${index + 1}`, {epoch: NOW - (index + 1) * 60_000}),
    )
    const {client} = fakeClient({4359: {comments: [marker(items)]}})

    const report = await buildDispatchReport(client, REPO, NOW, FRO_BOT_POLICY)

    expect(MAX_REPORT_ROWS).toBe(40)
    expect(report.rows).toHaveLength(40)
    expect(report.truncated).toBe(true)
    expect(report.rows[0]?.item).toBe('item-1')
    expect(report.rows.at(-1)?.item).toBe('item-40')
    expect(report.status).toBe('complete')
  })

  it('is not truncated at exactly 40 rows', async () => {
    const items = Array.from({length: 40}, (_, index) => item(`item-${index + 1}`, {epoch: NOW - (index + 1) * 60_000}))
    const {client} = fakeClient({4359: {comments: [marker(items)]}})

    expect((await buildDispatchReport(client, REPO, NOW, FRO_BOT_POLICY)).truncated).toBe(false)
  })

  it('applies the closed-goal window before the cap, so old items never crowd out the day', async () => {
    const old = Array.from({length: 45}, (_, index) =>
      item(`item-${index + 1}`, {status: 'completed', epoch: NOW - 30 * HOUR - index}),
    )
    const {client} = fakeClient({
      4359: {state: 'closed', comments: [marker(old)]},
      4400: {comments: [marker([item('item-1', {epoch: NOW - 20 * HOUR})])]},
    })

    const report = await buildDispatchReport(client, REPO, NOW, FRO_BOT_POLICY)

    expect(report.truncated).toBe(false)
    expect(rowsOf(report)).toStrictEqual([[GOAL_URL(4400), 'item-1', 'dispatched']])
  })
})

describe('only a target the token reads as public right now is a row', () => {
  const priv = {owner: 'fro-bot', name: 'secret-repo'}

  it('drops a stored target that is private now, or that 404s now, or whose read fails, with no name and no count', async () => {
    const items = [
      item('item-1'),
      item('item-2', {target: priv}),
      item('item-3', {target: {owner: 'fro-bot', name: 'gone-repo'}}),
      item('item-4', {target: {owner: 'fro-bot', name: 'flaky-repo'}}),
    ]
    const {client} = fakeClient(
      {4359: {comments: [marker(items)]}},
      {nonPublic: ['fro-bot/secret-repo'], failing: ['fro-bot/gone-repo', 'fro-bot/flaky-repo']},
    )

    const report = await buildDispatchReport(client, REPO, NOW, FRO_BOT_POLICY)
    const text = serializeReport(report)

    expect(report.rows.map(row => row.item)).toStrictEqual(['item-1'])
    expect(report.status).toBe('complete')
    expect(report.truncated).toBe(false)
    expect(report.unreadGoals).toBe(0)
    for (const leak of ['secret-repo', 'gone-repo', 'flaky-repo']) expect(text, leak).not.toContain(leak)
  })

  it('applies before the cap, so a dropped row never sets truncated and never takes a slot', async () => {
    const hidden = Array.from({length: 10}, (_, index) =>
      item(`item-${index + 1}`, {target: priv, epoch: NOW - (index + 1) * 1000}),
    )
    const shown = Array.from({length: MAX_REPORT_ROWS}, (_, index) =>
      item(`item-${index + 11}`, {epoch: NOW - HOUR - index * 1000}),
    )
    const {client} = fakeClient(
      {4359: {comments: [marker([...hidden, ...shown])]}},
      {nonPublic: ['fro-bot/secret-repo']},
    )

    const report = await buildDispatchReport(client, REPO, NOW, FRO_BOT_POLICY)

    expect(report.rows).toHaveLength(MAX_REPORT_ROWS)
    expect(report.truncated).toBe(false)
    expect(report.rows.every(row => row.target === 'fro-bot/dashboard')).toBe(true)
  })

  it('still truncates when more public rows than the cap qualify', async () => {
    const hidden = [item('item-1', {target: priv})]
    const shown = Array.from({length: MAX_REPORT_ROWS + 1}, (_, index) =>
      item(`item-${index + 2}`, {epoch: NOW - HOUR - index}),
    )
    const {client} = fakeClient(
      {4359: {comments: [marker([...hidden, ...shown])]}},
      {nonPublic: ['fro-bot/secret-repo']},
    )

    const report = await buildDispatchReport(client, REPO, NOW, FRO_BOT_POLICY)

    expect(report.rows).toHaveLength(MAX_REPORT_ROWS)
    expect(report.truncated).toBe(true)
  })

  it('reads each distinct target once per run, across items and goals', async () => {
    const other = {owner: 'marcusrbrown', name: 'metacogs'}
    const {client, checked} = fakeClient({
      4359: {comments: [marker([item('item-1'), item('item-2'), item('item-3', {target: other})])]},
      4400: {comments: [marker([item('item-1'), item('item-2', {target: other})])]},
    })

    await buildDispatchReport(client, REPO, NOW, FRO_BOT_POLICY)

    expect(checked.toSorted()).toStrictEqual(['fro-bot/dashboard', 'marcusrbrown/metacogs'])
  })

  it('reads no target for a goal with no row left to check, and none for an item that is not listed', async () => {
    const {client, checked} = fakeClient({
      4359: {comments: [marker([item('item-1', {status: 'pending', epoch: undefined})])]},
    })

    await buildDispatchReport(client, REPO, NOW, FRO_BOT_POLICY)

    expect(checked).toStrictEqual([])
  })
})

describe('a failed read is a fixed status, never a guess', () => {
  it('is failed with no rows when the goals cannot be listed', async () => {
    const client: DispatchReportClient = {
      listGoalIssues: async () => {
        throw new Error('503 SECRET-TEXT')
      },
      listComments: async () => [],
      isPublicRepository: async () => true,
    }

    const report = await buildDispatchReport(client, REPO, NOW, FRO_BOT_POLICY)

    expect(report).toStrictEqual({status: 'failed', generatedAt: NOW, truncated: false, unreadGoals: 0, rows: []})
  })

  it('is partial with the rows of the goals read in full, and the count of goals unread, when one goal cannot be read', async () => {
    const {client} = fakeClient(
      {
        4359: {comments: [marker([item('item-1')])]},
        4400: {comments: [marker([item('item-1')])]},
      },
      {unreadable: [4400]},
    )

    const report = await buildDispatchReport(client, REPO, NOW, FRO_BOT_POLICY)

    expect(report.status).toBe('partial')
    expect(report.unreadGoals).toBe(1)
    expect(rowsOf(report)).toStrictEqual([[GOAL_URL(4359), 'item-1', 'dispatched']])
  })
})

describe('serializeReport', () => {
  it('is one line of JSON with the status, the clock, truncated, unreadGoals and the rows', async () => {
    const {client} = fakeClient({4359: {comments: [marker([item('item-1')])]}})
    const text = serializeReport(await buildDispatchReport(client, REPO, NOW, FRO_BOT_POLICY))

    expect(text).not.toContain('\n')
    expect(Object.keys(JSON.parse(text) as object)).toStrictEqual([
      'status',
      'generatedAt',
      'truncated',
      'unreadGoals',
      'rows',
    ])
  })

  it('drops the oldest rows past the byte cap and says truncated', async () => {
    const items = Array.from({length: 30}, (_, index) => item(`item-${index + 1}`, {epoch: NOW - (index + 1) * 1000}))
    const {client} = fakeClient({4359: {comments: [marker(items)]}})
    const report = await buildDispatchReport(client, REPO, NOW, FRO_BOT_POLICY)

    const text = serializeReport(report, 2000)
    const parsed = JSON.parse(text) as DispatchReport

    expect(Buffer.byteLength(text)).toBeLessThanOrEqual(2000)
    expect(parsed.truncated).toBe(true)
    expect(parsed.rows.length).toBeLessThan(30)
    expect(parsed.rows[0]?.item).toBe('item-1')
  })

  it('fits the largest report the row cap allows under the byte cap', () => {
    const row = {
      goal: 'https://github.com/fro-bot/.github/issues/4999999',
      item: 'item-99',
      target: `${'o'.repeat(39)}/${'n'.repeat(100)}`,
      status: 'needs-attention' as const,
      needsAttentionReason: 'unparseable-receipt' as const,
      runId: 99_999_999_999_999,
      epoch: 1_795_000_000_000,
      intentAt: 1_795_000_000_000,
    }
    const report: DispatchReport = {
      status: 'partial',
      generatedAt: NOW,
      truncated: true,
      unreadGoals: 99,
      rows: Array.from({length: MAX_REPORT_ROWS}, () => row),
    }

    expect(Buffer.byteLength(serializeReport(report))).toBeLessThan(MAX_REPORT_BYTES)
    const parsed = JSON.parse(serializeReport(report)) as DispatchReport

    expect(parsed.truncated).toBe(true)
    expect(parsed.rows).toHaveLength(40)
  })
})

describe('createReportClient', () => {
  interface Issue {
    number: number
    state: string
    pull_request?: unknown
  }
  interface Comment {
    body: string | null
    user: {login: string} | null
  }

  function octokitOver(options: {
    issues?: Record<string, Issue[][]>
    comments?: Comment[][]
    repository?: unknown
    repositoryError?: boolean
  }) {
    const calls: Record<string, unknown>[] = []
    return {
      calls,
      rest: {
        repos: {
          get: async (params: Record<string, unknown>) => {
            calls.push({route: 'repo', ...params})
            if (options.repositoryError === true) throw new Error('404 Not Found')
            return {data: options.repository}
          },
        },
        issues: {
          listForRepo: async (params: Record<string, unknown>) => {
            calls.push({route: 'issues', ...params})
            const pages = options.issues?.[String(params.state)] ?? [[]]
            return {data: pages[Number(params.page) - 1] ?? []}
          },
          listComments: async (params: Record<string, unknown>) => {
            calls.push({route: 'comments', ...params})
            return {data: options.comments?.[Number(params.page) - 1] ?? []}
          },
        },
      },
    }
  }

  it('lists the label, state and since in pages of 100 until a short page, and drops pull requests', async () => {
    const full = Array.from({length: 100}, (_, index) => ({number: index + 1, state: 'open'}))
    const octokit = octokitOver({
      issues: {
        all: [
          full,
          [
            {number: 500, state: 'closed'},
            {number: 501, state: 'open', pull_request: {}},
          ],
        ],
      },
    })
    const client = createReportClient(octokit, REPO)

    const issues = await client.listGoalIssues({state: 'all', since: '2026-11-28T00:00:00.000Z'})

    expect(issues).toHaveLength(101)
    expect(issues.at(-1)).toStrictEqual({number: 500, state: 'closed'})
    expect(octokit.calls).toStrictEqual([
      {
        route: 'issues',
        owner: 'fro-bot',
        repo: '.github',
        labels: 'cross-repo-goal',
        state: 'all',
        since: '2026-11-28T00:00:00.000Z',
        per_page: 100,
        page: 1,
      },
      {
        route: 'issues',
        owner: 'fro-bot',
        repo: '.github',
        labels: 'cross-repo-goal',
        state: 'all',
        since: '2026-11-28T00:00:00.000Z',
        per_page: 100,
        page: 2,
      },
    ])
  })

  it.each([
    ['private false and visibility public', {private: false, visibility: 'public'}, true],
    ['private false and no visibility field', {private: false}, true],
    ['private true', {private: true, visibility: 'private'}, false],
    ['private false with visibility private', {private: false, visibility: 'private'}, false],
    ['visibility internal', {private: false, visibility: 'internal'}, false],
    ['no private field', {visibility: 'public'}, false],
    ['an empty answer', {}, false],
    ['no data', undefined, false],
  ])('reads a repository as public only on %s', async (_label, repository, expected) => {
    const octokit = octokitOver({repository})

    expect(await createReportClient(octokit, REPO).isPublicRepository({owner: 'fro-bot', name: 'dashboard'})).toBe(
      expected,
    )
    expect(octokit.calls).toStrictEqual([{route: 'repo', owner: 'fro-bot', repo: 'dashboard'}])
  })

  it('reads a repository whose read throws, such as a 404, as not public', async () => {
    const octokit = octokitOver({repositoryError: true})

    expect(await createReportClient(octokit, REPO).isPublicRepository({owner: 'fro-bot', name: 'gone'})).toBe(false)
  })

  it('omits since when the query has none', async () => {
    const octokit = octokitOver({issues: {open: [[{number: 4359, state: 'open'}]]}})

    await createReportClient(octokit, REPO).listGoalIssues({state: 'open'})

    expect(octokit.calls[0]).not.toHaveProperty('since')
  })

  it('reads every page of comments, oldest first, mapping a missing user and body to empty text', async () => {
    const full = Array.from({length: 100}, (_, index) => ({body: `c${index}`, user: {login: 'fro-bot'}}))
    const octokit = octokitOver({comments: [full, [{body: null, user: null}]]})

    const comments = await createReportClient(octokit, REPO).listComments(4359)

    expect(comments).toHaveLength(101)
    expect(comments[0]).toStrictEqual({author: {login: 'fro-bot'}, body: 'c0'})
    expect(comments.at(-1)).toStrictEqual({author: {login: ''}, body: ''})
    expect(octokit.calls.map(call => [call.issue_number, call.per_page, call.page])).toStrictEqual([
      [4359, 100, 1],
      [4359, 100, 2],
    ])
  })
})

describe('the two author lists', () => {
  const authors = {stateAuthors: new Set(['state-app[bot]']), receiptAuthors: new Set(['receipt-user'])}
  const dispatched = item('item-1', {correlationId: 'corr', nonceHash: hashNonce('nonce')})
  const statuses = async (comments: readonly TrackerComment[]) => {
    const {client} = fakeClient({4359: {comments}})
    const report = await buildDispatchReport(client, REPO, NOW, authors)
    return report.rows.map(row => row.status)
  }

  it('reads the state from a state author and the receipt from a receipt author', async () => {
    const comments = [
      marker([dispatched], 'state-app[bot]'),
      receipt({correlationId: 'corr', nonce: 'nonce', status: 'noop', login: 'receipt-user'}),
    ]

    expect(await statuses(comments)).toStrictEqual(['completed'])
  })

  it('ignores a marker written by a login that is only a receipt author', async () => {
    expect(await statuses([marker([dispatched], 'receipt-user')])).toStrictEqual([])
  })

  it('ignores a receipt written by a login that is only a state author', async () => {
    const comments = [
      marker([dispatched], 'state-app[bot]'),
      receipt({correlationId: 'corr', nonce: 'nonce', status: 'noop', login: 'state-app[bot]'}),
    ]

    expect(await statuses(comments)).toStrictEqual(['dispatched'])
  })
})

describe('runDispatchReportCli', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  const run = async (env: Record<string, string | undefined>, deps: Parameters<typeof runDispatchReportCli>[2]) => {
    const out: string[] = []
    const outputs: string[] = []
    await runDispatchReportCli(
      {...FRO_BOT_POLICY_ENV, ...env, GITHUB_OUTPUT: '/runner/output'},
      {stdout: text => out.push(text)},
      {...deps, append: (_path, content) => outputs.push(content)},
    )
    return {stdout: out.join(''), output: outputs.join('')}
  }

  it('writes the report as the one `rows` output and prints one status line', async () => {
    const {client} = fakeClient({4359: {comments: [marker([item('item-1')])]}})

    const result = await run({GITHUB_TOKEN: 't', GITHUB_REPOSITORY: 'fro-bot/.github'}, {client, now: () => NOW})

    expect(result.stdout).toBe('dispatch-report: complete, 1 row\n')
    expect(result.output.startsWith('rows={"status":"complete","generatedAt":')).toBe(true)
    expect(result.output.endsWith('}\n')).toBe(true)
    expect(result.output.split('\n').filter(Boolean)).toHaveLength(1)
  })

  it('prints the plural and the truncation in the status line', async () => {
    const items = Array.from({length: 41}, (_, index) => item(`item-${index + 1}`, {epoch: NOW - (index + 1) * 60_000}))
    const {client} = fakeClient({4359: {comments: [marker(items)]}})

    const result = await run({GITHUB_TOKEN: 't', GITHUB_REPOSITORY: 'fro-bot/.github'}, {client, now: () => NOW})

    expect(result.stdout).toBe('dispatch-report: complete, 40 rows (truncated)\n')
  })

  it('is failed with no rows when the token or the repository is missing, and reads nothing', async () => {
    const {client, listed} = fakeClient({})

    for (const env of [
      {GITHUB_REPOSITORY: 'fro-bot/.github'},
      {GITHUB_TOKEN: 't'},
      {GITHUB_TOKEN: 't', GITHUB_REPOSITORY: 'nope'},
    ]) {
      const result = await run(env, {client, now: () => NOW})

      expect(result.stdout).toBe('dispatch-report: failed, 0 rows\n')
      expect(JSON.parse(result.output.slice('rows='.length))).toMatchObject({status: 'failed', rows: []})
    }
    expect(listed).toStrictEqual([])
  })

  it('is failed, not thrown, when the client throws', async () => {
    const client: DispatchReportClient = {
      listGoalIssues: async () => {
        throw new Error('boom')
      },
      listComments: async () => [],
      isPublicRepository: async () => true,
    }

    const result = await run({GITHUB_TOKEN: 't', GITHUB_REPOSITORY: 'fro-bot/.github'}, {client, now: () => NOW})

    expect(result.stdout).toBe('dispatch-report: failed, 0 rows\n')
  })

  it('prints the report when GITHUB_OUTPUT is not set, so the step still succeeds', async () => {
    const out: string[] = []
    const {client} = fakeClient({})

    await runDispatchReportCli(
      {...FRO_BOT_POLICY_ENV, GITHUB_TOKEN: 't', GITHUB_REPOSITORY: 'fro-bot/.github'},
      {stdout: text => out.push(text)},
      {client, now: () => NOW},
    )

    expect(out.join('')).toBe('dispatch-report: complete, 0 rows\n')
  })

  it.each(Object.keys(FRO_BOT_POLICY_ENV).flatMap(name => [undefined, ''].map(value => [name, value] as const)))(
    'throws on %s set to %j before it reads anything, and writes no output',
    async (name, value) => {
      const {client, listed} = fakeClient({})
      const written: string[] = []

      await expect(
        runDispatchReportCli(
          {
            ...FRO_BOT_POLICY_ENV,
            GITHUB_TOKEN: 't',
            GITHUB_REPOSITORY: 'fro-bot/.github',
            GITHUB_OUTPUT: '/runner/output',
            [name]: value,
          },
          {stdout: text => written.push(text)},
          {client, now: () => NOW, append: (_path, content) => written.push(content)},
        ),
      ).rejects.toThrow(`cross-repo-dispatch: ${name} is required`)
      expect(listed).toStrictEqual([])
      expect(written).toStrictEqual([])
    },
  )
})
