---
title: "feat: Daily trace audit before Observe"
type: feat
status: active
date: 2026-11-28
origin: docs/brainstorms/2026-11-28-trace-audit-requirements.md
---

# feat: Daily trace audit before Observe

## Overview

The daily run gets one new agent job, `fro-bot-trace-audit`. It reads the last day's traces for public repositories through the `traces-langfuse` and `traces-grafana` MCP servers. It matches each failure to a committed class list and writes one handoff file, which a second job with no agent validates and posts as one comment on the daily report issue. Observe reads that comment the same day, reports a Trace Findings section, and tracks recurring classes through its attention list. This plan covers the first of the four features in the origin document.

## Problem Frame

Every Fro Bot run exports traces, and nothing reads them. A one-week probe found fixable failures that no report names: refused tool paths, invalid tool arguments, invented tool names, refused subagent reuse, and failed phases on successful runs. Most of their fixes belong in `fro-bot/agent`. The traces also hold private repositories (see origin: `docs/brainstorms/2026-11-28-trace-audit-requirements.md`).

## Requirements Trace

- R1. One new agent job holds `TRACES_READER_TOKEN`, runs only on `schedule` and `workflow_dispatch`, and finishes before Observe starts.
- R2. The job loads only the two trace MCP servers and has no Observe duties.
- R3. Every query is limited to repositories GitHub confirms PUBLIC in that run. A trace with no repository, or one whose visibility check fails, counts as private.
- R4. It reads Tempo structure for the last 24 hours, and Langfuse content for the runs behind the day's top classes.
- R5. It follows the trace consumer contract: it pages to completion, says when a read stopped early, retries only `429`, `502` and `504`, treats a missing attribute as unknown, sums counters as average times count, and never writes.
- R6. A committed file lists the classes. Each class has a key, a meaning, a query and a usual fix home.
- R7. The first list covers the probe's eight findings.
- R8. A failure no class matches goes under `other`, with a generic proposed key and a query template. Only the operator adds classes.
- R9. The job posts exactly one handoff comment per daily run, with a fixed heading and the run URL on its own line, and a single result of complete, partial or failed.
- R10. The handoff quotes no recorded text.
- R11. Observe selects the handoff by heading, run URL and the author `fro-bot`, and reports it under PUBLIC-ONLY. A trace failure never stops Observe.
- R12. Trace classes go through the existing attention rules. Only one complete result per UTC day counts toward a streak. A class is resolved after three consecutive complete results at zero.
- R13. A tracking issue for a fix that belongs elsewhere names that repository and the suggested fix. The operator opens the goal.

## Scope Boundaries

