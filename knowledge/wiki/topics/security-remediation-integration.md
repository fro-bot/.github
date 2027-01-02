---
type: topic
title: Security remediation integration and evidence boundaries
created: 2026-09-30
updated: 2027-01-02
sources:
  - url: https://github.com/github/codeql-action/security/advisories/GHSA-r4rr-x8p7-qv2x
    accessed: 2027-01-02
  - url: https://github.com/fro-bot/.github/blob/4ceb100bd3c16ff7288091990e1dcd03257a78f5/.github/renovate.json5
    sha: 4ceb100bd3c16ff7288091990e1dcd03257a78f5
    accessed: 2027-01-02
  - url: https://github.com/fro-bot/.github/actions/runs/49955291973
    sha: 65f1a00d5417dd746264a2cbcfc047109491c166
    accessed: 2026-12-17
  - url: https://github.com/fro-bot/.github/pull/4571
    accessed: 2026-12-17
  - url: https://github.com/advisories/GHSA-p4f5-76q4-ffq7
    accessed: 2026-12-17
  - url: https://github.com/fro-bot/.github/blob/b0788f1ffd3b08784f2053a06d9c58fbbde44770/bunfig.toml
    sha: b0788f1ffd3b08784f2053a06d9c58fbbde44770
    accessed: 2026-12-01
  - url: https://github.com/fro-bot/.github/actions/runs/46625348113
    accessed: 2026-12-01
  - url: https://github.com/advisories/GHSA-ghv9-86vm-4v8m
    accessed: 2026-12-01
  - url: https://github.com/fro-bot/.github/security/code-scanning/9
    sha: 1bb3368
    accessed: 2026-11-25
  - url: https://github.com/advisories/GHSA-g3hv-75wg-m249
    accessed: 2026-11-25
  - url: https://github.com/fro-bot/.github/blob/0c04b6a/packages/ci-checks/src/check-override-floors.ts
    sha: 0c04b6a
    accessed: 2026-11-19
  - url: https://github.com/advisories/GHSA-fc5q-39xc-vjpf
    accessed: 2026-11-19
  - url: https://github.com/fro-bot/.github/pull/4299
    accessed: 2026-11-19
  - url: https://github.com/marcusrbrown/sparkle/commit/414b5d7
    accessed: 2026-11-14
  - url: https://github.com/marcusrbrown/sparkle/blob/1a6b44ef092a5c0fac52497250bf1e65edfa55d2/docs/package.json
    sha: 1a6b44ef092a5c0fac52497250bf1e65edfa55d2
    accessed: 2026-11-14
  - url: https://github.com/fro-bot/.github/pull/3954
    sha: b23f85ebb60f114c5f42a2c8aad680234e382be1
    accessed: 2026-10-06
  - url: https://github.com/fro-bot/.github/pull/3954#issuecomment-6010263024
    accessed: 2026-10-06
  - url: https://github.com/advisories/GHSA-68fv-2mgg-jv7q
    accessed: 2026-10-06
  - url: https://github.com/fro-bot/.github/pull/3942#issuecomment-5904530000
    accessed: 2026-09-30
  - url: https://github.com/fro-bot/.github/pull/3941
    sha: 3da53a7ba41b6265c8aed19dde50ac885c4f129e
    accessed: 2026-09-30
  - url: https://github.com/fro-bot/.github/pull/3942
    sha: 07c802ba9274511c4f08e9a91396e7b685190596
    accessed: 2026-09-30
  - url: https://github.com/fro-bot/agent
    sha: 27d08f8201656db6da2c60758bd4a0579fa2f6bb
    accessed: 2026-09-30
  - url: https://github.com/fro-bot/.github/pull/3946#issuecomment-5925981518
    accessed: 2026-10-02
  - url: https://github.com/fro-bot/.github/blob/b96b9904b20ed086304e184807d90c06cc3365b4/.github/renovate.json5
    sha: b96b9904b20ed086304e184807d90c06cc3365b4
    accessed: 2026-10-02
tags: [security, dependencies, integration, ci, evidence]
---

# Security remediation integration and evidence boundaries

## 2026-09-30 — independent fixes can form a merge-gate deadlock

