---
title: "feat: Report context and cost per job kind in the daily trace audit"
type: feat
status: complete
date: 2026-11-29
origin: docs/brainstorms/2026-11-28-trace-audit-requirements.md
---

# feat: Report context and cost per job kind in the daily trace audit

## Overview

The daily trace audit gains a Context and Cost section. For each job kind it reports the day's model calls, the first model call's input size, the cache hit rate and the cost. Observe copies the section into the daily report. A prompt trim can then cite a before number from one report and an after number from a later one.

## Problem Frame

Feature 2 of the origin document is one line: prompt size per job kind, cache hit rate and cost per run kind, measured by the same step, with each prompt trim a fix that has a before and after number (see origin: Scope Boundaries, Later features). Cost has been unmeasured: earlier research found tokens and cost only in job summaries, and fro-bot/agent#2227 asks the action for usage outputs.

The trace stores already hold the data. Langfuse computes a real cost for every model call, and Tempo spans carry input, cache-read, cache-write and output tokens. Both carry the run's `job`, `repository` and `run_id` metadata from 2026-11-25 on. Over the 24 hours to 2026-11-29 12:00Z, public repositories cost about $119: the `fro-bot` job (PR review and mentions) $66, `test-action` $25 and Observe $10.60, with cache hit rates between 88% and 96%.

## Requirements Trace

