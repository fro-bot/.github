---
type: topic
title: Probot Settings
created: 2025-06-18
updated: 2027-01-02
sources:
  - url: https://github.com/marcusrbrown/nr/blob/fcc720e985eea288a8df92fcb881301615162727/.github/settings.yml
    sha: fcc720e985eea288a8df92fcb881301615162727
    accessed: 2027-01-02
  - url: https://github.com/bfra-me/.github/blob/737d27ff96c848836cd46f38c7c6ac81cf488d53/.github/workflows/update-repo-settings.yaml
    sha: 737d27ff96c848836cd46f38c7c6ac81cf488d53
    accessed: 2026-11-12
  - url: https://github.com/bfra-me/.github/blob/737d27ff96c848836cd46f38c7c6ac81cf488d53/README.md
    sha: 737d27ff96c848836cd46f38c7c6ac81cf488d53
    accessed: 2026-11-12
  - url: https://github.com/marcusrbrown/.github/blob/307d4eb4a5821ee2d179b9fb27a4607b7e944fc2/.github/workflows/update-repo-settings.yaml
    sha: 307d4eb4a5821ee2d179b9fb27a4607b7e944fc2
    accessed: 2026-11-10
  - url: https://github.com/bfra-me/.github/blob/737d27ff96c848836cd46f38c7c6ac81cf488d53/.github/workflows/update-repo-settings.yaml
    sha: 737d27ff96c848836cd46f38c7c6ac81cf488d53
    accessed: 2026-10-28
  - url: https://github.com/bfra-me/.github/blob/737d27ff96c848836cd46f38c7c6ac81cf488d53/README.md
    sha: 737d27ff96c848836cd46f38c7c6ac81cf488d53
    accessed: 2026-10-28
  - url: https://github.com/marcusrbrown/.github/blob/307d4eb4a5821ee2d179b9fb27a4607b7e944fc2/.github/workflows/update-repo-settings.yaml
    sha: 307d4eb4a5821ee2d179b9fb27a4607b7e944fc2
    accessed: 2026-10-25
  - url: https://github.com/bfra-me/.github/blob/087e542d3a59cbd06792266fe3eae140c7ec6dbb/.github/workflows/update-repo-settings.yaml
    sha: 087e542d3a59cbd06792266fe3eae140c7ec6dbb
    accessed: 2026-10-13
  - url: https://github.com/bfra-me/.github/blob/087e542d3a59cbd06792266fe3eae140c7ec6dbb/README.md
    sha: 087e542d3a59cbd06792266fe3eae140c7ec6dbb
    accessed: 2026-10-13
  - url: https://github.com/marcusrbrown/.github
    sha: a86828a50fdeb04558a47eaf414a63284d7432c1
    accessed: 2026-10-10
  - url: https://github.com/marcusrbrown/esphome.life
    sha: 6852f168e06bce3373901bea9fdb79bf4aee831f
    accessed: 2026-09-30
  - url: https://github.com/marcusrbrown/.github
    sha: 656663c5dd260020e3b9646b95a375e51e96c493
    accessed: 2026-09-26
  - url: https://github.com/bfra-me/works
    sha: d44777684c6a773e38d7541068a8f4adf3258071
    accessed: 2026-09-18
  - url: https://github.com/bfra-me/ha-addon-repository
    sha: b7bcd528f511809e0f5906af42ca6ff131c1ff1e
    accessed: 2026-09-15
  - url: https://github.com/marcusrbrown/esphome.life
    sha: fd398954a17ea11c94c68f4f0708cd6356e65191
    accessed: 2026-09-14
  - url: https://github.com/bfra-me/.github
    sha: 0e881c39715f02ec987bfe61037fd38afee85e74
    accessed: 2026-09-14
  - url: https://github.com/marcusrbrown/.github
    sha: 002d2f56fe28996005261726d1b1fb04677d9ce9
    accessed: 2026-09-11
  - url: https://github.com/marcusrbrown/opencode-copilot-delegate
    sha: b67bd4da5f63825c51abd5dd8dd94e8ac48aad0c
    accessed: 2026-09-10
tags:
  [
    probot,
    github,
    repository-settings,
    automation,
    governance,
    branch-protection,
    drift-detection,
    reusable-workflows,
    sha-pinning,
    updated-at,
  ]
related:
  - marcusrbrown--nr
  - marcusrbrown--github
  - marcusrbrown--opencode-copilot-delegate
  - marcusrbrown--dev-like
  - marcusrbrown--marcusrbrown-com
  - marcusrbrown--marcusrbrown
  - marcusrbrown--ha-config
  - marcusrbrown--esphome-life
  - marcusrbrown--extend-vscode
  - bfra-me--github
  - bfra-me--ha-addon-repository
  - bfra-me--works
---

# Probot Settings

## Settings caller and README still disagree (2026-10-28)

Rechecked [[bfra-me--github]] at `737d27ff`: the root README still names
`elstudio/actions-settings`, while `update-repo-settings.yaml` resolves its
own workflow ref, sparse-checks out this repository's settings action, and
invokes it locally. Its package manifest now declares **0.4.2**. This
preserves the October 13 contradiction with fresh, pinned evidence rather
than silently promoting the README claim to current execution behavior.
Client-ID/legacy app-ID selection and the reusable interface's required
`APPLICATION_ID` secret also remain. No settings source code or execution
results were read; actual settings application and read-back remain unverified.

## Client-ID migration does not remove the reusable legacy contract (2026-10-13)

