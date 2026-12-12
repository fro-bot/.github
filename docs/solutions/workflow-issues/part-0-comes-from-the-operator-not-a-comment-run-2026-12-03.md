---
title: Part 0 comes from the operator, not from a comment run
date: 2026-12-03
last_updated: 2026-12-07
category: workflow-issues
module: .agents/skills/cross-repo-program
problem_type: workflow_issue
component: development_workflow
severity: medium
applies_when:
  - a program's target repository has no route that turns a prompt-only dispatch into a branch and a pull request
  - a plan expects a repository's own agent to edit `.github/workflows/` from a comment run
  - a `workflow_dispatch` input has a default and the workflow must tell a typed value from a filled-in one
  - agent-facing instructions classify a route by a mode name, or hold two rules that can both apply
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

### Classify a route by what the dispatch does, not by a mode's name

[#4448](https://github.com/fro-bot/.github/pull/4448) taught the `cross-repo-program` skill to apply
input defaults when it decides which members need Part 0. Review (CHANGES_REQUESTED) found the skill
then held two rules that could both apply: one excluded a `branch-pr` route "that only the autoheal
path or an explicit mode value reaches", the other counted "a `mode` input whose default selects the
`branch-pr` route". With a default of `autoheal` that runs the supplied prompt, an agent could
classify the same repository either way.

The fix replaced both with one rule based on behavior, which `.agents/skills/cross-repo-program/SKILL.md`
states on main: "with every omitted input at its declared default (a `mode` that defaults to
`autoheal` included), the member counts when the prompt-only dispatch reaches `branch-pr` and runs
the dispatched prompt". It needs Part 0 when that dispatch stays in `working-dir`, needs an explicit
input value, or runs a fixed schedule or autoheal prompt in place of the dispatched one.

- In agent-facing instructions, classify by observable behavior, not by a label that may or may
  not coincide with it.
- When you add a rule, look for an older one it now overlaps and delete it. `scripts/agent-skills.test.ts`
  asserts the new sentence and that the skill no longer contains `only the autoheal path`. These are
  string checks: no test exercises a default that forwards the prompt against one that substitutes
  a fixed prompt.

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

- Source PR #4448: merge `c19dacb30af8d813175b5f078b0e8cbc9d34982e`.
- [removing-a-programs-registry-entry-stops-new-runs-not-queued-ones-2026-12-07.md](removing-a-programs-registry-entry-stops-new-runs-not-queued-ones-2026-12-07.md)
- [autonomous-rollout-tracker-workflow-2026-06-17.md](autonomous-rollout-tracker-workflow-2026-06-17.md)
- [../best-practices/write-a-brief-standard-as-a-property-the-recipient-controls-2026-11-28.md](../best-practices/write-a-brief-standard-as-a-property-the-recipient-controls-2026-11-28.md)
- [../best-practices/worker-authored-hash-bound-receipts-2026-07-06.md](../best-practices/worker-authored-hash-bound-receipts-2026-07-06.md)