- No change to Remediate's or Observe's prompts beyond the trace lookup, the Trace Findings section and the attention-rule clauses.
- No pre-agent fetch or digest job. The agent holds the reader token and reads the traces itself. A trusted publisher, `fro-bot-trace-audit-publish`, does exist: the agent holds no write credential, and the publisher validates its file and posts it.
- No TypeScript parser for the class list in Stryker's `mutate` list.
- No count of trace classes in Improvement Metrics (#3674).

### Deferred to Separate Tasks

- Context and cost, cross-dispatch review, and the evaluation loop: later features in the origin document, each with its own plan.
- Gateway and workstation traces, once they arrive.

## Context & Research

### Relevant Code and Patterns

- **Remediate and Observe wiring.** In `.github/workflows/fro-bot.yaml`, `fro-bot-remediate` has no `needs`. `fro-bot-observe` has `needs: fro-bot-remediate` and `if: !cancelled() && …`, so a failed or skipped dependency never stops it. `scripts/fro-bot-workflow.test.ts` pins `observeJob.needs` as the string `'fro-bot-remediate'`.
- **The handoff pattern to copy.**
  - Remediate's duty sits in `<knowledge_persistence>`.
  - Observe's lookup is `REMEDIATION LEARNINGS` in `OBSERVE_INTRO`, with five fixed outcome lines.
  - `### Remediation Learnings` sits in the `OBSERVE_OUTPUT` skeleton.
  - `scripts/fro-bot-workflow.test.ts` pins each sentence, the uniqueness of each fixed line, the identical heading in both prompts and the identical `RUN_URL` expression.
- **The MCP config composite to copy.** `.github/actions/knowledge-mcp-config/action.yaml` takes the secret only through `env:`. It detects the native or legacy layout, refuses collisions, prints fixed `::error::` messages with jq stderr discarded, and masks the whole merged value before writing the output. Its test `scripts/knowledge-mcp-config-action.test.ts` runs the real `run:` text under bash and jq.
- **The committed-JSON precedent.** `program-domains.json` and `program-trackers.json` sit at the repo root, carry a CODEOWNERS row and a README row, and are read by prompt from the checkout. Observe reads `program-domains.json` this way.
- **The non-URL attention key precedent.** `domain:<key> — <gap>` has its own clauses for first-seen, escalation and resolution in the attention rules.
- **Total-classification caller tests.** Each of these fails on an unlisted `fro-bot/agent` step:
  - `scripts/knowledge-mcp-callers.test.ts`
  - `scripts/repo-skills-callers.test.ts`
  - `scripts/agent-model-callers.test.ts` (hard-codes nine steps)
  - `scripts/agent-isolation-callers.test.ts` (hard-codes nine step keys)

  `scripts/agent-post-step-credential-guard.test.ts` also forbids secrets in post-agent steps.

### Institutional Learnings

- `docs/solutions/best-practices/an-inventory-handed-to-an-agent-must-say-when-it-is-partial-2026-11-14.md`: complete, partial, unavailable and empty must read differently. A field authored outside the run must not be able to forge a structural line.
- `docs/solutions/best-practices/closed-vocabulary-identifiers-for-automated-inspection-2026-07-09.md`: upstream text may select an existing bucket but never create one. A trace-derived value never becomes a class key.
- `docs/solutions/best-practices/a-status-line-must-not-mean-two-things-2026-11-14.md`: "no comment found" and "lookup incomplete" stay separate lines.
- The knowledge-tools count in `docs/brainstorms/2026-11-14-knowledge-tools-prompt-duties-requirements.md` found Remediate and Observe rarely call optional tools (0 of 15 and 1 of 15). A job whose only duty is the trace tools avoids that.

### External References

- The trace consumer contract: marcusrbrown/infra `docs/runbooks/trace-collection.md#consumer-contract`.
- The pinned agent `fro-bot/agent@31f36006a499833a423d99e123ddac58bcea847b` (v0.153.0), `src/services/setup/mcp-servers-v2.ts`.
  - The isolated broker accepts a literal `headers` value only. It refuses `{env:…}` and `{file:…}` in a server with headers, and refuses an `oauth` object.
  - A refusal fails the job with `OpenCode V2 start failed (config)`.
  - Remote servers are kept only when the run's event is `schedule` or `workflow_dispatch` (`packages/runtime/src/agent/response-delivery.ts`). On other events they are dropped with a warning.
  - One isolated step per job (README).
  - The proof lines are `Remote MCP servers with headers are brokered under isolate-agent` with `brokered: 2`, and `key-proxy: listening` with `mcpRoutes: 2`.

## Prior-Art Survey

```json
{
  "schema_version": 2,
  "verdict": "extend",
  "scope": "fro-bot/.github: .github/workflows/fro-bot.yaml daily-pass jobs, .github/actions/{knowledge-mcp-config,knowledge-mcp-summary,agent-model}, program-*.json, scripts/*-callers.test.ts, packages/reports, packages/wiki-ops, docs/{brainstorms,plans,solutions}",
  "freshness": {
    "vcs_reference": "422ef8f9cc4a23b62eb3ce276f79edc5d1ff0b5e"
  },
  "budget": {
    "max_search_passes": 14,
    "max_candidate_inspections": 14,
    "exhausted": false
  },
  "candidates": [
    {
      "path_or_symbol": ".github/workflows/fro-bot.yaml Remediation handoff duty and REMEDIATION LEARNINGS lookup",
      "description": "one keyed handoff comment on the daily report, selected by run URL and author fro-bot, with fixed outcome lines",
      "disposition": "extend"
    },
    {
      "path_or_symbol": ".github/workflows/fro-bot.yaml NEEDS HUMAN ATTENTION RULES and the domain: key",
      "description": "key line, three-report escalation, cap, decline, reuse and resolution; domain: is a non-URL class-wide key",
      "disposition": "extend"
    },
    {
      "path_or_symbol": ".github/actions/knowledge-mcp-config",
      "description": "merges one MCP server into the OPENCODE_CONFIG secret with layout detection, collision refusal and masking",
      "disposition": "extend"
    },
    {
      "path_or_symbol": ".github/actions/agent-model",
      "description": "resolves the job's model from the per-kind variables",
      "disposition": "reuse"
    },
    {
      "path_or_symbol": "program-domains.json",
      "description": "committed closed-key JSON list read by prompt from the checkout and by tests",
      "disposition": "extend"
    },
    {
      "path_or_symbol": ".github/actions/knowledge-mcp-summary",
      "description": "job-summary table of a local server's call log",
      "disposition": "insufficient",
      "insufficiency_reason": "reads a local call log, not trace data"
    },
    {
      "path_or_symbol": "packages/reports improvement-metrics and daily-digest-counts",
      "description": "counts over solution docs, proposal issues and the registry",
      "disposition": "insufficient",
      "insufficiency_reason": "no trace reads; deferred by the origin document"
    },
    {
      "path_or_symbol": "scripts/{knowledge-mcp,repo-skills,agent-model,agent-isolation}-callers.test.ts",
      "description": "total classification of every fro-bot/agent step",
      "disposition": "extend"
    }
  ]
}
```

## Key Technical Decisions

- **Parallel with Remediate.** The trace job has no `needs`, so it runs alongside Remediate. Observe becomes `needs: [fro-bot-remediate, fro-bot-trace-audit, fro-bot-trace-audit-publish]` and keeps `!cancelled()`, so a failed or skipped trace job never blocks it (R1, R11). A serial job would need its own `!cancelled()` and would only add wall time.
- **The trace job's `if:`** is `(schedule || workflow_dispatch) && inputs.prompt == ''`, the daily-pass gate. A custom-prompt dispatch never runs it, and the agent would drop the remote servers on any other event anyway.
- **A sibling composite, `traces-mcp-config`.** It takes the raw `OPENCODE_CONFIG` and the token, both through `env:`. It keeps the operator's non-MCP settings and replaces every MCP server entry, in either layout, with exactly `traces-langfuse` and `traces-grafana`. Both are `type: remote`, with a literal `Authorization: Bearer <token>` header built with `jq --arg`, and no `oauth`. It masks the merged value. The job therefore loads only the two trace servers (R2), and the `brokered: 2` proof stays exact.
- **The class list is `trace-classes.json` at the repo root.** Each entry has a key, a meaning, a query and a fix home. CODEOWNERS gives it to the operator, which satisfies R8's "only the operator adds a class". The agent reads it from the checkout. A plain test checks its shape. No TypeScript parser is added, so no mutation-gate wiring is needed.
- **Queries name a source.** Each class query is a TraceQL query for Tempo or a Langfuse observation filter, and the entry says which. It is written by service and attribute, so a new trace source needs no change.
- **The job excludes its own traces.** It drops every span from a `fro-bot-trace-audit` job, so its own refused calls never count. It also drops the `health-reporter-canary` service and the `canary` environment.
- **Visibility comes before any trace read (R3).**
  - The candidate list is every non-archived row of `metadata/repos.yaml` in the checkout that is not stored private.
  - The job confirms each candidate with `gh repo view <owner/repo> --json visibility` and keeps only repositories that return `PUBLIC`. This confirmed list is the only input to the trace queries.
  - Every Tempo and Langfuse query carries a repository filter built from the confirmed list. Where a store cannot filter by repository in one query, the job queries once per confirmed repository.
  - Any result whose repository is outside the list is discarded before it is classified.
  - A repository Fro Bot runs in that is not in the registry is not audited.
  - An unreadable registry, or a failed visibility check on any candidate, gives the fixed line `Result: partial — repository visibility could not be confirmed for every registry repository`, which names none of them and gives no count. An empty confirmed list gives `Result: failed — no public repository confirmed`, never a clean zero.
  - PUBLIC-ONLY applies to the whole handoff before it is posted: every repository, run link and diagnostic it names comes from the confirmed list.
- **Every class is measured every day.** Each class's own query runs over the full 24-hour window for the confirmed list and is paged until the store reports no more results. Its count is that exhausted read. A read that stops early, hits a store limit, or fails leaves that class's count as `unknown`, and any `unknown` makes the result partial. The Langfuse content reads for the day's top classes add detail to the handoff and never set a count. Only an exhausted read can give a zero.
- **A publish job posts the handoff; the agent writes a file.** The agent reads raw trace text written by other runs, so it holds no write credential. Its `github-token` is `${{ github.token }}` with job `permissions: contents: read` (enough for `gh repo view` of a public repository; a private one fails and counts as not public), it posts nothing and writes the handoff to `.trace-audit/handoff.md`, a gitignored workspace directory, which an `if: always()` upload step with no secret uploads as `trace-audit-handoff`. `fro-bot-trace-audit-publish` has `needs: fro-bot-trace-audit`, runs only when that result is `success`, has no agent step and `permissions: contents: read`. It checks out the default branch, installs, downloads the artifact and validates it with `scripts/trace-audit-handoff.ts` (below), then mints a repository-scoped `issues: write` token with `actions/create-github-app-token`, finds the newest open `Daily Fro Bot Report —` issue by `fro-bot` and posts the file as the one comment. With no open report it logs a fixed line, posts nothing and succeeds. Its `posted` output is `true` or `false`. This mirrors the repo's other publish jobs (`capture-learnings-publish`, `open-publish`, `draft-solutions` `publish`, `survey-persist`). The comment's author is the App, so Observe requires `fro-bot[bot]` for the trace handoff while Remediate's rule stays `fro-bot`.
- **One shared script validates the handoff twice, against a strict grammar.** `packages/reports/src/trace-audit-handoff.ts` (pure) and `-cli.ts`, behind `scripts/trace-audit-handoff.ts`, accept a file only when every line is one of the exact forms the prompt pins: the four header lines, every class of `trace-classes.json` in file order with its exact key and fix home, a count, `owner/name` repositories, up to three run links built from them, fixed partial and failed reasons, the fixed completeness note, and `other-<n>` items with a placeholder-only template. Every repository named must be public to the job's own token. The audit job runs it after the agent and uploads only on success (the upload keys on the validation step's outcome); the publish job runs it again on a fresh checkout before the mint. The audit job's run is a gate, not the authority, because the agent wrote in that workspace. A rejection is a fixed code and at most a line number, never text of the file.
- **A zero with the completeness note does not advance resolution.** The Grafana fallback can stay without completion metadata, so Observe reports a class line with `completeness not reported by the store` and a zero count but skips it in the resolution streak (it neither advances nor resets it). A nonzero count with the note still counts for escalation.
- **The handoff heading is `Trace audit handoff — YYYY-MM-DD (UTC)`,** with the run URL on its own line under it, an `Attempt: <run attempt>` line, and one result line: `Result: complete`, `Result: partial — …` or `Result: failed — …`. When no daily report issue is open, the publish job posts nothing and Observe reports no handoff comment.
- **The handoff is bound to the attempt that ran.** The run URL stays the same across reruns. So the trace job exposes the attempt it ran in as a job output (`attempt`, set from `github.run_attempt` in a step before the agent), and Observe receives that output and the job's result.
  - When the result is not `success`, Observe reports `Trace findings: audit job did not succeed; nothing reported.` and reads no comment. An older attempt's `complete` handoff is therefore never credited after a failed rerun.
  - When it is `success`, Observe takes only the comment whose `Attempt:` line equals that output exactly. A successful attempt that posted nothing, because no report was open, matches no comment and gives `no handoff comment found for this run`.
  - A rerun of Observe alone keeps the trace job's earlier result and output, and so reads the comment from the attempt that actually ran.
