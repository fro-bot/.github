---
type: repo
title: marcusrbrown/renovate-config — Shareable Renovate Configuration Presets
created: 2026-04-28
updated: 2026-12-30
sources:
  - url: https://github.com/marcusrbrown/renovate-config
    sha: 5a3a4a0d64fc516aab219dc2297f86abb5e5d5bf
    accessed: 2026-12-30
  - url: https://github.com/marcusrbrown/renovate-config
    sha: 18cebf2b28c6c1322489e41fc5786595be64adbf
    accessed: 2026-11-12
  - url: https://github.com/marcusrbrown/renovate-config
    sha: 7386008aa74020dc7773cff96a92c82746b4530a
    accessed: 2026-10-27
  - url: https://github.com/marcusrbrown/renovate-config
    sha: 4d13f58d835da29513abb454c3928ca34a82cfbe
    accessed: 2026-10-11
  - url: https://github.com/marcusrbrown/renovate-config
    sha: c75dd9c7f20539409d21a8d7a1e6e1e14ddd7e1d
    accessed: 2026-09-27
  - url: https://github.com/marcusrbrown/renovate-config
    sha: bf13a82fca143cd0cdcc9c5f12ef56c2b5196c20
    accessed: 2026-04-28
  - url: https://github.com/marcusrbrown/renovate-config
    sha: 3478c88753d113b21c7cf10d9e58fd2f9be7e96a
    accessed: 2026-05-23
  - url: https://github.com/marcusrbrown/renovate-config
    sha: 499f0cac43d2077ab5498ed7b213366cbc74e079
    accessed: 2026-06-04
  - url: https://github.com/marcusrbrown/renovate-config
    sha: 42ee3cd0ad4b26b3976fb4b325a28a292ae6824c
    accessed: 2026-06-14
  - url: https://github.com/marcusrbrown/renovate-config
    sha: 561289f610aa17406424b945395de9d71c1dc69f
    accessed: 2026-06-25
  - url: https://github.com/marcusrbrown/renovate-config
    sha: 5726e90bbcdfe2119d42630db1b9af7b2597a5f4
    accessed: 2026-07-26
  - url: https://github.com/marcusrbrown/vbs
    sha: 986b1c296c782dc2fb5acce19f5d594388619faf
    accessed: 2026-09-08
tags:
  - renovate
  - renovate-config
  - renovate-preset
  - semantic-release
  - dependency-management
aliases:
  - renovate-config
related:
  - marcusrbrown--github
  - marcusrbrown--ha-config
  - marcusrbrown--containers
  - marcusrbrown--dotfiles
  - marcusrbrown--systematic
  - marcusrbrown--infra
  - marcusrbrown--gpt
  - marcusrbrown--vbs
  - marcusrbrown--copiloting
  - marcusrbrown--extend-vscode
  - marcusrbrown--marcusrbrown-github-io
  - marcusrbrown--tokentoilet
  - marcusrbrown--marcusrbrown
  - marcusrbrown--marcusrbrown-github-io
  - marcusrbrown--opencode-copilot-delegate
  - marcusrbrown--esphome-life
  - bfra-me--renovate-action
node_id: R_kgDOHRfvyQ
---

# marcusrbrown/renovate-config

