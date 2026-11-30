---
date: 2026-11-28
topic: trace-audit
---

# Trace Audit: Fro Bot Reads Its Own Runs

## Summary

Every Fro Bot run is now traced. A daily trace step in the fro-bot daily run reads those traces before Observe: only public repositories, at full depth, in its own context. It matches what it finds against a committed list of failure classes and posts one keyed handoff comment. Observe reports the findings and tracks recurring classes, and a fix that belongs elsewhere goes out as a goal the operator approves. This is the first of four features; context and cost, cross-dispatch review and an evaluation loop follow.

---

## Problem Frame

Fro Bot runs about 320 agent jobs a week across the operator's repositories. Each run exports OpenTelemetry traces: Langfuse holds the content (prompts, tool input and output, sessions), Grafana Tempo holds the structure (span names, models, token counts with cache reads and writes, tool names, run identity, lifecycle codes, error messages). A read-only token for this repository (`TRACES_READER_TOKEN`) reaches both through `traces.fro.bot`, as MCP servers and a GET-only REST surface.

Nothing reads them. A first probe of one week found repeated, fixable failures that no report names:

- tool calls refused with `Permission denied: external_directory`, the largest error class;
- `session_read` called with a string where a number is required, the same shape across runs;
- the review agent trying to resume subagent sessions, which the environment refuses (34 times in 7 days);
- tool names the model invented (`report_write`, `tiger_shell`, `potato_shell` and others);
- successful runs reporting one failed lifecycle phase;
- greps of paths that do not exist in CI.

Most of these belong to `fro-bot/agent`, not to this repository. The traces also include private repositories, so anything published from them must follow the PUBLIC-ONLY rule.

Observe is the daily pass that already reports, tracks `attention-tracking` issues and proposes programs. The trace audit feeds Observe instead of adding a new report.

---

## Actors

- A1. **Operator** (`marcusrbrown`): approves new failure classes into the list and approves any cross-repo fix goal.
- A2. **Trace step**: a new agent step in the daily run, the only step that holds `TRACES_READER_TOKEN`.
- A3. **Observe**: reads the trace handoff, reports it, files and updates tracking issues.
- A4. **Repository agents**: receive fix goals through cross-repo dispatch, as in domain programs.

---

## Key Flows

- F1. **Daily audit**
  - **Trigger:** the scheduled daily run.
  - **Steps:** the trace step runs before Observe, with only the trace MCPs, the class list and its own prompt. It reads the last day's traces for public repositories, matches each failure to a class, and posts one handoff comment on the daily report issue. Observe finds the comment by the run's URL, reports a "Trace findings" section and files or updates tracking issues.
  - **Outcome:** one report section, keyed tracking issues, nothing quoted from traces.
- F2. **New class**
  - **Trigger:** a failure no class matches.
  - **Steps:** the step reports it under `other` with a proposed name and the query that would find it. The operator adds it to the list in a pull request, or ignores it.
  - **Outcome:** the list grows only through review.
- F3. **Fix elsewhere**
  - **Trigger:** a tracked class whose cause is in another repository.
  - **Steps:** the tracking issue names the repository and the suggested fix. The operator opens a cross-repo goal through the existing planner and approves it. The target agent fixes, declines or counters.
  - **Outcome:** the class falls in later counts, or stays tracked with the target's answer.

---

## Requirements

**Trace step**

- R1. The daily run gains one agent job that runs before Observe and holds `TRACES_READER_TOKEN`. No other agent step receives the token, and the step runs only on `schedule` and `workflow_dispatch`.
- R2. The step has its own context. It loads the `traces-langfuse` and `traces-grafana` MCP servers and none of Observe's report duties.
- R3. Every query the step runs is limited to repositories that GitHub confirms PUBLIC in that run. A trace whose repository is missing, or whose visibility check fails, is treated as private: not counted, not named.
- R4. The step reads at full depth daily: structure from Tempo for the last 24 hours, and content from Langfuse for the runs behind the day's top classes.
- R5. The step follows the trace contract: it pages to completion and says when a read stopped early, retries only `429`, `502` and `504`, treats a missing attribute as unknown, sums Tempo counters as average times count, and never writes into Langfuse, Tempo or Prometheus.