- **Trace attention keys are `trace:<class key> — <problem tag>`.** They are an explicit exception to the re-check, walk-back, escalation and closure rules, as `domain:` is. Every other key keeps today's rules.
  - **The object is the class.** Its re-check is the day's trace result, not a GitHub read.
  - **One report counts per UTC day:** the newest report that day whose Trace Findings line reads complete.
  - **The first-seen walk and the escalation streak** traverse earlier reports and skip any report that is not that day's counting report. A day whose result was partial or failed, or with no handoff, is skipped. Skipped days neither advance nor break the streak.
  - **The live condition** is a count above zero for the class on a counting report.
  - **Resolution** needs three consecutive counting reports that list the class at zero. Each counting report records, in its Trace Findings section, every class that was tracked or open with its count, including a count of zero, so the zero is written down rather than absent. Today's rule that an absent finding is not resolution still holds: an unlisted class is not a zero, and neither is `unknown`.
  - An `other` finding is never a key.
- **The operator opens fix goals.** The tracking issue names the fix repository and the suggested fix in Fro Bot's words (R13). Neither Observe nor the trace job drafts a goal.
- **Model tier is `act`,** like Remediate and Observe, since the job is multi-step tool use. Repo skills stay off because the job needs none.

## Open Questions

### Resolved During Planning

