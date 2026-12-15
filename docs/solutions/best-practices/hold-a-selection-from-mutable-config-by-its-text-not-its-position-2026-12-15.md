---
title: Hold a selection from mutable config by its text, not its position
date: 2026-12-15
category: best-practices
module: packages/status-truth
problem_type: best_practice
component: tooling
severity: medium
applies_when:
  - an operator picks one entry from a config list and later runs act on that pick
  - a saved selector is resolved again against a newer commit of the config
  - a multi-step write (an issue, then its checklist) can be retried after a partial failure
tags:
  - stable-identifiers
  - config-drift
  - fail-closed
  - rollout-tracker
  - cross-repo-program
---

# Hold a selection from mutable config by its text, not its position

## Context

PR #4445 let a domain program hold one standard of its domain brief instead of the whole brief. The
first version checked the proposal's exact quote when the program started, then saved only the
standard's array position (`security[0]`). Every later goal resolved that position again against the
brief at the tracker run's commit.

Review (CHANGES_REQUESTED) blocked it: if an entry is inserted or reordered in the brief before the
next goal is created, `security[0]` still resolves without error and the program silently asks for a
different standard. The reviewer asked for a stable ID, or the reviewed text or its digest, with a
fail-closed check on mismatch.

## Guidance

- Store the content that was reviewed, not where it sat. On main, a program's `standard` is the exact
  single-line text of the standard (`packages/status-truth/src/program-trackers.ts`):
  `isQuotableStandard` accepts it only if it is not blank, is at most 1,000 characters and has no
  control character, so one checklist line can quote it.
- Resolve it on every use and fail closed unless it matches exactly once. `resolveStandard`
  (`packages/status-truth/src/program-domains.ts`) fails with a fixed message when no standard has
  that text or when more than one has it.
- Pin what a retry reads. A goal body records the brief commit its checklist is pinned to
  (`goalBriefMarker` in `rollout-tracker-goals.ts`), so a checklist repair never re-pins to HEAD.
  The first review found that an unrelated commit on `main` made every retry reject a goal whose
  issue existed but whose checklist had failed to post.

## Why This Matters

An index, a "first match" or a list offset keeps resolving after the list changes. Nothing fails;
the automation acts on a different item than the one the operator approved.

The fix in #4445 is narrower than the full lesson. The second review found that a repair still
quotes today's configured text under the goal's original pin, so a config edit between creation and
repair changes the repaired scope. The goal records the commit but not the selected text. That
blocker was withdrawn, not fixed: the operator still sees and approves the posted checklist before
`dispatch-approved` can run it. Where no such human gate exists, record the selected content with
the partial write and repair from that record.

## When to Apply

- Config that names an item by index, by "first match" or by offset, and is read on a later run.
- A start step that checks content but persists something weaker than that content.
- A retry that rebuilds its inputs from current HEAD instead of the commit recorded at the start.
- Review question: does any persisted selector resolve again against a newer commit?

## Examples

| Stored selector | Brief entry inserted above it | Two entries with the same text |
| --- | --- | --- |
| `security[0]` | Resolves to the new entry, no error | Resolves to whichever is first |
| Exact text | Still resolves to the reviewed entry | Fails: ambiguous |

Tests added by #4445 cover the parser and resolution rules in `program-trackers.test.ts`,
`program-domains.test.ts` and `rollout-tracker-goals.test.ts`.

## Related

- Source: `91cc0e817ff2fc49b96e6c16c1d27d359fa31741` (PR #4445).
- [A one-bit confirmation gesture can't encode which edge was approved](edge-keyed-confirmation-markers-2026-07-10.md) — `docs/solutions/best-practices/edge-keyed-confirmation-markers-2026-07-10.md`.
- [Key trend recompute on immutable history](immutable-history-keys-for-trend-recompute-2026-07-10.md) — `docs/solutions/best-practices/immutable-history-keys-for-trend-recompute-2026-07-10.md`.
- [Autonomous rollout tracker workflow](../workflow-issues/autonomous-rollout-tracker-workflow-2026-06-17.md) — `docs/solutions/workflow-issues/autonomous-rollout-tracker-workflow-2026-06-17.md`.
