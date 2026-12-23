---
title: An approval-gated start rechecks the approval and resumes its own leftovers
date: 2026-12-21
category: workflow-issues
module: .github/workflows/program-approved.yaml
problem_type: workflow_issue
component: development_workflow
severity: medium
applies_when:
  - an operator's label starts a dispatched run that creates issues, Projects or pull requests
  - a periodic job, not the label event, decides when to dispatch the start
  - a failed start can leave some of its artifacts behind
  - a run that finds an existing artifact must decide whether that counts as success
tags:
  - cross-repo-program
  - program-proposal
  - approval-label
  - idempotency
  - workflow-dispatch
  - recovery
---

# An approval-gated start rechecks the approval and resumes its own leftovers

## Context

PR [#4350](https://github.com/fro-bot/.github/pull/4350) let Observe propose a domain program as a
`program-proposal` issue; the operator's `program-approved` label starts it. In the first version
Observe read the label on its daily pass and dispatched the start. Review
([6080890037](https://github.com/fro-bot/.github/pull/4350#pullrequestreview-6080890037),
CHANGES_REQUESTED) found:

- Dedup was per Observe run. A start that failed before writing anything left no evidence, so the
  next pass dispatched again for the same label, and a queued run could act after the label was
  removed.
- Closing a partial tracker or PR did not clear it: a `--state all` search still matched.
- The skill answered "accepted" when a program already existed, though no start PR linked the
  proposal, so Observe showed "start in progress" indefinitely.

## Guidance

- Start from the approval event. `.github/workflows/program-approved.yaml` runs on `issues: labeled`,
  checks the label, sender, author and domain, and dispatches one start from a fixed template naming the domain and proposal URL.
  It uses only the job's `GITHUB_TOKEN` (`actions: write`, `contents: read`, `issues: read`) and
  takes only the domain key from the proposal body.
- Recheck the approval where the write happens. Before creating anything, the start run confirms the
  proposal is open and still carries `program-approved`, and that the newest `labeled` event for that
  label was made by `marcusrbrown` with no later `unlabeled` event for it
  (`.agents/skills/cross-repo-program/SKILL.md`); otherwise it stops.
- Find your own leftovers. The tracker body holds the proposal URL, and the Project URL is recorded
  in it right after creation. A retry resumes exactly one open match and creates only what is
  missing. Anything ambiguous (several open matches, an unreadable Project, a failed search, only
  closed matches) stops and gives the operator two paths: resume (repair the canonical tracker) or
  abandon (close the proposal).
- Report "already exists" as its own outcome. A domain already covered closes the proposal as
  already covered, links the tracker and creates nothing; it is never "accepted".

## Why This Matters

The label hands an approval to a credentialed run that creates issues and Projects. If dedup and
completion live in the scheduler's memory, a failed or queued start can replay, outlive the
approval, or strand the repository's one proposal slot.

## When to Apply

Any label- or comment-approved automation whose start has side effects and can fail partway.

## Examples

- Round 2 asked to carry the exact label-event ID through the handoff. Round 3 accepted approval as
  current proposal state instead and did not block on the event ID.
- Two duplicate-creation windows remain, accepted for the pilot by the final approval
  ([6083741419](https://github.com/fro-bot/.github/pull/4350#pullrequestreview-6083741419)): a
  search that misses a just-created tracker, and a Project created before a failed tracker edit. An
  empty search is not proof of absence; see
  [GitHub issues API eventual consistency](../best-practices/github-issues-api-same-run-eventual-consistency-2026-05-20.md).
- The tests pin skill wording and run the relay shell with stubs; no test exercises a recovery.

## Related

- Source: `4e6a75907cc975f3a834ecb19b63b21f50a0a403` (PR #4350).
- [Autonomous rollout tracker workflow](autonomous-rollout-tracker-workflow-2026-06-17.md) — `docs/solutions/workflow-issues/autonomous-rollout-tracker-workflow-2026-06-17.md`.
- [Removing a program's registry entry stops new runs, not queued ones](removing-a-programs-registry-entry-stops-new-runs-not-queued-ones-2026-12-07.md) — `docs/solutions/workflow-issues/removing-a-programs-registry-entry-stops-new-runs-not-queued-ones-2026-12-07.md`.
- `docs/solutions/best-practices/github-issues-api-same-run-eventual-consistency-2026-05-20.md`