- **Class list format and location:** root `trace-classes.json`, read from the checkout (see Key Technical Decisions).
- **Who drafts a fix goal:** the operator.
- **MCP header under isolation:** a literal header in `opencode-config`, built in a composite from `env:`. The broker rewrites it to a loopback route, so the token never enters the sandbox config.

### Deferred to Implementation

- **The exact TraceQL and Langfuse filters for each class.** The implementer writes them against the live stores through the trace MCPs and records each query as it ran. The attribute names come from those reads, not from this plan.
- **The definitions of loop and outlier.** Directional: a loop is three or more calls to the same tool with identical arguments in one trace. An outlier is a run whose input tokens exceed twice the 24-hour median for its job kind. The implementer adjusts them to the attributes that actually exist.
- **The job timeout:** set it from the first live run's duration.

## High-Level Technical Design

> *This illustrates the intended approach and is directional guidance for review, not implementation specification. The implementing agent should treat it as context, not code to reproduce.*

```mermaid
flowchart LR
  S[schedule / empty-prompt dispatch] --> R[fro-bot-remediate]
  S --> T[fro-bot-trace-audit]
  T -->|handoff file artifact| P[fro-bot-trace-audit-publish]
  P -->|one handoff comment| I[(daily report issue)]
  R -->|one handoff comment| I
  R --> O[fro-bot-observe]
  T --> O
  P --> O
  O -->|reads both by run URL + author| I
  O -->|Trace Findings section, trace: keys| N[new daily report / attention-tracking issues]
```

