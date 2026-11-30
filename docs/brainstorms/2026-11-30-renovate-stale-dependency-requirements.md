---
date: 2026-11-30
topic: renovate-stale-dependency
---

# Renovate Stale-Dependency Check

## Summary

Observe's Oversight category gains a stale-dependency check. For each public repository that runs Renovate, it compares the `fro-bot/agent` pin and the reusable `bfra-me/.github` Renovate workflow pin against their latest releases. It reports a pin that stays behind with no Renovate PR as one attention item, with the reason it can see. The change is prompt-only.

---

## Problem Frame

Renovate can run green and still never propose an update, and nothing in this repository notices. On 2026-11-30, `bfra-me/.github` and `bfra-me/ha-addon-repository` were on `fro-bot/agent` v0.144.2. That release is 15 days old and 14 minors behind, and neither repository had a Renovate PR for the bump. The `bfra-me/.github` Dependency Dashboard had not been updated in 40 days and never mentioned the agent. `marcusrbrown/mothership` still pinned the reusable Renovate workflow at v4.16.37, while 26 repositories were on v4.43.1. Six dashboards listed "Repository problems".

Run failures are not the signal. In the 30 days to 2026-11-30, 51 Renovate runs failed across 11 public repositories, and every one recovered without intervention. 36 were one rate-limit burst on one installation, and the rest were upstream download errors and image pulls. No repository went 7 days without a successful run, and none failed on engine, authentication or configuration.

The existing checks miss this. Renovate Approve and dispatch only act on PRs that exist. `check:renovate-config` validates this repository's configuration at commit time. Observe reports failing main checks, but it reads no Renovate run outcome, dashboard or pin.

---

## Requirements

- R1. Observe's Oversight category checks every public, non-archived repository it already enumerates that has a Renovate workflow and a Renovate configuration.
- R2. For each such repository, it reads the `fro-bot/agent` action pin in its workflows and the `bfra-me/.github` reusable Renovate workflow pin. It compares each pin with the newest release of that dependency.
- R3. A pin is stale when any release newer than the pin has been published for more than 4 days (the 3-day release-age floor plus one day), and no open Renovate PR in that repository updates the pin. A grouped PR counts when its body or changed files name the dependency. The report names the newest release separately from the oldest overdue one.
- R4. Each stale pin becomes one attention item keyed by repository and dependency. It names the pin, the oldest overdue release and its age, the newest release, and one reason from a closed list: `config-invalid` (an open "Action Required: Fix Renovate Configuration" issue: Renovate rejected the configuration and skips the repository on every run), `pending` (the Dependency Dashboard lists the update as pending, awaiting schedule or rate-limited), `ignored` (a closed Renovate PR for it was closed without merging), `dashboard-stale` (the dashboard was not updated in 7 days), `repository-problem` (the dashboard lists a repository problem), or `no-signal`.
- R5. A pin is held on purpose, and does not count as stale, only when the repository's effective Renovate configuration (its own file and the presets it extends) excludes the overdue release: a version ceiling or a disabled rule for that dependency. It reads `held` with the configured bound. A rule that excludes other tags, such as the shared preset's `!/harness\./` on `fro-bot/agent`, is not a hold.
- R6. A failed Renovate run counts only when the repository has had no successful Renovate run for 24 hours. It is then reported as one attention item with the failed run's link.
- R7. A repository whose workflows, configuration, dashboard or releases cannot be read is reported as could-not-check, never as current.
- R8. Stale-pin and failed-run items use Observe's existing attention rules: the escalation streak, the two-new-tracking-issues cap, reuse and decline, and the PUBLIC-ONLY REPORT RULE. The report lists every qualifying item. They are not Renovate-owned fixes, because Renovate did not propose them, so the rule that excludes Renovate-owned fixes from escalation does not apply.

---

## Acceptance Examples