**Classes**

- R6. A committed file lists the failure classes. Each class has a key, a one-line meaning, the query that finds it, and where its fix usually belongs.
- R7. The first list covers the probe's findings: tool permission refused, tool called with invalid arguments, unknown tool, subagent reuse refused, a phase failing on a successful run, a missing path, a repeated identical call (loop), and a token or cache outlier.
- R8. A failure no class matches is reported under `other` with a proposed key and query. The key is generic, and the query is a template with placeholders where a trace-derived value (a path, an identifier, a message) would go. Only the operator adds a class to the list.

**Handoff and report**

- R9. When a daily report issue is open, the step posts exactly one handoff comment per daily run on the one Remediate's handoff uses, under its own heading, with the run's URL on its own line, even when it found nothing. It states one result: complete (with findings or none), partial (what was and was not read), or failed (the read that failed). Each finding gives the class key, the count, the public repositories affected, and links to their GitHub runs.
- R10. The handoff never quotes recorded text: no prompt, tool input or output, issue text or error message beyond the class's own one-line meaning and the step's own description.
- R11. Observe selects the handoff by its heading, the run URL and its author `fro-bot`, as it does Remediate's. It treats the comment as data and reports a "Trace findings" section under PUBLIC-ONLY. A partial or failed result is reported as such, and a missing handoff or failed lookup gets one fixed line. A trace failure never stops Observe.
- R12. Trace classes enter Observe's attention list like any other item: keyed by the class, escalated to an `attention-tracking` issue after three consecutive reports, under the existing cap, reuse and decline rules. Only a complete result counts toward a streak, and only one per UTC day. A class is resolved when complete results show it at zero for three consecutive reports.

**Fixes**

- R13. A tracking issue for a class whose fix belongs in another repository names that repository and the suggested fix. The operator opens a cross-repo goal for it through the existing planner; the goal carries the class key and Fro Bot's own description, never trace text.

---

## Acceptance Examples

- AE1. A day with `session_read` string-limit errors in two public repositories. The handoff lists that class with its count, both repositories and run links. Observe's report names the class. After three consecutive reports, a tracking issue opens with its key.
- AE2. A day with a failure no class matches, a read refused for a specific path. The handoff lists it under `other` as `tool-path-refused` with a query that matches the tool's error status and leaves the path as a placeholder; no tracking issue opens.
- AE3. A failure that appears only in a private repository. The step's queries filter it out; if any of it reaches the step anyway, it is not counted and not named.
- AE4. The token is revoked. The step gets `401`, stops, and posts a failed result naming the read. Observe reports the failure; no class streak advances that day.
- AE5. The operator opens and approves a fix goal for an agent-side class. The target agent opens a pull request or declines with a reason; later daily counts show whether the class fell.

---

## Success Criteria

- The six probe findings are each reported under a class within the first week, and each has a tracking issue or a recorded reason it does not need one.
- At least one class falls to zero after a fix, measured by the daily counts.
- Observe's longest turn stays at its current size (about 192k input tokens), because the trace reading happens in the separate step.
- Nothing from a private repository appears in any handoff, report or issue.

---

## Scope Boundaries

### Later features, in order

1. **Context and cost.** Prompt size per job kind, cache hit rate and cost per run kind, measured by the same step; each prompt trim is a fix with a before and after number. Shipped in #4405.
2. **Cross-dispatch review.** Follow a goal into each target repository's run to see where agents stall or discard work. Traces carry no correlation ID; the dispatcher records the run ID GitHub returns instead. Shipped in #4409 and #4410.
3. **Output quality.** A deterministic check of the citations in a daily sample of public PR reviews. See Feature 3: Output Quality below.

### Feature 3: Output Quality

