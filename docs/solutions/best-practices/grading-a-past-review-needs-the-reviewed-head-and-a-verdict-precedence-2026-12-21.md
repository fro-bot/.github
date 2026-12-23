---
title: Grading a past review needs the reviewed head and a verdict precedence
date: 2026-12-21
category: best-practices
module: .github/workflows/fro-bot.yaml
problem_type: best_practice
component: development_workflow
severity: medium
applies_when:
  - a job scores a pull request review after the fact against that pull request's diff
  - the job reads pull request metadata and the diff in separate reads by pull request number
  - a rubric needs a verdict, and some reviews are `COMMENTED` with the verdict only in the body
  - more than one penalty rule in a rubric can match the same review
tags:
  - trace-audit
  - llm-judge
  - toctou
  - pull-request-head
  - rubric
  - verdict
---

# Grading a past review needs the reviewed head and a verdict precedence

## Context

PR [#4423](https://github.com/fro-bot/.github/pull/4423) added the QUALITY block of `TRACE_AUDIT`
in `.github/workflows/fro-bot.yaml`: a daily judge that scores a sample of Fro Bot's public PR
reviews. The first review
([6106853836](https://github.com/fro-bot/.github/pull/4423#pullrequestreview-6106853836),
CHANGES_REQUESTED) found two gaps that apply to any after-the-fact grader:

- The audit read the review's `commit_id` and the PR's head, then fetched `gh pr diff` by PR number.
  A push in between serves a later head, so a correct finding on the reviewed head can be penalized
  because its hunk is gone.
- The rubric required a verdict, but GitHub stores a `COMMENTED` review with no formal verdict, and
  Fro Bot's self-reviews arrive as comments. A review with an uncited finding (0.5) and a finding on
  code absent from the diff (0) matched two levels with no rule for which applies.

## Guidance

- Pair separate PR-by-number reads only when they describe the same head. Main reads the diff only
  when `head.sha` equals the review's `commit_id`, then: "After the diff read, read `head.sha` again;
  when it no longer equals `commit_id`, or that read fails, discard the diff and the review is
  unscored."
- State verdict precedence. Main: the verdict is the `state` when it is `APPROVED` or
  `CHANGES_REQUESTED`; for a `COMMENTED` review it is the verdict its body states; "A review with no
  verdict either way is unscored."
- When several score levels match, say which wins. Main: a review that matches more than one level
  "gets the lowest it matches".
- Give "unscored" a place in the status. A fully read review without a verdict counts under
  `Unscored` and still allows `Status: complete`. A sampled review that could not be read makes the
  status `partial`; a listing that did not run to the end makes it `failed`.

## Why This Matters

A grader that mixes two heads or guesses a verdict produces a number that looks precise and is
wrong. Here it would corrupt the daily mean and point the operator at the wrong reviews.

## When to Apply

Any audit, judge or metric that reads a PR after the event it grades, and any rubric whose inputs
can be missing or match more than one rule.

## Examples

The fix landed in `edf3e758` and `bf098994`, and the final review approved
([6107081753](https://github.com/fro-bot/.github/pull/4423#pullrequestreview-6107081753)).
`scripts/fro-bot-workflow.test.ts` pins the wording only; no behavioural fixture covers a push
between reads or a `COMMENTED` review without a verdict.

## Related

- Source: `7ef75f5d6b10f299f69f3c57e4b3a0f6f2fd66ef` (PR #4423).
- [On a prompt-only change, take wording findings and decline machinery](../workflow-issues/on-a-prompt-only-change-take-wording-findings-decline-machinery-2026-11-30.md) — `docs/solutions/workflow-issues/on-a-prompt-only-change-take-wording-findings-decline-machinery-2026-11-30.md`.
- [A self-review needs the patch and the action's verdict contract](self-review-needs-the-patch-and-the-verdict-contract-2026-11-28.md) — `docs/solutions/best-practices/self-review-needs-the-patch-and-the-verdict-contract-2026-11-28.md`.