The control-plane remediation pass opened two dedicated security PRs against the same `main` snapshot: [undici #3941](https://github.com/fro-bot/.github/pull/3941) and [brace-expansion #3942](https://github.com/fro-bot/.github/pull/3942). Each changed only the existing security floor in `pnpm-workspace.yaml` and that package's resolution in `pnpm-lock.yaml`. The delivery contract prohibited bundling unrelated dependency changes, so the split was deliberate.

The first PR moved undici from 8.10.0 to 8.10.2 and excluded versions below the patched floor. The second moved brace-expansion from 5.0.9 to 5.0.12. npm audit confirmed three high undici advisories and two high brace-expansion advisories. Both are transitive development dependencies; this establishes vulnerable dependency presence, not demonstrated exploitation in a production service.

Both individual branches passed bootstrap, types, and tests. Both failed required Lint: `scripts/check-override-floors.ts` audits the standing dependency graph, so the unfixed package still fails even when that package is outside the PR's diff. Combining the exact two diffs locally passed all four repository commands, with 4,079 tests passing and zero high/critical npm audit findings. At this observation, both PRs remained open and neither standalone branch was green.

This is a delivery dependency, not a reason to weaken the security gate. A correctly isolated patch can be globally unmergeable when another independent advisory is present in a whole-tree required check. Before promising a merge order, verify whether the first PR can actually satisfy required checks alone. If not, escalate integration coordination explicitly. Preserve each dedicated change's review evidence, obtain authorization for any combined delivery, and test that integrated tree. Do not lower the severity threshold, suppress the advisories, bypass branch protection, or repeatedly rerun unchanged branches.

The [remediation evidence](https://github.com/fro-bot/.github/pull/3942#issuecomment-5904530000) distinguishes **per-PR verification**, **combined local verification**, and **merged default-branch posture**. Those are three different claims: a combined green local run does not turn either remote standalone PR green, and an open patched PR does not remove an advisory from `main`.

## Advisory snapshots have different clocks

The same run's GitHub Dependabot snapshot listed two high undici alerts, while npm audit returned the third undici high advisory and both brace-expansion high advisories. Individual GitHub Advisory Database records confirmed those severities and patched ranges before edits. An absent repository alert was therefore not evidence that the published advisory was absent.

For remediation, combine repository-alert evidence with the package registry's advisory response, then resolve disagreements against the individual upstream advisory. Name the source, patched version, and comparison scope. This run used same-major patch remediation; it did not survey major-version drift. Keep the override's removal condition next to the floor so later routine updates cannot erase the reason for the constraint.

## Additional reporting can complement an existing required gate

[[fro-bot--agent]] has a source-verified [OSV workflow](https://github.com/fro-bot/agent/blob/27d08f8201656db6da2c60758bd4a0579fa2f6bb/.github/workflows/osv-scanner.yaml) that separates PR introduction checks from full-tree reporting. The PR path compares base and head; push, scheduled, and merge-group paths upload full-tree findings to Code Scanning without failing on standing findings. This is a declared workflow contract, not a measured scanner-success result from this survey. It is useful as an additional posture channel; adopting it here would not authorize replacing or weakening the existing override-floor gate.

See [[github-actions-ci]] for related distinctions between successful jobs, executed checks, and delivered artifacts. The practical rule is to record which boundary each green signal proves before using it as authority for the next one.

## 2026-10-02 — the same standing advisory can block unrelated update artifacts

The [October 2 remediation evidence](https://github.com/fro-bot/.github/pull/3941#issuecomment-5945924199) reconfirmed the two standalone security PRs remained blocked. A third PR, [the routine reusable-workflow update #3946](https://github.com/fro-bot/.github/pull/3946), now carries the same dependency-floor failure in two channels: its Lint check run and its legacy `renovate/artifacts` commit status.

The [artifact diagnostic](https://github.com/fro-bot/.github/pull/3946#issuecomment-5925981518) names `pnpm run fix` as the failed command. At the trusted [`b96b990` snapshot](https://github.com/fro-bot/.github/blob/b96b9904b20ed086304e184807d90c06cc3365b4/.github/renovate.json5), `postUpgradeTasks` runs bootstrap followed by that command. The fix script runs the whole lint chain before ESLint's formatter, so the standing undici and brace-expansion advisories stop artifact generation even though this PR only updates Actions workflows. There is no evidence here of an additional lockfile-generation or formatter defect.

An artifact failure is a delivery symptom, not automatically a second root cause. Inspect the command diagnostic and both status channels before authoring a repair. In this case the smallest next step is resolving the already-recorded security integration dependency, then letting Renovate refresh its artifacts. Do not remove post-upgrade checks, weaken the advisory gate, or add unrelated security upgrades to a routine version-update branch merely to make its status green. The two high-level observations remain distinct: dedicated patches exist, and the default branch is still vulnerable until an authorized integration lands.

## 2026-10-06 — an integration proof expires when the advisory population changes

The next [remediation pass](https://github.com/fro-bot/.github/pull/3954#issuecomment-6010263024) found a sixth high advisory on the unchanged `b96b990` main snapshot: [GHSA-68fv-2mgg-jv7q](https://github.com/advisories/GHSA-68fv-2mgg-jv7q), where indexed source-map section offsets in `source-map-js` before 1.2.2 can block the event loop. Its repository-alert snapshot still showed only the older high undici records, while npm audit and the individual advisory confirmed the new finding. The advisory's September 18 publication date is not the date this pass first observed it in the registry audit; those clocks must not be conflated.

Dedicated [PR #3954](https://github.com/fro-bot/.github/pull/3954) at `b23f85e` adds a `source-map-js >=1.2.2` floor and resolves only that package from 1.2.1 to 1.2.2 in `pnpm-workspace.yaml` and `pnpm-lock.yaml`. Registry version/integrity checks, installation, types, 4,079 tests, and independent ESLint passed. The patched branch removes this advisory and reduces high audit findings from six to five; its global Lint gate still fails on the undici/brace-expansion findings already covered by #3941/#3942. A patch delivered as an open PR has not repaired main.

The September 30 combined-tree result above remains valid historical evidence for that day's advisory population. It is **not current proof** that combining only those two original fixes yields zero high findings: the October 6 scan introduces a third independent remediation target. A whole-tree advisory gate can change its answer without a repository commit, so record both the tested revision and the advisory observation time. Revalidate the approved integrated tree containing all currently required dedicated fixes; do not carry an old green integration result forward, suppress a newly observed advisory, or repeatedly rerun an unchanged blocked branch. [[github-actions-ci]] records the broader distinction between execution evidence and delivered outcomes.

## 2026-11-14 — a `[SECURITY]` bump can raise the lockfile and leave the range alone

In [[marcusrbrown--sparkle]], Renovate's [#2242](https://github.com/marcusrbrown/sparkle/commit/414b5d7), "update dependency astro to v7.4.7 [SECURITY]", changed only `pnpm-lock.yaml`. The [docs manifest](https://github.com/marcusrbrown/sparkle/blob/1a6b44ef092a5c0fac52497250bf1e65edfa55d2/docs/package.json) still declares `"astro": "^7.0.0"`. That range already allowed the patched version, so Renovate's range-preserving policy had no reason to touch it. As a result, the lockfile is the only thing that enforces 7.4.7.

That is a different claim from the floors described above. A `pnpm-workspace.yaml` override like `>=1.2.2` *excludes* the vulnerable versions for every resolution. A lockfile-only bump just *records* one safe resolution. To verify a security fix, check which of the two you have: the commit title, a green check, and a closed alert all hold up under either one. For a caret range on an unpublished app, the remaining risk is small, because a fresh resolution picks the newest minor. It matters more where the manifest is the contract, such as a published library or a workspace whose consumers resolve from scratch.


## 2026-11-19 — a withdrawn advisory turns an accepted exception into a stale entry

fro-bot/.github's `accepted-advisories.json` accepted picomatch advisory [GHSA-fc5q-39xc-vjpf](https://github.com/advisories/GHSA-fc5q-39xc-vjpf) (bun audit id 1247710, high) until 2026-12-17, because no fixed release existed. The GitHub Advisory Database records the advisory as withdrawn at 2026-11-18 15:38 UTC. After that, `bun audit` stopped reporting it, and `scripts/check-override-floors.ts` on `main` at `0c04b6a` exited 0 with a notice that the accepted entry "matches no reported advisory". The gate still fails an expired entry even when nothing reports it, so the notice is the only early signal; an unexpired stale entry otherwise sits quietly until its date.

The practical rule: treat that notice as a removal trigger, not as noise to wait out. A leftover acceptance keyed to a withdrawn advisory would let the same id back through without review if it were ever republished. The removal ([#4299](https://github.com/fro-bot/.github/pull/4299), open at this observation) also flips the test that pinned the committed file, so it asserts the advisory fails the gate again. An open PR is not the repaired default branch; check `main` before calling the entry gone.

## 2026-11-25 — a Scorecard alert's severity is the check's, not the advisory's

On fro-bot/.github `main` at `1bb3368`, OpenSSF Scorecard's open [Vulnerabilities alert #9](https://github.com/fro-bot/.github/security/code-scanning/9) carries `security_severity_level: high`. The only advisory behind it is minimatch [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249) (vulnerable `>=7.0.0 <11.0.1`, first patched 11.0.1), which the GitHub Advisory Database rates **medium** and `bun audit` reports as **moderate**, reached through eslint, typescript-estree and Stryker at minimatch 10.2.4. The same alert listing rates the Code-Review process score (#6) "high" as well, which shows the level belongs to the Scorecard check, not to any advisory.

A code-scanning "high" from Scorecard is therefore not evidence of a high advisory. Before the label decides anything, such as whether a security remediation threshold is met, resolve the advisory the alert cites and use its own severity, cross-checked with the package audit. Here that meant the finding stayed below the critical/high bar, and its only fix crosses a major inside a transitive lint dependency, so it was left to Renovate and upstream.


## 2026-12-01 — the install age floor can hold a critical fix out for days

fro-bot/.github's `bunfig.toml` (at [`b0788f1`](https://github.com/fro-bot/.github/blob/b0788f1ffd3b08784f2053a06d9c58fbbde44770/bunfig.toml)) sets `minimumReleaseAge = 259200`, three days, and exempts only the three `@bfra.me` config packages. The GitHub Advisory Database published cross-spawn [GHSA-ghv9-86vm-4v8m](https://github.com/advisories/GHSA-ghv9-86vm-4v8m) (critical; vulnerable `>=7.0.0 <7.1.0`, first patched 7.1.0) at 2026-12-01 02:58 UTC. The npm registry dates cross-spawn 7.1.0 to 2026-11-28 18:48 UTC, so the only fixed release was still inside the age window when the advisory appeared. From then on `check-override-floors` failed `Lint` on the advisory ([run 46625348113](https://github.com/fro-bot/.github/actions/runs/46625348113), on the `data` promotion PR), while the `main` CI run from 04:04 UTC, before the advisory reached the audit data, had passed on the same commit.

So a critical advisory can leave the floor gate red with no compliant fix for up to three days: the override that would clear it names a version the installer refuses until it ages past the floor. The window closes on its own at the release's publish time plus three days. Adding the package to `minimumReleaseAgeExcludes`, or accepting the advisory in `accepted-advisories.json`, would turn the gate green sooner, but each weakens a guardrail to do it. The remediation pass deferred the floor until the release aged in, and every PR's `Lint`, the data promotion included, stays red meanwhile. The same advisory opened Dependabot alerts in several other public repositories on the same day.

## 2026-12-17 — a red floor gate also stops the data promotion's self-merge

The `Merge Data Branch` run of 2026-12-17 01:58 UTC ([run 49955291973](https://github.com/fro-bot/.github/actions/runs/49955291973), on `main` at `65f1a00`) ended with `promotion-self-merge: CHECK_FAILED`. Its promotion PR, [#4571](https://github.com/fro-bot/.github/pull/4571), changes only `knowledge/` and `metadata/` files, yet its `Lint` job failed: `check-override-floors` flagged vite, installed in the critical advisory [GHSA-p4f5-76q4-ffq7](https://github.com/advisories/GHSA-p4f5-76q4-ffq7)'s vulnerable range `>=8.3.0 <8.3.7`, because `main`'s `vite` override floor was still `>=8.3.3`.

The floor gate audits the standing dependency graph, not the PR's diff, so a high or critical advisory that reaches `main` turns every PR's `Lint` red, the App-only `data` promotion included, and the self-merge refuses to merge on a failed check. Nothing on `data` can clear it. The fix is an override-floor change on `main` (here a PR raising the vite floor to `>=8.3.7`), after which `data` picks up `main` on the next promotion run. This is the same mechanism as the 2026-12-01 cross-spawn case above, with the promotion stop now observed directly.

## 2027-01-02 — an action's own advisory can be missing from the global database

`github/codeql-action` published [GHSA-r4rr-x8p7-qv2x](https://github.com/github/codeql-action/security/advisories/GHSA-r4rr-x8p7-qv2x) (high) on 2026-12-14. It covers `>=4.0.0 <4.39.7`, where registry and external-repository tokens given to the `init` step could leak into later steps, debug artifacts or the Actions cache. On 2027-01-02 the GitHub Advisory Database did not have it: the global endpoint returned 404 for the id, and a query for `github/codeql-action@4.39.0` returned nothing. A check that reads only the global database therefore reports the pin as clean.

fro-bot/.github was in that position. Its workflows pin v4.39.0, and [`.github/renovate.json5`](https://github.com/fro-bot/.github/blob/4ceb100bd3c16ff7288091990e1dcd03257a78f5/.github/renovate.json5) turns patch updates off for everything outside a short list. The fix is a patch release, so Renovate lists it on the dashboard and opens no pull request. [[marcusrbrown--containers]] has the same rule and was on 4.39.1. The other tracked repositories that use the action were on 4.39.7, except [[bfra-me--ha-addon-repository]], whose update pull request was waiting for review.

Being in the range is not the same as being exposed. That repository analyzes only TypeScript and sets neither token input, and the advisory says the `token` input is not affected. The `upload-sarif` step, the only one [[marcusrbrown--containers]] and [[bfra-me--ha-addon-repository]] use, is not the step the advisory describes.
