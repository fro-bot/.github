---
title: A guard that finds its call sites must scan every form the platform accepts
date: 2026-12-28
category: best-practices
module: scripts/agent-isolation-callers.test.ts
problem_type: best_practice
component: testing_framework
severity: medium
applies_when:
  - every use of an action must override an unsafe default, such as `persist-credentials`
  - a test lists workflow files by extension and checks each step it finds
  - a change removes persisted checkout credentials from a job that later runs git
  - a comment names the credential that a git step uses
tags:
  - github-actions
  - persist-credentials
  - actions-checkout
  - contract-test
  - file-discovery
  - stale-comment
---

# A guard that finds its call sites must scan every form the platform accepts

## Context

By default, `actions/checkout` sets up git with the checkout token, so later steps can use it and
read it. The token is the job's `GITHUB_TOKEN` unless `token:` is set. Since v6, it is stored in a
file under `$RUNNER_TEMP` that the local git config includes. `persist-credentials: false` turns
this off. PR [#4597](https://github.com/fro-bot/.github/pull/4597) added the setting to the 33 of 65
workflow checkouts that lacked it. Its two reviews found three gaps around the change:

- `scripts/merge-data-workflow.test.ts` checked the refs of the two `main` checkouts in
  `merge-data.yaml`, but not their credential setting. Either could have gone back to the default
  unnoticed ([first review](https://github.com/fro-bot/.github/pull/4597#pullrequestreview-6472637961)).
- A comment in `merge-data.yaml` still said the promotion fetch used checkout's `GITHUB_TOKEN`. The
  fetch now reads the public `data` branch anonymously.
- The guard added in response lists only `.yaml` files. GitHub Actions also accepts `.yml`, so a new
  `.yml` workflow could omit the setting and pass
  ([second review](https://github.com/fro-bot/.github/pull/4597#pullrequestreview-6472829037)).

The first two were fixed before merge. The third was not: at `c4358610` the guard still filters on
`.yaml` alone (`scripts/agent-isolation-callers.test.ts:103`). It misses nothing today, because every
workflow there is a `.yaml` file and all 65 checkouts set `persist-credentials: false`.

## Guidance

1. **Find the call sites; do not list them by hand.** Parse every workflow, collect each step that
   uses the action, and report the ones without the override. A new checkout in a scanned workflow
   is then covered without an edit to the test. A checkout inside a composite action under
   `.github/actions/` needs its own scan.
2. **Match discovery to the platform, not to the files you have.** For workflows, accept both `.yml`
   and `.yaml`. `scripts/data-write-token-guard.test.ts:40` already does.
3. **Fail on an empty scan.** The guard asserts that it found at least one checkout. That catches a
   scan that matches nothing, but not one that skips some files.
4. **Audit later git commands when you remove the credential.** Confirm that no push or private
   fetch depends on it. The
   [credential preflight doc](../workflow-issues/agent-credential-preflights-are-workflow-contracts-2026-10-09.md)
   covers how each command should fail.
5. **Update comments that name the credential.** Someone diagnosing a failed fetch starts from them.
6. **Name the first live run to watch.** Both reviews were static, and the first named the next
   scheduled `merge-data` run as the one that would exercise the promotion fetch.

## Why This Matters

An unsafe default returns silently: a checkout without the override still works. A guard with narrow
discovery has the same fault, since a file it never opens cannot fail it, and its green result reads
as "every workflow".

## When to Apply

When you write or review a repository-wide test over workflow files, or when a rule needs the same
override at every use of an action.

## Examples

The guard's current filter, and the form that covers both extensions:

```ts
// scripts/agent-isolation-callers.test.ts: skips a .yml workflow
readdirSync(WORKFLOWS_DIR).filter(name => name.endsWith('.yaml'))

// scripts/data-write-token-guard.test.ts: covers both
readdirSync(workflowsDir).filter(name => name.endsWith('.yaml') || name.endsWith('.yml'))
```

## Related

- Source PR #4597: merge `1586a106f9b4f332b1e69c19a9cf3fbdc1ab4fdb`.
- [Agent credential preflights make checkout persistence a workflow contract](../workflow-issues/agent-credential-preflights-are-workflow-contracts-2026-10-09.md) — `docs/solutions/workflow-issues/agent-credential-preflights-are-workflow-contracts-2026-10-09.md`.
- [Pin every App token mint in a repo-wide contract test](repo-wide-app-token-scope-contract-2026-10-10.md) — `docs/solutions/best-practices/repo-wide-app-token-scope-contract-2026-10-10.md`.
- [Check the first live event before trusting an event-driven workflow](check-the-first-live-event-before-trusting-a-workflow-2026-11-11.md) — `docs/solutions/best-practices/check-the-first-live-event-before-trusting-a-workflow-2026-11-11.md`.