## Implementation Units

- [ ] **Unit 1: Class list**

**Goal:** Commit the first eight classes with their meanings, queries and fix homes.

**Requirements:** R6, R7, R8

**Dependencies:** None

**Files:**
- Create: `trace-classes.json`
- Modify: `.github/CODEOWNERS`, `README.md` (root-file table row)
- Test: `scripts/trace-classes.test.ts`

**Approach:**
- Keys are kebab-case. The first list is:
  - `tool-permission-refused`
  - `tool-invalid-arguments`
  - `unknown-tool`
  - `subagent-reuse-refused`
  - `phase-failed-on-success`
  - `missing-path`
  - `repeated-identical-call`
  - `token-outlier`
- `other` is reserved and never listed.
- Each entry has a query `source` of `tempo` or `langfuse`, and a fix home: a repository name, or `unknown`.
- Write queries against the live stores and keep the form that ran.

**Execution note:** Write the shape test first.

**Patterns to follow:** `program-domains.json` and the committed-file `describe` in `packages/status-truth/src/program-domains.test.ts`.

**Test scenarios:**
- Happy path: the committed file parses, has the eight keys, and each entry has every field as a non-empty string.
- Edge case: duplicate keys, a non-kebab key, or a listed `other` fail the test. Prove this with a fixture copy that has each fault.
- Edge case: `source` outside `tempo` or `langfuse` fails.

**Verification:** The test passes on the committed file and fails on each fault fixture.

- [ ] **Unit 2: Trace MCP config composite**

**Goal:** Build the `opencode-config` for the trace job, with the two remote servers and the brokered header.

**Requirements:** R1, R2

**Dependencies:** None

**Files:**
- Create: `.github/actions/traces-mcp-config/action.yaml`
- Test: `scripts/traces-mcp-config-action.test.ts`

**Approach:**
- Inputs are `opencode-config` and `traces-token`, both read only through `env:`. The output is `opencode-config`.
- Use the knowledge composite's validation order, layout detection, fixed messages and masking order. An existing server with either trace name is replaced, like every other server.
- An empty token is a fixed `::error::`, and the job fails before the agent runs.

**Execution note:** Test-first, running the real `run:` text with a token sentinel.

**Patterns to follow:** `.github/actions/knowledge-mcp-config/action.yaml` and `scripts/knowledge-mcp-config-action.test.ts`.

**Test scenarios:**
- Happy path: with an empty secret, the output has two `type: remote` servers with the two URLs and an `Authorization` header holding the sentinel, and no `oauth` key.
- Happy path: the native layout (`mcp.servers`) and the legacy layout each get the servers in the right place. Pre-existing local and remote servers are removed in both layouts, and non-MCP settings are kept.
- Error path: non-JSON or non-object config, or a non-object `mcp`, is refused, and stderr never shows the input.
- Error path: an empty token is refused.
- Integration: the sentinel never appears in stdout except on the `::add-mask::` line, the mask comes before the output write, and the output contains no `{env:` or `{file:`.

**Verification:** Every scenario passes under real bash and jq. The step has an exact `env:` map and no `${{ }}` inside `run:`.

- [ ] **Unit 3: The trace-audit job and its prompt**

**Goal:** Add `fro-bot-trace-audit` and `fro-bot-trace-audit-publish` to the daily run: an agent that reads, classifies and writes one handoff file, and a no-agent job that validates and posts it.

