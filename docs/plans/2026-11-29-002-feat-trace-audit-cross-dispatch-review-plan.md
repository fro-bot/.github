---
title: "feat: Follow dispatched goal items into their target runs in the daily trace audit"
type: feat
status: complete
date: 2026-11-29
origin: docs/brainstorms/2026-11-28-trace-audit-requirements.md
---

# feat: Follow dispatched goal items into their target runs in the daily trace audit

## Overview

The dispatcher records the target repository's run ID, as GitHub returns it, on each goal item when it dispatches. The daily trace audit reads open and recent goal items, follows each one into its target run's traces, and reports what the target agent did in a `### Dispatches` section that Observe copies into the daily report. An item a crash left in `intent` stays `intent`, holding its target, and the daily report lists it.

## Problem Frame

Feature 2 of the origin document's later features: follow a goal into each target repository's run to see where agents stall or discard work (see origin: Scope Boundaries, Later features). Receipts say what the target agent claims; nothing says what its run did. In the harness pilot, dashboard#929's run made four edits, pushed nothing because its token lacked `workflow` scope, and posted no receipt; its goal item only read `needs-attention` a day later.

Traces carry no correlation ID. They key a run by target repository and `run_id`, and every sampled target run was created within about one second of its item's dispatch epoch (12 of 12). The dispatcher's own run lookup, `findWorkflowRunByCorrelationId`, matches the correlation ID in a run title, but target runs are titled `Fro Bot`, so it never matches. Its only callers are the crash repair (an item stuck in `intent` is never reconciled, and `planDispatch` dispatches only `pending`, so it stays `intent` with no signal) and the no-receipt diagnostic (`run-observed-no-receipt` is unreachable).

## Requirements Trace

- R1. At dispatch, the dispatcher records the run ID GitHub returns for the dispatch; a dispatch that returns none leaves the item without one.
- R2. The no-receipt diagnostic reads the recorded run, never a run-title match. An `intent` item keeps its state and its same-target hold, and the Dispatches section lists it with its age.
- R3. The trace step reports each goal item dispatched in its window or still on an open goal: the goal, the target, the settled item state, the target run link and one agent outcome from a closed list.
- R4. The agent outcome comes from the target run's traces and the target's pull requests; the item's state stays settled by its marker and receipts (origin R10, and the receipt authority in `docs/solutions/best-practices/worker-authored-hash-bound-receipts-2026-07-06.md`).
- R5. Only targets `gh repo view` confirms public in the run are listed; no receipt summary, nonce, prompt or recorded text is quoted (origin R3, R10).
- R6. The section has its own status line and cutoff; it never changes the `Result:` line.
- R7. Observe copies the section as data, with no attention key, streak or tracking issue.

## Scope Boundaries

- No change to receipt authority, item states or the 24-hour rule.
- No new attention keys; the rollout tracker keeps its stall clocks for program parts.
- No target-repository workflow change and no new dispatch input.
- No trace content search for the correlation ID.

## Context & Research

### Relevant Code and Patterns

- `packages/dispatch/src/dispatch-run.ts`: `runDispatch` writes `intent`, calls `createWorkflowDispatch` with `inputs: {prompt}`, then flips the item to `dispatched` with its epoch; the resume pass reconciles `intent` items through `findRunByCorrelationId`.
- `packages/dispatch/src/dispatch-github.ts`: `findWorkflowRunByCorrelationId`, `findRunByCorrelationId`, `findRunConclusion`.
- `packages/dispatch/src/dispatch-model.ts`: the item fields (`epoch`, `noReceiptDiagnostic`, `receiptContract`, `blockedReason`).
- `packages/dispatch/src/dispatch-receipts.ts`: `settleItem`, the one reading of marker plus receipts plus the 24-hour deadline that track, the tracker and the same-target guard share.
- `.github/workflows/fro-bot.yaml`: `TRACE_AUDIT`, its handoff and the Context and Cost section (own `Status:` line, cutoff, never changes `Result:`); Observe's `CONTEXT AND COST SECTION` copy rule.
- Trace keys: `langfuse.trace.metadata.{repository,run_id,job,trigger}` and session ID `<owner/repo>:dispatch-<run_id>-fro-bot`.

