---
title: A staleness report must use the updater's candidates and complete, attributed evidence
date: 2026-12-15
category: best-practices
module: .github/workflows/fro-bot.yaml
problem_type: best_practice
component: development_workflow
severity: medium
applies_when:
  - a report flags a dependency pin as stale because a newer release exists
  - the updater excludes some tags or channels that a raw release list still contains
  - an open PR, issue or successful run is read as evidence that suppresses or explains a finding
  - a priority-ordered list of reasons gains a reason that explains why other signals are broken
tags:
  - renovate
  - observe
  - stale-pins
  - reason-precedence
  - could-not-check
  - fleet-health
---

# A staleness report must use the updater's candidates and complete, attributed evidence

## Context

PR #4432 taught the Observe prompt in `fro-bot.yaml` to report stale Renovate pins across public
repositories. PR #4434 then added `config-invalid` as the first stale-pin reason, for a repository
whose Renovate configuration was rejected. Review blocked both, and every blocker was about evidence:
what the report compared against, what counted as proof, and what it did with a partial read.

## Guidance

1. **Compare against the updater's candidate set.** The shared preset excludes `fro-bot/agent` tags
   containing `harness.`, and those tags sort above the real `v0.x` releases. The first #4432 prompt
   compared each pin against any newer release, so a current pin could look overdue. The first fix
   dropped only `+harness.` tags; the second review pointed at the `-harness.` prerelease form too.
   The prompt on main drops every tag containing `harness.`, matching the Renovate predicate.
2. **Count only evidence that changes the item.** A grouped PR can show the unchanged pinned line as
   diff context. An open PR now suppresses a pin only when its body lists an update of that
   dependency or its diff changes that dependency's `uses:` ref.
3. **Detection and tracking share one definition of recovery.** A historical failure could qualify
   again once a later success aged out of the 24-hour window. On main, a failed run counts only when
   the newest run failed and none succeeded for 24 hours, and a later successful run resolves the key.
4. **Decide the explaining reason before the reasons it explains.** A rejected config can carry a
   ceiling Renovate never applied, so a hold check could label the pin `held` first. #4434 now checks
   for the rejection before judging holds, needing no dashboard or effective-configuration read.
5. **Make evidence complete and attributed.** The rejection counts only when the full open-issue list
   has an issue titled exactly "Action Required: Fix Renovate Configuration", opened by the account
   that authors the repository's Renovate PRs. An incomplete issue, release, PR or run-history read
   is `could-not-check`, and it starts or advances no streak.

## Why This Matters

These findings become tracking issues after repeated reports. A false stale pin, a hidden real one
or a reason that sends maintainers to the wrong fix all cost more than a `could-not-check`.

## When to Apply

- Any "a newer version exists" check: apply the updater's own exclusions first.
- Any suppression rule based on a mention, a title or diff context.
- Adding a reason to a first-match-wins list, especially one that explains why other inputs fail.
- Any lookup whose absence of results leads to a verdict.

## Examples

The review of #4434 asked for acceptance cases for a rejection with a stale dashboard or an
unapplied hold, a closed or non-Renovate issue, and an incomplete lookup. Its last round
caught a test gap: the reason-order assertion searched the whole paragraph, so an earlier mention of
`config-invalid` would mask a list that put it after `pending`. The merged test starts at the reason
list (`scripts/fro-bot-workflow.test.ts`).

## Related

- Source: `e85f3985741b1a2fc5771fccdf55481fd697836d` (PR #4432).
- Source: `26e72ef71290f0b6a8849843bc11c8efa680084b` (PR #4434).
- [Verify Renovate predicates against the live dependency taxonomy](../workflow-issues/verify-renovate-predicates-against-live-taxonomy-2026-08-31.md) — `docs/solutions/workflow-issues/verify-renovate-predicates-against-live-taxonomy-2026-08-31.md`.
- [Check subprocess success before asserting absence](check-subprocess-success-before-absence-2026-11-09.md) — `docs/solutions/best-practices/check-subprocess-success-before-absence-2026-11-09.md`.
- [Dependency holds need explicit lift conditions](dependency-holds-need-lift-conditions-2026-08-31.md) — `docs/solutions/best-practices/dependency-holds-need-lift-conditions-2026-08-31.md`.
