---
title: A usage-based removal must quote its counts and its exclusions
date: 2026-12-28
category: best-practices
module: .github/workflows/fro-bot.yaml
problem_type: best_practice
component: documentation
severity: low
applies_when:
  - measured usage decides whether a tool, a prompt duty or a feature stays
  - a document explains a removal with words such as "never" or "rarely"
  - a measurement rule leaves some runs out of the rate
  - a prompt duty is removed while the tool it names stays available
tags:
  - usage-measurement
  - denominator
  - unknown-runs
  - knowledge-tools
  - prompt-duties
  - decision-record
---

# A usage-based removal must quote its counts and its exclusions

## Context

PR [#4372](https://github.com/fro-bot/.github/pull/4372) recorded the planned 14-day count of
knowledge-tool use. It was taken after 13.3 days, and the record says the rest could not change the
result. The tools were called in 89 of 157 counted agent jobs (56.7%), above the 1-in-10 line for
keeping them. The split by job kind differed: 88 of 125 pull request reviews, 0 of 2 issue jobs,
0 of 15 Remediate jobs and 1 of 15 Observe jobs. No comment job counted. The PR kept the tools and
removed the search duties from the Remediate and Observe prompts.

The [first review](https://github.com/fro-bot/.github/pull/4372#pullrequestreview-6095333086) found
two places where the text did not match the count or the counting rule:

- The README said the daily passes never called the tools. Observe had, in one job.
- Rule R10 of the requirements classes both a missing call log and a skipped agent step as unknown.
  The record reported only the 4 jobs with a missing log as unknown, and listed the 101 comment runs
  with a skipped agent step separately.

Neither changed the result. Commit `068e4462` corrected both, and the
[second review](https://github.com/fro-bot/.github/pull/4372#pullrequestreview-6095364853) confirmed it.

## Guidance

1. **Quote numerator and denominator per group wherever the decision is explained.** The README now
   says "Remediate called them in 0 of 15 counted jobs and Observe in 1 of 15". Do not round a low
   count down to "never".
2. **Read the split before acting on the total.** Here the total kept the tools. The operator
   removed the two duties after looking at the split and at two Remediate fix runs, neither of
   which made a call.
3. **Give every excluded category its own count, in the terms of the measurement rule.** A reader
   should be able to go from the rule to the figure without guessing where a group went.
4. **Say whether the exclusions change the result.** The record states that the verdict stands
   without both groups.
5. **When you remove a duty but keep the tool, test both sides.** Assert that the duty is gone from
   the intended prompts, and that the tool wiring and the duties meant to stay are still there.

## Why This Matters

The count is the reason for the removal, and later readers will use it to decide whether to reverse
it. "Never" is disproved by one call, which casts doubt on a decision that was sound. A figure whose
exclusions do not follow its own rule cannot be checked, even when it is right.

## When to Apply

When a usage threshold decides whether something stays, and whenever a README, plan or prompt repeats
the outcome of such a count.

## Examples

| Before review | After review |
| --- | --- |
| "found those passes never did" | "found Remediate called them in 0 of 15 counted jobs and Observe in 1 of 15" |
| 4 unknown, with 101 skipped runs listed apart | Two groups outside the denominator under R10: 4 jobs with a missing call log, 101 comment runs with a skipped agent step |

The tests pin both sides of the removal. `scripts/fro-bot-workflow-wiki-handoff.test.ts` checks that
only the pull request, issue and comment job carries the solutions duty.
`scripts/fro-bot-workflow.test.ts` checks that the Remediate and Observe prompts carry no search duty
and still describe the tools.

## Related

- Source PR #4372: merge `52e1e98a0007a8c0120c8ec68f8eb636922e05c9`.
- [Count record](../../brainstorms/2026-11-14-knowledge-tools-prompt-duties-requirements.md) and [plan](../../plans/2026-11-14-001-feat-wiki-index-for-daily-passes-plan.md), Unit 5.
- [A status line must not mean two things](a-status-line-must-not-mean-two-things-2026-11-14.md) — `docs/solutions/best-practices/a-status-line-must-not-mean-two-things-2026-11-14.md`.
- [Count the observed handler boundary](count-the-observed-handler-boundary-2026-11-09.md) — `docs/solutions/best-practices/count-the-observed-handler-boundary-2026-11-09.md`.