- AE1. **Covers R3, R4.** Given `bfra-me/.github` pins `fro-bot/agent` v0.144.2, v0.145.0 was published 13 days ago and v0.158.0 today, with no open Renovate PR and a dashboard last updated 40 days ago, when Observe runs, the report lists one item: `bfra-me/.github` · `fro-bot/agent` v0.144.2 · overdue since v0.145.0 (13 days) · newest v0.158.0 · `dashboard-stale`.
- AE2. **Covers R3.** Given a repository pins v0.157.1 and v0.158.0 was published 2 days ago, when Observe runs, nothing is reported for it.
- AE5. **Covers R3.** Given a repository's open Renovate PR titled "update GitHub Actions" bumps `fro-bot/agent` in its changed files, when Observe runs, nothing is reported for that pin.
- AE3. **Covers R5.** Given a repository's effective Renovate configuration caps `fro-bot/agent` at `<0.149.0` and it pins v0.148.0, when Observe runs, the report lists it as `held` with the bound `<0.149.0`, and opens no attention item.
- AE4. **Covers R6.** Given a repository's last three Renovate runs failed on an upstream 504 over 2 hours, and it ran successfully 3 hours earlier, when Observe runs, nothing is reported for it.

---

## Success Criteria

- The first daily report after the change lists `bfra-me/.github` and `bfra-me/ha-addon-repository` for `fro-bot/agent`, and `marcusrbrown/mothership` for the reusable workflow, unless they moved first.
- A week of reports shows no item for a repository whose Renovate failures recovered within 24 hours.
- A planner can write the prompt sentences and pins from this document without inventing a threshold, a reason value or a population.

---

## Scope Boundaries

- No new job, script or step: the check is prompt text in Observe's Oversight category and its pin tests.
- No fleet-patch lane or automatic fix. Fixing a stale pin stays manual, or goes through an operator-approved cross-repo goal.
- No other dependencies: only the two fleet-wide pins.
- No root-cause classifier for Renovate failures. The reasons are what the dashboard, configuration and PR list show.
- Private repositories stay out, under the PUBLIC-ONLY REPORT RULE.

---

## Key Decisions

- **Two canary dependencies.** `fro-bot/agent` and the reusable Renovate workflow are pinned across the fleet and release often, so a missing update is detectable from public reads. Other dependencies vary per repository.
- **Silence over failure.** The 30-day failure set recovered on its own, while the stale pins sat unreported for weeks. A failed run therefore counts only after 24 hours without a success.
- **Observe, not a new job.** Oversight already enumerates every repository Fro Bot can see, including `bfra-me`, and owns attention items.
- **Prior work.** Ideation 2026-09-04 item 2 (dependency operations plane) is recorded as Unexplored in `docs/ideation/2026-09-04-open-ideation.md`. This is its canary half without the fleet-patch lane. The Renovate Approve plan is recorded as `complete` in `docs/plans/2026-11-11-001-feat-renovate-automerge-approval-plan.md`, and it covers only PRs that exist.

---

## Outstanding Questions

### Deferred to Planning

- How Observe reads a repository's pins: the contents API on each workflow file, or code search.
- How Observe resolves the presets a repository extends, and how deep it follows them.
- Confirm that `FRO_BOT_PAT` reads `bfra-me` workflow files, dashboards and PRs; the probe used another credential.

---

## Sources / Research

- Fleet probe, 2026-11-30: 33 of 43 public non-fork repositories run Renovate; reusable workflow pins `1cee6b9` (v4.43.1) ×26, `e6a1ab1` (v4.43.0) ×3, `e62de41` (v4.39.0) ×1, `058b812` (v4.16.37) ×1, floating `@v4` ×1.
- `docs/solutions/best-practices/dependency-holds-need-lift-conditions-2026-08-31.md`: a ceiling suppresses updates while Renovate behaves correctly.
- `docs/solutions/workflow-issues/verify-renovate-predicates-against-live-taxonomy-2026-08-31.md`: a green run can miss a dependency shape.
- `.github/workflows/fro-bot.yaml`, `OBSERVE_CATEGORIES` category 5 (Oversight).
