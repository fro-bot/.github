---
title: A scheduled fix run can pass and discard its fix
date: 2027-01-01
category: workflow-issues
module: github-actions-workflows
problem_type: workflow_issue
component: development_workflow
severity: high
applies_when:
  - a schedule or workflow_dispatch run of fro-bot/agent is expected to open a pull request
  - the workflow leaves output-mode unset or auto
  - a daily report repeats the same fix and no pull request appears
tags:
  - output-mode
  - fro-bot-agent
  - github-actions
  - scheduled-runs
  - silent-failure
  - renovate
---

# A scheduled fix run can pass and discard its fix

## Context

On `schedule` and `workflow_dispatch`, an unset or `auto` `output-mode` resolves to `working-dir` (`resolveOutputMode`, [`packages/runtime/src/agent/output-mode.ts:16-26`](https://github.com/fro-bot/agent/blob/v0.174.0/packages/runtime/src/agent/output-mode.ts#L16-L26)). The agent is told not to branch, commit or open a pull request, because the caller workflow will do it (`buildDeliveryModePreamble`, [`packages/runtime/src/agent/prompt.ts:147-161`](https://github.com/fro-bot/agent/blob/v0.174.0/packages/runtime/src/agent/prompt.ts#L147-L161)). With no such step, the edits vanish with the runner and the job passes.

## Guidance

- Set `output-mode: branch-pr` on fix runs. Leave reviews, custom prompts and report-only runs alone.
- Set `working-dir` explicitly, and only where a later step collects the edits.
- Check every trigger separately. A manual run and a schedule can take different branches of the expression.
- Before turning on pull requests, say what Renovate owns. Otherwise the run competes with it.

From [marcusrbrown#1448](https://github.com/marcusrbrown/marcusrbrown/pull/1448), which set no `output-mode` before:

```yaml
# Fix runs open a pull request. In the default mode their edits are thrown away with the runner.
output-mode: >-
  ${{
    (
      (github.event_name == 'schedule' && github.event.schedule == '30 4 * * *')
      || (github.event_name == 'workflow_dispatch' && !inputs.prompt && (inputs.mode == 'autoheal' || !inputs.mode))
    ) && 'branch-pr' || 'auto'
  }}
```

## Why This Matters

Seven repositories lacked the mode. Five of the pull requests record what was lost:

| Repository | Fix | What was lost |
| --- | --- | --- |
| `marcusrbrown` | [#1448](https://github.com/marcusrbrown/marcusrbrown/pull/1448) | The same `cross-spawn` and `markdown-it` security fix since 2026-12-02 |
| `marcusrbrown.com` | [#682](https://github.com/marcusrbrown/marcusrbrown.com/pull/682) | The same `AGENTS.md` correction on December 28, 29 and 30 |
| `bfra-me/renovate-action` | [#4245](https://github.com/bfra-me/renovate-action/pull/4245) | The same docs fix since December 14 |
| `renovate-config` | [#1810](https://github.com/marcusrbrown/renovate-config/pull/1810) | An `AGENTS.md` update, made again the next day |
| `bfra-me/ha-addon-repository` | [#621](https://github.com/bfra-me/ha-addon-repository/pull/621) | The same `zizmor-action` bump, several times |
| `.dotfiles` | [#3559](https://github.com/marcusrbrown/.dotfiles/pull/3559) | Nothing specific recorded; no pull request since mid-November |
| `bfra-me/.github` | [#3055](https://github.com/bfra-me/.github/pull/3055) | Nothing specific recorded; no pull request since mid-November |

The runs reported success ([example](https://github.com/marcusrbrown/marcusrbrown.com/actions/runs/52671791719)). One [report](https://github.com/marcusrbrown/marcusrbrown/issues/926) even said the fix was in the working tree "for the caller workflow to commit". No caller did. Read a fix that a report describes twice as a delivery fault.

## When to Apply

When adding or reviewing a scheduled agent job that is meant to change files, and when a report keeps describing a fix that never appears.

## Examples

- **Fix confirmed.** The first 04:30 UTC run after #1448 merged opened [marcusrbrown#1449](https://github.com/marcusrbrown/marcusrbrown/pull/1449). By December 31, five of the other six repositories had new pull requests from `fro-bot`; `.dotfiles` had none.
- **Side effect.** `ha-addon-repository` got four routine bumps, [#622](https://github.com/bfra-me/ha-addon-repository/pull/622) to [#625](https://github.com/bfra-me/ha-addon-repository/pull/625), that Renovate already had queued. #621 told the run to reuse open pull requests, but these updates had none yet. [#627](https://github.com/bfra-me/ha-addon-repository/pull/627) leaves routine updates to Renovate.
- **Warning in the action.** [fro-bot/agent#2805](https://github.com/fro-bot/agent/pull/2805), in v0.174.0, warns when a run that did not choose a mode leaves uncommitted edits (`takeBaseline`, [`src/harness/phases/discarded-edits.ts:106-108`](https://github.com/fro-bot/agent/blob/v0.174.0/src/harness/phases/discarded-edits.ts#L106-L108)). It does not cover local commits that were never pushed, or submodule edits under `isolate-agent`.

Not proven yet: the warning has not been seen on a real run that lost edits.

## Related

- [Part 0 comes from the operator, not from a comment run](part-0-comes-from-the-operator-not-a-comment-run-2026-12-03.md) covers the same setting for a program's manual, prompt-only dispatch, which visibly opens no pull request. Here nothing fails. Check the two separately: `marcusrbrown.com` got `branch-pr` for prompted dispatches in [#644](https://github.com/marcusrbrown/marcusrbrown.com/pull/644), and its schedule kept discarding edits until #682. A manual autoheal run without a prompt still does.
- [Variables set on a workflow step do not reach the agent](../integration-issues/variables-set-on-a-workflow-step-do-not-reach-the-agent-2027-01-01.md)
