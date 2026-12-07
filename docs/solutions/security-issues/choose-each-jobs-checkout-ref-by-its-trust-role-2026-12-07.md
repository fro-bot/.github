---
title: Choose each job's checkout ref by its trust role
date: 2026-12-07
category: security-issues
module: .github/workflows/main.yaml
problem_type: security_issue
component: development_workflow
severity: high
applies_when:
  - a workflow's jobs check out the repository with a `ref:` override, or with none
  - a required check decides whether a pull request may change guarded paths
  - a job checks out `github.head_ref` or another branch name
  - a test pins which revision each job checks out
tags:
  - actions-checkout
  - checkout-ref
  - trust-gate
  - head-ref
  - required-checks
  - check-wiki-authority
---

# Choose each job's checkout ref by its trust role

## Context

PR #4490 removed `ref: ${{ github.head_ref }}` from `main.yaml` so ordinary CI validates the
revision that triggered the run. Its first version applied that rule to every job. Review
(CHANGES_REQUESTED) accepted it for ordinary CI and blocked it for `Check Wiki Authority`, the
required check that decides whether a pull request may edit the guarded wiki and metadata paths:
"Keep the event checkout for ordinary CI, but not for Check Wiki Authority." With the default
checkout, the checker script and the setup action come from the pull request being judged, so a
pull request could change the checker that gates it. `contents: read` does not help: the problem is
integrity, not token scope.

PR #4485 had already dropped the `head_ref` override from its two test jobs, because a branch name
is not a revision: a late start or a rerun can test a newer commit.

## Guidance

Pick the ref per job, from what the job is trusted to decide:

| Job role | Ref on `main` (`78e16f28`) | Jobs |
| --- | --- | --- |
| Ordinary CI | none (the event revision) | `lint`, `check-types`, `test`, `test-regex-scaling`, `check-wiki-write-core-dist`, `test-scripts-load`, `check-workflows` |
| Required authority check | `github.event.pull_request.base.sha` | `check-wiki-authority` |
| Mutation testing of the PR's own change | `github.event.pull_request.head.sha` | `mutation-shard-1` to `3`, `check-mutation-guards` |

- A check that rules on the pull request runs its checker and setup from the base revision and
  reads the PR's metadata and changed paths as data.
- Never check out `github.head_ref` or a branch name. `main.yaml` on main has none.
- The base checkout protects the checker, not the workflow file: review noted that an edit to the
  workflow definition still runs under `pull_request`.

## Why This Matters

A required check whose code comes from the pull request is a check the pull request can rewrite,
without touching the workflow file. Read-only permissions leave that open.

## When to Apply

Whenever you add a checkout step, change a `ref:`, or add a required check that judges a pull
request. Decide the job's role first, then the ref.

## Examples

The authority job on main checks out the base revision before its setup step:

```yaml
# The base revision, not the merge ref: the guard and the setup action run from trusted code, never from the pull request.
- name: ⤵ Checkout Base Revision
  uses: actions/checkout@9c091bb21b7c1c1d1991bb908d89e4e9dddfe3e0 # v7.0.0
  with:
    ref: ${{ github.event.pull_request.base.sha }}
    persist-credentials: false
```

Review also rejected two weak tests: matching a `.sha }}` suffix does not prove which revision a
job gets, and finding jobs through their checkout steps silently drops a job whose checkout is
removed. `scripts/main-workflow.test.ts` now names each job's exact ref in a hand-written
`checkoutRefs` map (`undefined` is the event revision), requires the map's keys to equal the jobs
that have a checkout, and for each job requires exactly one checkout with that exact ref:

```ts
it.each(Object.entries(checkoutRefs))('the %s job checks out ref %s', (jobId, ref) => {
  const checkouts = parsedWorkflow.jobs[jobId]?.steps?.filter(isCheckout)
  expect(checkouts).toHaveLength(1)
  expect(checkouts?.[0]?.with?.ref).toBe(ref)
})
```

## Related

- Source PR #4490: merge `07cb319800dcd72f7078e476d999f1025f6535ed`.
- Source PR #4485: merge `d2e7fcaa377cbd16ccf5aa68434e17fb70156f6f`.
- [The wiki authority guard trusted a branch name](wiki-authority-guard-branch-name-spoofable-2026-10-10.md) — `docs/solutions/security-issues/wiki-authority-guard-branch-name-spoofable-2026-10-10.md`.
- [Quote required-status-check contexts](../workflow-issues/quoted-required-status-check-context-2026-06-09.md) — `docs/solutions/workflow-issues/quoted-required-status-check-context-2026-06-09.md`.