### Institutional Learnings

- `docs/solutions/best-practices/worker-authored-hash-bound-receipts-2026-07-06.md`: receipts are the only completion oracle; a run lookup is diagnostic; a correlation-id workflow input 422s against targets.
- `docs/solutions/workflow-issues/autonomous-rollout-tracker-workflow-2026-06-17.md`: the tracker owns program stall reporting; overlay receipts, never write the marker.
- `docs/solutions/best-practices/write-a-brief-standard-as-a-property-the-recipient-controls-2026-11-28.md`: a counter can expose a defect in the ask, not in the agent.

## Prior-Art Survey

```json
{
  "schema_version": 2,
  "verdict": "extend",
  "scope": "fro-bot/.github: packages/dispatch, packages/status-truth, .github/workflows/{fro-bot,cross-repo-dispatch}.yaml, trace-classes.json, scripts/{fro-bot-workflow,trace-audit-publish}.test.ts, docs/solutions",
  "freshness": {
    "vcs_reference": "origin/main 7ca41d87aa5cbab24e5b7971807e362c9041a5c9"
  },
  "budget": {
    "max_search_passes": 14,
    "max_candidate_inspections": 24,
    "exhausted": false
  },
  "candidates": [
    {
      "path_or_symbol": "packages/dispatch/src/dispatch-receipts.ts#settleItem",
      "description": "settles an item from its marker, its authentic receipts and the 24-hour deadline",
      "disposition": "reuse"
    },
    {
      "path_or_symbol": "packages/dispatch/src/dispatch-run.ts#runDispatch",
      "description": "writes intent, dispatches, confirms dispatched with epoch, reconciles intent on resume",
      "disposition": "extend"
    },
    {
      "path_or_symbol": "packages/dispatch/src/dispatch-github.ts#findWorkflowRunByCorrelationId",
      "description": "finds a target run whose title contains the correlation id",
      "disposition": "insufficient",
      "insufficiency_reason": "target runs are titled Fro Bot because the dispatcher sends only a prompt input, so it never matches"
    },
    {
      "path_or_symbol": ".github/workflows/fro-bot.yaml#TRACE_AUDIT and Observe CONTEXT AND COST SECTION",
      "description": "the trace step's handoff sections and Observe's data-only copy",
      "disposition": "extend"
    },
    {
      "path_or_symbol": "packages/status-truth/src/rollout-tracker-goals.ts#planAnswers",
      "description": "answer and outcome stall clocks for program parts",
      "disposition": "insufficient",
      "insufficiency_reason": "program parts only; reads no run or trace data"
    }
  ]
}
```

## Key Technical Decisions

