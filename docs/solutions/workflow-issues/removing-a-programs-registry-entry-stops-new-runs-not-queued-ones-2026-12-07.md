---
title: Removing a program's registry entry stops new runs, not queued ones
date: 2026-12-07
category: workflow-issues
module: .agents/skills/cross-repo-program
problem_type: workflow_issue
component: development_workflow
severity: low
applies_when:
  - a cross-repo program is closed out by removing its `program-trackers.json` entry
  - a tracker issue or Project is about to be closed after its routing is removed
  - a solution doc written during a program states a rule as universal
tags:
  - cross-repo-program
  - program-close-out
  - program-trackers
  - in-flight-runs
  - doc-scope
---

# Removing a program's registry entry stops new runs, not queued ones

## Context

PR #4461 closed out the `web-apps-persist-credentials` program (tracker #4442). It removed the
entry from `program-trackers.json` and the matching `#4442` clause from the `fro-bot` job's exclusion
in `.github/workflows/fro-bot.yaml` in one PR, as the skill's "Close a program out" steps say. The
test `fro-bot.yaml content-job tracker exclusion matches program-trackers.json` in
`scripts/fro-bot-workflow.test.ts` keeps the two in agreement.

Review passed the mechanics and added a caveat the skill's close-out steps on main do not state:
"Removing #4442 stops new tracker routing. Runs already queued at the old revision can still update
the issue or Project 3. Before closing #4442, let any queued or in-flight runs for this program
finish or cancel them."

## Guidance

- Treat registry removal as the end of new routing only. Before closing the tracker issue, let
  queued or in-flight tracker runs for the program finish, or cancel them.
- Re-read the solution docs written during the program before closing it out. In the same PR,
  review found two that stated a rule more broadly than the facts:
  - `a-program-project-starts-private-…` said any other issue from the same repository counts
    toward bootstrap; review asked to qualify it, and it now says that holds in a non-domain program,
    while a domain program counts only a verified part issue.
  - `part-0-comes-from-the-operator-…` told the operator to author every Part 0 pull request; it
    now limits that to repositories whose comment route cannot open a pull request that changes
    workflows.

## Why This Matters

A run pinned to the old registry can still update the tracker or its Project after the tracker is
closed, so a finished program can change after it reads as done. A doc
that states a conditional rule as universal sends the next program's operator down the wrong path.

## When to Apply

When closing out any program routed by `program-trackers.json`, and when reviewing docs that a
program produced before it ends.

## Examples

The `Check Mutation Guards` check failed on one PR commit and passed after the commit that
narrowed the Part 0 doc's "When to Apply" text. That failing commit also rewrote other doc text,
and its log shows only an exit code, so this doc does not claim which edit tripped the check.

## Related

- Source PR #4461: merge `89c8062028fcd74e4a26297a43622e228ee03de0`.
- [Part 0 comes from the operator](part-0-comes-from-the-operator-not-a-comment-run-2026-12-03.md) — `docs/solutions/workflow-issues/part-0-comes-from-the-operator-not-a-comment-run-2026-12-03.md`.
- [A program's Project starts private](a-program-project-starts-private-until-the-start-run-makes-it-public-2026-12-03.md) — `docs/solutions/workflow-issues/a-program-project-starts-private-until-the-start-run-makes-it-public-2026-12-03.md`.
- [Autonomous rollout tracker workflows](autonomous-rollout-tracker-workflow-2026-06-17.md) — `docs/solutions/workflow-issues/autonomous-rollout-tracker-workflow-2026-06-17.md`.
