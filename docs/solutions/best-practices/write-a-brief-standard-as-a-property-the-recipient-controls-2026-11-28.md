---
title: Write a brief standard as a property the recipient controls
date: 2026-11-28
last_updated: 2026-11-30
category: best-practices
module: program-domains.json
problem_type: best_practice
component: configuration
severity: medium
applies_when:
  - a domain brief states standards that repository agents implement in their own repositories
  - a standard describes an intent (a fallback, a tier) that several implementations satisfy
  - a standard covers a job that calls a reusable workflow the repository does not define
  - a repository counters a brief and names more than one conflict
tags:
  - program-domains
  - brief-wording
  - github-expressions
  - persist-credentials
  - reusable-workflow
  - upstream-fix
---

# Write a brief standard as a property the recipient controls

Write each standard in a domain brief as a checkable property of something the receiving repository
controls, and fix anything it cannot control at its owner.

## Context

A domain brief is the list of standards in `program-domains.json` that each repository agent
implements for a cross-repository program. The agent reads each sentence as an instruction, so the phrasing decides the code it writes.
In the harness-parity pilot (tracker [#4357](https://github.com/fro-bot/.github/issues/4357)), two
sentences produced wrong or unmeetable work.

- **Model selection.** "Each agent step's model comes from a repository variable chosen by the kind of
  work, falling back to FRO_BOT_MODEL." dev-like
  ([#252](https://github.com/marcusrbrown/dev-like/pull/252)) wrote
  `A && REVIEW || B && ACT || C && LIGHT || FRO_BOT_MODEL`. In a GitHub expression `true && ''` is
  falsy, so an empty tier variable passes the choice to the next tier, and the tier conditions
  overlapped.
- **Checkout credentials.** "Every job that runs on a pull request, an issue or a comment checks out
  with persist-credentials: false." `systematic` and `metacogs` call the reusable Renovate workflow in
  `bfra-me/.github`, whose checkout persisted the credential and offered no input to change it. A call
  to a reusable workflow is itself a job under the caller's `jobs:`, so even "every job this repository
  defines" still covered it.

## Guidance

1. **State the structure, not the intent.** The model sentence now requires "one expression whose tier
   conditions are mutually exclusive, and each tier falls back to FRO_BOT_MODEL inside its own
   condition" ([#4363](https://github.com/fro-bot/.github/pull/4363)).
2. **Name the unit the recipient controls.** The checkout standard now reads: "For jobs that run on pull
   requests, issues or comments, set persist-credentials: false on every checkout step defined in this
   repository. Checkout steps defined in external reusable workflows are outside this standard"
   ([#4367](https://github.com/fro-bot/.github/pull/4367)). The qualifier stays: without it the rule
   would also cover push-only jobs that may need the persisted credential.
3. **Fix the upstream owner narrowly and separately.** Find who needs the thing the standard removes.
   In the Renovate workflow only the push-only `dorny/paths-filter` step fetches over the persisted
   credential, so [bfra-me/.github#2920](https://github.com/bfra-me/.github/pull/2920) persists it on
   `push` only. Consumers get it through their pin bumps.
4. **Answer every conflict a counter names in one change.** `systematic`'s first counter (on
   [#4365](https://github.com/fro-bot/.github/issues/4365)) named the Renovate checkout and its Connect
   sweep, which runs without repository skills by design. #4367 fixed only the first, so a second
   counter ([#4369](https://github.com/fro-bot/.github/issues/4369)) followed, and the exception was
   widened in [#4370](https://github.com/fro-bot/.github/pull/4370).

When prose restates a rule from `program-domains.json`, keep its scope qualifier word for word. This
doc once quoted the checkout standard without "For jobs that run on pull requests, issues or comments",
and without it the quoted rule also covered push-only jobs that may need the persisted credential. The
review of [#4388](https://github.com/fro-bot/.github/pull/4388) caught it
([review](https://github.com/fro-bot/.github/pull/4388#pullrequestreview-6100898973)), and guidance 2
now carries the qualifier.

## Why This Matters

A goal (the issue that coordinates one batch of repository asks) pins the brief at a commit, so a wrong sentence reaches every repository in that goal, and a fix
reaches only later goals. Each repository that counters costs an operator comment, a goal, an approval
and a dispatch. `systematic` needed three attempts.

## When to Apply

Whenever you add or reword a standard in `program-domains.json`, write a checklist ask that agents
implement, or read a counter receipt.

## Examples

The expression that meets the model standard (dev-like, commit `0ece283f`):

```yaml
model: >-
  ${{
    (<review conditions>) && (vars.FRO_BOT_MODEL_REVIEW || vars.FRO_BOT_MODEL) ||
    (<act conditions>)    && (vars.FRO_BOT_MODEL_ACT    || vars.FRO_BOT_MODEL) ||
    (<light conditions>)  && (vars.FRO_BOT_MODEL_LIGHT  || vars.FRO_BOT_MODEL) ||
    vars.FRO_BOT_MODEL
  }}
```

The upstream checkout change (`bfra-me/.github` `renovate.yaml`; in a `workflow_call` workflow
`github.event_name` is the caller's event):

```yaml
persist-credentials: ${{ github.event_name == 'push' }}
```

## Related

- `docs/solutions/workflow-issues/agent-credential-preflights-are-workflow-contracts-2026-10-09.md`
  — what removing a persisted credential breaks in later fetches and pushes
- `docs/solutions/best-practices/lfs-backed-assets-need-materialization-postconditions-2026-10-09.md`
  — a caller cannot change a step inside a reusable workflow it does not own
- `docs/plans/2026-11-25-001-feat-foreman-domain-programs-plan.md`, Unit 7 Results
