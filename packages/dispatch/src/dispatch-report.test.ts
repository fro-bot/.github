import type {DispatchItem, TrackerComment} from './dispatch-model.ts'
import {Buffer} from 'node:buffer'
import {afterEach, describe, expect, it, vi} from 'vitest'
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
    }),
  }
}

interface FakeGoal {
  readonly state?: 'open' | 'closed'
  readonly comments: readonly TrackerComment[]
}

/** A client over scripted goals: the `open` list, the `all` list with `since`, and per-goal comments. */
function fakeClient(goals: Readonly<Record<number, FakeGoal>>, options: {unreadable?: readonly number[]} = {}) {
  const listed: {state: string; since?: string}[] = []
  const client: DispatchReportClient = {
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
  return {client, listed}
}

const rowsOf = (report: DispatchReport) => report.rows.map(row => [row.goal, row.item, row.status])

describe('the goals read', () => {
  it('lists the open goals and the goals updated in the last 24 hours, and reads each goal once', async () => {
    const {client, listed} = fakeClient({
      4359: {comments: [marker([item('item-1')])]},
      4400: {state: 'closed', comments: [marker([item('item-1')])]},
    })

    const report = await buildDispatchReport(client, REPO, NOW)

    expect(listed).toStrictEqual([
      {state: 'open'},
      {state: 'all', since: new Date(NOW - REPORT_WINDOW_MS).toISOString()},
    ])
    expect(report.status).toBe('complete')
    expect(report.generatedAt).toBe(NOW)
    expect(report.rows.map(row => row.goal).toSorted()).toStrictEqual([GOAL_URL(4359), GOAL_URL(4400)])
  })

  it('is an empty complete report for no goals', async () => {
    const report = await buildDispatchReport(fakeClient({}).client, REPO, NOW)

    expect(report).toStrictEqual({status: 'complete', generatedAt: NOW, truncated: false, unreadGoals: 0, rows: []})
  })
})

describe('the marker is the one selectStateMarker picks', () => {
  it('uses the older valid marker when a newer comment holds a malformed one', async () => {
    const older = marker([item('item-1', {runId: 101})])
    const newer: TrackerComment = {author: {login: 'fro-bot[bot]'}, body: '<!-- cross-repo-dispatch:{not json} -->'}
    const {client} = fakeClient({4359: {comments: [older, newer]}})

    const report = await buildDispatchReport(client, REPO, NOW)

    expect(report.rows).toHaveLength(1)
    expect(report.rows[0]?.runId).toBe(101)
  })

  it('rejects a newer marker whose item has a string runId, as selectStateMarker does, and uses the older one', async () => {
    const older = marker([item('item-1', {runId: 101})])
    const newer = marker([{...item('item-1'), runId: '202'}])
    const {client} = fakeClient({4359: {comments: [older, newer]}})

    const report = await buildDispatchReport(client, REPO, NOW)

    expect(report.rows.map(row => row.runId)).toStrictEqual([101])
  })

  it('rejects a newer marker with an item that lacks a promptHash, and one with an unknown status', async () => {
    const older = marker([item('item-1', {runId: 101})])
    const noHash = marker([{id: 'item-1', target: {owner: 'fro-bot', name: 'dashboard'}, status: 'dispatched'}])
    const oddStatus = marker([{...item('item-1'), status: 'finished'}])
    const {client} = fakeClient({4359: {comments: [older, noHash, oddStatus]}})

    const report = await buildDispatchReport(client, REPO, NOW)

    expect(report.rows.map(row => row.runId)).toStrictEqual([101])
  })

  it('ignores a marker by anyone but fro-bot, even a newer one', async () => {
    const real = marker([item('item-1', {runId: 101})])
    const forged = marker([item('item-1', {runId: 999})], 'marcusrbrown')
    const {client} = fakeClient({4359: {comments: [real, forged]}})

    expect((await buildDispatchReport(client, REPO, NOW)).rows.map(row => row.runId)).toStrictEqual([101])
  })

  it('gives a goal with no valid marker no rows, and the report is still complete', async () => {
    const {client} = fakeClient({4359: {comments: [{author: {login: 'fro-bot'}, body: 'no marker here'}]}})

    expect(await buildDispatchReport(client, REPO, NOW)).toMatchObject({status: 'complete', rows: []})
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

    expect(rowsOf(await buildDispatchReport(client, REPO, NOW))).toStrictEqual([
      [GOAL_URL(4359), 'item-1', 'completed'],
    ])
  })

  it('settles a declined receipt as blocked with blockedReason declined', async () => {
    const {client} = fakeClient({
      4359: {comments: [marker([confirmed()]), receipt({correlationId: 'corr-1', nonce, status: 'declined'})]},
    })

    const [row] = (await buildDispatchReport(client, REPO, NOW)).rows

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

    expect(rowsOf(await buildDispatchReport(client, REPO, NOW))).toStrictEqual([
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

    expect(rowsOf(await buildDispatchReport(client, REPO, NOW))).toStrictEqual([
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

    expect((await buildDispatchReport(client, REPO, NOW)).rows[0]?.status).toBe('failed')
  })

  it('reads a confirmed dispatched item with no receipt past 24 hours as needs-attention / no-receipt', async () => {
    const {client} = fakeClient({
      4359: {comments: [marker([confirmed({epoch: NOW - 25 * HOUR})])]},
    })

    expect((await buildDispatchReport(client, REPO, NOW)).rows[0]).toMatchObject({
      status: 'needs-attention',
      needsAttentionReason: 'no-receipt',
    })
  })

  it('keeps an item in intent as it is, whatever receipt exists', async () => {
    const intent = confirmed({status: 'intent', epoch: undefined, intentAt: NOW - 2 * HOUR})
    const {client} = fakeClient({
      4359: {comments: [marker([intent]), receipt({correlationId: 'corr-1', nonce})]},
    })

    expect((await buildDispatchReport(client, REPO, NOW)).rows[0]).toMatchObject({
      status: 'intent',
      intentAt: NOW - 2 * HOUR,
    })
  })

  it('emits the fields of a row and no other', async () => {
    const {client} = fakeClient({
      4359: {comments: [marker([confirmed({runId: 7, intentAt: NOW - 2 * HOUR})])]},
    })

    expect((await buildDispatchReport(client, REPO, NOW)).rows[0]).toStrictEqual({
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

    const text = serializeReport(await buildDispatchReport(client, REPO, NOW))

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

    const report = await buildDispatchReport(client, REPO, NOW)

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

    expect((await buildDispatchReport(client, REPO, NOW)).rows.map(row => row.item)).toStrictEqual(['item-1'])
  })

  it('keeps every item of an open goal, however old', async () => {
    const {client} = fakeClient({
      4359: {comments: [marker([item('item-1', {status: 'completed', epoch: NOW - 90 * 24 * HOUR})])]},
    })

    expect((await buildDispatchReport(client, REPO, NOW)).rows).toHaveLength(1)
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

    expect((await buildDispatchReport(client, REPO, NOW)).rows.map(row => row.item).toSorted()).toStrictEqual([
      'item-1',
      'item-3',
      'item-6',
    ])
  })

  it('uses the epoch, not an older intentAt, to place a confirmed item in the window of a closed goal', async () => {
    const items = [item('item-1', {status: 'completed', epoch: NOW - HOUR, intentAt: NOW - 40 * HOUR})]
    const {client} = fakeClient({4359: {state: 'closed', comments: [marker(items)]}})

    expect((await buildDispatchReport(client, REPO, NOW)).rows).toHaveLength(1)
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

    expect(rowsOf(await buildDispatchReport(client, REPO, NOW))).toStrictEqual([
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

    const report = await buildDispatchReport(client, REPO, NOW)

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

    expect((await buildDispatchReport(client, REPO, NOW)).truncated).toBe(false)
  })

  it('applies the closed-goal window before the cap, so old items never crowd out the day', async () => {
    const old = Array.from({length: 45}, (_, index) =>
      item(`item-${index + 1}`, {status: 'completed', epoch: NOW - 30 * HOUR - index}),
    )
    const {client} = fakeClient({
      4359: {state: 'closed', comments: [marker(old)]},
      4400: {comments: [marker([item('item-1', {epoch: NOW - 20 * HOUR})])]},
    })

    const report = await buildDispatchReport(client, REPO, NOW)

    expect(report.truncated).toBe(false)
    expect(rowsOf(report)).toStrictEqual([[GOAL_URL(4400), 'item-1', 'dispatched']])
  })
})

describe('a failed read is a fixed status, never a guess', () => {
  it('is failed with no rows when the goals cannot be listed', async () => {
    const client: DispatchReportClient = {
      listGoalIssues: async () => {
        throw new Error('503 SECRET-TEXT')
      },
      listComments: async () => [],
    }

    const report = await buildDispatchReport(client, REPO, NOW)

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

    const report = await buildDispatchReport(client, REPO, NOW)

    expect(report.status).toBe('partial')
    expect(report.unreadGoals).toBe(1)
    expect(rowsOf(report)).toStrictEqual([[GOAL_URL(4359), 'item-1', 'dispatched']])
  })
})

describe('serializeReport', () => {
  it('is one line of JSON with the status, the clock, truncated, unreadGoals and the rows', async () => {
    const {client} = fakeClient({4359: {comments: [marker([item('item-1')])]}})
    const text = serializeReport(await buildDispatchReport(client, REPO, NOW))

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
    const report = await buildDispatchReport(client, REPO, NOW)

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

  function octokitOver(options: {issues?: Record<string, Issue[][]>; comments?: Comment[][]}) {
    const calls: Record<string, unknown>[] = []
    return {
      calls,
      rest: {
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

describe('runDispatchReportCli', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  const run = async (env: Record<string, string | undefined>, deps: Parameters<typeof runDispatchReportCli>[2]) => {
    const out: string[] = []
    const outputs: string[] = []
    await runDispatchReportCli(
      {...env, GITHUB_OUTPUT: '/runner/output'},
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
    }

    const result = await run({GITHUB_TOKEN: 't', GITHUB_REPOSITORY: 'fro-bot/.github'}, {client, now: () => NOW})

    expect(result.stdout).toBe('dispatch-report: failed, 0 rows\n')
  })

  it('prints the report when GITHUB_OUTPUT is not set, so the step still succeeds', async () => {
    const out: string[] = []
    const {client} = fakeClient({})

    await runDispatchReportCli(
      {GITHUB_TOKEN: 't', GITHUB_REPOSITORY: 'fro-bot/.github'},
      {stdout: text => out.push(text)},
      {client, now: () => NOW},
    )

    expect(out.join('')).toBe('dispatch-report: complete, 0 rows\n')
  })
})