- R1. The trace step reports, per committed job kind, the day's model calls, the first call's input tokens (p50 and p95 over a bounded sample of the day's runs, with the sample size), the cache hit rate and the cost (origin: Later features 1).
- R2. The daily reports are the history: a prompt trim's before and after numbers come from the reports before and after it merges. No baseline is computed.
- R3. Every read is limited to the step's confirmed-public candidate repositories (origin R3). A job kind with no public calls that day prints `0` and dashes; a failed or incomplete read prints `unknown`, never a number.
- R4. Rows appear only for job kinds named in a committed list. Runs of any other job fold into one `other jobs` row. The only job labels in the handoff are copied from that list (origin R10).
- R5. Observe copies the section into its report as data, with no streak, attention key or tracking issue (origin R11, R12 unchanged for classes).
- R6. The section carries its own status line. Its completeness never changes the handoff's `Result:` line, so a failed cost read never stops a class streak.
- R7. The handoff's first four lines, the publisher and Observe's eight fixed Trace Findings lines stay as they are.

## Scope Boundaries

- No stored history, dashboard or chart. The daily report is the record.
- No change to `token-outlier` or any class; the section is a measurement beside the classes.
- No automatic before/after pairing. A trim's PR cites the reports it compares.
- No per-repository cost breakdown in the handoff.

### Deferred to Separate Tasks

- Usage step outputs in the action itself: fro-bot/agent#2227. This plan answers the measurement need from traces, so that issue's remaining value is in-run outputs only.
- Improvement Metrics integration: deferred by the origin document.

## Context & Research

### Relevant Code and Patterns

- `.github/workflows/fro-bot.yaml` `TRACE_AUDIT` (the trace step's prompt: CLASS LIST, QUERIES, READING RULES, HANDOFF) and the `fro-bot-trace-audit` job.
- `fro-bot-trace-audit-publish` validate step: checks the size cap (60000 bytes), NUL bytes and lines 1-4 only, so a new section needs no validator change.
- `trace-classes.json`: shared attributes (`repository_attribute`, `job_attribute`, `run_id_attribute`, `self_job`, `exclude_services`, `exclude_environments`) and the classes. The validator lives in `scripts/trace-classes.test.ts`.
- Observe's `TRACE FINDINGS LOOKUP` and `TRACE FINDINGS SECTION`, and the report skeleton order (`### Remediation Learnings`, `### Trace Findings`, `### Needs Human Attention`).
- `scripts/fro-bot-workflow.test.ts` (trace prompt and Observe pins, including the "nothing leaks into other prompts" block) and `scripts/trace-audit-publish.test.ts`.

### Institutional Learnings

- `docs/solutions/integration-issues/a-tempo-count-through-mcp-grafana-is-a-range-read-unless-you-say-instant-2026-11-29.md`: count with instant reads; a range sum crosses the window.
- `docs/solutions/best-practices/a-status-line-must-not-mean-two-things-2026-11-14.md`: zero, unavailable and partial must read differently.
- `docs/solutions/best-practices/observability-before-structural-change-2026-06-09.md`: measure before trimming.
- `docs/solutions/best-practices/agent-drafts-trusted-publish-split-2026-10-10.md`, items 10-12: the handoff and publisher split this extends.

### External References

None needed. Store semantics were read live through the trace MCP servers (Langfuse `getMetricsSchema` and `queryMetrics`, Tempo span attributes).

## Prior-Art Survey

```json
{
  "schema_version": 2,
  "verdict": "extend",
  "scope": "fro-bot/.github: .github/workflows/fro-bot.yaml, trace-classes.json, scripts/{fro-bot-workflow,trace-audit-publish,trace-classes}.test.ts, packages/reports, docs/{brainstorms,plans}",
  "freshness": {
    "vcs_reference": "origin/main f03b352e32a2fe92946a0597a4e03d83d867f5dc"
  },
  "budget": {
    "max_search_passes": 6,
    "max_candidate_inspections": 12,
    "exhausted": false
  },
  "candidates": [
    {
      "path_or_symbol": ".github/workflows/fro-bot.yaml TRACE_AUDIT and fro-bot-trace-audit",
      "description": "the one step that reads traces and writes the handoff",
      "disposition": "extend"
    },
    {
      "path_or_symbol": ".github/workflows/fro-bot.yaml fro-bot-trace-audit-publish validate step",
      "description": "checks the handoff's size and first four lines",
      "disposition": "reuse"
    },
    {
      "path_or_symbol": "trace-classes.json",
      "description": "committed shared attributes and failure classes for the trace step",
      "disposition": "extend"
    },
    {
      "path_or_symbol": "trace-classes.json class token-outlier",
      "description": "counts calls whose input exceeds 200,000 tokens",
      "disposition": "insufficient",
      "insufficiency_reason": "one threshold count with a streak; no cache, cost or per-job distribution"
    },
    {
      "path_or_symbol": ".github/workflows/fro-bot.yaml Observe TRACE FINDINGS LOOKUP and SECTION",
      "description": "reads the handoff and writes the Trace Findings report section",
      "disposition": "extend"
    },
    {
      "path_or_symbol": "packages/reports/src/improvement-metrics-core.ts",
      "description": "counts solution-doc classes and proposal issues",
      "disposition": "insufficient",
      "insufficiency_reason": "reads no trace or cost data, and the origin defers trace data out of it"
    }
  ]
}
```

## Key Technical Decisions

- **Prompt size is the first model call's input per run.** Every later call carries the conversation so far, so per-call input measures conversation length, not the prompt. The first call is the prompt plus tool definitions, which a trim changes.
- **A run is repository, run ID, job and attempt.** One run can produce several Langfuse traces, so the first call is the earliest generation across every trace with that key, never per trace.
- **First-call size uses the newest 20 attempts per job kind, read exactly.** A full read of the busiest job kind (`fro-bot`, about 3,500 calls a day) is at least 35 Langfuse pages, which does not fit beside the class reads. The step lists the job kind's attempts from Langfuse root observations ordered by start time, keeps the newest 20 from confirmed-public repositories, and for each reads its earliest generation filtered by run ID, attempt and job across all its traces. No Tempo search is used, since its completeness can't be shown. The row prints the sample size.
- **The class handoff is written first.** The step writes the full class handoff, then reads context and cost and appends the section. The cost reads stop at a fixed cutoff that leaves time to finish and exit, checked against `date -u` before each read. The composite does not bound a call today: it keeps an operator's `mcp.timeout` and sets none of its own. Implementation establishes the effective per-call bound for both trace servers at the pinned agent, and pins one in `traces-mcp-config` if none holds. No cost read or retry starts unless the time left covers that bound plus writing the section and exiting, so a slow read can never time the step out and lose the class handoff.
- **Cache hit rate counts only calls that report usage.** On such a call a missing cache-read attribute is 0; a job kind with no such calls, or zero input tokens, prints a dash.
- **Model calls, not runs.** The row counts the day's model calls from Langfuse, an exact count. Counting distinct runs would need every attempt listed over the whole window, which the first-call sample avoids; the sample size sits in its own column.
- **Public-only at collection, like the class counts.** The table follows the rule the handoff's class counts already follow: every figure comes from repositories `gh repo view` confirmed public in the same run, and the table names none of them. Observe copies it as it copies the class counts.
- **The section has its own status.** Observe counts a class streak only on a complete `Result:`, so tying a cost read to that line would let a slow baseline stop class tracking.
- **Cost from Langfuse, tokens and cache from Tempo.** Langfuse prices every call (`totalCost`), including tiered prices; the plugin's own `fro_bot.usage.cost_usd` was seen at 0 where Langfuse had a cost. Tempo sums tokens by job in one query per repository. Langfuse cannot group by metadata, and its metadata filters are conjunctive, so cost takes one query per confirmed-public repository and job pair that Tempo shows had runs. The step sums only completed results.
- **Cache hit rate is cache-read input over total input.** Tempo's `gen_ai.usage.input_tokens` includes cached tokens, and the two stores agree on it.
- **The job-kind list lives in `trace-classes.json`.** It is the committed vocabulary the step already reads. A list keeps trace-read job names out of the handoff, and an unlisted job folds into `other jobs`.
- **Attribute in the selector for every Tempo sum.** A sum over an attribute not constrained in the selector returned a fraction of the true total in testing, so each sum puts `<attribute> > 0` in the selector (the attribute it sums).
- **No computed baseline.** A 7-day median would need each day's repository and job pairs found again (about 200 more reads a day), because a pair idle today still cost money earlier in the week. The daily reports already carry each day's figures.
- **No streak or key.** Cost is a distribution with no failure meaning; trimming decisions stay with the operator.

## Open Questions

### Resolved During Planning

- Is the data available? Yes, verified live: per-call tokens, cache and cost, tagged by job since 2026-11-25.
- Replace `token-outlier`? No. It stays a failure class with a streak.
- Where does Observe put it? A `### Context and Cost` section right after `### Trace Findings`.

### Deferred to Implementation

- **The effective per-call timeout of the trace servers.** Read from the pinned agent and OpenCode source, or measured; if no bound holds, pin one in `.github/actions/traces-mcp-config/action.yaml` with its test.
- **Exact page sizes and the cutoff time.** The first-call read is fixed (see Key Technical Decisions); the number of attempts listed per job kind and the cutoff minute are set from the live branch dispatch before merge.

## High-Level Technical Design

> *This illustrates the intended approach and is directional guidance for review, not implementation specification. The implementing agent should treat it as context, not code to reproduce.*

Handoff section, after `### Other`:

```text
### Context and Cost
Status: complete | partial — <what was not read> | failed — <the read that failed>
Window: <start> to <end> (UTC), public repositories only.
| Job kind | Model calls | First call p50 / p95 (tokens, n) | Cache hit | Cost (USD) |
| fro-bot | 112 | 63,000 / 226,000 (20) | 93.1% | 66.30 |
| fro-bot-observe | 1 | ... |
| other jobs | ... |
| total | ... |
```

A failed read puts `unknown` in its cells; a job kind with no calls prints `0` and dashes. Observe copies the table under its own heading with one sentence in its own words when the section is missing or partial.

## Implementation Units

- [x] **Unit 1: Committed job kinds and usage attributes**

**Goal:** `trace-classes.json` names the job kinds the section reports and the usage attributes the step reads.

**Requirements:** R4

**Dependencies:** None

**Files:**
- Modify: `trace-classes.json`
- Test: `scripts/trace-classes.test.ts`

**Approach:**
- Add a `context_cost` object: `job_kinds` (the jobs seen with public runs: `fro-bot`, `fro-bot-observe`, `fro-bot-remediate`, `fro-bot-trace-audit`, `survey-repo`, `test-action`, `run`, `fro-bot-content`, `fro-bot-scheduled`, `fro-bot-storage`) and the attribute names for input, cache-read and output tokens.
- Classes stay unchanged; the eight-key pin stays.

**Patterns to follow:** the shared top-level attribute fields and the in-test validator.

**Test scenarios:**
- Happy path: the file parses, `job_kinds` is a non-empty list of unique non-blank strings, and each attribute name is a non-blank string.
- Edge case: `self_job` may appear in `job_kinds`; `other jobs` may not, since it is the fold row.
- Error path: a duplicate job kind, an empty list or a missing attribute fails the validator.

**Verification:** the class tests pass with the new block and the eight class keys unchanged.

- [x] **Unit 2: Trace step reads and writes the section**

**Goal:** `TRACE_AUDIT` gains CONTEXT AND COST reading rules and the handoff section.

**Requirements:** R1, R2, R3, R4, R6, R7

**Dependencies:** Unit 1

**Files:**
- Modify: `.github/workflows/fro-bot.yaml` (`TRACE_AUDIT`); `.github/actions/traces-mcp-config/action.yaml` only if a call timeout must be pinned
- Test: `scripts/fro-bot-workflow.test.ts`, `scripts/trace-audit-publish.test.ts`, the composite's test if it changes

**Approach:**
- Read rules: the same window and public candidate list as the classes, the self job and excluded services or environments removed, instant Tempo reads with the summed attribute in the selector, Langfuse cost per confirmed-public repository and job pair, first call of the newest 20 attempts per job kind as Key Technical Decisions describes, cache hit over calls that report usage.
- Order: write the class handoff first, then read and append the section after `### Other`, with its own `Status:` line; stop the cost reads at the cutoff; `unknown` for a failed, incomplete or cut-off read, never a guess.
- Amend both handoff sentences: the identifier ban admits job-kind labels copied from the committed list only, and the "contains only" list admits the section's numbers, its status line and the fixed `other jobs` and `total` rows. Recorded text stays banned.
- The section's status never changes the `Result:` line.

**Patterns to follow:** the class QUERIES and READING RULES paragraphs and their pins.

**Test scenarios:**
- Happy path: the prompt names the section heading, the columns, the `other jobs` and `total` rows, and that rows come only from `job_kinds`.
- Happy path: the prompt requires instant reads and the summed attribute in the selector, and Langfuse for cost.
- Edge case: the prompt says a job kind with no public model calls prints `0` and dashes, and an incomplete read prints `unknown`.
- Error path: the prompt says a failed context-cost read sets the section's `Status:` and leaves the `Result:` line to the classes.
- Edge case: the prompt keys a run by repository, run ID, job and attempt, and takes the earliest generation across its traces.
- Edge case: the prompt says the class handoff is written before any cost read and the cost reads stop at the cutoff.
- Integration: a handoff fixture with a full Context and Cost table under 60000 bytes passes the publish validation; one with a second `Result:` line inside the table fails it.

**Verification:** the trace-prompt and publish tests pass; the prompt stays free of Observe strings that the leak block forbids.

- [x] **Unit 3: Observe reports the section**

**Goal:** Observe copies the section into the daily report.

**Requirements:** R5, R6, R7

**Dependencies:** Unit 2

**Files:**
- Modify: `.github/workflows/fro-bot.yaml` (`OBSERVE_OUTPUT`)
- Test: `scripts/fro-bot-workflow.test.ts`

**Approach:**
- A `CONTEXT AND COST SECTION` rule: when the handoff passed the existing lookup, copy its status line and table under `### Context and Cost`; otherwise one fixed line saying it is not available, reusing the lookup's outcome. The section's status never changes how Observe counts the classes.
- The table is data. Observe adds no key, streak or tracking issue from it, and computes nothing new.
- The section sits after `### Trace Findings` in the skeleton.

**Patterns to follow:** `TRACE FINDINGS SECTION` and the skeleton order test.

**Test scenarios:**
- Happy path: `OBSERVE_OUTPUT` names the section, its position after Trace Findings, and copying the handoff's table.
- Edge case: a missing or failed handoff gives one fixed line and no table.
- Error path: the prompt says the table creates no attention key and no tracking issue.
- Integration: the skeleton order test passes with the new heading, and the eight fixed Trace Findings lines stay verbatim.

**Verification:** the Observe pins pass and the leak block still holds for the other prompts.

- [x] **Unit 4: Docs and live proof**

**Goal:** the docs describe the section, and one live run proves the numbers.

**Requirements:** R1-R7

**Dependencies:** Unit 3

**Files:**
- Modify: `README.md`, `.github/copilot-instructions.md` (trace audit line), this plan's results
- Test: none -- documentation and a live check

**Approach:**
- One sentence each in the README and copilot instructions.
- Before merge, a branch dispatch shows the class handoff published with the section, and sets the cutoff and page sizes.
- After merge, read the first scheduled report: compare three rows (`fro-bot`, `fro-bot-observe`, `total`) against an independent read of the same window through the trace MCP servers.

**Test expectation:** none -- docs only; the live check is recorded in this plan.

**Verification:** cost and cache figures match the independent read within rounding, and no private repository appears.

**Results:**
- 2026-11-29, branch dispatch of run 46287993562 (`feat/trace-context-cost`): the class handoff published with `Result: complete`, the Context and Cost section followed (step time 4.5 of 30 minutes), and Observe copied it into report #4404. The section was `partial` only for the `fro-bot` first call: 2 of its newest 20 root attempts were skipped runs (outcome `skipped`: `duplicate`, `bot_not_requested`, `draft_pr`) with no GENERATION observation. An independent read through the trace MCP servers matched the `fro-bot`, `fro-bot-observe` and `total` rows exactly (model calls, cache hit, cost).
- Two fixes followed from the dispatch: the first-call sample keeps the newest 20 attempts that have at least one generation and skips one with none (`unknown` only for a failed read or an attempt that has generations but no findable first one), and the section counts the `fro-bot-trace-audit` job (the `self_job` drop stays for the failure classes; the window ends at the step start, so the running audit's own calls are outside it), which had printed 0 on every row.
- 2026-11-30, first scheduled run after merge (46372782845): the publish job refused the handoff (`the first line is not the trace audit heading`), so no handoff comment was posted and Observe reported `Context and cost: not available for this run.` on #4427. The agent had written the heading as `## Trace audit handoff — 2026-11-30 (UTC)`, and the publish check then accepted only the bare heading. #4429, merged an hour later, accepts an optional Markdown heading marker.
- 2026-12-01, scheduled run 46676641306: the handoff on #4430 carried the section (`Status: complete`, window 2026-11-30T15:14:41Z to 2026-12-01T15:14:41Z), and Observe copied the status, window and table into #4441 after Trace Findings. The `fro-bot` first-call cell was numeric (35,808 p50, 123,668 p95, 20 attempts) and the `fro-bot-trace-audit` row was nonzero (1 call). An independent read of the same window through the trace MCP servers, over public repositories only, matched all three rows. Calls and cache hit come from Tempo, using the prompt's definition (cache-read sum over input sum; the input attribute already includes cache reads and writes), and cost comes from Langfuse:

  | Row | Model calls (table / read) | Cache hit (table / read) | Cost (table / read) |
  | --- | --- | --- | --- |
  | `fro-bot` | 1,157 / 1,157 | 92.0% / 91.98% | $23.92 / $23.9155 |
  | `fro-bot-observe` | 20 / 20 | 94.2% / 94.19% | $1.01 / $1.0137 |
  | `total` | 1,945 / 1,945 | 91.3% / 91.28% | $43.01 / $43.0062 |

  The other rows matched the same read too. `total` covers the confirmed public repositories only.

## System-Wide Impact

- **Interaction graph:** the trace step, the publisher (unchanged), Observe's lookup and report.
- **Error propagation:** a failed context-cost read sets only the section's status; the `Result:` line and class streaks are unaffected.
- **State lifecycle risks:** none; nothing is stored.
- **Unchanged invariants:** the handoff's four header lines, the publisher, the class list and streak rules, and the public-only rule.

## Risks & Dependencies

| Risk | Mitigation |
|------|------------|
| The section's reads crowd out the class reads in the 30-minute step | The class handoff is written first, the cost reads stop at a cutoff, and a branch dispatch proves both before merge. |
| A repository turns private between the trace step and Observe | Declined -- the table follows the same collection-time rule as the handoff's class counts (Key Technical Decisions). |
| A 20-run sample misses a rare large prompt | Accepted; `token-outlier` still counts calls over 200,000 tokens. |
| A new public job kind is not in the list | It folds into `other jobs`; the operator adds it. |
| Observe's turn grows past its success criterion (about 192k input tokens) | The section is a copied table of about a dozen rows. |
| Grafana search completeness (open upstream issues) | Declined -- covered by the instant metrics reads; the section uses no search counts. |

## Sources & References

- **Origin document:** docs/brainstorms/2026-11-28-trace-audit-requirements.md
- Related past work: docs/plans/2026-11-28-001-feat-daily-trace-audit-plan.md, recorded `active`; this plan adds feature 2 to the step it built.
- Related issues: fro-bot/agent#2227 (usage outputs), fro-bot/.github#4387 (trace audit), #4396 (instant reads).