Shareable [Renovate](https://docs.renovatebot.com/) configuration presets for Marcus R. Brown's personal GitHub repositories. This is the canonical dependency-update policy source consumed by every `marcusrbrown/*` and `fro-bot/*` repo.

Current state (2026-12-29, `main` at `02e0e2a3`): public, MIT, JavaScript, default branch `main`, not archived, six workflow files. `packageManager` is `pnpm@11.29.1`. The latest release is 5.2.17 (2026-11-16). Fro Bot is pinned to v0.173.0 (`e820161e`) with `isolate-agent: true` (#1722), run traces sent to a collector (#1750) and a `systematic-config` input from `vars.FRO_BOT_SYSTEMATIC_CONFIG` (#1772). It still declares no `output-mode`.

**2026-12-30 update:** [#1810](https://github.com/marcusrbrown/renovate-config/pull/1810) (`5a3a4a0d`) sets `output-mode: branch-pr` for scheduled runs and dispatches without a prompt, so the "no `output-mode`" statement above no longer holds. The checkout still uses `persist-credentials: false`. See [[marcusrbrown--marcusrbrown]] for the first confirmed delivery under the same change.

## Repository Basics

### Bounded source snapshot — 2026-11-12

Public `main` SHA `18cebf2b28c6c1322489e41fc5786595be64adbf` retains
the README's three presets (`default`, `onboarding`, `archived-repository`)
and floating `#v5` example. A complete, non-truncated directory listing
confirms the preset paths and six committed workflows. Preset bodies,
local Renovate/release/lint configuration, lockfile contents, issues,
releases, and run telemetry were not read. Earlier policy descriptions and
release counts below remain historical evidence, not current verification;
the September grouping and cooldown-origin questions remain open.

The private ESM manifest still reports `0.0.0-development` and the same four
scripts: `bootstrap`, `lint`, `fix`, and `prepare`. Since October 27, pnpm
advances **11.28.8 → 11.28.11** and ESLint **10.13.0 → 10.14.0**.
Shared ESLint/Prettier configs remain **0.54.0 / 0.16.13**, Prettier
**3.9.10**, lint-staged **17.6.0**, and semantic-release **25.0.9**.
These are declared versions, not installed or latest-release assertions.
The workspace's `undici` override advances **7.30.1 → 7.30.2**;
`fast-uri` **3.1.9** and `js-yaml` **4.3.2** remain. The older package
override map, `allowBuilds`, legacy `onlyBuiltDependencies`, and release-age
exclusions still coexist. No workspace `minimumReleaseAge` is declared;
effective precedence, cooldown behavior, and advisory status were not tested.

`main.yaml` still gates release on lint, with no separate test or preset-schema
validation job declared. **The dry-run interface contradiction persists:**
dispatch defaults `dry-run` to true, but `Get Release Options` writes
`DRY_RUN=false` on the default branch regardless of that request.
`INPUT_DRY_RUN` remains unused by the shell condition. This proves mode
selection in the declaration, not that a release happened. The major-branch
write remains conditional on `new-release-published`. See [[github-actions-ci]].

Renovate and settings-sync callers remain SHA-pinned at **v4.43.0**
(`e6a1ab17`). Renovate has no local cron and its `workflow_run` route
requires successful `main`; settings sync retains daily **12:23 UTC**.
CodeQL and Scorecard retain Friday **11:05 UTC** and Monday **08:15 UTC**
analysis respectively. Security workflow declarations do not establish scan
success or vulnerability clearance.

**Fro Bot is present**, advancing **v0.126.0 → v0.139.1** (`dc05527a`),
still scheduled daily at **15:30 UTC** with six improvement categories.
Checkout disables persisted credentials, and the final agent call still
declares no `output-mode` or subsequent caller delivery step. The earlier
delivery-wiring question remains unresolved; a version bump alone does not
demonstrate delivered repairs. No missing-workflow onboarding proposal is
justified. The caller also runs `pnpm install` on the selected head before
the agent starts: its prompt's ban on running project commands from certain
PRs cannot protect this earlier step. Commenters are association-gated and
fork comment heads are explicitly refused; direct non-bot, same-repository
PR admission has no equivalent author-association check. This describes the
static trust boundary, not an observed exploit or token exposure.

Sources: [README](https://github.com/marcusrbrown/renovate-config/blob/18cebf2b28c6c1322489e41fc5786595be64adbf/readme.md),
[package manifest](https://github.com/marcusrbrown/renovate-config/blob/18cebf2b28c6c1322489e41fc5786595be64adbf/package.json),
[workspace manifest](https://github.com/marcusrbrown/renovate-config/blob/18cebf2b28c6c1322489e41fc5786595be64adbf/pnpm-workspace.yaml),
and [six workflows](https://github.com/marcusrbrown/renovate-config/tree/18cebf2b28c6c1322489e41fc5786595be64adbf/.github/workflows).

### Bounded source snapshot — 2026-10-27

At public `main` SHA `7386008aa74020dc7773cff96a92c82746b4530a`, the
README still documents the same three presets and floating `#v5` usage. The
complete, non-truncated directory listing confirms their files and the same
six committed workflows. Preset contents, lint configuration, release
configuration, lockfile resolutions, runtime results, and issue/PR/release
state were not inspected. Earlier policy and release claims below remain dated
evidence; this pass cannot resolve the September 8 grouping/cooldown questions.

The private ESM package manifest still uses the `0.0.0-development` placeholder
and declares only `bootstrap`, `lint`, `fix`, and `prepare`. Compared with
October 11, pnpm advances **11.28.5 → 11.28.8**, ESLint **10.12.0 → 10.13.0**,
and Prettier **3.9.9 → 3.9.10**. Shared ESLint/Prettier configs remain
**0.54.0 / 0.16.13**, semantic-release remains **25.0.9**, and lint-staged
remains **17.6.0**. These are manifest declarations, not installed-version or
latest-release claims. The visible CI gate remains lint followed by release;
no standalone test or preset-schema-validation script/job is declared.

Workspace exact overrides advance `fast-uri` **3.1.8 → 3.1.9** and `undici`
**7.30.0 → 7.30.1**; `js-yaml` stays **4.3.2**. The older package-manifest
override map still coexists. `allowBuilds`, legacy `onlyBuiltDependencies`,
and version-specific `minimumReleaseAgeExclude` entries remain present without
a declared workspace `minimumReleaseAge`. Effective precedence, install-time
build permissions, cooldown origin, and vulnerability status remain unverified.

Renovate and settings-sync reusable callers advance **v4.37.0 → v4.43.0**
(`e6a1ab17`), each still calling its correctly named workflow. Renovate has no
local cron and its `workflow_run` path requires successful `main`; settings
sync retains daily **12:23 UTC**. CodeQL declares PR/main-push and Friday
**11:05 UTC** analysis; Scorecard declares main pushes, branch-protection
events, and Monday **08:15 UTC** analysis with SARIF publication. Declared
security workflows are not evidence of successful scans or advisory clearance.

**Fro Bot remains present**, advancing **v0.119.3 → v0.126.0** (`bed5eaf7`),
with the daily **15:30 UTC** schedule and six-category prompt still in place.
Its final agent call still declares neither `output-mode` nor a subsequent
caller delivery step, and checkout still disables persisted credentials.
The September/October delivery-wiring concern is therefore still open on
static evidence; no actual delivered fix or execution failure is inferred.
A missing-workflow onboarding proposal is not justified.

**Dry-run contradiction persists:** `main.yaml` still advertises a default-true
dispatch input, then sets `DRY_RUN=false` on the default branch regardless of
the request. `INPUT_DRY_RUN` remains unused by that shell condition. This
reconfirms the October 11 mode-selection finding, not an unintended published
release. See [[github-actions-ci]] for the input-to-command tracing rule.

Sources: [README](https://github.com/marcusrbrown/renovate-config/blob/7386008aa74020dc7773cff96a92c82746b4530a/readme.md),
[package manifest](https://github.com/marcusrbrown/renovate-config/blob/7386008aa74020dc7773cff96a92c82746b4530a/package.json),
[workspace manifest](https://github.com/marcusrbrown/renovate-config/blob/7386008aa74020dc7773cff96a92c82746b4530a/pnpm-workspace.yaml),
and [all six workflows](https://github.com/marcusrbrown/renovate-config/tree/7386008aa74020dc7773cff96a92c82746b4530a/.github/workflows).

### Bounded source snapshot — 2026-10-11

At `main` SHA `4d13f58d835da29513abb454c3928ca34a82cfbe`, the public
`readme.md` still advertises `default`, `onboarding`, and `archived-repository`,
including the floating `#v5` usage example. The directory listing confirms all
three files exist. Their contents were not read: preset files are policy
configuration, outside this survey's README/manifest/workflow read boundary.
The September 8 questions about 0.x grouping and inherited release age remain
unresolved. Neither latest release nor issue/PR state was rechecked; the older
figures below remain dated evidence.

The root `package.json` is private, ESM, and reports
`0.0.0-development`; that placeholder does **not** establish the current preset
release version. It pins pnpm **11.28.5**, ESLint **10.12.0**,
`@bfra.me/eslint-config` **0.54.0**, Prettier **3.9.9**,
`@bfra.me/prettier-config` **0.16.13**, lint-staged **17.6.0**,
semantic-release **25.0.9**, and simple-git-hooks **2.14.0**. These supersede
the July manifest snapshot, not its historical record. Declared scripts are
`bootstrap`, `lint`, `fix`, and `prepare`; no test or preset-schema-validation
script is declared. `main.yaml` invokes ESLint as its lint gate and makes
release depend on that job; it declares no separate behavioral/schema test job.
This establishes the visible gate, not whether imported lint configuration
performs additional validation.

`pnpm-workspace.yaml` declares exact overrides for `fast-uri` **3.1.8**,
`js-yaml` **4.3.2**, and `undici` **7.30.0** alongside the older floor-based
override entries still present in `package.json`. Both locations exist; their
effective precedence and resolved dependency health were not tested. The
workspace contains version-specific `minimumReleaseAgeExclude` entries for
`@bfra.me/eslint-config` and `@bfra.me/prettier-config`, but declares no
`minimumReleaseAge` value. As in the earlier VBS observation, an exclusion list
alone does not prove an active cooldown or identify its origin. `allowBuilds`
and legacy `onlyBuiltDependencies` also coexist; install behavior was not probed.

The committed tree contains **six workflow files**: `main`, `renovate`,
`update-repo-settings`, `codeql-analysis`, `scorecard`, and `fro-bot`.
The September 27 count of eight *active workflow entries*, including two
Copilot entries, used a different inventory surface; those entries are not
files in this snapshot. This does not establish deletion or current service-side
workflow state. Renovate and settings sync now both call correctly pathed
`bfra-me/.github` reusable workflows at **v4.37.0** (`35dbc9c9`), advancing
from v4.33.0. Settings sync has a daily 12:23 UTC schedule; Renovate retains
the successful-`main` workflow-run trigger and no local cron.

**Fro Bot workflow present:** agent **v0.119.3** (`e2a77c59`) on the daily
15:30 UTC schedule. The final agent step still has no explicit `output-mode`
and no subsequent caller delivery step; checkout still uses
`persist-credentials: false`. The September delivery-wiring concern remains
unresolved, while actual execution and delivered fixes are unverified. A
missing-Fro-Bot-workflow draft is not warranted by this snapshot.

**New release-control finding:** dispatch advertises `dry-run: true` by
default, but `Get Release Options` writes `DRY_RUN=false` whenever
`IS_DEFAULT_BRANCH` is true. `INPUT_DRY_RUN` is populated but unused by the
shell condition. Thus a default-branch manual dispatch requests dry-run and
the workflow explicitly overrides it before semantic-release; whether a
release is actually published still depends on semantic-release finding a
releasable change. The downstream major-branch write is gated on
`new-release-published`, so this is a mode-selection contradiction, not proof
of an unintended release. See [[github-actions-ci]] for the cross-cutting rule.

Sources: [README](https://github.com/marcusrbrown/renovate-config/blob/4d13f58d835da29513abb454c3928ca34a82cfbe/readme.md),
[package manifest](https://github.com/marcusrbrown/renovate-config/blob/4d13f58d835da29513abb454c3928ca34a82cfbe/package.json),
[workspace manifest](https://github.com/marcusrbrown/renovate-config/blob/4d13f58d835da29513abb454c3928ca34a82cfbe/pnpm-workspace.yaml),
and the six files in [workflows](https://github.com/marcusrbrown/renovate-config/tree/4d13f58d835da29513abb454c3928ca34a82cfbe/.github/workflows).

### Earlier dated snapshots

**2026-09-27 limited source-side re-survey (`main` push-run SHA `c75dd9c`):** The public README still advertises the same three presets (`default`, `onboarding`, `archived-repository`) and documents `#v5` major-branch pins. The latest published release is **5.2.13** (2026-09-05), superseding the direct-survey 5.2.9 figure below and confirming the downstream-observed 5.2.12/5.2.13 pins. This pass read the README and workflows, **not the preset or package manifests**; the 2026-09-08 questions about 0.x grouping and `minimumReleaseAge` remain unresolved. Existing manifest-derived versions and policy details below remain dated snapshots, not fresh confirmations.

The workflow list now has **eight active entries**, including `Copilot code review` and `Copilot cloud agent` (not inspected here), against the five named workflow sections below plus Fro Bot. `renovate.yaml` and `update-repo-settings.yaml` both call `bfra-me/.github` reusable workflows at **v4.33.0** (`6f33c678`), superseding the earlier v4.16.40 Renovate pin. Renovate runs after a successful `main` workflow, on eligible issue/PR edits or non-main pushes, and by dispatch; `main.yaml` still gates release on lint and uses a GitHub App token for semantic-release and the major-version branch update. These are workflow observations, not proof that the presets themselves changed.

**Fro Bot is present**, at agent **v0.116.0** (`258dade5`) on the same 15:30 UTC daily schedule. The workflow still has the six-category schedule prompt, but its final step calls the agent without an explicit `output-mode`, and checkout uses `persist-credentials: false`; no subsequent caller commit/push/PR delivery step appears in that workflow. The prompt's instructions to write branches and PRs are therefore **not evidence of delivered scheduled fixes** under a working-directory delivery contract. Check a concrete run and resulting diff before crediting an autoheal claim; this survey establishes the wiring, not the outcome.

| Field | Value |
| --- | --- |
| Owner | `marcusrbrown` |
| Visibility | Public |
| License | MIT |
| Language | JavaScript (config-only; no application code) |
| Created | 2022-05-03 |
| Default branch | `main` |
| Latest release | `5.2.9` (2026-07-21) — six patch releases past `5.2.3` (5.2.4–5.2.9); was `5.2.3` at 2026-06-14/06-25. **Indirect signal (2026-08-03):** the [[marcusrbrown--marcusrbrown-com]] survey observed a downstream pin at `#5.2.10`, so at least one patch has shipped past this directly-surveyed figure — confirm on next direct survey of this repo. |
| Node.js | 24.18.0 (`.node-version`) — unchanged since 2026-06-25; was 24.16.0 at 2026-06-14, 24.15.0 prior |
| Package manager | pnpm 11.16.0 (was 11.8.0 at 2026-06-25, 11.5.3 at 2026-06-14, 11.5.0 at 2026-06-04, 11.1.3 at 2026-05-23, 10.33.2 at 2026-04-28) |
| Topics | renovate, renovate-config, renovate-preset, renovatebot, renovate-by-githubaction, semantic-release |
| Open issues | 7 — was 6 across four prior surveys; **new** #1417 (deprecated/removed Renovate options, authored by `fro-bot`) joins the stable legacy set (see note below) |
| Open PRs | 1 — **new** #1478 (`fast-uri` → 3.1.4 remediating CVE-2026-16221, authored by `fro-bot`); prior #1311 (picomatch@2 v4) and #1402 (undici CVE) both **merged** since 2026-06-25 |
| Stars / Watchers / Forks | 1 / 2 / 0 (unchanged since first star landed pre-2026-06-25) |

**Open-issue composition (2026-07-26):** count ticks 6 → 7. The stable set persists — `Daily Autohealing Report` (#1314), `Daily Maintenance Report` (#1111), three legacy `Weekly Maintenance Report — YYYY-MM-DD` issues (#1096/#1079/#1068), and the Renovate `Dependency Dashboard` (#556) — plus **new** #1417 `Renovate config uses deprecated/removed options` (authored by `fro-bot`). #1417 is the category-3 (Config Validation & Preset Quality) path landing a tracked issue exactly as the prompt specifies: deprecated-option findings open/update a single issue rather than an auto-fix PR. The legacy `Daily Maintenance` / `Weekly Maintenance` report issues still fall outside the autoheal cleanup matcher (which only closes dated `Daily Autohealing Report — YYYY-MM-DD` issues) — a fifth-survey-running candidate for manual cleanup or a broadened matcher.

## Preset Architecture

Three preset files define the Renovate policy surface:

### `default.json` — Primary Preset

The main preset extended by downstream repos via `github>marcusrbrown/renovate-config` (or pinned to a release, e.g., `#4.5.8`).

Extends (as of v5.2.0):
- `:assignAndReview(marcusrbrown)` — auto-assign PRs to Marcus
- `:preserveSemverRanges` — keep `^`/`~` ranges as-is
- `group:allNonMajor` — **new in v5**: groups non-major updates from upstream presets (counterbalanced by an unstable-package opt-out, see below)
- `npm:unpublishSafe` — wait for npm unpublish window before updating
- `helpers:pinGitHubActionDigestsToSemver` — pin GitHub Actions by digest with semver tag comments
- `github>bfra-me/renovate-config#5.2.6` — base config from the bfra-me organization (was `#5.2.3` at 2026-06-14/06-25, `#5.2.1` at 2026-06-04; Renovate-bumped via the custom regex manager)
- `github>bfra-me/renovate-config:fro-bot.json5#5.2.6` — Fro Bot-specific overrides from bfra-me

The `:disableRateLimiting` preset present in v4 has been **dropped from the extends list** in v5; rate-limiting now defers to the bfra-me base preset's defaults.

Key package rules:
- **semantic-release grouping:** Groups major updates of `semantic-release` and `conventional-changelog-conventionalcommits` with `semanticCommitType: feat`
- **Own-project fast-track:** Automerges `@bfra.me/*`, `bfra-me/*`, `@fro.bot/*`, `fro-bot/*`, `@marcusrbrown/*` (regex `/^@?marcusrbrown/`), `marcusrbrown/*`, and `pro-actions/*` packages with no minimum release age and immediate PR creation
- **Source URL fast-track:** Same immediate/no-age treatment for packages sourced from `github.com/bfra-me`, `github.com/fro-bot`, or `github.com/marcusrbrown`
- **Self-reference labeling:** Commits touching `marcusrbrown/renovate-config` use topic `{{{depName}}} preset`
- **Minimum version floor:** Consumers of this preset must be on `>=5.0.0` (was `>=4.0.0` in v4.x — **breaking change** for any consumer still pinned below v5)
- **Unstable (0.x) ungrouping (v5.x):** `matchCurrentVersion: /^0\./` sets `groupName: null`, peeling 0.x packages back out of `group:allNonMajor` so each pre-release lib gets its own PR. This is the safety valve that makes the new `group:allNonMajor` extension tolerable for downstream consumers.

Schedule: `at any time` (no restriction).

Suppresses `prIgnoreNotification`.

### `onboarding.json` — New Repository Bootstrap

Configures the Renovate onboarding PR for new `marcusrbrown` repositories:
- Extends `github>marcusrbrown/renovate-config` in the onboarding config
- Sets `enabled: false` initially (opt-in after merge)
- Config filename: `.github/renovate.json5`
- PR title: `feat(deps): configure Renovate`
- Includes a rebase checkbox

### `archived-repository.json` — Archived Repository Policy

A minimal preset for archived repos:
- Disables automerge, package updates, and vulnerability alerts
- Enables lockfile maintenance with an empty schedule (effectively disabled)
- Auto-closes the dependency dashboard
- Sets `rebaseWhen: never`, `recreateWhen: never`
- Zero rate limits (PR hourly/concurrent set to 0)
- Only `npm` manager enabled

## Self-Referential Configuration

`.github/renovate.json5` configures Renovate for _this_ repository:
- Extends `local>marcusrbrown/renovate-config` (self-reference) and `github>sanity-io/renovate-config:semantic-commit-type`
- Custom regex manager tracks `bfra-me/renovate-config` preset version pins in `default.json` against GitHub releases
- Package rules set `semanticCommitType: build` for semantic-release ecosystem packages
- Post-upgrade tasks: `pnpm run bootstrap && pnpm run fix`

## Release Pipeline

Uses `semantic-release` with conventional commits:

- Analyzed types: `feat` (minor), `fix` (patch), `build` (patch), `ci/renovate` (minor), `docs/readme.md` (patch)
- Plugins: commit-analyzer, release-notes-generator, npm (private — no publish), GitHub releases, `semantic-release-export-data`
- Tag format: `${version}` (bare semver, e.g., `4.5.8`)
- On release: pushes/creates a major version branch (`v4`, `v5`, etc.) pointing to the release SHA — enables downstream `#v4` pins
- Release commits authored by `mrbro-bot[bot]` (app ID 137683033)
- GitHub App token used for release pushes (`APPLICATION_ID` + `APPLICATION_PRIVATE_KEY` secrets)

## CI Pipeline

### `main.yaml`

Two sequential jobs:

1. **Lint** — pnpm install, `pnpm run lint` (ESLint with `@bfra.me/eslint-config` + Prettier)
2. **Release** — semantic-release with dry-run on PRs, real release on main push

### `renovate.yaml`

Uses reusable workflow `bfra-me/.github/.github/workflows/renovate.yaml@v4.53.0` (SHA `e1c5ddb6`; was `@v4.16.30` at 2026-06-25, `@v4.16.25` at 2026-06-14, `@v4.16.23` at 2026-06-04, `@v4.16.9` at 2026-05-23). Triggers on issue edits, PR edits, push to non-main branches, manual dispatch, and `workflow_run` after main CI succeeds. Includes `path-filters` scoped to Renovate config files and presets.

### `codeql-analysis.yaml` — CodeQL security scanning

### `scorecard.yaml` — OpenSSF Scorecard

### `update-repo-settings.yaml` — Probot Settings sync

## Fro Bot Integration

**Fro Bot workflow present and active** — `fro-bot.yaml` with `fro-bot/agent@v0.173.0` (SHA `e820161ef383fd6284f45358b68fe110a5786023`). The agent pin advanced v0.76.2 → v0.95.0 between 2026-06-25 and 2026-07-26 — ~19 minors in a month, the same rapid Renovate-authored cadence tracking [[fro-bot--agent]] (now a fleet pin leader). Runner action pins moved this cycle: `actions/checkout` v6.0.3 → **v6.1.0** (`d23441a`), `actions/setup-node` v6.4.0 → **v6.5.0** (`2499707`); `pnpm/action-setup` is at **v6.1.1** (`73e4699`).

Trigger surface:
- Issue comments, PR review comments, discussion comments (mentioning `@fro-bot`)
- Issues opened/edited (non-bot, OWNER/MEMBER/COLLABORATOR only)
- PRs opened/synced/reopened/ready_for_review/review_requested (non-bot, non-fork)
- Daily schedule at 15:30 UTC
- Manual dispatch with custom prompt
- Reusable `workflow_call` with prompt input

**Architectural shift since prior survey:** the separate `fro-bot-autoheal.yaml` is gone. Autoheal now lives inside `fro-bot.yaml` itself, with the schedule prompt covering both maintenance and autoheal categories under a single perpetual issue. Mirrors the single-file three-mode pattern observed in [[marcusrbrown--marcusrbrown-github-io]], though here the dispatch surface is a single freeform `prompt` input rather than a `mode` enum.

PR review prompt remains domain-specific to Renovate configuration:
- JSON schema compliance against `https://docs.renovatebot.com/renovate-schema.json`
- Backward compatibility for consumers pinning to major version branches
- packageRules correctness (`matchPackageNames` patterns, grouping logic, automerge conditions, schedule expressions)
- Security implications of dependency update policies (`minimumReleaseAge`, vulnerability settings, `npm:unpublishSafe`)
- Downstream PR storm risk assessment
- Consistency with the base preset extended from `bfra-me/renovate-config`
- Structured verdict: PASS / CONDITIONAL / REJECT with blocking issues, non-blocking concerns, missing tests, and risk assessment (LOW/MED/HIGH + rationale)
- Hard ban on push, branch creation, merge, approve, request-reviewers, or @-mentioning other users

Daily autohealing categories (now 6, was 5):

1. **Errored PRs** — diagnose and fix failing CI on open PRs (skip dep/security PRs, verify author trust, do not run project commands from PR branches that touch workflows/automation prompts/lockfiles/execution scripts)
2. **Security** — remediate Dependabot/Renovate security alerts and failing security PRs; explicit "if alert data unavailable, skip and note" branch
3. **Config Validation & Preset Quality** — validate all preset JSON/JSON5 against Renovate schema, check for deprecated options, verify base preset pin is released and not auto-bumped (Renovate owns version bumps), detect rule conflicts, run lint. **Live example (2026-07-26):** this category fired, opening `fro-bot`-authored issue #1417 (`Renovate config uses deprecated/removed options`) — the prompt's "open or update a single issue listing deprecated options" branch working as designed (tracked-issue-only, never an auto-fix PR)
4. **Developer Experience** — lint/format auto-fix PRs only (never direct-to-`main` commits)
5. **Cross-Project Intelligence (Inbound)** — survey focus repos for tooling/CI/preset patterns worth importing; **observation-only**, never modify other repos. Replaces v4's "bfra-me Ecosystem Health" category. **Focus-list stable (re-confirmed 2026-07-26):** the prompt still leads with two of Marcus's other repositories — chosen for agentic-safety-guardrail and autohealing-strategy intelligence — alongside the retained `marcusrbrown/.github`, `bfra-me/renovate-config`, and `fro-bot/agent`. The prompt explicitly frames the list as living — "drop repos that consistently have nothing actionable, add repos that become relevant." Note: both leading focus repos are **private** (both slugs return HTTP 404 to unauthenticated reads at 2026-07-26, consistent with the `PRIVATE` verification at 2026-06-25/06-14), so their names and contents are deliberately omitted here per the wiki public-only invariant — even though the two slugs remain spelled out in plaintext in this public workflow's `SCHEDULE_PROMPT` env block, now with per-repo intelligence foci annotated inline. The repo's own source leaking the names does not relax the wiki invariant: the wiki records that two private repos are surveyed, not which ones.
6. **Upstream Modernization Watch (Sundays only)** — **new category**. Gated by `IS_SUNDAY_UTC` env var set by a preflight `date -u +%u` step. Parses release notes for pinned upstreams (`fro-bot/agent`, `actions/checkout`, `pnpm/action-setup`, `actions/setup-node`, `@bfra.me/eslint-config`, `@bfra.me/prettier-config`) and identifies config/feature adoption opportunities. Action policy: at most one draft PR per scan, only for mechanical changes touching docstrings/AGENTS.md/config examples; anything touching `.github/workflows/`, `package.json`, lockfile, or preset JSON is **tracking-issue-only** (never opens a PR). Hard rule: never bump pinned versions — Renovate owns that.

Single-issue management: the perpetual `Daily Autohealing Report` issue receives prepended dated sections; dated-format daily issues are auto-consolidated and closed with a link to the perpetual issue. This is the same single-perpetual-issue strategy observed across [[bfra-me--ha-addon-repository]], [[bfra-me--works]], and [[bfra-me--github]] — and explains the open-issue count crash from 46 → 6 since the prior survey.

## Dev Tooling

| Tool | Version / Config |
| --- | --- |
| ESLint | 10.17.0 (was 10.5.0), extends `@bfra.me/eslint-config` 0.54.1 |
| Prettier | 3.10.3 (was 3.8.4 — crossed 3.8 → 3.9), extends `@bfra.me/prettier-config/120-proof` (0.16.14) |
| lint-staged | 17.7.1 (was 17.0.8 — crossed 17.0 → 17.1) (`*.{js,json,jsx,md,toml,ts,tsx,yml,yaml}`) |
| simple-git-hooks | 2.14.0 (pre-commit runs lint-staged) |
| semantic-release | 25.0.9 (was 25.0.5) |
| eslint-config-prettier | 10.2.0 |
| eslint-plugin-prettier | 5.5.7 |
| markdownlint | 0.42.2 |
| conventional-changelog-conventionalcommits | 9.3.1 |

ESLint config (`eslint.config.js`) is a single re-export of `@bfra.me/eslint-config` — no local overrides.

**pnpm overrides for supply-chain hardening:** `fast-uri >=3.1.2`, `flatted >=3.4.2`, `handlebars >=4.7.9`, `lodash-es >=4.18.0`, `picomatch@2 ^4.0.0`, `picomatch@4 ^4.0.4` (2026-07-26). The `picomatch@2` selector was **bumped `^2.3.2` → `^4.0.0`** since 2026-06-25 — this is PR #1311 (the picomatch@2-v4 update open across five prior surveys) finally landing. Note the override now forces the `@2` alias onto the v4 line, collapsing the two selectors toward a single major. Mirrors the override approach used in [[marcusrbrown--marcusrbrown-github-io]] and [[marcusrbrown--marcusrbrown-github-io]] — a config-only repo carrying transitive-dep pins because npm advisory floors propagate via the lockfile. **Merged since prior survey:** #1402 (`undici >=7.28.0`, CVE-2026-9697 / CVE-2026-9678) landed — the category-2 security-override autoheal path completed end-to-end. **In-flight (2026-07-26):** open PR #1478 (authored by `fro-bot`) adds a `fast-uri` bump to `3.1.4` remediating CVE-2026-16221 — the same category-2 path firing again; not yet merged, so the `fast-uri >=3.1.2` floor above is unchanged pending it.

## Probot Settings

`.github/settings.yml` extends `fro-bot/.github:common-settings.yaml`:
- Topics: renovate, renovate-config, renovate-preset, renovatebot, renovate-by-githubaction, semantic-release
- Branch protection on `main`: required checks (Analyze, CodeQL, Fro Bot, Lint, Release, Renovate / Renovate), enforce admins, linear history, no PR reviews required
- No restrictions on pushes

## AGENTS.md

Contains comprehensive AI development guidance:
- Project overview with architecture and key technologies
- Setup and development workflow (pnpm)
- Testing instructions (lint-staged, ESLint, Prettier)
- Code style rules (JSON schema, 2-space indent, descriptions required)
- Build and deployment (semantic-release, conventional commits)
- PR guidelines and automerge rules
- Security considerations (npm:unpublishSafe, GitHub Actions digest pinning, GitHub App tokens)
- Renovate preset authoring patterns and testing strategies

## Downstream Consumers

This preset is the dependency-update policy backbone of the entire `marcusrbrown` ecosystem. Known consumers (from wiki surveys):

| Consumer | Pin (most recent survey) | Post-Upgrade Tasks |
| --- | --- | --- |
| [[marcusrbrown--ha-config]] | `#5.2.0` (crossed v4→v5 boundary on 2026-05-16 via #776) | Prettier |
| [[marcusrbrown--github]] | `#4.5.8` | `npx prettier --write .` |
| [[marcusrbrown--containers]] | `#4.5.0` | `pnpm install && pnpm format` |
| [[marcusrbrown--dotfiles]] | `#4.5.8` | — |
| [[marcusrbrown--gpt]] | `#4.5.8` | — |
| [[marcusrbrown--vbs]] | `#5.2.12` (2026-09-08; `#5.2.13` stranded in a blocked grouped PR) + `group:allNonMajor` | `pnpm install && pnpm fix` (`executionMode: branch`) |
| [[marcusrbrown--copiloting]] | `#v4` (floating major-version branch) | — |
| [[marcusrbrown--extend-vscode]] | `#4.5.0` + `sanity-io/renovate-config` | — |
| [[marcusrbrown--infra]] | `#4.5.8` | `bun install --ignore-scripts && bun run fix` |
| [[marcusrbrown--marcusrbrown-github-io]] | `#4.5.8` | — |
| [[marcusrbrown--tokentoilet]] | `#4.5.8` | — |
| [[marcusrbrown--marcusrbrown]] | `#4.5.1` | bootstrap + fix |
| [[marcusrbrown--marcusrbrown-github-io]] | `#5.2.0` (crossed v4→v5 boundary on 2026-05-16 via #406) | — |
| [[marcusrbrown--systematic]] | extends + `sanity-io/renovate-config:semantic-commit-type` | — |
| [[marcusrbrown--opencode-copilot-delegate]] | `#5.2.0` (crossed v4→v5 boundary, prior survey 2026-05-21) | bun install + fix + build |
| [[marcusrbrown--esphome-life]] | `#4.5.1` | — |
| [[marcusrbrown--sparkle]] | `#4.5.9` | — |

**v4→v5 migration wave** (since 2026-04-28): `ha-config`, `marcusrbrown.github.io`, and `opencode-copilot-delegate` have all bumped to `#5.2.0` and survived the breaking change (`group:allNonMajor` extends, `>=5.0.0` floor, dropped `:disableRateLimiting`). Migrations were straightforward Renovate-authored PRs — no consumer required manual config overrides.

**Outstanding v4 holdouts:** `containers` and `extend-vscode` (still `#4.5.0`), `marcusrbrown` (`#4.5.1`), `esphome-life` (`#4.5.1`), `copiloting` (floating `#v4`), plus a long tail still on `#4.5.8`/`#4.5.9`. None will be force-bumped — Renovate routes the upgrade as a major PR per repo, and each consumer's preset pin policy decides timing.

**2026-09-08 — two observations from the [[marcusrbrown--vbs]] survey (consumer side; this repo's source was not re-read).** VBS pins `#5.2.12` + `group:allNonMajor`, `postUpgradeTasks: ['pnpm install', 'pnpm fix']` in `branch` execution mode, `rebaseWhen: 'behind-base-branch'`.

1. **`group:allNonMajor` has a measurable blast radius.** A single `@bfra.me/eslint-config` `0.51.2 → 0.52.1` bump inside the grouped `renovate/all-minor-patch` PR introduced a new `unicorn/prefer-array-some` violation, turning the PR's required `Test` context red and `renovate/artifacts` red with it (`pnpm fix` could not auto-fix). Because the group holds everything non-major, that one lint rule froze pnpm `11.22.0 → 11.25.0`, `bfra-me/.github` `v4.20.0 → v4.26.0`, `fro-bot/agent` `v0.105.0 → v0.109.4`, this preset's own `5.2.12 → 5.2.13`, and `simple-git-hooks` for 14 days and counting. Worth considering a preset-level ungrouping rule for lint/format tooling: those packages can turn previously-valid source into a CI failure with no source change, which is not a property ordinary devDependencies have.
2. **The 0.x ungrouping safety valve did not fire on a 0.x minor.** The v5 preset is recorded here as adding `group:allNonMajor` *with* a 0.x ungrouping safety valve, yet `@bfra.me/eslint-config` `0.51.2 → 0.52.1` — breaking under 0.x semantics — rode inside the grouped PR rather than being separated. Recorded as an unresolved observation, not a defect claim: the preset source was not read this survey and the valve's exact scope (`separateMinorPatch`? a `packageRules` match on `0.x`? consumer-side `group:allNonMajor` overriding it?) is unverified. A source-side re-survey should resolve it, since the failure mode above is exactly what the valve appears intended to prevent.

**2026-09-08 — new downstream artifact: `minimumReleaseAgeExclude`.** VBS's `pnpm-workspace.yaml` gained a `minimumReleaseAgeExclude:` list (`'@bfra.me/eslint-config@0.51.2'`, `'@bfra.me/prettier-config@0.16.10 || 0.16.11'`), written by Renovate on 2026-08-23. This is Renovate reconciling its own release-age cooldown with pnpm 11's install-time `minimumReleaseAge` gate by emitting per-version escape hatches into the workspace manifest — first sighting in this ecosystem. **No `minimumReleaseAge` value is declared in the consumer repo** (no such key in `pnpm-workspace.yaml`, no `.npmrc`), so the cooldown originates outside the repo or the exclusions are inert. If this preset sets `minimumReleaseAge`, that is the likely origin and should be documented here on the next source-side survey.

**Pre-survey concern resolved:** the prior survey flagged the `bf13a82` SHA against a `#4.5.8` release. The repo has since shipped seven releases (`5.0.1`, `5.0.2`, `5.1.0`, `5.1.1`, `5.2.0`, plus a 4.5.9 patch).

## Survey History

| Date | SHA | Notes |
| --- | --- | --- |
| 2026-04-28 | `bf13a82` | Initial survey; v4.5.8, agent v0.42.2, 46 open issues, separate `fro-bot-autoheal.yaml` |
| 2026-05-23 | `3478c88` | v4→v5 boundary crossed (5.2.0); agent v0.44.3; autoheal merged into `fro-bot.yaml`; new category 6 Sundays-only Upstream Modernization Watch; 0.x ungrouping rule; minimum version floor `>=5.0.0`; pnpm 11.1.3; lint-staged 17.0.5; pnpm overrides for fast-uri/flatted/handlebars/lodash-es/picomatch; open issues 46 → 6 |
| 2026-06-04 | `499f0ca` | Dependency-churn survey — no preset policy change. Latest release still 5.2.0; `default.json` + bfra-me pin `#5.2.1` unchanged. agent v0.44.3 → **v0.52.1** (8 bumps in ~12 days); runner actions checkout v6.0.3 / setup-node v6.4.0 / pnpm-action-setup v6.0.8; bfra-me renovate reusable workflow v4.16.9 → v4.16.23; pnpm 11.1.3 → 11.5.0; eslint 10.4.0 → 10.4.1; eslint-plugin-prettier 5.5.5 → 5.5.6; lint-staged 17.0.5 → 17.0.7. Cross-Project Intelligence focus-list now leads with two **private** Marcus repos (names withheld per public-only invariant). Open-issue count holds at 6 but legacy `Daily Maintenance` / `Weekly Maintenance` report issues linger outside the autoheal cleanup matcher. |
| 2026-06-14 | `42ee3cd` | Dependency-churn survey — no preset policy change. Preset `extends` list, packageRules, schedule, and onboarding/archived presets all byte-identical in shape; only the bfra-me base pin moved `#5.2.1` → **`#5.2.3`** (default.json, Renovate-bumped via custom regex manager). Latest release 5.2.0 → **5.2.3** (three patch releases). agent v0.52.1 → **v0.63.0** (`817d4ada`, latest bump #1385); runner action pins **unchanged**; bfra-me renovate reusable workflow v4.16.23 → **v4.16.25** (`11b3f16`); node 24.15.0 → 24.16.0; pnpm 11.5.0 → 11.5.3; prettier 3.8.3 → 3.8.4; semantic-release 25.0.3 → 25.0.5. Daily autoheal six-category prompt unchanged; category-5 focus repos still the two **private** Marcus repos (names withheld; visibility re-verified `PRIVATE`). Open-issue set stable at 6 (no churn); same legacy report issues still outside the autoheal cleanup matcher. Sole open PR still #1311 (picomatch@2 v4). |
| 2026-07-26 | `5726e90` | Dependency-churn survey — no preset policy change. `default.json` extends/packageRules/schedule, onboarding/archived presets, and `renovate.json5` custom regex manager all byte-identical in shape. bfra-me base pin **`#5.2.3` → `#5.2.6`** (default.json, Renovate-bumped). Latest release **5.2.3 → 5.2.9** (six patches). agent **v0.76.2 → v0.95.0** (`4ad00541`); `actions/checkout` v6.0.3 → **v6.1.0** (`d23441a`), `actions/setup-node` v6.4.0 → **v6.5.0** (`2499707`), `pnpm/action-setup` v6.0.9 **unchanged**; bfra-me renovate reusable workflow v4.16.30 → **v4.16.40** (`0ff5a4d`). node **24.18.0** steady; pnpm 11.8.0 → **11.16.0**; eslint 10.5.0 → **10.7.0**; prettier 3.8.4 → **3.9.6**; lint-staged 17.0.8 → **17.1.1**; semantic-release 25.0.5 → **25.0.8**. **pnpm override change:** `picomatch@2` selector `^2.3.2` → **`^4.0.0`** — PR #1311 (picomatch@2-v4, open across five prior surveys) landed. Prior undici PR #1402 also **merged** (category-2 security-override completed). Daily autoheal six-category prompt unchanged; category-5 focus repos still the two **private** Marcus repos (both 404 to unauthenticated reads at 2026-07-26; names withheld per public-only invariant, now with per-repo intelligence foci annotated inline in `SCHEDULE_PROMPT`). Open issues **6 → 7**: new #1417 (`fro-bot`-authored deprecated/removed-options tracking issue — category-3 output). Open PRs **2 → 1**: #1311/#1402 merged, **new** #1478 (`fro-bot`-authored `fast-uri` → 3.1.4, CVE-2026-16221 — category-2 again). Legacy maintenance-report issues still outside the autoheal cleanup matcher (fifth survey running). Stars/watchers/forks 1/2/0 unchanged. |
| 2026-06-25 | `561289f` | Dependency-churn survey — no preset policy change. `default.json` extends/packageRules/schedule, onboarding/archived presets, and `renovate.json5` custom regex manager all byte-identical in shape; bfra-me base pin holds at **`#5.2.3`**. Latest release unchanged at **5.2.3**. agent v0.63.0 → **v0.76.2** (`69aedbc`) — crosses the agent's pnpm→Bun + gateway operator-web-surface internal shifts (runtime-internal to [[fro-bot--agent]]; this repo's invocation surface unaffected). `pnpm/action-setup` v6.0.8 → **v6.0.9** (`0ebf471`); `actions/checkout` v6.0.3 / `actions/setup-node` v6.4.0 **unchanged**; bfra-me renovate reusable workflow v4.16.25 → **v4.16.30** (`a2676c9`); node 24.16.0 → **24.18.0**; pnpm 11.5.3 → **11.8.0**; eslint 10.4.1 → **10.5.0**; lint-staged 17.0.7 → **17.0.8**. Daily autoheal six-category prompt unchanged. **New finding:** category-5 focus repos are now **named in plaintext** in the workflow `SCHEDULE_PROMPT` (`[REDACTED]`, `[REDACTED]`); both re-verified **`PRIVATE`** at 2026-06-25, so the names stay withheld from the wiki per the public-only invariant despite the source leak. First **star** landed (0 → 1). Open PRs 1 → 2: #1311 (picomatch@2 v4) still open + **new** #1402 (`fro-bot`-authored `undici` → 7.28.0, CVE-2026-9697 / CVE-2026-9678 remediation) — a live example of the category-2 security-override autoheal path. Open-issue set stable at 6; same legacy report issues still outside the autoheal cleanup matcher. |
| 2026-09-27 | `c75dd9c` | Limited README/workflow re-survey: three presets still advertised; release 5.2.13; eight active workflows; Renovate/settings reusable callers v4.33.0; Fro Bot v0.116.0 on daily 15:30 UTC schedule, with no explicit output-mode or caller delivery step. Preset grouping and minimum-release-age questions not resolved without manifest reads. |
| 2026-10-11 | `4d13f58` | Bounded README/manifest/workflow survey: pnpm 11.28.5, six committed workflow files, reusable callers v4.37.0, Fro Bot v0.119.3 with delivery wiring still unresolved; workspace exact overrides and release-age exclusions recorded without runtime claims. Default-branch dispatch overrides requested dry-run. Preset policy and live release/run/queue state not rechecked. |