**Requirements:** R1, R2, R3, R4, R5, R8, R9, R10

**Dependencies:** Units 1, 2

**Files:**
- Modify: `.github/workflows/fro-bot.yaml` (new agent job, new publish job, `TRACE_AUDIT` prompt env, Observe `needs`)
- Modify: `.gitignore` (`.trace-audit/`)
- Create: `packages/reports/src/trace-audit-handoff.ts`, `packages/reports/src/trace-audit-handoff-cli.ts` and the six-line `scripts/trace-audit-handoff.ts`; add both modules and their tests to `stryker.config.json` and one `shards` list each in `mutation-guards.json`
- Test:
  - `scripts/fro-bot-workflow.test.ts`
  - `scripts/knowledge-mcp-callers.test.ts`
  - `scripts/repo-skills-callers.test.ts`
  - `scripts/agent-model-callers.test.ts`
  - `scripts/agent-isolation-callers.test.ts`
  - `scripts/agent-post-step-credential-guard.test.ts` (its count of exactly seven agent jobs becomes eight)
  - `scripts/app-token-scope-guard.test.ts` (the publish job's `issues: write` mint joins the census)
  - `scripts/trace-audit-publish.test.ts` (the publish `run:` step under `runStepWithStubs`)
  - `packages/reports/src/trace-audit-handoff.test.ts`, `trace-audit-handoff-cli.test.ts`, `regex-scaling.test.ts` and `scripts/reports-flows.test.ts` (the grammar, the CLI, its scaling and the real script against a fake GitHub)

**Approach:**
- **Steps:** checkout with `persist-credentials: false`, then a step that writes `attempt=${{ github.run_attempt }}` to its output (exposed as the job output `attempt`), then `agent-model` with tier `act`, then `traces-mcp-config`, then the agent.
- **Agent inputs:**
  - `github-token` is `${{ github.token }}` under job `permissions: contents: read`, and `auth-json` is the same secret the other agent steps use. The job holds no `FRO_BOT_PAT` and no App secret.
  - `model` is `${{ steps.agent-model.outputs.model }}`.
  - `opencode-config` is the `traces-mcp-config` step's output.
  - `isolate-agent: 'true'`, `output-mode: working-dir`, and no `repo-skills`.
  - It uses the same `trace-endpoint` and `trace-headers` as the other agent steps.
- **The prompt:**
  - Read `trace-classes.json`.
  - Build the confirmed public list from the registry before any trace read, and filter every query by it.
  - Drop the job's own traces, the canary service and the canary environment.
  - Query Tempo for 24 hours, then read Langfuse content for the top classes' runs.
  - Follow the contract rules.
  - Run every class's own query over the full window, paged to exhaustion, and count per class with public repositories and GitHub run links. A class whose read did not exhaust is `unknown`.
  - Write the `Attempt:` line with the run attempt.
  - Report unmatched failures under `other`, with a generic key and a templated query.
  - Write the handoff to `.trace-audit/handoff.md` with the fixed heading, the run URL line and one result line, even with no findings, and post nothing.
  - Never quote recorded text.
- **The partial result** says which reads stopped early. **The failed result** names the read that failed, for example `Result: failed — Tempo search returned 401`.
- **After the agent,** one `if: always()` step uploads the handoff file as the artifact `trace-audit-handoff`. It holds no secret.
- **The publish job** is described under Key Technical Decisions. Its `run:` steps take every input through `env:`.
- **Observe** gets `needs: [fro-bot-remediate, fro-bot-trace-audit, fro-bot-trace-audit-publish]` and the publish job's result and `posted` output in its env.

**Execution note:** Test-first. Pin each prompt sentence before writing it.

**Patterns to follow:** The Remediate job's wiring and its `<knowledge_persistence>` handoff duty, and the `composeRemediatePrompt` renderer in `scripts/fro-bot-workflow.test.ts`.

**Test scenarios:**
- Happy path: the job's `if` is true for `schedule` and for an empty-prompt `workflow_dispatch`, and false for a custom prompt, `pull_request`, `issues` and `issue_comment`.
- Happy path: Observe's `needs` contains both jobs and its `if` still has `!cancelled()` and no `success()`.
- Integration: `TRACES_READER_TOKEN` appears only in the trace job's config step. No other job or step references it, and no post-agent step in the agent job holds a secret.
- Integration: the agent job holds neither `FRO_BOT_PAT` nor an App secret; the publish job has no agent step and the only App mint.
- Happy path: the publish step, run under `runStepWithStubs`, posts a valid file once and posts nothing when no report is open.
- Edge case: the validator rejects a valid header with a disallowed body line, an unknown class key or fix home, a free-text reason, a malformed or foreign run link, a template with a literal value, an oversize file, and a repository that is not public or whose check errors; each rejection is a fixed code.
- Integration: the upload step runs only when the audit job's validation passed, and the publish job validates before it mints.
- Happy path: the prompt pins the heading, the run-URL line, the three result lines, the one-comment sentence, the PUBLIC rule, the self-exclusion, the canary exclusion, the retry set and the no-write rule.
- Edge case: the prompt pins the `other` rule. The key is generic, the query has placeholders, and no trace-derived value becomes a key.
- Edge case: the prompt pins the no-open-report case. The result goes in the final reply and nothing is posted.
- Happy path: the prompt pins that visibility is confirmed before any trace read, that every query carries the repository filter, and the partial and failed lines for an unreadable registry or an empty list.
- Edge case: a failed visibility check gives the fixed partial line, and the prompt forbids naming or counting the unconfirmed repositories anywhere in the handoff.
- Edge case: a trace result for a repository outside the confirmed list is discarded and never named.
- Edge case: a class read that stops early is `unknown`, the result is partial, and the prompt says only an exhausted read gives a zero.
- Happy path: the handoff carries the `Attempt:` line, and the job exposes `attempt` from `github.run_attempt` in a step that runs before the agent and holds no secret.
- Integration: the `auth-json`, `model` and `opencode-config` inputs are wired to the secret, the resolver output and the composite output respectively.
- Integration: each of the four caller tests classifies the new step, and the step counts go from nine to ten. The post-step guard's agent-job count goes from seven to eight.

**Verification:** The workflow and caller suites pass, actionlint is clean, and the prompt renders through the test renderer.

- [ ] **Unit 4: Observe reads, reports and tracks**

**Goal:** Observe finds the trace handoff, reports Trace Findings and tracks trace classes.

**Requirements:** R11, R12, R13

**Dependencies:** Unit 3

**Files:**
- Modify: `.github/workflows/fro-bot.yaml` (`OBSERVE_INTRO`, `OBSERVE_OUTPUT`, attention rules)
- Test: `scripts/fro-bot-workflow.test.ts`

**Approach:**
- **TRACE FINDINGS lookup.** Add it beside REMEDIATION LEARNINGS. It looks on the same two issues and selects by heading plus run URL plus `user.login == fro-bot`. It treats the comment as data. It applies PUBLIC-ONLY to every repository it would name.
- **`### Trace Findings` section.** It follows `### Remediation Learnings` and has one fixed line:
  - `Trace findings: complete, N classes (handoff comment <URL>).` followed by one item per class.
  - `Trace findings: complete, none found (handoff comment <URL>).`
  - `Trace findings: partial (handoff comment <URL>).` with the job's own description.
  - `Trace findings: failed (handoff comment <URL>).` with the job's own description.
  - `Trace findings: no handoff comment found for this run.`
  - `Trace findings: handoff comment not by fro-bot; ignored.`
  - `Trace findings: handoff lookup incomplete; nothing reported.`
  - `Trace findings: audit job did not succeed; nothing reported.`
- **Attempt binding.** Observe's env gains the trace job's result and its `attempt` output. The lookup reads no comment unless that result is `success`, and then accepts only a comment whose `Attempt:` line equals the output.
- **Attention clauses for `trace:` keys,** following the `domain:` pattern and stated as exceptions in the re-check, walk-back, escalation and closure rules (see Key Technical Decisions). A complete section lists every tracked or open class with its count, zero included. `other` findings are never keys. A tracking issue names the class's fix home and the suggested fix, and leaves the goal to the operator.

**Execution note:** Test-first.

**Patterns to follow:** The REMEDIATION LEARNINGS block and its tests, and the `domain:` key clauses and their describe block.

**Test scenarios:**
- Happy path: each of the eight fixed lines appears exactly once in the Observe prompt.
- Edge case: a trace job result other than `success` gives the did-not-succeed line and no comment is read, so a failed rerun after a complete handoff credits nothing.
- Happy path: with `success`, the lookup accepts only the comment whose `Attempt:` equals the trace job's `attempt` output.
- Edge case: a successful rerun that posted no handoff, with an older attempt's comment still in the lookup window, gives the no-comment line and credits nothing.
- Edge case: a class listed as `unknown` is pinned as not a zero and does not advance closure.
- Happy path: the lookup names the heading, the run URL and the author check, and comes before the daily-report rule.
- Edge case: a partial or failed line, or a day with no handoff, is pinned as skipped by the walk, neither advancing nor breaking a streak.
- Edge case: only the newest complete report per UTC day counts.
- Happy path: the resolution rule pins three consecutive counting reports that list the class at zero, and that an unlisted class is not a zero.
- Integration: the re-check, walk-back, escalation and closure rules each carry the `trace:` exception, and their wording for other keys is unchanged.
- Edge case: `other` is pinned as never a key.
- Integration: the heading string is identical in the trace prompt and the Observe prompt, and both jobs use the same `RUN_URL` expression.
- Edge case: the content job's prompt does not contain the trace lookup or the heading.

**Verification:** The workflow suite passes and Observe's rendered prompt contains every pinned sentence.

- [ ] **Unit 5: Docs and live proof**

**Goal:** Document the job and prove it on one run.

**Requirements:** All, through the success criteria

**Dependencies:** Units 1-4 merged

**Files:**
- Modify: `README.md`, `.github/copilot-instructions.md`, and this plan's Results

**Approach:**
- Document the job, the class list and the handoff.
- After merge, dispatch `fro-bot.yaml` with an empty prompt, then read:
  - the trace job's log for `brokered: 2` and `mcpRoutes: 2`;
  - the handoff comment and its author;
  - Observe's Trace Findings line;
  - that no private repository is named;
  - one reported class count checked against the same query run by hand through the trace MCPs, since the broker counters only prove routing.
- Record the results here. After the first week, record each probe finding's class and its tracking issue, or the reason it needs none.

**Test expectation:** none for the docs. The proof is the live run.

**Verification:** One dispatched run shows all four readbacks.

## System-Wide Impact

- **Interaction graph:** the daily run gains a parallel job, and Observe waits for it. Observe's announce and wiki-ingest jobs depend only on Observe and do not change.
- **Error propagation:**
  - A refused MCP config fails the trace job loudly.
  - A read failure posts a failed result.
  - Observe runs either way and reports the line that fits.
- **State lifecycle risks:**
  - A rerun of the trace job posts a new handoff with a higher `Attempt:`, and Observe credits it only when the trace job's result in Observe's run is `success`.
  - A rerun of Observe alone reads the comment from the trace job's last successful attempt.
- **Unchanged invariants:** Remediate's handoff, the five Remediation fixed lines, every other agent job, and the event jobs' configs. The reader token reaches no job but the trace job.

## Risks & Dependencies

| Risk | Mitigation |
| --- | --- |
| Header brokering behaves differently live than in source | Unit 5 reads `brokered: 2` and `mcpRoutes: 2` on the first dispatch. A refusal fails the job with a fixed message. |
| Queries miss attributes, or return private repositories | Visibility is checked per repository, and any unverified result is discarded before classifying. Queries are written and recorded against the live stores in Unit 1. |
| Trace-derived text leaks into a public comment | No recorded text is quoted, enforced by pinned sentences. Observe re-applies PUBLIC-ONLY when it reports. |
| Rate limit of 120 requests per minute | Retry only `429`, `502` and `504`, and stop with a partial result. |
| The agent can call the trace servers through the proxy for anything the token allows, including private repositories' traces | Accepted. The operator wants the agent to hold the token and read the traces itself. R3 is met by visibility before any read, a repository filter on every query, discarding anything outside the confirmed list, and PUBLIC-ONLY on everything published. The token is read-only. |
| Observe's turn grows | Only a short section and clauses are added. The reading stays in the separate job. |

## Documentation / Operational Notes

- `TRACES_READER_TOKEN` and `OPENCODE_CONFIG` exist as repository secrets (checked 2026-11-28).
- The new job adds one agent run per daily pass, on the `act` tier.

## Sources & References

- **Origin document:** `docs/brainstorms/2026-11-28-trace-audit-requirements.md`
- Related code: `.github/workflows/fro-bot.yaml`, `.github/actions/knowledge-mcp-config/action.yaml`, `program-domains.json`
- Related past work: `docs/plans/2026-11-06-001-feat-agent-knowledge-mcp-tools-plan.md`, recorded complete. That plan added a local MCP server to existing jobs. This one adds remote servers to a new job.
- Related past work: `docs/plans/2026-11-08-003-feat-actionable-attention-list-plan.md`, recorded complete. This plan adds the `trace:` key to its rules.
- Related PRs: #4382 (requirements), #4253 (isolate-agent on Remediate and Observe)
