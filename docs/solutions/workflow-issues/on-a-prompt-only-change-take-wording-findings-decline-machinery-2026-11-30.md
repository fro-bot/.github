---
title: On a prompt-only change, take findings that fix the prompt's wording and decline machinery around it
date: 2026-11-30
category: workflow-issues
module: .github/workflows/fro-bot.yaml
problem_type: workflow_issue
component: development_workflow
severity: medium
applies_when:
  - the change is a prompt block in a workflow, and it was scoped as prompt-only
  - a review finding asks for a new job, validator, renderer or recorded state around the prompt
  - a declined finding comes back, or a fix taken in one round creates the next round's finding
tags:
  - review-triage
  - scope-control
  - prompt-only
  - trace-audit
  - escalation
---

# On a prompt-only change, take findings that fix the prompt's wording and decline machinery around it

## Context

The trace audit needed a daily quality score for Fro Bot's own PR reviews, and the ask was a judge in the trace step's prompt. The plan, PR [#4414](https://github.com/fro-bot/.github/pull/4414), got eight `fro-bot` reviews and seven commits in an hour. The implementation, PR [#4423](https://github.com/fro-bot/.github/pull/4423), is the QUALITY block of `TRACE_AUDIT` in `.github/workflows/fro-bot.yaml`. It got three reviews.

## Guidance

Sort each finding on a prompt-only change by where its fix lands:

- **Take it** when the fix is a change to the prompt's own words: a read order, a precedence rule, a status definition, the fields a listing keeps, or what a score is measured against.
- **Decline it** when the fix needs something outside the prompt: a separate job or context, a trusted renderer or validator, a preflight script, a recorded review-time state, or a fixture harness.
- **The test:** if the fix lands in a file other than the prompt block and its pin test, it is machinery.

A declined finding can leave a real risk. Write it into the plan's risk table as accepted only after the operator has decided to accept it. Don't build around it.

**Bring it to the operator by round 2.** When a declined finding comes back, or a fix taken in one round creates the next round's finding, stop answering round by round. Ask one scope question: is this prompt-only? Then post the answer as one `@fro-bot` disposition. It should name each declined item and give a one-line reason for each.

The exception is a finding that the prompt's output can read, disclose or write something it must not, directly or through a downstream publisher that posts what the agent wrote. That is a security boundary. Take it to the operator as soon as it is found, as a decision, and don't decline it as scope. The trace audit's Quality judge is such a case: the agent holds no write token, but the publisher posts its handoff, and the operator accepted that trade-off explicitly.

## Why This Matters

Each round of #4414 named a real gap. The cost came from taking them one at a time, because each fix opened the next finding:

| Round | What it asked |
|---|---|
| [1](https://github.com/fro-bot/.github/pull/4414#pullrequestreview-6106088124) | Grade against the patch the reviewer saw; isolate the judge from the trace tools and render its output in trusted code |
| [2](https://github.com/fro-bot/.github/pull/4414#pullrequestreview-6106112407) | Pin the review-time base, since `commit_id` pins only the head; isolate the judge again |
| [3](https://github.com/fro-bot/.github/pull/4414#pullrequestreview-6106167952) | A base can move without a retarget; an inline comment can anchor to the old side |
| [4](https://github.com/fro-bot/.github/pull/4414#pullrequestreview-6106194903) | Where is `base.sha` recorded? A lookup at audit time is not the reviewer's base |
| [5](https://github.com/fro-bot/.github/pull/4414#pullrequestreview-6106226465) | `behind_by == 0` holds now, but a fast-forward can still drop changes. Capture a base, or score against the current diff and label it |
| [6](https://github.com/fro-bot/.github/pull/4414#pullrequestreview-6106341613) | Raw diffs are back in the trace-enabled context; "reviewed patch" is wrong for a current-diff score |
| [7](https://github.com/fro-bot/.github/pull/4414#pullrequestreview-6106355335)–[8](https://github.com/fro-bot/.github/pull/4414#pullrequestreview-6106406141) | Accepted the disposition, asked for "current diff" in the docs, then approved |

The repeated isolation ask led to commit `6714ed4e`, which turned the judge into a script that parsed citations against diff hunks. That script needed to know which base each review saw, and rounds 3 to 5 were all about that. Commit `1d72686a` went back to the prompt judge. Round 5 had already named the way out: score against the current diff and label it. The merged prompt does that. It reads the diff only while the PR head is still the reviewed commit, and its status line ends "; scores are against the current diff".

The disposition worked once it was posted. The first review after [comment 7267345150](https://github.com/fro-bot/.github/pull/4414#issuecomment-7267345150) treated the declined machinery as settled. #4423 took four wording findings and none of the machinery, and passed in three rounds. Branch run [46347875007](https://github.com/fro-bot/.github/actions/runs/46347875007) published the section with 4 reviews scored, 1 unscored and a mean of 0.88. The accepted risk is on the plan's risk table: the trace agent reads public diffs that contributors write, and the publisher checks only the handoff envelope.

## When to Apply

- The PR changes only prompt text and its pin tests.
- A finding proposes a new component, recorded state or fixture class to make the prompt's output provable.
- A declined finding comes back, or the last fix produced this finding.

## Examples

**Taken: the head moving during a read** (#4423, [review 6106853836](https://github.com/fro-bot/.github/pull/4423#pullrequestreview-6106853836)). A push between the metadata read and the diff read could score a diff from another head. The fix in `edf3e758` was one prompt sentence: "After the diff read, read `head.sha` again; when it no longer equals `commit_id`, or that read fails, discard the diff and the review is unscored." The same commit added "a review that matches more than one level gets the lowest it matches", and the next review passed.

**Declined, with reasons** (#4414, [comment 7267345150](https://github.com/fro-bot/.github/pull/4414#issuecomment-7267345150)). The comment declined an isolated judge, a trusted renderer and a reconstructed review-time base. Its reasons: the diffs are public and the review job already reads them; the audit job holds no write credential; and the envelope-only publisher was the trade-off accepted on [#4387](https://github.com/fro-bot/.github/pull/4387).

**Not taken: behavioural fixtures** (#4423, [review 6107081753](https://github.com/fro-bot/.github/pull/4423#pullrequestreview-6107081753)). The approval listed behavioural fixtures for a review with no verdict as a gap. A prompt has no behaviour to fixture apart from a live run, so the wording pin stayed the test.

## Related

- [Weigh a review finding by whether its input can occur](weigh-a-review-finding-by-whether-its-input-can-occur-2026-11-17.md): the general rule for pricing a finding. This doc adds the prompt-only boundary and the round-2 escalation.
- [Agent drafts, trusted job publishes](../best-practices/agent-drafts-trusted-publish-split-2026-10-10.md): where a trusted publisher is a real boundary, and the trace-audit trade-off it records.
