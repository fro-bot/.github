---
title: "feat: Judge a daily sample of public PR reviews in the trace audit"
type: feat
status: complete
date: 2026-11-30
origin: docs/brainstorms/2026-11-28-trace-audit-requirements.md
---

# feat: Judge a daily sample of public PR reviews in the trace audit

## Overview

The daily trace step takes the newest five `fro-bot` PR reviews on confirmed-public repositories, reads each posted review and its pull request's diff from GitHub, scores whether the review is grounded, and appends a `### Quality` section that Observe copies into the report.

## Problem Frame

Feature 3 of the origin document (see origin: Feature 3: Output Quality). The trace step counts failures, but a review that runs cleanly and states something wrong looks healthy to it. A Langfuse judge was ruled out: the root agent observation's output is empty and its input holds no diff, Langfuse rule filters have no repository `any of`, and `listScores` cannot be filtered to public repositories before it reads. GitHub holds both the delivered review and the diff, and both are public on a public repository.

## Requirements Trace

- R1. The step samples the newest five `fro-bot` reviews submitted in its window on confirmed-public repositories (origin R15).
- R2. Each sampled review gets a score from 0 to 1 against a fixed rubric, or is counted unscored when its body or diff cannot be read in full (origin R16).
- R3. A `### Quality` section reports scored and unscored counts, the mean and links to the lowest-scored reviews, with its own status line, quoting no review or diff text (origin R17).
- R4. The section never changes `Result:`, and Observe copies it as data with no attention key (origin R18).

## Scope Boundaries

- No Langfuse evaluator, rule or score (origin R19).
- No judging of Remediate, Observe or other job kinds.
- No attention keys or tracking issues from a low score.

## Context & Research

### Relevant Code and Patterns

- `.github/workflows/fro-bot.yaml`: `TRACE_AUDIT` sections (`### Context and Cost`, `### Dispatches`) with their own `Status:` lines and cutoffs; Observe's `CONTEXT AND COST SECTION` and `DISPATCHES SECTION` copy rules; the handoff's "contains only" sentence.
- The trace step's confirmed-public candidate list (registry rows confirmed with `gh repo view`, plus the running repository).

### Institutional Learnings

- `docs/solutions/best-practices/a-status-line-must-not-mean-two-things-2026-11-14.md`: no reviews, an unread review and a low score must read differently.

## Prior-Art Survey

```json
{
  "schema_version": 2,
  "verdict": "extend",
  "scope": "fro-bot/.github: .github/workflows/fro-bot.yaml, scripts/{fro-bot-workflow,trace-audit-publish}.test.ts; Langfuse instance 4.88.0 read through the reader gate",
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
      "path_or_symbol": ".github/workflows/fro-bot.yaml#TRACE_AUDIT and Observe section copy rules",
      "description": "the trace step's handoff sections and Observe's data-only copy",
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

- **The sample is the newest five reviews.** Reviews by `fro-bot` submitted in the window, across the confirmed-public candidates, newest first. Five keeps the diffs inside the step's budget, and a fixed rule makes days comparable.
- **The review is judged only while its patch is current.** Each review records the head commit it reviewed (`commit_id`). The step reads the review's body and its inline comments, and `gh pr diff` only when the pull request's head is still that commit. A review whose head has moved, or whose diff cannot be read, is unscored. The score is against the current diff, not a reconstructed review-time patch: a base that moves under an unchanged head can drop a hunk a finding cited, and that finding then scores lower. The section's status line says the scores are against the current diff.
- **The rubric is fixed in the prompt.** 1: every finding cites a file or line in the pull request's current diff, the cited code supports the finding, and the verdict follows from the findings. 0.5: a finding is uncited or its cited code does not clearly support it, or the verdict and findings disagree in degree. 0: a finding is about code not in the pull request's current diff, or the verdict contradicts the findings. A review with no findings is scored on the verdict alone.
- **A diff over 60,000 characters is unscored.** A partial diff cannot show a citation is wrong.
- **The section follows Dispatches** and has its own cutoff, leaving time to finish the file and exit.
- **Fro Bot grades its own reviews.** It is the only reader with the time, and the operator reads the lowest-scored links.

## Open Questions

### Deferred to Implementation

- **How reviews are listed.** Per candidate repository, pull requests updated in the window, then their reviews by `fro-bot`; or a search query. Pick the one that pages to completion within the cutoff.
- **The cutoff minute.** After the Dispatches cutoff, with at least three minutes left of the agent's 30.

## Implementation Units

- [x] **Unit 1: The trace step judges and reports**

**Goal:** `TRACE_AUDIT` appends `### Quality`, and Observe copies it.

**Requirements:** R1-R4

**Dependencies:** None

**Files:**
- Modify: `.github/workflows/fro-bot.yaml` (`TRACE_AUDIT`, `OBSERVE_OUTPUT`)
- Test: `scripts/fro-bot-workflow.test.ts`, `scripts/trace-audit-publish.test.ts`