- **The run ID comes from GitHub's dispatch response.** The workflow dispatch API returns the created run's ID when the request sets `return_run_details: true` ([changelog, 2026-02-19](https://github.blog/changelog/2026-02-19-workflow-dispatch-api-now-returns-run-ids/)). The dispatcher sets it and records `workflow_run_id` as `runId` on the confirmed item. No time match is used for new items, so a manual dispatch in the same minute is never taken for the goal's run. An accepted dispatch that returns no ID leaves `runId` unset.
- **`intent` keeps its state and its hold.** The intent write records `intentAt`. A crash between the dispatch and the confirm leaves the item `intent`, which `planDispatch` keeps in flight, so the target stays held for other goals until the operator resolves it. The Dispatches section lists it with its age, which replaces the silent stuck state. Nothing reconciles it by time.
- **The no-receipt diagnostic reads the recorded run.** `run-observed-no-receipt` becomes reachable: track reads the run by ID when the item has one.
- **`findWorkflowRunByCorrelationId` is removed.** It cannot match, and a dead path that reads as a safety net misleads.
- **The run is the recorded one; the time match is for legacy items only.** An item with `intentAt` was written by the new dispatcher: without a returned `runId` it prints `no-run-found`, with no time lookup. A legacy item (an epoch and no `intentAt`) has no `runId`, and for it the trace step takes the target's `workflow_dispatch` runs of `fro-bot.yaml` created within a minute of the item's epoch: one run is used, two or more print `ambiguous`, none prints `no-run-found`.
- **Agent outcome is a closed list, decided in this order:** `answered` (settled `blocked` with an authentic decline or counter receipt, whatever the run lookup found), `no-run-found`, `ambiguous`, `no-model-call` (the run's traces hold no generation), `delivered` (the run's own traces show a successful pull request creation, whose number is a public pull request in the target), `credential-refused` (a push or a pull request or comment creation the run attempted was refused, including Git's remote rejections such as a missing `workflow` scope, and the run delivered nothing), `edited-not-delivered` (successful edit, patch or write tool calls to paths in the repository, outside `.git` and scratch directories, and no such pull request), `no-edit-calls` (none of those; shell edits are not seen), `unknown` (any read failed or the run's traces are not readable).
- **The trace step classifies text but never quotes it.** It may read a tool output to decide `credential-refused`; the handoff carries only the outcome word.
- **Items read are open goals plus items dispatched in the last 24 hours.** Older closed goals are history and stay out.

## Open Questions

### Resolved During Planning

- Do traces carry the correlation ID? No; only the prompt text does. The join is the target run ID.
- Should the trace step match by time on its own? No; a manual dispatch to the same target in the window makes it ambiguous, and the dispatcher knows the moment it dispatched.

### Deferred to Implementation

- **Whether the audit job's token can list issue comments.** The job is pinned to `contents: read`. If reading the goal issues needs `issues: read`, add it and update the permissions pin.
- **Passing `return_run_details` through Octokit.** The pinned `@octokit/rest` may not type the field; pass it as a request parameter and read `workflow_run_id` from the 200 response, with a 204 treated as no ID.

## Implementation Units

- [x] **Unit 1: The dispatcher records the target run**

**Goal:** Each dispatched item carries the target run ID when one run matches, and the crash repair and the no-receipt diagnostic use it.

**Requirements:** R1, R2

**Dependencies:** None

**Files:**
- Modify: `packages/dispatch/src/dispatch-model.ts` (item fields, the new reason, the client interface), `packages/dispatch/src/dispatch-run.ts`, `packages/dispatch/src/dispatch-github.ts`, `packages/dispatch/src/dispatch-cli.ts` (collaborator wiring)
- Modify: `packages/dispatch/README.md`
- Test: `packages/dispatch/src/cross-repo-dispatch.test.ts`, the CLI's tests, `scripts/dispatch-flows.test.ts`

**Approach:**
- Optional `runId` and `intentAt` on the item; markers without them parse unchanged.
- `createWorkflowDispatch` sends `return_run_details: true` and returns the run ID or none. Confirm writes `runId` when present.
- Track never moves an `intent` item: a malformed or authentic receipt that matches an `intent` item's correlation ID leaves its marker state `intent`, so the same-target guard keeps holding the target.
- A `getRunConclusion(target, runId)` collaborator replaces the correlation-ID lookups; track's diagnostic uses it. The resume pass no longer looks up runs, and an `intent` item stays `intent`.

**Execution note:** Add characterization tests for today's dispatch, confirm and track paths before changing them.

**Patterns to follow:** the existing collaborator factories in `dispatch-github.ts` and their fakes.

**Test scenarios:**
- Happy path: a dispatch whose response carries `workflow_run_id` records that ID on the confirmed item.
- Edge case: a manual dispatch to the same target in the same minute is never recorded; only the returned ID is.
- Edge case: a 204 response or a response with no ID leaves the item `dispatched` with no `runId` and an epoch.
- Edge case: a marker written before this change (no `runId`, no `intentAt`) parses and settles as before.
- Integration: an item left in `intent` stays `intent` after track at any age, and a second goal for the same target is still deferred by the same-target guard.
- Integration: an `intent` item that receives a malformed matching receipt stays `intent` after track, and a second goal for the target stays deferred.
- Integration: a `dispatched` item past 24 hours with a recorded, completed run gets `run-observed-no-receipt`.

**Verification:** the dispatch tests pass, and no caller of `findWorkflowRunByCorrelationId` remains.

- [x] **Unit 2: The trace step reports dispatches**

**Goal:** `TRACE_AUDIT` appends a `### Dispatches` section after Context and Cost.

**Requirements:** R3, R4, R5, R6

**Dependencies:** Unit 1 for recorded run IDs; items without one report `no-run-found`.

**Files:**
- Modify: `.github/workflows/fro-bot.yaml` (`TRACE_AUDIT`, and the audit job's permissions only if issue reads need them)
- Test: `scripts/fro-bot-workflow.test.ts`, `scripts/trace-audit-publish.test.ts`

**Approach:**
- After Context and Cost, list open `cross-repo-goal` issues and goals updated in the last 24 hours with `gh`, read each goal's latest `fro-bot` marker and its receipts, and settle each item the way `settleItem` does.
- For each item whose target `gh repo view` confirms public: take the recorded run or the time match, read the run's traces by repository and run ID and the target's `fro-bot` pull requests created during the run, then pick the outcome in the order Key Technical Decisions gives.
- Row: goal link, item ID, target, settled state, run link (or `-`), outcome. Own `Status:` line and a cutoff after Context and Cost's, leaving time to finish and exit; unread rows print `unknown`.
- Amend the handoff's "contains only" sentence and its exact pin to admit goal links, item IDs, closed item states and outcome words.

**Patterns to follow:** the Context and Cost section's status line, cutoff and `unknown` rules.

**Test scenarios:**
- Happy path: the prompt names the section, its columns, the outcome list and its order.
- Edge case: a private or unconfirmed target is left out entirely, with no placeholder.
- Edge case: a legacy item (no `intentAt`, no `runId`) uses the time match; one run is used, two print `ambiguous`, none prints `no-run-found`.
- Edge case: a new item (with `intentAt`) whose dispatch returned no ID prints `no-run-found` with no run link, even with exactly one unrelated run in the minute.
- Edge case: a declined or countered item prints `answered` even when no run is found.
- Edge case: edits under `.git` or a scratch directory do not count toward `edited-not-delivered`.
- Edge case: a push rejected for a missing `workflow` scope, with nothing delivered, prints `credential-refused`.
- Edge case: an unrelated `fro-bot` pull request opened in the target during the run, while the audited run's push was refused, never makes the row `delivered`.
- Edge case: an `intent` item is listed with its state and age.
- Error path: a failed goal or trace read prints `unknown` and sets the section's `Status:`, never the `Result:` line.
- Error path: the prompt forbids quoting receipt summaries, nonces, prompts and tool output.
- Integration: a handoff with Classes, Context and Cost and Dispatches under 60,000 bytes passes the publish validation, and a `Result:` line inside the section fails it.

**Verification:** the trace prompt and publish tests pass.

- [x] **Unit 3: Observe copies the section**

**Goal:** Observe copies the Dispatches section into the daily report.

**Requirements:** R7

**Dependencies:** Unit 2

**Files:**
- Modify: `.github/workflows/fro-bot.yaml` (`OBSERVE_OUTPUT`)
- Test: `scripts/fro-bot-workflow.test.ts`

**Approach:**
- A `DISPATCHES SECTION` rule after the Context and Cost one: copy the status line and table when the lookup read the handoff, otherwise one fixed line that it is not available. No key, streak or tracking issue.
- `### Dispatches` sits after `### Context and Cost` in the skeleton.

**Patterns to follow:** `CONTEXT AND COST SECTION`.

**Test scenarios:**
- Happy path: the rule and its skeleton position are pinned.
- Edge case: a missing handoff gives one fixed line and no table.
- Integration: the skeleton order test and the no-leak block pass.

**Verification:** the Observe pins pass.

- [x] **Unit 4: Docs and live proof**

**Goal:** Docs describe the section and the recorded run, and one live dispatch proves both.

**Requirements:** R1-R7

**Dependencies:** Unit 3

**Files:**
- Modify: `README.md`, `.github/copilot-instructions.md`, this plan's results
- Test: none -- docs and a live check

**Approach:**
- After merge, the next approved goal dispatch records a `runId` that matches the target run; the next daily report lists that item with its run link and an outcome that matches the run.

**Test expectation:** none -- documentation and a live check.

**Verification:** the recorded run ID equals the target run, and the outcome matches a read of the run.

**Results:**
- Unit 1: the goal markers carry each target's real run ID and `intentAt`. Goal #4456 recorded gpt 46978771632, vbs 46978782527 and sparkle 46978794223. Goal #4465 (marker comment 7366699852) recorded gpt 47028625960, vbs 47028633407, sparkle 47028640604, marcusrbrown.github.io 47028648632, marcusrbrown.com 47028656123 and tokentoilet 47028664166. Each is a successful `fro-bot.yaml` `workflow_dispatch` run that matches its item's intent time.
- Units 2 and 3: daily report fro-bot/.github#4480 (scheduled run 47237367949, trace window 2026-12-03T00:36:08Z to 2026-12-04T00:36:08Z) has a `### Dispatches` section with its own `Status:` line (`partial — the traces of one dispatched run were not readable`) and no `Result:` line. It has 12 rows (of at most 40) for goals #4465 and #4473 (marker comment 7385120407), each linking its target run. Observe's copy in the #4480 body is identical to the handoff artifact `trace-audit-handoff`. Every repository named is public. #4456, dispatched 2026-12-02 21:50Z, fell outside the window.
- Outcomes: 11 rows read `delivered`; each also matches a `fro-bot` pull request opened in the target during its run, which is corroboration by timing, not the check itself (gpt#3054, vbs#891, sparkle#2301, marcusrbrown.github.io#595, marcusrbrown.com#647, gpt#3058, vbs#896, sparkle#2305, marcusrbrown.github.io#601, marcusrbrown.com#651, tokentoilet#1800). One run was read end to end: gpt run 47028625960 (a successful `fro-bot.yaml` `workflow_dispatch`, trace session `marcusrbrown/gpt:dispatch-47028625960-fro-bot`) made a `shell` tool call at 2026-12-03T03:35:59Z (Langfuse and Tempo observation `d18a6eced180e160`) that ran `gh pr create --repo marcusrbrown/gpt` and returned `https://github.com/marcusrbrown/gpt/pull/3054`, and GitHub shows gpt#3054 created at 03:36:00Z by `fro-bot` from `ci/fro-bot-review-fro-bot-prs`. The other 10 are corroborated by timing only. One row, #4465 item 6 (tokentoilet run 47028664166, which succeeded and opened tokentoilet#1796), reads `unknown` because Tempo holds no spans for that run. `unknown` is the closed list's answer for unreadable traces, and the section's status says so.
- Unit 4 docs: `.github/copilot-instructions.md` and `packages/dispatch/README.md` already described the section and the recorded run; the root `README.md` had no Dispatches entry in its trace audit list, so one is added.
- Open: the tokentoilet run with no traces is unexplained.

## System-Wide Impact

- **Interaction graph:** the dispatch job (writes `runId`, `intentAt`), the track job (reads the run by ID), the trace step and Observe (read only).
- **State lifecycle risks:** a marker gains two optional fields; older markers settle unchanged.
- **Unchanged invariants:** receipt authority, item states, the 24-hour rule, the tracker's stall clocks, the handoff's first four lines and the publisher.

## Risks & Dependencies

| Risk | Mitigation |
|------|------------|
| A manual dispatch to the same target lands in the same minute | New items record the ID GitHub returns; only legacy items use the time match, which prints `ambiguous` on two candidates. |
| A crashed dispatch's item is stuck in `intent` | It keeps its same-target hold and the Dispatches section lists it with its age; the operator resolves it. |
| The audit token cannot read goal issues | Checked in implementation; add `issues: read` if needed. |
| Trace reads crowd the class reads | The section runs last behind its own cutoff. |
| The raw nonce appears in the target agent's trace input | Declined -- the receipt publishes the nonce on the goal issue, so it is not secret after use. |

## Sources & References

- **Origin document:** docs/brainstorms/2026-11-28-trace-audit-requirements.md
- Related past work: docs/plans/2026-11-25-001-feat-foreman-domain-programs-plan.md, recorded `complete`; this plan reads its goals and does not change its clocks. docs/plans/2026-11-29-001-feat-trace-audit-context-and-cost-plan.md, recorded `complete`; this plan adds the next section to the same step.
- Related issues: #4359 (harness pilot goal), dashboard#929 (edited, nothing delivered).
