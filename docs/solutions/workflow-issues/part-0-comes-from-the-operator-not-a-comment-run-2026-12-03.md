---
title: Part 0 comes from the operator, not from a comment run
date: 2026-12-03
category: workflow-issues
module: .agents/skills/cross-repo-program
problem_type: workflow_issue
component: development_workflow
severity: medium
applies_when:
  - a program's target repository has no route that turns a prompt-only dispatch into a branch and a pull request
  - a plan expects a repository's own agent to edit `.github/workflows/` from a comment run
  - a `workflow_dispatch` input has a default and the workflow must tell a typed value from a filled-in one
tags:
  - cross-repo-program
  - part-0
  - workflow-dispatch
  - output-mode
  - brokered-push
---

# Part 0 comes from the operator, not from a comment run

## Context

A program dispatches each target's `.github/workflows/fro-bot.yaml` on `main` with only `prompt`.
In three web-apps repositories that dispatch could not open a pull request, so the tracker filed
Part 0 first ([#4447](https://github.com/fro-bot/.github/pull/4447) lists them):

| Repository | Why a prompt-only dispatch opened no pull request |
| --- | --- |
| `marcusrbrown.com` | No `output-mode`, so a manual `auto` resolved to `working-dir` |
| `tokentoilet` | `mode` defaulted to `autoheal`, whose route ran `SCHEDULE_PROMPT` instead of the prompt |
| `marcusrbrown.github.io` | The same default; a prompt-only dispatch looked exactly like an explicit `autoheal` |

The operator raised Part 0 with an `@fro-bot` comment on each part issue. Each comment run replied
blocked within two minutes: it had no authenticated push, and the agent's brokered push denies
`.github/` in any case
([marcusrbrown.com#643](https://github.com/marcusrbrown/marcusrbrown.com/issues/643#issuecomment-7359241736)).

## Guidance

- Where a repository's comment route cannot open a pull request that changes workflows, as in all
  three here, plan Part 0 as an operator-authored pull request: such a comment run cannot push a
  workflow change, and the agent's brokered push denies `.github/**`. Where the route can, the
  agent opens it, as the part issue's Part 0 instructions allow.
- One comment run is still worth it: its blocked reply is a precise spec for the operator's pull
  request (the route change, a reference to the part issue without a closing keyword, and how to
  verify it).
- Fit the route fix to the repository:
  - add `output-mode: branch-pr` only for a dispatch that carries a prompt outside `review` mode
    ([marcusrbrown.com#644](https://github.com/marcusrbrown/marcusrbrown.com/pull/644));
  - let a non-empty prompt win over the default mode's prompt and route it to `branch-pr`
    ([tokentoilet#1791](https://github.com/marcusrbrown/tokentoilet/pull/1791));
  - when the default is itself a real mode, add a sentinel default such as `auto`, so a prompt-only
    dispatch is distinguishable from the explicit mode
    ([marcusrbrown.github.io#591](https://github.com/marcusrbrown/marcusrbrown.github.io/pull/591)).
- Prove the route with the program's own dispatch, not by reading the diff.

## Why This Matters

A comment run asked to do Part 0 spends a run per repository and changes nothing. A dispatch input
default also hides intent: an omitted input arrives as its default, so a workflow cannot tell "the
caller asked for `autoheal`" from "the caller sent only a prompt" unless the default means neither.

## When to Apply

Before a program starts, read each member's `fro-bot.yaml` for what a prompt-only dispatch does on
`main`. List every member whose route fails as Part 0, and expect to author its pull request
yourself where that repository's comment route cannot open a pull request that changes workflows.

## Examples

The parity dispatches after Part 0 merged each logged `outputMode: branch-pr` with the prompt and
ended in a pull request from `fro-bot`:

| Repository | Dispatch run | Pull request |
| --- | --- | --- |
| `marcusrbrown.com` | [46996182819](https://github.com/marcusrbrown/marcusrbrown.com/actions/runs/46996182819) | [#645](https://github.com/marcusrbrown/marcusrbrown.com/pull/645) |
| `tokentoilet` | [46996100414](https://github.com/marcusrbrown/tokentoilet/actions/runs/46996100414) | [#1792](https://github.com/marcusrbrown/tokentoilet/pull/1792) |
| `marcusrbrown.github.io` | [46996254845](https://github.com/marcusrbrown/marcusrbrown.github.io/actions/runs/46996254845) | [#592](https://github.com/marcusrbrown/marcusrbrown.github.io/pull/592) |

## Related

- [autonomous-rollout-tracker-workflow-2026-06-17.md](autonomous-rollout-tracker-workflow-2026-06-17.md)
- [../best-practices/write-a-brief-standard-as-a-property-the-recipient-controls-2026-11-28.md](../best-practices/write-a-brief-standard-as-a-property-the-recipient-controls-2026-11-28.md)
- [../best-practices/worker-authored-hash-bound-receipts-2026-07-06.md](../best-practices/worker-authored-hash-bound-receipts-2026-07-06.md)