**Approach:**
- After Dispatches, list the window's `fro-bot` reviews on confirmed-public candidates, take the newest five, read each review's body and inline comments, read `gh pr diff` when the head is still the reviewed `commit_id`, and score each with the rubric.
- Section: status line; scored and unscored counts; mean to two decimals, or `-` with nothing scored; up to three lowest-scored review links with their scores.
- `unknown` for an unread listing; a cut-off review counts unscored and the status says so; never changes `Result:`.
- Amend the handoff's "contains only" sentence and its pin for the counts, mean, scores and review links.
- Observe: `QUALITY SECTION` after `DISPATCHES SECTION`, and `### Quality` after `### Dispatches` in the skeleton.

**Patterns to follow:** the Dispatches section and its copy rule.

**Test scenarios:** (prompt text and the existing publish validation only; no script, package, workflow step or validator is added)
- Happy path: the prompt names the sample rule, the rubric's three levels, the section's figures and its position.
- Edge case: no reviews in the window prints `0` scored, `-` mean and `Status: complete`.
- Edge case: a diff over 60,000 characters counts unscored, never scored.
- Edge case: a pull request pushed again after the review is unscored; an inline-only finding is read.
- Edge case: a review whose diff cannot be read counts unscored.
- Edge case: a review on a repository not confirmed public is never sampled.
- Error path: a failed listing prints `unknown` and sets only the section's status.
- Error path: the prompt forbids quoting review or diff text.
- Integration: a handoff with all four sections under 60,000 bytes passes the publish validation; a `Result:` line inside Quality fails it; the Observe skeleton order and no-leak tests pass.

**Verification:** the trace prompt, Observe and publish tests pass.

- [x] **Unit 2: Docs and live proof**

**Goal:** Docs describe the section, and one run proves it.

**Requirements:** R1-R4

**Dependencies:** Unit 1

**Files:**
- Modify: `README.md`, `.github/copilot-instructions.md`, this plan's results
- Test: none -- docs and a live check

**Approach:**
- A branch dispatch before merge: read the five sampled reviews by hand and check each score against the rubric.

**Test expectation:** none -- documentation and a live check.

**Verification:** the hand scores match within one rubric level, and every linked review is public.

**Results:**
- Branch proof run 46347875007 (4 reviews scored, 1 unscored, mean 0.88) shows the section runs, not per-review agreement or visibility. The scheduled samples below, each read against its review and diff, are the verification of record, and every repository in them is public.
- `### Quality` has appeared in the scheduled reports #4441, #4455 and #4480 (runs 46676641306, 46968768373 and 47237367949) and in #4430 (branch dispatch 46382927711), each with a status line ending `; scores are against the current diff`, and Observe copies it. A report prints only the three lowest-scored links, so the other scores below are derived from its mean, and the mean is the judge's.
- Hand scores against the rubric, all within one level (hand vs judge):
  - #4455 (judge mean 0.75, 4 scored, 1 unscored): fro-bot/.github#4452 0.5 vs 0.5; fro-bot/space-bus#321 0.5 vs 0.5; fro-bot/.github#4451 (two reviews) 0.5 vs 1, where the report prints one of them at 1 and the second is derived as 1 from the mean; marcusrbrown/systematic#1607 unscored vs unscored (a 2.94 MB diff, over the 60,000-character cap).
  - #4480 (judge mean 0.40, hand mean 0.50, 5 scored): fro-bot/agent#2509 0.5 vs 0; fro-bot/space-bus#330 0 vs 0.5; fro-bot/.github#4476 1 vs 0.5; fro-bot/.github#4475 and marcusrbrown/sparkle#2305 0.5 each vs a judge score the report does not print (the two sum to 1.0 from the mean).
- The scores differ by one level in both directions, so the judge is noisy at the 0 / 0.5 boundary.
- Report #4427 (2026-11-30, the day the change shipped) printed `Quality: not available for this run.` because scheduled run 46372782845 produced no handoff comment: its publish job failed with `the first line is not the trace audit heading`, since the agent wrote the heading as `## Trace audit handoff — 2026-11-30 (UTC)` and the check then accepted only the bare heading. #4429 (merged 08:33Z) accepts an optional heading marker. The comment 7273297255 on #4427 at 08:45Z is from a different run, branch dispatch 46382927711, whose own publish job succeeded; that run also wrote #4430. It has not recurred.

## System-Wide Impact

- **Interaction graph:** the trace step reads GitHub; Observe copies the section.
- **Unchanged invariants:** the handoff's first four lines, the publisher, the classes and the reader gate.

## Risks & Dependencies

| Risk | Mitigation |
|------|------------|
| A self-graded score is generous | The rubric scores citations against the diff, which the operator can check from the links. |
| Diffs crowd the step's budget | Five reviews, a 60,000-character cap, and the section's own cutoff. |
| The trace agent reads contributor-written public diffs and the publisher checks only the handoff envelope | Accepted by operator decision; the counts-and-links-only rule relies on the prompt. |
| A review cites files outside the patch on purpose (context) | Declined -- the rubric's middle level covers an uncited finding; the operator reads the lowest scores. |

## Sources & References

- **Origin document:** docs/brainstorms/2026-11-28-trace-audit-requirements.md
- Related past work: docs/plans/2026-11-29-002-feat-trace-audit-cross-dispatch-review-plan.md, recorded `complete`; this plan adds the next section to the same step.
