---
title: Variables set on a workflow step do not reach the agent
date: 2027-01-01
category: integration-issues
module: github-actions-workflows
problem_type: integration_issue
component: configuration
symptoms:
  - A prompt category gated on an environment variable is skipped on the day it should run
  - The variable is set in the workflow but empty in the agent's shell
  - The run ends green and only the report text mentions the skip
root_cause: config_error
resolution_type: workflow_improvement
severity: medium
applies_when:
  - a prompt gates a duty on a variable that the workflow sets in GITHUB_ENV, a step output or the step env
  - a check run by the agent reads a token or setting from its environment
tags:
  - github-actions
  - fro-bot-agent
  - environment-variables
  - env-allowlist
  - prompt-contract
  - silent-failure
---

# Variables set on a workflow step do not reach the agent

## Problem

`fro-bot/agent` gives its OpenCode child an allowlisted environment. A variable set with `$GITHUB_ENV`, a step output or the agent step's `env` is dropped unless its name is allowed. A prompt gate that reads it sees nothing and skips, and the run passes.

For a flag, a date or another non-secret value, have the agent compute it with a command, or write it into the prompt text. Never do that with a token: the filter withholds credentials on purpose, and a prompt would hand them to the model.

## Symptoms

- In `tokentoilet`, all 14 Sunday reports from [2026-09-27](https://github.com/marcusrbrown/tokentoilet/issues/1545) to [2026-12-27](https://github.com/marcusrbrown/tokentoilet/issues/1884) say `IS_SUNDAY_UTC` was unset or unavailable. None has the Sunday-only "Upstream Modernization Watch" section.
- Five repositories had the same gate: [tokentoilet#1899](https://github.com/marcusrbrown/tokentoilet/pull/1899), [marcusrbrown.github.io#490](https://github.com/marcusrbrown/marcusrbrown.github.io/pull/490), [marcusrbrown#1455](https://github.com/marcusrbrown/marcusrbrown/pull/1455), [marcusrbrown.com#689](https://github.com/marcusrbrown/marcusrbrown.com/pull/689) and [sparkle#2370](https://github.com/marcusrbrown/sparkle/pull/2370).

## What Didn't Work

- **Exporting the flag from a workflow step** and passing it on the agent step's `env`.
- **Noting the skip in the report.** The notes repeated for months while a fix ([tokentoilet#1657](https://github.com/marcusrbrown/tokentoilet/pull/1657), opened 2026-10-31) and an issue ([marcusrbrown.github.io#451](https://github.com/marcusrbrown/marcusrbrown.github.io/issues/451), opened 2026-10-04) stayed open.

## Solution

Have the agent ask the clock ([`.github/workflows/fro-bot.yaml:357`](https://github.com/marcusrbrown/tokentoilet/blob/f6c76f1a4af11291069977efc7f04924c2996787/.github/workflows/fro-bot.yaml#L357) in `tokentoilet`):

```text
# before
Cadence: this category runs only when the IS_SUNDAY_UTC environment
variable is 'true' (Sunday UTC, as detected by the workflow's
preflight). ...

# after
Cadence: this category runs only on Sundays UTC. Before doing any
category 7 work, run `date -u +%u` and proceed only if it prints 7.
```

Or have the workflow write a trusted, non-secret value into the prompt. `marcusrbrown/systematic` computes a `RUN_CONTEXT` line and appends it to `AUTOHEAL_PROMPT` with `format()` ([`.github/workflows/fro-bot.yaml:942-958`](https://github.com/marcusrbrown/systematic/blob/690a209daa2be1ccdcb8111515d330ef740f89f4/.github/workflows/fro-bot.yaml#L942-L958)). Its [2026-12-27 report](https://github.com/marcusrbrown/systematic/issues/1858) has the Sunday section.

When a check needs a credential, run it in a workflow step of its own with a narrowly scoped token, and give the agent only the result. The dispatch report in this repository works that way ([`.github/workflows/fro-bot.yaml:2137-2197`](https://github.com/fro-bot/.github/blob/3b64c6e9bedb09675a5878be05110dd37ea16b34/.github/workflows/fro-bot.yaml#L2137-L2197)).

## Why This Works

`filterAgentEnv` in [`packages/runtime/src/agent/filter-env.ts:7-124`](https://github.com/fro-bot/agent/blob/v0.174.0/packages/runtime/src/agent/filter-env.ts#L7-L124) keeps a fixed list of names plus the `OPENCODE_`, `RUNNER_`, `XDG_` and `LC_` prefixes, then removes denied names. `GITHUB_TOKEN` and `GH_TOKEN` are denied on purpose. The prompt and the system clock are not filtered.

The filter arrived in [fro-bot/agent#1148](https://github.com/fro-bot/agent/pull/1148) (2026-07-09). A `tokentoilet` run on [2026-05-24](https://github.com/marcusrbrown/tokentoilet/issues/1013#issuecomment-4527453361) did report the Sunday section, so a gate that once worked can stop working.

## Prevention

- When a prompt names an environment variable, check the name against the allowlist in the agent version you pin.
- For any gate that skips work, look for its output on a day it should appear. A green run proves nothing.
- Treat a repeated "skipped because empty" note as a bug to fix, not a status.
- A check that reads a dropped value can also exit 0 and look fine. `getAutomationConfig` reads `GITHUB_TOKEN ?? ''` at [`scripts/update-badges.ts:349`](https://github.com/marcusrbrown/marcusrbrown/blob/3ca974a8336336f9c03d3314df084d21e53947a2/scripts/update-badges.ts#L349), and the `badges:update` smoke gate [passed on fallback data with no cache and no token](https://github.com/marcusrbrown/marcusrbrown/issues/926).

Not proven yet: the first Sunday run after the five fixes is 2027-01-03.

## Related Issues

- [fro-bot/agent#1148](https://github.com/fro-bot/agent/pull/1148) added the allowlist.
- [A scheduled fix run can pass and discard its fix](../workflow-issues/a-scheduled-fix-run-can-pass-and-discard-its-fix-2027-01-01.md): another green run with missing work, lost on the way out instead of on the way in.
- [Silent failures in autonomous multi-step pipelines](../runtime-errors/autonomous-pipeline-silent-failures-2026-04-19.md)
