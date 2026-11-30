---
title: "feat: Check the citations in a daily sample of public PR reviews in the trace audit"
type: feat
status: active
date: 2026-11-30
origin: docs/brainstorms/2026-11-28-trace-audit-requirements.md
---

# feat: Check the citations in a daily sample of public PR reviews in the trace audit

## Overview

A no-secret step before the trace agent takes the newest five `fro-bot` PR reviews on public repositories, checks every file and line each review cites against the patch it reviewed, and hands the agent only links and counts. The agent appends a `### Quality` section, and Observe copies it into the report.

## Problem Frame

Feature 3 of the origin document (see origin: Feature 3: Output Quality). The trace step counts failures, but a review that runs cleanly and cites code it never saw looks healthy to it. The traces do not hold the delivered review, and a model judge would put contributor-written diffs in front of the agent that holds the trace tools. A deterministic citation check reads both from GitHub, needs no model, and passes only numbers to the agent.

## Requirements Trace

- R1. A preflight step samples the newest five `fro-bot` reviews submitted in the window on public repositories (origin R15).
- R2. For each review it checks every cited file and line against the patch of the commit it reviewed; the score is valid citations over citations, or the review is unscored (origin R16).
- R3. The agent receives only review links and counts and appends `### Quality` with its own status line, quoting no review or patch text (origin R17).
- R4. The section never changes `Result:`, and Observe copies it as data with no attention key (origin R18).

## Scope Boundaries

- No LLM judge, Langfuse evaluator, rule or score (origin R19).
- No judging of Remediate, Observe or other job kinds.
- No attention keys or tracking issues from a low score.

## Context & Research

### Relevant Code and Patterns

- `packages/dispatch/src/dispatch-report.ts` and its CLI, shim and `Read the goal dispatches` step: the preflight pattern (read-only `github.token`, one JSON line as a step output, fail-soft with a `failed` fallback, `continue-on-error`, a step timeout, `noopLog` so a 404 never prints a private name).
- `.github/workflows/fro-bot.yaml`: `TRACE_AUDIT`'s Dispatches section and Observe's `DISPATCHES SECTION` copy rule.
- `scripts/package-layout.test.ts` and the README dependency and CLI lists, which pin each package's CLIs.

### Institutional Learnings

- `docs/solutions/best-practices/a-status-line-must-not-mean-two-things-2026-11-14.md`: no reviews, an unscored review and a low score must read differently.

## Prior-Art Survey

```json
{
  "schema_version": 2,
  "verdict": "extend",
  "scope": "fro-bot/.github: .github/workflows/fro-bot.yaml, packages/dispatch, packages/reports, scripts/{fro-bot-workflow,trace-audit-publish,package-layout}.test.ts",
  "freshness": {
    "vcs_reference": "origin/main 0b189def9316ccf107c6640e4e82f27f549d58dc"
  },
  "budget": {
    "max_search_passes": 4,
    "max_candidate_inspections": 10,
    "exhausted": false
  },
  "candidates": [
    {
      "path_or_symbol": "packages/dispatch/src/dispatch-report.ts and the Read the goal dispatches step",
      "description": "a read-only preflight that hands the trace agent bounded rows as data",
      "disposition": "extend"
    },
    {
      "path_or_symbol": ".github/workflows/fro-bot.yaml#TRACE_AUDIT Dispatches section and Observe DISPATCHES SECTION",
      "description": "a handoff section with its own status line and Observe's data-only copy",
      "disposition": "extend"
    },
    {
      "path_or_symbol": "Langfuse evaluators and evaluation rules",
      "description": "server-side LLM-as-judge on observations",
      "disposition": "insufficient",
      "insufficiency_reason": "the review is not in the root agent observation, rules lack a repository any-of filter, and listScores has no repository filter"
    }
  ]
}
```

## Key Technical Decisions

- **The check runs before the agent and passes only numbers.** No review body or patch text enters the prompt, so a contributor-written diff never reaches the trace-enabled agent.
- **The sample is the newest five reviews.** Reviews by `fro-bot` submitted in the window on public, tracked repositories plus this repository, newest first. The step confirms each repository public with the same live read `dispatch-report` uses.
- **The review is checked against the patch it saw, and only when that patch is provable.** The review's `commit_id` is the head it reviewed. GitHub records a pull request's `base.sha` with its head. The check uses the comparison `base.sha...commit_id` only when the pull request's current `head.sha` equals `commit_id` and the comparison reports `behind_by` 0, so the base is an ancestor of the reviewed head and the patch is exactly what that head adds. Otherwise (a later push, a base that moved past the head, a `base_ref_changed` event after the review, a failed comparison, or an empty one while the review cites anything) the review is unscored `base-unknown`. No review-time record is reconstructed.
- **A citation is a file path, optionally with a line or range, that the review body or an inline comment names.** An inline comment's own anchor is its citation: its path, its `side` and its `original_line` (and `original_start_line`), which are coordinates in the reviewed revision. A body citation names the new side. A citation is valid when its file is in the patch and, when it names a line, the line falls inside one of the file's hunks on that side: the old-side range for `LEFT`, the new-side range otherwise.
- **The score is valid citations over citations.** A review with no citations is unscored; so is one whose patch is over 60,000 characters or cannot be read.
- **The module lives in `packages/reports`.** It reports, reads GitHub, and depends on nothing in `packages/dispatch`.

## Open Questions

### Deferred to Implementation

- **The citation forms to parse.** At least `path:line`, `path:line-line`, `path#Lnn` links into the pull request's files, and backticked paths; fix the set from a sample of recent reviews.
- **How reviews are listed.** Per repository, pull requests updated in the window and their `fro-bot` reviews, or a search query. Pick the one that pages to completion inside the step's timeout.

