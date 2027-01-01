---
title: A pull request's merge preview can be built on an older base
date: 2027-01-01
category: integration-issues
module: .github/workflows/fro-bot.yaml
problem_type: integration_issue
component: tooling
symptoms:
  - The merge ref stays on an older base while the pull request reads as mergeable
  - A report on waiting security fixes hid two fixes that were ready
root_cause: wrong_api
resolution_type: workflow_improvement
severity: medium
applies_when:
  - a check reads refs/pull/<number>/merge to learn what a merge would produce
  - a report tells the operator what merging a pull request will fix
  - a lockfile or manifest on the merge ref is compared with the default branch
tags:
  - merge-ref
  - stale-base
  - lockfile
  - security-advisories
  - github-api
  - daily-report
---

# A pull request's merge preview can be built on an older base

## Problem

`refs/pull/<number>/merge` is GitHub's test merge of a pull request into its base. The daily report reads it to decide which waiting security fixes a merge would deliver ([#4646](https://github.com/fro-bot/.github/pull/4646)). The ref can trail the base branch for hours, so a check that trusts it can be wrong in both directions.

## Symptoms

- In a trial that #4646 describes, the lag hid two ready fixes in `bfra-me/works` ([#5953](https://github.com/bfra-me/works/pull/5953), [#5954](https://github.com/bfra-me/works/pull/5954)).
- `mergeable` was true while the preview was still built on the older base.

## What Didn't Work

- **Judging by the pull request's head.** It lacks whatever the base branch gained later.
- **Judging by Dependabot alerts.** They do not cover every lockfile. #4646 reports six ready fixes in `marcusrbrown/mothership`, one of them critical, with no alert for any.
- **Comparing versions only.** Review of #4646 found that this misses a second copy of the same version on the base branch.

## Solution

1. **Check both parents before you use the preview.** The first must be the base branch's head, and the second the pull request's head.
2. **If the second parent is not the pull request's head, there is no usable preview.** The same goes for a pull request with a conflict, whose ref can still exist from an earlier, clean merge.
3. **If the first parent is older, credit only what the preview could have seen.** Count an advisory as fixed only when every affected copy on today's base branch, by lockfile entry and not only by version, was already in that older parent's lockfile.

```bash
repo=bfra-me/ha-addon-repository n=602
base=$(gh api "repos/$repo/pulls/$n" --jq .base.ref)
gh api "repos/$repo/pulls/$n" --jq '"head   \(.head.sha)"'
gh api "repos/$repo/commits/refs/pull/$n/merge" --jq '"built  \(.commit.committer.date)", "first  \(.parents[0].sha)", "second \(.parents[1].sha)"'
gh api "repos/$repo/commits/$base" --jq '"base   \(.sha)"'
```

Output on 2027-01-01 at 08:53 UTC:

```text
head   50cb642b63b481f34ba2ba0979e0088a1aa1c243
built  2026-12-31T21:27:43Z
first  790afb11c9d981743ad7904d9b4807069d869a5f
second 50cb642b63b481f34ba2ba0979e0088a1aa1c243
base   8e04c7d85a743439df2ca6d34e59e98300bcbb50
```

[`main` had moved](https://github.com/bfra-me/ha-addon-repository/commit/8e04c7d85a743439df2ca6d34e59e98300bcbb50) at 08:12 UTC. Forty minutes later, [#602](https://github.com/bfra-me/ha-addon-repository/pull/602) still read `mergeable: true`, and its preview still had the older first parent.

The rule as shipped is the `WAITING SECURITY FIXES` block at [`.github/workflows/fro-bot.yaml:986-1027`](https://github.com/fro-bot/.github/blob/3b64c6e9/.github/workflows/fro-bot.yaml#L986-L1027), with the older-parent case at lines 1002-1006.

## Why This Works

GitHub says the ref [can become outdated without warning](https://docs.github.com/en/rest/guides/using-the-rest-api-to-interact-with-your-git-database#checking-mergeability-of-pull-requests). Since a [2026-02-19 change](https://github.blog/changelog/2026-02-19-changes-to-test-merge-commit-generation-for-pull-requests/), a new test merge is made after a push to the pull request's branch, after a change of merge base, or when the current one is older than 12 hours. New commits on the base branch do not by themselves change the merge base.

The two parents say exactly which commits the preview was built from. Reading the pull request, or a mergeable state, does not.

## Prevention

- Compare the parents in any check that states what a merge will contain: dependency and security reports, size comparisons, config drift.
- Keep the older-parent case in a test. `scripts/fro-bot-workflow.test.ts:2846-2850` ("credits a lagging merge result only for copies it already knew about") pins the wording here.

Not proven yet:

- The older-parent rule was checked on the two `works` pull requests, not in another full trial.
- A pull request that loses its credit under that rule may appear in neither list. The prompt also says "two lockfiles", so a repository with several needs each one compared. The last review of #4646 raised both as non-blocking.

## Related Issues

- [#4646](https://github.com/fro-bot/.github/pull/4646): the check and its three reviews. The first report with it is [#4650](https://github.com/fro-bot/.github/issues/4650).
- [A staleness report must use the updater's candidates and complete, attributed evidence](../best-practices/a-staleness-report-must-use-the-updaters-candidates-and-complete-evidence-2026-12-15.md)