At `087e542d`, [[bfra-me--github]]'s settings workflow uses
`actions/create-github-app-token` v3.3.0 with mutually exclusive paths:
nonempty repository variable `APPLICATION_CLIENT_ID` selects `client-id`;
otherwise secret `APPLICATION_ID` selects legacy `app-id`. Both use the
private-key secret, and downstream checkout/action steps select the token
from whichever path ran. This is a declared migration mechanism, not a
verification that either token path or settings application succeeded.

The `workflow_call.secrets` schema still marks `APPLICATION_ID` as required.
A reusable caller cannot assume that selecting the new client-ID path
eliminates the old caller-secret requirement. Distinguish runtime selection
from the reusable interface when planning a migration.

The root README also still attributes settings sync to
`elstudio/actions-settings`, while the workflow resolves its own ref,
sparse-checks out `bfra-me/.github`, and invokes its local
`update-repository-settings` action (package manifest **0.4.1**, `node24`).
This re-confirms the September 29 documentation/workflow contradiction;
older descriptions remain dated observations. Neither this action manifest
nor the caller YAML proves applied branch protection or current read-back
behavior without source or execution evidence.

Repository configuration management via [Probot Settings](https://probot.github.io/apps/settings/) (repository-settings/app). Syncs `.github/settings.yml` declarations to GitHub repository settings, branch protection, labels, and collaborator access.

## How It Works

A `settings.yml` file in `.github/` declares the desired state of a repository. The Probot Settings App reads this file and applies the configuration to the GitHub repository via the API. Changes to `settings.yml` are synced automatically.

### Inheritance with `_extends`

Settings files can extend a base template using `_extends`:

```yaml
_extends: .github:common-settings.yaml
```

This pulls defaults from the named file. The extending file only needs to declare overrides. The `.github` shorthand resolves to the `{owner}/.github` repository — the conventional location for org/user-wide defaults.

## Usage Across Repos

### marcusrbrown/.github (Template Source)

[[marcusrbrown--github]] contains the canonical `common-settings.yaml` for Marcus's personal repositories. Its own `.github/settings.yml` self-extends this template, adding repo-specific overrides (description, topics, required status checks).

### marcusrbrown/ha-config

[[marcusrbrown--ha-config]] extends `fro-bot/.github:common-settings.yaml` (the Fro Bot org template) rather than Marcus's personal template. This means ha-config inherits Fro Bot org governance (1 required reviewer, code owner reviews, etc.) rather than Marcus's personal settings (no required reviews).

### marcusrbrown/esphome.life

[[marcusrbrown--esphome-life]] uses the bare short-form `_extends: .github:common-settings.yaml`, which resolves to the **owner's** `.github` — i.e. `marcusrbrown/.github` (per the `_extends` rule above), _not_ the Fro Bot org template. Surveys before 2026-07-12 misattributed this to `fro-bot/.github`; the file has always written the un-prefixed `.github`. This is a caution that the `marcusrbrown/*` fleet is **not** uniform: some repos extend `fro-bot/.github` explicitly (ha-config), others inherit `marcusrbrown/.github` via the short-form. Verify the literal prefix in `settings.yml` before assuming which org template a repo inherits.

### marcusrbrown/dev-like

[[marcusrbrown--dev-like]] (survey 2026-07-31) uses the bare short-form `_extends: .github:common-settings.yaml`, resolving to the **owner's** `.github` (`marcusrbrown/.github`) per the `_extends` rule — same inheritance shape as esphome.life above. Its overrides declare `repository.{name, description, homepage, topics}` and a `main` branch-protection block with `required_status_checks` strict on `validate` + **`Fro Bot`**, `enforce_admins: true`, `required_pull_request_reviews: null`, `required_linear_history: true` — the checks-over-reviewers posture. Note the `Fro Bot` status check is required for merge, wiring the repo's own agent into the gate (the agent's `pr-review` mode produces it). Applied via an `update-repo-settings.yaml` workflow, landed alongside the repo's other onboarding (Renovate, Fro Bot) after its 2026-07-12 initial survey had none.

### marcusrbrown/opencode-copilot-delegate

[[marcusrbrown--opencode-copilot-delegate]] (correction recorded 2026-09-10) is the **third** repo found using the bare short-form `_extends: .github:common-settings.yaml` and the third to be misattributed to `fro-bot/.github` by an earlier survey. Its overrides declare `repository.{name, description, homepage, topics}` plus a `main` branch-protection block: `required_status_checks` strict on `Fro Bot` + `Lint, typecheck, build, unit tests` + `Renovate / Renovate`, `enforce_admins: true`, `required_pull_request_reviews: null`, `required_linear_history: true` — the same checks-over-reviewers posture as [[marcusrbrown--dev-like]], and likewise self-gating on its own agent's verdict.

Three misattributions of the same form is no longer a series of mistakes; it is a **survey defect**. The un-prefixed `.github` reads as "the Fro Bot org's `.github`" to anyone who has just been reading Fro Bot workflow files, and nothing in the file disambiguates it. The mechanical fix for future passes: never record an `_extends` target from the string as written — record it as `{repo owner}/.github` unless an explicit owner prefix is present.

### marcusrbrown/nr

[[marcusrbrown--nr]] (survey 2027-01-02) uses the bare `_extends: .github:common-settings.yaml`, which resolves to `marcusrbrown/.github`. It sets `allow_auto_merge: false`, where both templates enable auto-merge, and its `main` block declares `required_approving_review_count: 1` with `dismiss_stale_reviews: true`, next to strict `portable-checks` and `Fro Bot` checks. This contradicts the statement under [Branch Protection](#branch-protection) that personal repositories skip reviews. That statement describes the template, and this repository overrides it. The live description and topics match the manifest; the live branch protection was not read.

### fro-bot/.github (Org Template)

The `fro-bot/.github` repository (this repo) has its own `common-settings.yaml` with stricter governance:

- Required PR reviews (1 approver, dismiss stale, code owner reviews, last push approval)
- `fro-bot` as admin, `marcusrbrown` as push
- Fewer, more focused labels

### bfra-me/.github (Bfra-Me Org Template)

[[bfra-me--github]] ships a **third** `common-settings.yaml` for the `@bfra-me` org. Surveyed 2026-05-20 (SHA `a81be4c`):

- Repo-level: `is_template: true`, `has_projects: false`, `has_wiki: false`, squash-only merging, auto-merge enabled, branch deletion on merge, `allow_update_branch: true`, squash commit title `COMMIT_OR_PR_TITLE`
- Branch protection (`main`): 12 required status checks (Advanced Security Analysis, CodeQL, Container Scan, Create Renovate Changeset, Fro Bot, GitGuardian Scan, License Scan, Quality Check, Release, Renovate, Review Dependencies, Triage), strict mode, linear history, admin enforcement, `required_approving_review_count: 0` — governance leans on status checks rather than human reviewers
- `update-repository-settings` is shipped as a local custom action in this repo and consumed by `update-repo-settings.yaml`

[[bfra-me--ha-addon-repository]], [[bfra-me--works]], and other `bfra-me/*` repos extend this template; most `marcusrbrown/*` repos extend the `fro-bot/.github` template instead. Reconciling which org template is canonical for what audience is an open follow-up.

The [[bfra-me--works]] settings file is a representative example of how `bfra-me/*` repos compose the org template: it extends `.github:common-settings.yaml` and overrides `repository.{name, description, topics}` plus a 12-check branch-protection list (`Analyze`, `Build`, `CI`, `CodeQL`, `Create Renovate Changeset`, `Fro Bot`, `Lint`, `Prepare`, `Renovate / Renovate`, `Review Dependencies`, `Test`, `Workspace Analysis`) with `enforce_admins: true`, `required_linear_history: true`, and `required_pull_request_reviews: null` — matching the org-template posture (checks over reviewers).

## Settings Sync Workflow

Repos using Probot Settings typically include an `update-repo-settings.yaml` workflow:

- **Trigger:** Push to main, daily cron, manual dispatch
- **Implementation:** Reusable workflow from `bfra-me/.github`
- **Auth:** GitHub App via `APPLICATION_ID` and `APPLICATION_PRIVATE_KEY` secrets
- **Reusable workflow version:** `bfra-me/.github` v4.16.31 (as of 2026-06-28 in [[marcusrbrown--github]], SHA `7c7e50a5`; was v4.16.20 on 2026-05-25, bumped from v4.16.9 via sequential Renovate PRs — config-only repos like this one are dominated by reusable-workflow patch churn, ~16 v4.16.x bumps in five weeks)
- **Known defect (2026-06-10):** in [[bfra-me--github]] itself, the `update-repo-settings` workflow's `Filter Changed Files` step fails with git exit 128 on push events (bfra-me/.github#2213, opened 2026-05-23, still open) — the settings-sync path has a live bug at its source repo. The upstream workflow now carries an explicit `fetch-depth: 0` with a comment citing #2213, so the source-side workaround has landed (confirmed at v4.22.0, 2026-08-30)

### Upstream contract (`bfra-me/.github`, confirmed at v4.22.0, 2026-08-30)

The canonical settings-sync reusable workflow lives at `bfra-me/.github/.github/workflows/update-repo-settings.yaml`. Its `workflow_call` interface is deliberately minimal:

- **Secrets:** `APPLICATION_ID` and `APPLICATION_PRIVATE_KEY`, both `required: true`
- **Inputs:** none
- **Permissions:** `contents: read` at the workflow level; write authority arrives via the App token
- Internally it path-filters (`common-settings.yaml`, `.github/settings.yml`, the workflow file itself) on push events with `fetch-depth: 0`, and skips the token mint entirely when nothing relevant changed

Because the secrets signature is identical to the Renovate reusable workflow's, a caller can be pointed at the wrong one and still resolve, authenticate, and report success. That is exactly the failure mode below.

### Settings sync that never syncs settings (esphome.life, 7th confirmation)

[[marcusrbrown--esphome-life]]'s `update-repo-settings.yaml` calls `bfra-me/.github/.github/workflows/renovate.yaml` rather than the settings workflow. The workflow, the job, and the file are all named "Update Repo Settings"; the daily `23 12` cron and the push-to-`main` trigger both fire and both report success — while running Renovate. `.github/settings.yml` in that repo has therefore never been applied by the repo's own automation, and every merge to `main` runs Renovate twice.

Two governance implications worth generalizing:

1. **A declared `settings.yml` is not an applied `settings.yml`.** The branch protection that repo declares (four required contexts, strict, linear history, admin enforcement) is in force — but that state traces to the Probot Settings App and/or historical manual application, not to the workflow that claims to maintain it. If the App is ever uninstalled or the declaration is edited, the drift will be silent. Verify sync by reading the workflow's actual run logs, not its name.
2. **Identical secrets signatures make miswiring undetectable.** Both reusable workflows take the same two required secrets and no inputs, so there is no type-level guard. When publishing a family of reusable workflows, differentiating the input surface (even a single required no-op input) would turn this class of error into a hard failure at `workflow_call` resolution time.

The repair is a one-token path swap. See [[github-actions-ci]] for the generalized "SHA pinning validates the ref, not the path" analysis.

#### 8th confirmation, with the cost corrected and a new failure mode (2026-09-14)

Still mis-pathed at `renovate.yaml@0e881c3 # v4.29.0`. Two updates from reading the upstream workflow's step list rather than its name.

**The "every merge runs Renovate twice" claim is corrected.** Upstream `renovate.yaml` gates its `Renovate` step behind a `dorny/paths-filter@v4.0.3` step that is itself `if: github.event_name == 'push'`, with

```yaml
default_path_filters: "['.github/workflows/renovate.yaml', '.github/renovate.json5', 'internal.json5']"
```

So the duplicate pass is **unconditional on the cron** (the filter step is skipped on `schedule`, and the `Renovate` step's `if` admits any non-`push`/`workflow_run` event) and **conditional on push**. Measured at esphome.life: 13 of the 14 most recent `push` runs executed the Renovate step; over the 2026-08-27 → 2026-09-14 window, **29 runs, 28 of which ran a full Renovate pass and none of which applied `settings.yml`**.

**The new failure mode is in the one exception.** The single skip was the push of a PR that touched *only* `update-repo-settings.yaml` — which is not in `default_path_filters`, and the caller does not set the `path-filters` input upstream exposes. **The mislabeled workflow is invisible to the filter belonging to the workflow it wrongly calls.** The result inverts intuition: changing the broken file is free, while every Renovate PR that touches `renovate.yaml` or `renovate.json5` — which is what Renovate's PRs here almost always touch — fires the duplicate. The misconfiguration is self-triggering: the bot's own output is what makes it run.

**And during a supply-chain incident the footgun is not merely wasteful.** On 2026-09-04 the upstream `renovate.yaml` briefly shipped a broken Renovate runtime (`bfra-me/renovate-action` 10.34.0, `tar` left a devDependency). Because of the mis-path, esphome.life had **two** callers of the poisoned tag instead of one. The operator's manual fix correctly touched only the load-bearing `renovate.yaml`, so the merge of the fix itself triggered `Update Repo Settings` on a ref still pinned to the bad tag and **ran the known-poisoned Renovate one more time**, 34 m 53 s before the second PR cleaned it up. Generalizable: **a wrong-but-valid `uses:` path silently widens the blast radius of any regression in the workflow it wrongly points at, and adds a step to every recovery.** Cost accounting for this defect class should include incident amplification, not just duplicated compute.

### The working reference wiring (2026-08-31)

[[marcusrbrown--extend-vscode]] is the in-fleet counter-example, and it settles the question of what the esphome.life repair should look like. Both of its `bfra-me/.github` callers are pinned to the same SHA and to matching paths:

| Caller file | `uses:` path | Pin |
| --- | --- | --- |
| `.github/workflows/renovate.yaml` | `bfra-me/.github/.github/workflows/renovate.yaml` | `eb1772eb` (v4.23.0) |
| `.github/workflows/update-repo-settings.yaml` | `bfra-me/.github/.github/workflows/update-repo-settings.yaml` | `eb1772eb` (v4.23.0) |

Same operator, same reusable-workflow family, same upstream tag — one repo wired it correctly and one did not. The fix for the broken caller is therefore not a design exercise; it is a copy of a line that already exists, tested daily, three repositories over.

Two details worth carrying:

- **Cron schedules are per-caller, not inherited.** extend-vscode runs settings sync on `23 0` UTC; esphome.life on `23 12`. Nothing about the upstream workflow imposes a schedule, so a "consistent org-wide sync time" is an illusion unless someone enforces it.
- **The correct wiring is indistinguishable from the broken one at review time.** Both are ten-line files, both resolve, both report success, both are SHA-pinned with a version comment. The only distinguishing feature is that the `uses:` basename matches the caller's own filename. That is exactly the assertion worth automating.

### Second confirmation of the working wiring — and the template source is one of them (2026-09-11)

[[marcusrbrown--github]] wires the pair correctly, which matters more than usual because this is the repository that _holds_ `common-settings.yaml` for the whole `marcusrbrown/*` account:

| Caller file | `uses:` path | Pin |
| --- | --- | --- |
| `.github/workflows/renovate.yaml` | `bfra-me/.github/.github/workflows/renovate.yaml` | `4861d88a` (v4.27.0) |
| `.github/workflows/update-repo-settings.yaml` | `bfra-me/.github/.github/workflows/update-repo-settings.yaml` | `4861d88a` (v4.27.0) |

`Update Repo Settings` has **571 lifetime runs and 30/30 `success`** in the most recent window, firing on a `55 2 * * *` cron and on every push to `main` — a third distinct cron in the family (extend-vscode `23 0`, esphome.life `23 12`, this repo `55 2`), which re-confirms that org-wide sync timing is not a thing that exists.

Two additions:

- **The basename-matching assertion proposed above would now be validated against three correct callers and two broken ones** ([[marcusrbrown--esphome-life]]'s mis-pathed `uses:`, [[bfra-me--works]]'s frozen settings-sync ref). That is enough of a corpus to justify writing it as a fleet lint rather than continuing to find instances one survey at a time.
- **A daily settings sync makes `updated_at` useless as a content signal.** Probot Settings applies configuration through the API on every pass, so the repository's `updated_at` advances on the sync cron whether or not the tree moved — at survey time [[marcusrbrown--github]]'s `updated_at` was 2026-09-11T02:58:39Z, the exact timestamp of settings-sync run #1637, while HEAD had not moved since 2026-09-10T01:00:33Z. Any staleness check over a Probot-Settings-managed fleet must read the HEAD commit date, not `updated_at`. The general form of the rule — _a timestamp with a second writer is not a content signal_ — is recorded in [[github-actions-ci]].

### `_extends` resolves within the repository's own owner (correction, 2026-08-31)

A bare `_extends: .github:common-settings.yaml` — no owner prefix — resolves to the **`.github` repository of the org that owns the repo declaring it**. For any `marcusrbrown/*` repository that is `marcusrbrown/.github`, not `fro-bot/.github`.

Several wiki repo pages have asserted the `fro-bot/.github` reading. It was corrected for [[marcusrbrown--esphome-life]] on 2026-07-12 and is corrected for [[marcusrbrown--extend-vscode]] on 2026-08-31; other `marcusrbrown/*` pages carrying the same phrasing should be treated as suspect until re-verified. The downstream fact usually survives the correction — the repo does inherit an org-level template — but the _identity of the template_ changes, and with it which repository a settings change must land in. Owner-prefix the `_extends` value (`marcusrbrown/.github:common-settings.yaml`) if the intent is to be unambiguous to a reader; the bare form is only unambiguous to the resolver.

### The imperative alternative: a script instead of a manifest (2026-09-01)

[[marcusrbrown--marcusrbrown-com]] has no `settings.yml` and never has — confirmed across three surveys under two names. Its `.github/` holds `ACTIONS.md`, `BRANCH_PROTECTION.md`, `copilot-instructions.md`, `renovate.json5`, `actions/`, and `workflows/`, nothing else. Branch protection is instead governed by:

- **`scripts/configure-branch-protection.mjs`** — an imperative script a human runs, and
- **`.github/BRANCH_PROTECTION.md`** (7.1 KB) — a prose description of the intended state.

This is worth recording as the alternative pattern because it fails differently from a declarative manifest, and the failure is quiet:

- **No drift detection.** A manifest is applied continuously by the Settings App; a script is applied once, whenever someone last ran it. Anything changed in the GitHub UI afterwards silently wins, and nothing reconciles.
- **No diffable artifact for the actual state.** The prose doc is the only record, and prose drifts — this repo's copy still opens with a header naming a _different_ project, unchanged since it was first flagged 2026-06-12. A stale manifest is at least stale in a machine-readable way.
- **No lint surface.** Fleet-level checks that inspect `settings.yml` (required-check membership, `enforce_admins`, collaborator model) see nothing here. The repo is not non-compliant; it is invisible.

The consequence shows up concretely: the repo cannot use the self-gating move [[marcusrbrown--marcusrbrown]] made via `settings.yml` (adding `Fro Bot` to `required_status_checks` with `enforce_admins: true`), nor the shorter `.github:common-settings.yaml` inheritance [[marcusrbrown--dev-like]] uses to gate `main` on `validate` + `Fro Bot`. Its Fro Bot verdict is advisory only.

Note the symmetry with the settings-sync case below: [[marcusrbrown--esphome-life]] _declares_ a `settings.yml` its own automation never applies, and this repo _applies_ branch protection it never declares. Both end up in the same place — the real configuration lives only in GitHub's API state, and no committed file can be trusted to describe it. **A declared manifest is not an applied one; an applied setting is not a recorded one.**

### The reference Renovate never advances (bfra-me/works, 2026-09-03)

[[bfra-me--works]] holds **three** references to the same
`bfra-me/.github` reusable-workflow family, each SHA-pinned with a
version comment:

| File | Reference | Ref as of 2026-09-03 |
| --- | --- | --- |
| `.github/workflows/renovate.yaml` | `…/renovate.yaml` | `2f2e9da1` # **v4.24.0** |
| `.github/workflows/release.yaml` | `…/trigger-org-renovate.yaml` | `2f2e9da1` # **v4.24.0** |
| `.github/workflows/update-repo-settings.yaml` | `…/update-repo-settings.yaml` | `65caa6a0` # **v4.16.0** |

The first two have tracked upstream continuously across eight surveys —
v4.16.18 → v4.16.21 → v4.16.25 → v4.16.28 → v4.16.33 → v4.16.37 →
v4.16.45 → v4.24.0. The third has not moved once. The divergence is now
roughly eight minor series and predates every survey of this repo.

Renovate is demonstrably working on this repository — it automerges
dozens of PRs weekly, including the other two references, in the same
manager, from the same datasource, against the same tag list. So the
settings-sync reference is being skipped by something specific to it.
Two hypotheses, neither confirmed from public metadata:

1. **The upstream path no longer resolves at newer refs.** If
   `.github/workflows/update-repo-settings.yaml` was renamed or moved
   upstream, Renovate's `github-actions` manager would still parse the
   local `uses:` string and look up tags for `bfra-me/.github` — it does
   not validate that the *path* exists at the candidate ref. The pin
   would then be stuck on the last ref where it was ever correct, and
   settings sync would have been silently dead since. This is the same
   defect class as [[marcusrbrown--esphome-life]]'s mis-pathed `uses:`
   (below) and the general rule that **SHA pinning validates the ref,
   not the path**.
2. **A `packageRules` entry excludes it.** Less likely — the local
   `renovate.json5` has no rule naming this workflow — but the
   `internal.json5` org baseline is not read here.

Either way the observable is the same and it is the useful part:
**a family of references that share an owner, a datasource, and a
version comment can still diverge, and the divergence looks like
stability.** A repo-level lint that compares all `uses:` refs to the
same upstream owner/repo and flags disagreement would catch this in one
pass, and would have caught it eight surveys ago. Recorded here rather
than in [[github-actions-ci]] because the workflow that is stuck is
specifically the settings-sync one — which means the class of failure it
produces is not "a stale action" but "a `settings.yml` nobody applies,"
the same end state as the esphome.life case reached by a different
route.

#### Resolved 2026-09-18 — both hypotheses are wrong, and the sync works

The 2026-09-18 [[bfra-me--works]] survey checked every layer with
authenticated reads. The reference count is now **four** (the
`renovate.json5` `extends` pin joined the list), three of which sit at
**v4.30.0**, and the settings pin is still `65caa6a0` # v4.16.0 — ~14
minor series behind.

| Layer | Result |
| --- | --- |
| Tag `v4.16.0` resolves? | Yes — `65caa6a021ae4a6597bd915f276e1ab9d75dc071` |
| `update-repo-settings.yaml` exists upstream at v4.30.0? | **Yes** — 2,883 bytes at `5486c68e`. Hypothesis 1 (renamed/moved path) is refuted. |
| Does Renovate detect the dependency? | **Yes** — Dependency Dashboard #9 lists `bfra-me/.github v4.16.0@65caa6a0…` under `.github/workflows/update-repo-settings.yaml (1)` |
| Is it parked or blocked? | **No** — it appears in **no** actionable section: not `Pending Approval`, not `Awaiting Schedule`, not `Pending Status Checks`, not `Open`, not `PR Closed (Blocked)`. Hypothesis 2 (a `packageRules` exclusion that would normally surface as a park) is not supported. |
| **Does the sync actually apply settings?** | **Yes.** The latest `schedule` run's job steps: `Get Workflow Access Token` ✅ → `Resolve workflow ref` ✅ → `Checkout action` ✅ → **`Update Repository Settings (bfra-me/works)` ✅**. Only `Checkout Repository` / `Filter Changed Files` are `skipped`, which is the documented `paths-filter` behavior on non-`push` events. |

Two rules come out of this, and both are corrections to reasoning this
page was doing:

1. **A frozen reusable-workflow pin is not evidence of a dead sync.**
   The inference "stuck pin ⇒ probably mis-pathed ⇒ probably never
   applied" is seductive and was wrong here. The decisive, cheap check
   is the **apply step's conclusion inside a `schedule` run** — not the
   run conclusion (green by design on `push`, because the path filter
   skips the work — see the ha-addon-repository case below), and not the
   pin's age. This extends the page's triad to four: *a declared
   manifest is not an applied one; an applied setting is not a recorded
   one; a correctly-wired sync is not a working one;* **and a stale sync
   is not a broken one.**
2. **"Detected" and "actionable" are different dashboard facts.** The
   [[esphome]] rule — *read the dashboard body before concluding
   anything about detection* — gets you halfway. `Detected Dependencies`
   proves only that the manager matched the file and resolved a current
   value. An entry can be detected, correctly valued, and still generate
   no branch and appear in no queue. When auditing a suspicious pin,
   check the actionable sections separately from the detected list.

The residual question is now small, mechanical, and worth one debug run:
**why does exactly one of four `bfra-me/.github` references produce no
update?** `renovate.yaml` already exposes a `print-config` dispatch
input, so a single dispatched run answers it. The *consequence* of the
freeze has been downgraded from "settings have not been applied since
April" to "the settings sync runs an old but working version of the
reusable workflow" — a maintenance debt, not an outage. The
repo-level-lint recommendation above still stands, because divergence
that looks like stability is worth surfacing either way.

### Third instance: a bare, untagged SHA (marcusrbrown/opencode-copilot-delegate, 2026-09-10)

[[marcusrbrown--opencode-copilot-delegate]] completes a pattern that now has three
independent mechanisms and one shared victim. Its
`.github/workflows/update-repo-settings.yaml` references:

```yaml
uses: bfra-me/.github/.github/workflows/update-repo-settings.yaml@f6a7976c5cc48af150f7de3df331362262f15a18
```

No `# vX.Y.Z` comment. It is the **only** unannotated `uses:` in the repository —
`renovate.yaml`, `ci.yaml`, `release.yaml`, `copilot-setup-steps.yaml`, and
`fro-bot.yaml` all carry version comments on all eight of their pins. Resolved
upstream, `f6a7976c` is `git describe` → **`v4.16.8-3-gf6a7976`**: three commits
past tag `v4.16.8` (2026-04-22), dated **2026-04-23**, and reachable from no
current branch or tag in `bfra-me/.github`. Upstream is at **v4.27.0** — roughly
eleven minor series. 2026-04-23 is also the consuming repository's `created_at`,
so on the available evidence the pin has never been updated.

The mechanism is different from the two cases above and worth stating precisely:
Renovate's `github-actions` manager derives an update candidate by mapping the
*current version* to a tag list. A bare digest with no version comment gives it
no current version, so it produces **no candidate at all** — the reference is not
stale-and-queued, it is absent from the dependency graph. Confirmed by contrast
in the same window: the sibling `renovate.yaml` reference, same owner, same
datasource, same manager, same directory, carries `# v4.19.0` and was bumped to
`# v4.27.0` by PR #392 while `update-repo-settings.yaml` sat untouched across
sixteen commits. Same defect class as [[bfra-me--ha-addon-repository]]'s
`chrisdickinson/setup-yq`, which is likewise a bare SHA and likewise invisible.

Three routes, one destination:

| Repo | Mechanism | End state |
| --- | --- | --- |
| [[marcusrbrown--esphome-life]] | Correct ref, **wrong path** (`uses:` names `renovate.yaml`) | `settings.yml` never applied; Renovate runs twice per merge |
| [[bfra-me--works]] | Correct path, **tag ref frozen** at v4.16.0 while siblings advanced | `settings.yml` applied by an eight-series-old workflow |
| [[marcusrbrown--opencode-copilot-delegate]] | Correct path, **bare untagged SHA, no version comment** | Reference invisible to Renovate; frozen since repo creation |

Why the settings-sync workflow keeps being the one that breaks is not a
coincidence, and the reason is diagnostic rather than mystical: **a stale settings
sync produces no error.** A stale build action fails a build; a stale test action
fails a test; a stale settings sync applies an older workflow's logic to a current
manifest, exits zero, and reports green. It is the reference with the weakest
feedback signal in the entire workflow directory, so it is the reference where a
silent pinning defect can survive longest. Every one of these three was found by
reading `uses:` strings, not by anything failing.

The lint that catches all three is the same one proposed in the `bfra-me/works`
entry above, with one addition: **flag any `uses:` that lacks a version comment**,
not merely ones that disagree with their siblings. Two of the three cases here are
invisible to a disagreement check — esphome.life's ref was *correct*, and
opencode-copilot-delegate's has no version to disagree with.

### Correctly wired, correctly named, and still not applying (ha-addon-repository, 2026-09-15)

Every prior instance on this page is a **wiring** defect — a wrong path, a stale ref, a bare SHA. [[bfra-me--ha-addon-repository]] is the first observed case where the wiring is right and the sync still does not apply, and it is documented on the record in issue **#569** (opened by `marcusrbrown` 2026-09-01, still open).

Both callers point at the correct upstream paths, pinned to the same SHA with version comments (`bfra-me/.github/.github/workflows/{renovate,update-repo-settings}.yaml@0e881c39 # v4.29.0`). The caller has passed the reference lint proposed above since before it was written. The failure is in the apply step itself:

```
Failed to apply settings:
  - 
Failed to apply branches settings:
```

Two error annotations with empty bodies, from the `update-repository-settings` composite action. Diagnosed in-thread as an intermittent 5xx on the GitHub REST branch-protection call that the action **neither retries nor logs a response body for** — blocked on upstream `bfra-me/.github#2667`.

Three things generalize.

**1. The failure was intermittent, which defeats the obvious diagnostic.** Scheduled runs succeeded 2026-08-23 and 08-25 and failed 08-24 and 08-26 through 08-31, with byte-identical annotations and an unchanged manifest each time. An agent's first triage blamed the nearest recent change (a `v4.16.16 → v4.23.0` bump that merged 52 minutes earlier) — a defensible guess that was wrong, because the failures predated it by five days on an unchanged commit. The refutation required a *control*: `bfra-me/works` scheduled runs applying and passing 6/6 in the same window on the same action version, plus a hand-replayed `PUT` of the exact branch-protection payload that succeeded. **A sync that fails intermittently cannot be diagnosed from its own run history; it needs a sibling repo on the same action version as the control.**

**2. Push-triggered runs are green by design and carry no information.** From the thread:

> `dorny/paths-filter` skips the apply step unless `.github/settings.yml` itself changed. Run 33468117102 reports success but its `Update Repository Settings` step was *skipped*. Only `schedule` runs actually apply anything, so "re-run to check for transience" would have produced a meaningless pass.

This is the settings-sync-specific form of the observation at the top of this section — *a stale settings sync produces no error* — sharpened into something worse. It is not that failure is silent; it is that **success is the default conclusion of a run that does nothing**, and the standard reflex (re-run to test for transience) picks precisely the event path that skips the work. Filter run lists by `schedule` before reading any conclusion from this workflow family. Generalized in [[github-actions-ci]] as *A Green Run That Is Green By Design*.

**3. The manifest can be current while the applied state is unknown.** `settings.yml` here declares eight required contexts (three added on 2026-09-02 for the new security gates); whether `main` carries them was **not verifiable** in the 2026-09-15 survey (`/branches/main/protection` requires auth, returned 401). The operator's own conclusion:

> `.github/settings.yml` is currently not a reliable way to change this repository's configuration. Branch protection changes need applying by hand and verifying afterwards.

This completes the pair this page has been building toward. The 2026-09-01 entry gave **a declared manifest is not an applied one; an applied setting is not a recorded one**. Add the third leg: **a correctly-wired sync is not a working one.** The reference lint proposed above catches wiring, which is the cheap half; it cannot catch an apply step that fails silently and unretried. The complementary check is a **readback assertion** — after applying, read branch protection and diff it against the manifest, failing the job on any difference. That converts a silent 5xx into a red required check, and it is the same *assert on the artifact, not the exit code* move recorded in [[github-actions-ci]].

One good practice worth copying regardless: the repo records the known-broken subsystem in its own `AGENTS.md` Notes section — *"`.github/settings.yml` application is intermittently failing; see issue #569 and the upstream blocker … Branch protection may need to be applied by hand until that lands."* An agent editing branch protection through the manifest will now be told the manifest is not an actuator. Documenting a broken actuator where the automation reads is cheaper than fixing it and strictly better than neither.

## Common Configuration Patterns

### Personal caller routing unchanged at the same commit (2026-11-10)

[[marcusrbrown--github]] remains at `307d4eb4`, the October 25 snapshot.
Re-reading both workflow files confirms basename-matched settings and Renovate
paths at the same **v4.43.0** SHA `e6a1ab17bb68213940f63de91bd0450acdf9fff4`.
The settings caller still declares push-to-main, daily **02:55 UTC**, manual
dispatch, and explicit mappings for both App secrets. This adds a fresh
observation of unchanged caller wiring, not a new version or runtime result.
The template, settings manifest, callee implementation, run history, and live
protections were not inspected; prior applied-state claims remain historical.
No new contradiction was found within this bounded recheck.

Source: [settings caller at the surveyed commit](https://github.com/marcusrbrown/.github/blob/307d4eb4a5821ee2d179b9fb27a4607b7e944fc2/.github/workflows/update-repo-settings.yaml).

### Personal caller routing remains distinct at v4.43.0 (2026-10-25)

At [[marcusrbrown--github]] snapshot `307d4eb4`, both reusable workflow pins
advance to `e6a1ab17bb68213940f63de91bd0450acdf9fff4` (**v4.43.0**), replacing
the October 10 **v4.37.0** snapshot below. The settings caller still targets
`bfra-me/.github/.github/workflows/update-repo-settings.yaml`; its Renovate
sibling still targets `renovate.yaml`. Settings sync declares push-to-main,
daily **02:55 UTC**, manual dispatch, and the same two App-secret mappings.

This renews only the static caller-routing evidence. It does not revalidate
template contents, the callee's credential migration or apply behavior, live
protections, or the historical successful-run measurements. Matching version
pins do not establish equivalent tasks; the full workflow path remains the
decisive distinction between the settings actuator and the dependency updater.

Source: [settings caller at the surveyed commit](https://github.com/marcusrbrown/.github/blob/307d4eb4a5821ee2d179b9fb27a4607b7e944fc2/.github/workflows/update-repo-settings.yaml).

### Personal settings caller: current wiring, bounded evidence (2026-10-10)

At [[marcusrbrown--github]] commit `a86828a`, the settings caller still targets
`bfra-me/.github/.github/workflows/update-repo-settings.yaml`, while its
Renovate sibling targets `bfra-me/.github/.github/workflows/renovate.yaml`.
Both now pin full SHA `35dbc9c96be4400e696fa9967e4f54071c43da88` (**v4.37.0**),
superseding the v4.33.0 snapshot below without contradicting the established
basename-matched wiring. The settings job passes the two App secrets and
retains push-to-main, daily **02:55 UTC**, and manual triggers.

This is a reference for **caller routing**, not a fresh template-content or
applied-state check. The bounded survey did not read `common-settings.yaml`,
`.github/settings.yml`, the callee implementation, or run logs. Consequently
the earlier label counts, inheritance, required checks, and settings-health
measurements remain historical evidence, not current assertions from this pass.
Keeping those evidence layers distinct prevents a routine dependency-pin
advance from silently renewing an unmeasured governance claim.

Source: [settings caller at the surveyed commit](https://github.com/marcusrbrown/.github/blob/a86828a50fdeb04558a47eaf414a63284d7432c1/.github/workflows/update-repo-settings.yaml).

### A newer ref does not repair a wrong workflow path (2026-09-30)

At [[marcusrbrown--esphome-life]] commit `6852f168`, both reusable callers
have advanced from the dated v4.29.0 snapshot to **v4.34.0** (`55859d58`).
`update-repo-settings.yaml` still calls the upstream **`renovate.yaml`**,
contradicting its own settings-sync comment and job name. The daily 12:23 UTC
cron and push-to-main trigger remain. This is current static evidence that
dependency freshness and correct task routing are independent properties.
Scheduled execution, live settings, and the callee's implementation at this
new ref were not inspected; the earlier measured run costs remain historical.

Source: [settings caller at the surveyed commit](https://github.com/marcusrbrown/esphome.life/blob/6852f168e06bce3373901bea9fdb79bf4aee831f/.github/workflows/update-repo-settings.yaml).

### Personal template source rechecked (2026-09-26)

The [[marcusrbrown--github]] `common-settings.yaml` remains at blob `b120b52e`; its self-extending `.github/settings.yml` still declares `Lint` and `Renovate / Renovate` as required checks. Both workflow callers retain basename-matched reusable paths and now share `bfra-me/.github` v4.33.0 (`6f33c678`), superseding the v4.27.0 pin in the dated 2026-09-11 wiring table above. This confirms declaration and wiring at the current SHA, **not** that the settings were applied: the limited recheck did not inspect a scheduled apply step or live branch protection.

### Merge Strategy

Both templates enforce squash-only merging (merge commits and rebase disabled) with auto-merge enabled and branch deletion on merge. This produces clean, linear git histories.

### Branch Protection

Both templates require linear history and enforce admin restrictions. The key divergence is PR review requirements — personal repos (marcusrbrown) skip reviews, org repos (fro-bot) require them.

### Collaborator Access Model

| Context        | `marcusrbrown` | `fro-bot` |
| -------------- | -------------- | --------- |
| Personal repos | admin          | push      |
| Org repos      | push           | admin     |

This dual-permission model ensures the appropriate entity has administrative control based on repo ownership.

### Org settings executor reverified at unchanged HEAD (2026-11-12)

[[bfra-me--github]] still resolves to October 28's `737d27ff96c848836cd46f38c7c6ac81cf488d53`.
Its README continues to name `elstudio/actions-settings`, while the workflow
resolves its own ref, sparse-checks out the local `update-repository-settings`
action, and invokes that action. Both descriptions remain recorded; the
workflow is evidence of configured execution, not proof of an applied state.
The client-ID variable path and legacy app-ID fallback remain, as does the
reusable interface's required legacy `APPLICATION_ID` secret even when the
client-ID path is selected. The action manifest declares `node24` and
`dist/index.js`, and its package remains **0.4.2**. This restricted recheck
does not refresh source-level read-back behavior or live branch protection.