## Implementation Units

- [ ] **Unit 1: The citation check**

**Goal:** A read-only module and CLI emit one JSON line of sampled reviews with their scores.

**Requirements:** R1, R2

**Dependencies:** None

**Files:**
- Create: `packages/reports/src/review-citations.ts`, `packages/reports/src/review-citations-cli.ts`, `scripts/review-citations.ts`
- Test: `packages/reports/src/review-citations.test.ts`
- Modify: `packages/reports/README.md`, `README.md`, `.github/copilot-instructions.md` (CLI counts), `mutation-guards.json`, `scripts/package-layout.test.ts` if it pins the CLI list

**Approach:**
- Rows: review URL, repository, citations, valid citations, score or unscored with a closed reason (`no-citations`, `base-unknown`, `patch-unreadable`, `patch-too-large`).
- Status `complete`, `partial` (some reads failed) or `failed`; one JSON line under a size cap; no review or patch text in the output; `noopLog` and per-request timeouts.

**Execution note:** Implement test-first.

**Patterns to follow:** `dispatch-report.ts` and its CLI and shim.

**Test scenarios:**
- Happy path: a review citing two lines inside the patch's hunks and one outside scores 2/3.
- Happy path: an inline comment counts its own path and line.
- Edge case: a pull request pushed again after the review is checked against the reviewed commit.
- Edge case: a `base_ref_changed` event after the review makes it unscored `base-unknown`.
- Edge case: a pull request merged after the review, with its base ref unchanged, whose comparison is empty while the review cites anything, is unscored `base-unknown`.
- Edge case: a base that advanced past a shared ancestor (`behind_by` above 0), or a head pushed again after the review, is unscored `base-unknown`, even when the comparison is non-empty.
- Edge case: an inline comment on a deleted line (`side: LEFT`) is valid against the old-side hunk range, even when its number falls outside the new-side range.
- Edge case: a review with no citations is unscored `no-citations`.
- Edge case: a patch over 60,000 characters is unscored `patch-too-large`.
- Error path: a failed patch read is unscored `patch-unreadable` and the status is `partial`; a failed review listing is `failed` with no rows.
- Error path: a private or unreadable repository never appears, and nothing in the output repeats review or patch text.

**Verification:** the module tests pass.

- [ ] **Unit 2: The trace step reports quality**

**Goal:** The preflight step feeds the rows to the agent, which appends `### Quality`, and Observe copies it.

**Requirements:** R3, R4

**Dependencies:** Unit 1

**Files:**
- Modify: `.github/workflows/fro-bot.yaml` (the trace audit job's steps, `TRACE_AUDIT`, `OBSERVE_OUTPUT`)
- Test: `scripts/fro-bot-workflow.test.ts`, `scripts/trace-audit-publish.test.ts`

**Approach:**
- A `Check review citations` step after `Read the goal dispatches`, with `github.token` only, `continue-on-error` and a short timeout; its output becomes `<review_citations>` in the prompt, with a `failed` fallback.
- `TRACE_AUDIT`: after Dispatches, the agent filters the rows to the confirmed-public list and writes the section: status line, scored and unscored counts, mean to two decimals or `-`, and up to three lowest-scored review links with their scores. It never re-reads the reviews.
- Amend the handoff's "contains only" sentence and its pin for the counts, mean, scores and review links.
- Observe: `QUALITY SECTION` after `DISPATCHES SECTION`, and `### Quality` after `### Dispatches` in the skeleton.

**Patterns to follow:** the Dispatches section, its preflight step and its copy rule.

**Test scenarios:**
- Happy path: the step runs before the agent with only `github.token`, and the prompt carries `<review_citations>`.
- Happy path: the prompt names the section's figures, its position and the public filter.
- Edge case: no reviews prints `0` scored, `-` mean and `Status: complete`.
- Error path: a `failed` report prints `unknown` and sets only the section's status.
- Integration: a handoff with all four sections under 60,000 bytes passes the publish validation; a `Result:` line inside Quality fails it; the Observe skeleton order and no-leak tests pass; the step timeouts still leave the agent its 30 minutes inside the job's timeout.

**Verification:** the workflow, Observe and publish tests pass.

- [ ] **Unit 3: Live proof**

**Goal:** One branch run shows scores that match a hand check.

**Requirements:** R1-R4

**Dependencies:** Unit 2

**Files:**
- Modify: this plan's results

**Approach:**
- A branch dispatch before merge; check each sampled review's citations by hand against its reviewed patch.

**Test expectation:** none -- a live check.

**Verification:** every hand count matches the row, and every linked review is public.

## System-Wide Impact

- **Interaction graph:** the preflight step reads GitHub; the agent writes the section from its rows; Observe copies it.
- **Unchanged invariants:** the handoff's first four lines, the publisher, the classes, the Dispatches section and the reader gate.

## Risks & Dependencies

| Risk | Mitigation |
|------|------------|
| A review cites code in prose the parser misses | Such a review reads `no-citations` (unscored), not a low score; the citation forms grow from a sample. |
| A valid citation backs a wrong finding | Accepted; the check measures citation validity only (origin R19). |
| The preflight crowds the agent's budget | Its own timeout and `continue-on-error`, as with `dispatch-report`. |

## Sources & References

- **Origin document:** docs/brainstorms/2026-11-28-trace-audit-requirements.md
- Related past work: docs/plans/2026-11-29-002-feat-trace-audit-cross-dispatch-review-plan.md, recorded `active`; this plan reuses its preflight pattern.