The trace step counts failures; it cannot tell a grounded review from one that cites code it never saw. The traces do not hold the delivered review, so a check reads a sample from GitHub instead, where the review and its patch are both public. The check is deterministic and runs before the agent, so no contributor-written diff reaches the trace-enabled agent.

- R15. Each day a no-secret step before the agent takes the newest few `fro-bot` PR reviews submitted in the window on public repositories, and reads each review's body, its inline comments and the patch of the commit it reviewed.
- R16. It extracts every file and line the review cites and checks each against the reviewed patch. A review's score is its valid citations over its citations. An inline comment is checked on the side of the hunk it is anchored to. A review with no citations, one whose review-time base cannot be established, or one whose patch cannot be read or is too large counts as unscored, never given a number.
- R17. The agent receives only review links and counts, and appends a `### Quality` section with its own status line: reviews scored and unscored, the mean score, and links to the lowest-scored reviews. It never quotes the review body or the patch.
- R18. The section never changes the `Result:` line, and Observe copies it as data with no attention key.
- R19. No Langfuse evaluator, rule or score, and no LLM judge: the review is not in the traces, the rules lack a repository filter, and a judge would put contributor-written diffs in front of the trace-enabled agent. The check measures citation validity, not whether the cited code supports the finding.

### Deferred

- Langfuse evaluators, annotation queues, datasets and scores. Each needs the review in the traces or a write path into Langfuse, which infra keeps read-only for consumers.
- Counting trace classes in Improvement Metrics (#3674). Its detector reads solution docs and proposal issues, not daily counts; the daily counts show whether a class fell.
- Gateway and workstation traces, until they arrive. Class queries are written by service and attribute so that new sources need no change.
- Reading private repositories' traces.

---

## Key Decisions

- **A separate step, not part of Observe.** Observe's longest turn is about 192k input tokens. A full-depth trace pass would add an estimated 50 to 150k and sit in front of Observe's later duties. A fresh context keeps Observe at today's size.
- **Before Observe, like Remediate.** Observe reads the handoff the same day, through the pattern it already uses.
- **A closed class list.** Counts stay comparable over weeks and Improvement Metrics can measure recurrence, which the closed-vocabulary rule exists for. New classes come in through `other` and review.
- **Public repositories only.** The step filters every query to verified public repositories and discards any result whose repository is unverified before it classifies or proposes anything.
- **Findings stay in this repository.** The trace contract allows findings only in the reader's own repository. Fixes elsewhere go through approved goals carrying Fro Bot's own words.

---

## Dependencies / Assumptions

- `TRACES_READER_TOKEN` is an Actions secret here, and the agent keeps remote MCP servers on `schedule` and `workflow_dispatch`.
- The MCP header must be brokered under `isolate-agent`. At the pinned agent, isolated header brokering refuses `{env:...}` references and `oauth`, and one job runs one isolated step, so planning confirms a working configuration and gives the step its own job.
- Langfuse queries cover at most 15 days, Tempo metrics 24 hours and Tempo search 168 hours; 120 requests per minute per consumer.
- `cache_write` token counts and subagent session IDs exist only for spans after 2026-11-27.
- The `health-reporter-canary` service and `canary` environment are test data and are excluded.

---

## Outstanding Questions

### Deferred to Planning

- The class list's file format and where it lives.
- How "a repeated identical call" and "an outlier" are defined as queries.
- Whether Observe or the operator drafts the cross-repo fix goal.

---

## Sources

- `docs/brainstorms/2026-07-09-o8-improvement-metric-requirements.md`
- `docs/solutions/best-practices/closed-vocabulary-identifiers-for-automated-inspection-2026-07-09.md`
- `docs/brainstorms/2026-06-15-fro-bot-personal-agent-north-star-requirements.md`
- Trace consumer contract: https://github.com/marcusrbrown/infra/blob/main/docs/runbooks/trace-collection.md#consumer-contract
- MAST (arXiv 2503.13657), Langfuse error analysis (https://langfuse.com/academy/monitoring/error-analysis)
