---
title: An instruction to run a long gate outlasts the agent
date: 2026-11-29
category: workflow-issues
module: AGENTS.md, .github/copilot-instructions.md
problem_type: workflow_issue
component: assistant
severity: medium
applies_when:
  - an instruction file tells agents which checks to run before they push
  - a check takes about as long as the agent run's time limit, or longer
  - CI already runs that check as a required status check
symptoms:
  - "A delegated Remediate run logged Execution timeout reached (timeoutMs 1800000) before it committed its fix"
root_cause: inadequate_documentation
resolution_type: documentation_update
tags:
  - agent-instructions
  - execution-timeout
  - mutation-guards
  - delegated-run
  - copilot-instructions
  - ci-owned-gate
---

# An instruction to run a long gate outlasts the agent

Don't put a check in an agent's instructions unless it finishes well inside the agent run's time limit. Point the agent at the CI result instead.

## Context

Delegated run 46229809765, a Remediate run (the agent step that opens a fix PR), was asked to fix #4377. It made the change and ran its tests in under five minutes, then followed `.github/copilot-instructions.md`. That file said to run `bun run check:mutation-guards`, the Stryker mutation-testing gate, after touching a module in `stryker.config.json`'s `mutate` list. The gate takes about 30 minutes.

At 05:40:58Z the agent submitted one command chaining typecheck, lint and the gate. At 05:57:28Z it started a second run on a stashed baseline to compare against `main`, and that shell was still running when the step hit `Execution timeout reached` at 06:06:17Z (`timeout: 1800000`). Nothing had been committed, so the work was lost with the runner.

## Guidance

Every check an instruction file asks agents to run before pushing must fit well inside the agent run's time limit. A longer check belongs to CI, and the instruction should say where its result is read. The root `AGENTS.md` (Verification) says this, and `.github/copilot-instructions.md` repeats it:

> Do not run `bun run check:mutation-guards` before pushing. It takes about 30 minutes, longer than an agent run's time limit, and the required `Check Mutation Guards` check runs on every pull request to `main`.

The same line keeps the trigger set, so an agent still knows when a mutation failure on its pull request is likely. If the run ends before the check does, the result is left for the reviewer.

## Why This Matters

An agent follows its instruction file exactly. A rule written for a person at a terminal, who can wait half an hour, quietly costs an agent its whole run. Nothing in the log names the cause: the agent piped the gate through `tail`, so the log shows no gate output, only the timeout.

## When to Apply

- When you add or change a verification step in an `AGENTS.md`, in `.github/copilot-instructions.md` (the short summary of it) or in an agent prompt.
- When an agent run ends at its time limit with work done but not committed.

## Examples

- **Before (removed text):** "If you touched a module listed in `stryker.config.json`'s `mutate` list or its paired test, also run `bun run check:mutation-guards`."
- **After:** the instruction quoted above. The re-run, 46235968465, opened #4395 in about eight minutes and left the gate to CI.

## Related

- [Enumerate a mutator's variants before writing a Stryker directive](../best-practices/enumerate-mutator-variants-before-a-stryker-directive-2026-09-05.md)
- [Doc drift cleanup pattern](../documentation-gaps/doc-drift-cleanup-pattern-2026-04-18.md)
