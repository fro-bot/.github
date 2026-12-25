# Metadata

This directory contains the Fro Bot control plane's public, versioned, auditable metadata state. These files are intentionally GitHub-native so humans and automation can review changes through ordinary branch history and pull requests.

## Files

### `allowlist.yaml`

Operator-curated trust surface: who Fro Bot accepts invitations from, plus which cross-org repos can surface via the `contrib` discovery channel.

```yaml
version: 1
approved_inviters:
  - username: string
    added: ISO date
    role: string
# Optional. Empty/missing = no contrib-channel discovery.
approved_contrib_orgs:
  - string # GitHub org login (e.g., "bfra-me")
# Optional. Empty/missing = no contrib-channel direct probes.
approved_contrib_repos:
  - string # "owner/name" (e.g., "bfra-me/.github")
```

- `approved_inviters` — collaboration invitations from these usernames are auto-accepted by `poll-invitations.yaml`.
- `approved_contrib_repos` — direct list of `owner/name` strings probed individually for `.github/workflows/fro-bot.yaml`. The probe parses the workflow as YAML and checks that a job-level or step-level `uses:` value points at `fro-bot/agent` (or a sub-path under it). The Fro Bot App must be installed on each named repo first.
- `approved_contrib_orgs` — **not yet supported in v1.** Cross-org enumeration requires minting per-installation App tokens, which is deferred to a future plan. A non-empty value triggers a warn and is otherwise ignored. Until that infrastructure lands, surface specific cross-org repos via `approved_contrib_repos`.

The content probe is the trust signal: file presence alone is forge-able, but a structural `uses: fro-bot/agent@<ref>` directive proves the operator of that repo opted in. Comments, `name:` strings, `run:` shell, and `with:` inputs that mention `fro-bot/agent` are not action sources and do not pass the check.

Update convention: human-maintained; edits land via the `data` branch (see [Editing metadata files](#editing-metadata-files) below).

### `repos.yaml`

Repositories where Fro Bot is active. Surfaced through three discovery channels: collaborator invitations on user accounts, fro-bot's own org, and operator-allowlisted cross-org repos.

```yaml
version: 1
repos:
  - owner: string
    name: string
    node_id: string
    private: boolean
    added: ISO date
    onboarding_status: pending | onboarded | failed | lost-access | pending-review | archived
    last_survey_at: ISO datetime | null
    last_survey_status: success | failure | null
    has_fro_bot_workflow: boolean
    has_renovate: boolean
    discovery_channel: collab | owned | contrib
    next_survey_eligible_at: ISO date | null
    cross_repo_receipts: coordination-issue-v1
```

Field notes:

- `node_id` — GitHub GraphQL node ID for the repository. Used as the manual dispatch identifier: `gh workflow run survey-repo.yaml -f node_id=<node_id>`. Also used as the privacy-safe identifier in `pending-review` issue bodies for private repos.
- `private` — whether the repository is stored as private: `true` when it is private, and also when reconcile cannot confirm its visibility (a repository that GitHub reports as archived and that the operator did not archive first, for example; a row in the `archived` state keeps `private: false` unless GitHub reports it private). Entries with `private: true` are stored redacted: `owner` and `name` are replaced with `<node_id>` and canonical identifiers never reach `main`. The `node_id` is used as the subject identifier in issue bodies and workflow dispatch. Redacted entries appear on `main` as part of normal promotion — this is by design, not a privacy leak; both the per-PR leak scan and the promotion leak scan resolve each one through GitHub, and a row whose node GitHub reports as public (for example an archived public repository, which reconcile stores as private) contributes no private name. An `archived` row is stored `private: false` with its real name, and reconcile keeps it unchanged when it cannot see the repository, so the leak scans do not trust that value: they resolve every archived row too, and unless GitHub reports it `PUBLIC` they scan for both its stored and its live name. They must not be deleted from `main` as hygiene (see [Sole-writer rule and privacy boundary](#sole-writer-rule-and-privacy-boundary) below).
- `cross_repo_receipts` — optional. Operator-declared A3 cross-repo receipt contract capability for this target. The only recognized value is `coordination-issue-v1`. **Authority boundary:** this field is authoritative only because `repos.yaml` is a `data`-branch, sole-writer contract (see below) — it is not a target self-report and a dispatched prompt is never the source of truth for it. Setting it does not prove the target will actually comply at runtime; it is an administrative routing gate the coordinator reads at dispatch time via `classifyReceiptCapability` in `packages/dispatch/src/dispatch-plan.ts`, and the classified value is snapshotted onto the dispatched item as `receiptContract`. **This does not currently change tracker behavior for any target:** an accepted, nonce-verified receipt resolves an item to terminal state regardless of `cross_repo_receipts`, and a missing receipt for any target (declared or legacy) remains non-terminal `needs-attention` with a diagnostic — never `completed`, never silently dropped. The field records how an operator should interpret a missing receipt for that target, not a distinct enforcement path. Absent (the default for every existing entry) means `legacy-best-effort`. An unrecognized non-empty value fails closed with a validation error rather than silently downgrading. Write this field only through the `data`-branch path described in [Editing metadata files](#editing-metadata-files); do not add or change it in a `main`-targeting feature branch. Initial backfill candidates, once an operator chooses to write them, are the [#3652](https://github.com/fro-bot/.github/issues/3652) targets that posted accepted coordination receipts: `marcusrbrown/gpt`, `fro-bot/agent`, and `fro-bot/dashboard`. `marcusrbrown/containers` and `marcusrbrown/opencode-copilot-delegate` remain unset — they completed #3652 without an accepted coordination receipt.

Sole-writer rule: `repos.yaml` is written exclusively on the `data` branch — by the invitation handler, daily reconcile, and survey workflows, all running under the Fro Bot App identity (`fro-bot[bot]`). The ruleset in `.github/settings.yml` enforces this: it bypasses only the App, so no other identity can push a direct `update` or `creation` write to `data` — though a repo admin can still edit or remove the ruleset itself. `main` never edits this file directly. The sole path from `data` to `main` is the weekly `data → main` promotion PR; manual hygiene edits to `repos.yaml` on a `main`-targeting feature branch are prohibited because they create a both-sides mutation that conflicts the promotion. If a private repo entry is deleted or access is lost, leave its redacted entry in `repos.yaml` as-is — the promotion privacy gate tolerates dead orphans (it grandfathers pages already present on `main` and blocks only newly-promoted unattributable pages).

Reconcile's own integrity check (`verifyDataBranchIntegrity`) requires the `data` tip commit to be authored by `fro-bot[bot]` and requires the `update`, `non_fast_forward`, `creation` and `deletion` rules to be in effect on `data`. A different tip author, a missing rule, or a failure to read the rules aborts reconcile with `DATA_BRANCH_TAMPER` and files a `reconcile:integrity-alert` issue.

**Lockout recovery:** if App writers start failing with ruleset rejections (say, a wrong bypass ID in `.github/settings.yml`), fix or remove the ruleset there on `main` — the ruleset doesn't cover `main` itself. The next `Update Repo Settings` run applies the fix. A repo admin can also edit the ruleset directly under repository settings as an emergency step.

Onboarding status values:

- `pending` — repo was added but has not been surveyed yet.
- `onboarded` — repo was surveyed successfully at least once.
- `failed` — the most recent survey attempt failed.
- `lost-access` — fro-bot no longer has collaborator access (revoked, archived on GitHub, or deleted). A row the operator archived first is in the `archived` state and does not become `lost-access`. The entry is preserved for audit; other fields stay at their last-known values.
- `pending-review` — repo was discovered via collaborator access from an owner not listed in `allowlist.yaml`. A GitHub issue labeled `reconcile:pending-review` tracks each one; the entry stays in this state until an operator promotes it (approve and change status to `pending`) or removes it.
- `archived` — the operator archived the repository; the row keeps its owner and name. The lifecycle workflow's `archive` action writes it (see [Archiving a repository](#archiving-a-repository)) and `unarchive` returns the row to `pending`. Every active job skips it: a survey of it is refused (at its start, at its persist recheck, and by the trusted writer on the `data` head it writes onto), a survey result for it writes nothing, cross-repo dispatch blocks it, Renovate discovery and dispatch drop it (matched by node or database ID, so a rename on GitHub does not hide it), the daily digest counts it as archived instead of tracked, and the daily passes open no issue or attention item for it. Reconcile leaves it alone: it does not probe an archived row, and whatever the access list shows (archived or not, listed or absent, renamed, transferred), the row is returned exactly as stored, so it never becomes `lost-access` and never regains. The one write is a redaction: when any raw response, in any channel, reports the row's own node ID with `private: true` exactly (even for a repository that discovery otherwise drops, such as an archived or forked one), the row is stored redacted (`owner` `[REDACTED]`, `name` the node ID) with its archived state, `node_id` and `database_id` kept, and the went-private notice is queued. A missing or null `private` flag, a duplicate listing, a probe result and a failed lookup are not evidence, and a row with no `node_id` is never redacted. Reconcile never un-redacts an archived row, even when the repository is public again. A duplicate row of an archived repository is merged by the normal duplicate handling, with the archived row surviving unchanged. An archived row with no `node_id` is not supported beyond being left alone (the archive action always stores the IDs). The job summary reports the archived and archived-redacted counts. The privacy gates resolve an archived row against GitHub at every scan.

For private repos in `pending-review`, the issue body omits the owner/repo name and identifies the subject via its GitHub `node_id`. Public-repo `pending-review` issues include the full `owner/repo`. The control-plane repo is public, so issue bodies never leak private repo names.

Discovery channel values:

- `collab` — repo surfaced via a collaborator invitation accepted by `poll-invitations.yaml`. Default channel for newcomers when none is specified.
- `owned` — repo surfaced via fro-bot's own org enumeration (`apps.listReposAccessibleToInstallation`). Skips `fro-bot/.github` unconditionally.
- `contrib` — repo surfaced via the operator-curated allowlist in `allowlist.yaml` (`approved_contrib_orgs` / `approved_contrib_repos`), with a successful probe for `.github/workflows/fro-bot.yaml` proving fro-bot is invoked there.

The channel is sticky after first write — neither reconcile nor any other writer auto-rewrites it. Operators re-classify by editing `metadata/repos.yaml` on the `data` branch directly.

`next_survey_eligible_at` is the ISO date at which an entry becomes eligible for re-survey, computed at survey-completion time as `last_survey_at + base_interval[channel] + jitter(owner, name, last_survey_at)`. `null` means never-surveyed (treat as immediately eligible).

### Sole-writer rule and privacy boundary

Redacted private entries (`name: <node_id>`, `private: true`) on the public `main` branch are an explicit, auditable trust decision, not an oversight. A bare `node_id` exposes only that _a_ private repo exists in fro-bot's access graph, plus a stable opaque identifier and lifecycle timing (added/surveyed dates). Resolving a `node_id` to `owner/repo` requires API access that itself gates on the repo's privacy; a reader without that access learns only that some private repo exists. Canonical `owner/repo`, repo name, and all wiki content stay off `main`. This is an accepted residual risk — existence and timing may be inferred, never identity or content.

### Privacy gates and operator tooling

A private repo's existence, name, or content must never reach a public surface. Several layers enforce this:

- **Redacted-on-write** — the mutators that write `repos.yaml` (`addRepoEntry`, `recordSurveyResult`, `resetSurveyResult`) store `private: true` entries with `owner: '[REDACTED]'` and `name: <node_id>`. Canonical identifiers never land on `data` or `main`.
- **Dispatch gate** — daily reconcile skips Survey Repo dispatch for any entry that is not definitively public.
- **Workflow resolution gate** — `survey-repo.yaml` takes a `node_id` input and resolves it to `owner/repo` only after verifying the repo is public; a private (or inaccessible) `node_id` aborts the run before any name reaches a log, run name, or concurrency key.
- **Social gate** — `social-broadcast.yaml` defaults `private: true`, so a caller that omits the flag skips external posts (fail-safe).
- **Merge-ceremony gate** — the `data → main` promotion blocks if a wiki page in `knowledge/wiki/repos/` would promote that can't be attributed to a known-public repo (by filename-slug attribution via `scripts/check-wiki-private-presence.ts`). This gate scans only `knowledge/wiki/repos/` by filename slug. Free-text mentions of a private repo name, in any wiki area, are covered by the next step of the same run, the promotion leak scan (`check-private-leak.ts --promotion`), which checks the added lines of the promotion diff against the names of the `private: true` rows and of the archived rows GitHub does not report public. This gate admits an archived row's page as known-public only when GitHub reports its node `PUBLIC` at check time (an unconfirmed row's changed page is blocked, its unchanged page passes). **Known limit:** the name scan knows only the repositories that have a row in `repos.yaml`, so a free-text mention of a private repository with no row is not caught. A new or changed page for it under `knowledge/wiki/repos/` is still blocked here, because it has no known-public attribution. Because the `data` branch is publicly readable, this gate is defense-in-depth for `main`, not a first-disclosure control. The gate reads `metadata/repos.yaml` from the `data` branch it is validating (not a PR tree); the original "open a PR flipping `private:true→false` to bypass" path is moot because (a) the gate runs only on schedule/workflow_dispatch, never on a PR tree, and (b) `check-wiki-authority` blocks non-fro-bot and non-`data`-head edits to `repos.yaml`. Residual: a trusted-writer visibility downgrade on `data` (buggy reconcile probe, compromised token, direct push) could still mark a repo public; mitigated by fro-bot sole-writer + the public-attribution requirement. A `private→false` transition is worth an audit alert (future hardening).
- **CI guard (per-PR)** — `scripts/check-private-leak.ts` scans a PR's added lines for any private repo's canonical `owner/name`, resolved from `data`'s `node_id` values via the GitHub API. A match reports only the offending file path, never the leaked name. Operator override: a PR titled `[allow-private-leak] …` authored by `marcusrbrown` passes with a logged transparency comment.

  The CI wiring uses a **trusted `workflow_run` topology** to keep the broad-scope `FRO_BOT_POLL_PAT` away from PR-author code:
  - `private-leak-sentinel.yaml` — a minimal `pull_request` workflow (no secrets, no PAT, no checkout) that fires on `opened`, `synchronize`, `reopened`, and `edited` events targeting `main`. Its only job is to trigger the privileged workflow. `edited` is included so a title-based `[allow-private-leak]` override change re-fires the gate for the same head SHA.
  - `check-private-leak.yaml` — a `workflow_run` workflow that runs **only the default-branch workflow definition** (never PR-author code). It checks out `main` only (never the PR head), installs deps fresh with no cache restore (no poisonable dependency cache), and runs the scan with `FRO_BOT_POLL_PAT` scoped to the resolver subprocess only. The PR diff is fetched as pure data via the GitHub compare API pinned to the immutable workflow_run head SHA, using the default `GITHUB_TOKEN` — the broad-scope PAT never touches the diff subprocess.

  Credential split in the privileged job:
  - `github.token` (`GITHUB_TOKEN`): diff fetch, PR API identity resolution, commit status POST.
  - `FRO_BOT_POLL_PAT`: private `node_id` → `owner/name` resolution only (resolver subprocess, scrubbed env — no `GH_TOKEN`/`GITHUB_TOKEN` inheritance).

  The gate posts a `Security: Private Leak Scan` commit status to the exact PR head SHA. If the status POST itself fails, the job exits non-zero (fail-closed — the PR is never left unsignaled). It is registered as a required status check on `main`.

**Operator lookup** — to map a redacted `node_id` back to its `owner/repo` (the convenience a plain `grep` of `repos.yaml` used to provide), run `GH_TOKEN=<operator-PAT> bun scripts/resolve-private.ts`. It reads `repos.yaml`, resolves each private entry's `node_id` via the GitHub API, and prints a `node_id → owner/name` table to stdout. It never writes to the working tree and is invoked by no workflow.

### `renovate.yaml`

Auto-discovered list of fro-bot org repositories with Renovate workflows. Used by `dispatch-renovate.yaml` to determine which repos to dispatch `workflow_dispatch` events to.

```yaml
repositories:
  with-renovate:
    - .github
    - agent
    - tokentoilet
```

Update convention: the `Update Metadata` workflow (`update-metadata.yaml`) scans the fro-bot org daily for repos containing `.github/workflows/renovate.yaml` and writes the sorted list to this file on the `data` branch via `commitMetadata`. No-op when nothing changed.

### `social-cooldowns.yaml`

Last broadcast timestamps used to avoid social spam.

```yaml
version: 1
cooldowns:
  <event-type>:
    last_broadcast_at: ISO datetime
    repo: optional scoping string
```

Update convention: social broadcast workflow updates this file programmatically on the `data` branch.

## Credential expectations

| File                    | Updated by                          | Credential                         |
| ----------------------- | ----------------------------------- | ---------------------------------- |
| `allowlist.yaml`        | Human edit on `data` branch         | app token (`fro-bot[bot]`) to push |
| `repos.yaml`            | Invitation handler, Daily reconcile | app token (`fro-bot[bot]`)         |
| `renovate.yaml`         | Daily metadata workflow             | app token (`fro-bot[bot]`)         |
| `social-cooldowns.yaml` | No active writer                    | n/a                                |

Every `data`-branch write, human or automated, now goes through an App installation token. The ruleset declared in `.github/settings.yml` bypasses only the Fro Bot App (`Integration` actor, id 218644) on `update`, `non_fast_forward`, and `creation`, so a personal push or a classic-PAT commit is rejected outright — there is no `fro-bot` (PAT) write path to `data` anymore.

PAT split summary:

- `FRO_BOT_POLL_PAT`: invitation polling and acceptance, starring, reconcile's user-scoped reads, private-name resolution in `merge-data.yaml` and `check-private-leak.yaml`, and the survey agent's `gh` CLI in `survey-repo.yaml`. Required classic scopes: `repo`, `read:org`, `gist` — the minimum `gh auth login --with-token` needs — plus `user` (`read:user` for invitation polling, `user:invite` for acceptance). It is no longer used for `data`-branch metadata commits — those go through the App installation token described above.
- `FRO_BOT_PAT`: agent execution, PR review, autoheal, branding, and the `Merge Data Branch` self-merge step (approve and merge the promotion PR as `fro-bot`; step env on that step alone). Write-capable across repos.

### Workflow secret mapping

| Workflow | Secrets passed (explicit, not inherited) |
| --- | --- |
| `fro-bot.yaml` | `FRO_BOT_PAT`, `OPENCODE_AUTH_JSON`, `OMO_PROVIDERS`, `OPENCODE_CONFIG` |
| `fro-bot-autoheal.yaml` | Same 4 (via reusable call to `fro-bot.yaml`) |
| `apply-branding.yaml` | Same 4 (via reusable call to `fro-bot.yaml`) |
| `poll-invitations.yaml` | `FRO_BOT_POLL_PAT`, `GATEWAY_WEBHOOK_SECRET` (presence) |
| `survey-repo.yaml` | `FRO_BOT_PAT`, `FRO_BOT_POLL_PAT`, `APPLICATION_*`, `GATEWAY_WEBHOOK_SECRET` (presence) |
| `merge-data.yaml` | Fro Bot App token (merge-back and PR step), `FRO_BOT_POLL_PAT` (leak gate), `FRO_BOT_PAT` (self-merge step only) |
| `protection-drift.yaml` | `GITHUB_TOKEN` (`actions: read`, `contents: read`, `issues: write`); no secrets |
| `check-private-leak.yaml` | `GITHUB_TOKEN` (diff + status POST) + `FRO_BOT_POLL_PAT` (resolver subprocess only) |
| `reconcile-repos.yaml` | `FRO_BOT_POLL_PAT` + `APPLICATION_ID` + `APPLICATION_PRIVATE_KEY` |
| `update-metadata.yaml` | `APPLICATION_ID` + `APPLICATION_PRIVATE_KEY` |

### Gateway presence (Discord)

`survey-repo.yaml`, `poll-invitations.yaml`, and the scheduled `fro-bot.yaml` run post in-character event announcements to the Fro Bot gateway, which relays them into Fronomenal Discord as the Fro Bot user. These steps are best-effort: they never fail the workflow, and they stay silent unless the gateway is configured.

| Name | Type | Purpose |
| --- | --- | --- |
| `GATEWAY_WEBHOOK_SECRET` | secret | HMAC-SHA256 signing key for the announce payload |
| `GATEWAY_PRESENCE_URL` | variable | Gateway `POST /v1/announce` endpoint URL |
| `GATEWAY_ANNOUNCE_DISABLED` | variable | Kill switch — any truthy value mutes all announce POSTs |
| `DAILY_DIGEST_ENABLED` | variable | Go-live gate for the `daily_digest` event. Must be set to `true` to enable; unset or any other value = step is skipped |

The gateway endpoint is opt-in: it accepts announcements only when the gateway deployment itself has both its webhook secret and presence channel configured. Until `GATEWAY_PRESENCE_URL` and `GATEWAY_WEBHOOK_SECRET` are set here, the announce steps log a skip and exit cleanly.

#### Events

Each event carries a small, fixed context the gateway renders into a Discord message. All three post as the Fro Bot user.

| Event | Source | Context shape |
| --- | --- | --- |
| `survey_completed` | `survey-repo.yaml` | `{ owner, repo, slug, wiki_pages_changed }` |
| `invitation_accepted` | `poll-invitations.yaml` | `{ count, repos: [{ owner, name }] }` |
| `daily_digest` | `fro-bot.yaml` | `{ repos_tracked: number, surveys_today: number, repos_archived?: number, report_url }` |

`daily_digest` posts on scheduled runs only, and only on days with at least one survey — quiet days are suppressed (the oversight report issue is still created either way). `repos_tracked` counts public tracked repos (an archived row is counted separately, as `repos_archived`, which the gateway ignores until it renders it); `surveys_today` counts repos surveyed that UTC day; `report_url` links that day's oversight report.

#### Daily digest go-live

The `daily_digest` step ships dormant. To enable it:

1. Confirm the gateway `daily_digest` variant is deployed and serving (gateway support lives in `fro-bot/agent` and is deployed via `marcusrbrown/infra`).
2. Set the `DAILY_DIGEST_ENABLED` repository variable to `true`.
3. Verify one live post appears in Discord as the Fro Bot user with a working report link.

The legacy daily-oversight Discord webhook keeps running until a separate follow-up removes it after go-live, so there is no coverage gap and no double-post while `DAILY_DIGEST_ENABLED` is unset.

## Editing metadata files

All `metadata/*.{yaml,yml}` files are enforced as Fro-Bot-writable-only on `main`. A CI job (`Check Wiki Authority`, backed by `scripts/check-wiki-authority.ts`) fails any PR that modifies them unless authored by `fro-bot` or `fro-bot[bot]` **and** opened from the `data` head branch of this repository (a fork's `data` branch does not count). This prevents `main` from drifting relative to `data`, which is the single authoritative source for metadata state.

The `data`-head requirement applies to every guarded path, not just `repos.yaml`: a Fro Bot–authored PR from any other head branch that modifies a guarded file is blocked, and so is a PR whose head ref is anything other than exactly `data`, or whose head repository is not exactly this one. Fro Bot–authored PRs that touch only unguarded paths are unaffected. Any exception requires an explicit override and is treated as an emergency measure, not routine workflow — the invariant exists precisely to prevent the both-sides mutation that causes promotion conflicts (for `repos.yaml`, see the sole-writer rule above).

A companion guard, `scripts/check-private-leak.ts`, detects a private repo's canonical `owner/name` introduced in a PR's added lines (see [Privacy gates and operator tooling](#privacy-gates-and-operator-tooling)). It runs on every PR to `main` via the trusted `workflow_run` topology described above (`private-leak-sentinel.yaml` + `check-private-leak.yaml`), posting a `Security: Private Leak Scan` commit status to the PR head SHA.

For intentional manual edits to any metadata file (including `allowlist.yaml`), land the change on `data` directly and let the existing promotion flow land it on `main`:

```bash
git worktree add ../fro-bot-.github-data data
cd ../fro-bot-.github-data
# edit the file
git add metadata/<file>.yaml
git commit -m "chore(metadata): <what changed and why>"
git push origin data
```

That last `git push origin data` now has to authenticate as the Fro Bot App: the `data`-branch ruleset in `.github/settings.yml` bypasses only the App's `Integration` actor, so pushing with a personal credential or `FRO_BOT_PAT` is rejected. Mint a short-lived App installation token (`APPLICATION_ID`/`APPLICATION_PRIVATE_KEY`) and push with that, or land the edit through an App-authenticated workflow instead.

The `Merge Data Branch` workflow runs on every push to `main` and daily at 22:00 UTC (the Sunday run is the weekly run; GitHub starts scheduled runs late) and opens a `data → main` promotion PR authored by `fro-bot[bot]`, which is allowed through the guard. A promotion whose tree diff touches only `knowledge/` and `metadata/` is then approved as the `fro-bot` user and squash-merged by the same run, pinned to the commit the privacy gates checked (it yields to people: while an open, non-draft PR against `main` from a branch in this repository is by a user account, it sends no approval, or skips the merge when it comes after the approval (the approval stays), and ends `YIELDED`, naming the lowest such PR number, and the next run promotes once that PR is merged, closed or drafted); any other promotion is labeled `needs-review`, and the daily runs leave its head alone so an operator's approval is not dismissed (the weekly run, or `gh workflow run merge-data.yaml -f refresh-review=true`, updates it). The first job asks `git ls-remote --exit-code` whether `data` exists: it fetches the branch when it does (exit 0), and when it does not (exit 2) it runs the promotion job anyway so the merge-back creates the branch from `main`; any other exit code stops the run, so an unreadable remote is never mistaken for a missing branch. Operator controls: the repository variable `PROMOTION_SELF_MERGE` must be `on` for any approval or merge (unset or any other value is a dry run that logs what it would approve; `gh variable set PROMOTION_SELF_MERGE --body on` / `gh variable delete PROMOTION_SELF_MERGE`), a `hold-merge` label on the PR stops one promotion, and a promotion PR you close stays closed on scheduled runs until a dispatch with `refresh-review`. A run that finds an open promotion PR whose recorded base is not the `main` commit its merge-back absorbed closes it with a comment and opens a fresh one (a PR that carries `hold-merge` is not replaced until you remove the label), because the merge-back moves the merge base and GitHub then dismisses an approval on the old PR; a PR closed that way by a bot does not count as a closure by you. The self-merge step reads the variable through the API, so `FRO_BOT_PAT` needs permission to read repository variables, check runs and statuses, submit pull request reviews and merge pull requests. The step is bounded: a 60-minute wait for the required checks (the live required list is read again on every poll, and a change restarts the wait inside the same deadline), 10 more minutes for the approval and the merge, and a 2-minute budget to reconcile a write that was cut off (one read, or the review walk), so at most 72 of the job's 90 minutes (18 are left for the steps before it). Every request carries an abort signal sized to the time left and no sleep runs past the deadline; a cut-off read ends as `TIMEOUT`, and an approval that fails with no answer (a reset, a network error, a 5xx) or is cut off is reconciled by walking the pull request's reviews, a hundred to a page and up to 50 pages, inside one 2-minute budget (one signal for the whole walk; no page is retried): a `fro-bot` approval on the pinned commit goes on to the merge, none ends as `APPROVAL_UNKNOWN` (exit 1) with a warning to inspect or dismiss it, and the summary says the review history was not fully read when a page failed, the budget ran out or the page cap was reached before the approval was found, and only a definitive response below 500 is worded as a refusal; a cut-off merge ends in a summary that says whether the pull request is merged, still open or could not be read. A run is live only if the variable reads `on` when the step starts and again right before the approval and the merge; a run that started as a dry run stays one whatever the variable becomes, and a live run that gets a 404 on the variable (which a token without access sees) fails instead of passing as a dry run. A context that has both a check run (from the required app) and a commit status of the same name passes only when both pass: either failing fails it, either pending keeps the wait going, and an absent one leaves the other to decide alone. Two limits are accepted: a commit status satisfies its context by name, because statuses carry no app, but GitHub's merge still enforces the binding, so the worst case is a refused merge and exit 1; and a push to `main` or a manual dispatch during an active Sunday run can replace the pending weekly run, which the next Sunday recovers. A push can replace a queued `refresh-review` dispatch the same way: if GitHub cancelled yours, dispatch it again once the active run ends.

### Protection drift

The `Protection Drift` workflow (`protection-drift.yaml`) runs on every `branch_protection_rule` event and compares the `main` rule in the event with the declared settings (`common-settings.yaml` for the review fields and `enforce_admins`, `.github/settings.yml` for the required contexts and `strict`). It opens one `protection-drift` issue when the actor is not the settings automation (the Fro Bot App bot, matched by type and numeric id 109017866, never by login; the `fro-bot` user is always reported), when the rule was deleted, or when a declared field is present and different. Further drift while the issue is open adds a comment. The workflow has no concurrency group, because a group keeps only one pending run and would drop the middle events of a burst; two runs that both open an issue are reconciled afterwards (the later issue closes as a duplicate of the oldest), and a settings write that matches closes the open reports it is newer than. An event's time is the `created_at` of the workflow run that handles it, read with `GET /repos/{owner}/{repo}/actions/runs/{GITHUB_RUN_ID}` and `github.token` (`actions: read`): GitHub creates the run when it receives the event, whereas `rule.updated_at` does not advance when the rule is edited and so cannot order events. A `GITHUB_RUN_ID` that is not digits, a run that cannot be read and a `created_at` that is not an ISO time leave the event with no usable time (a run that cannot be read also writes the fixed line `::warning::protection-drift: RUN_UNREADABLE` to stderr). Every report and comment ends with one hidden marker, `event_at=` and the time of its event, and nothing else, next to an empty `updated_at=` marker so that a re-run of a run created before the rename (which runs the older reader) counts the issue as newer than anything and closes nothing: a match closes an issue only if its own time is strictly newer than every marker on it (an empty or unusable marker counts as newer than anything, and a match with no usable time never closes), reads the comments again after closing and reopens the issue if a newer report landed, and a run that comments on an issue reads its state again and reopens it if it was closed in the meantime. An issue opened before the markers existed has none and closes on any match that has a time; a legacy `updated_at=` marker counts as older than any match, so an issue that only carries those closes on the next matching write by the settings automation. The report shows the event time, and the rule's last-updated time too when it differs. A match that leaves an issue open says so in the job summary; the next settings write that is newer than the drift closes it. Every request carries an abort signal of 30 seconds or what is left of a 6-minute budget, and a write does not start in the last 90 seconds, which stay for the reads that check it; a request that is cut off or finds the budget spent exits 1 as `REQUEST_TIMEOUT` with a summary that says the issue state is uncertain, and is not retried. Only a marker written by `github-actions[bot]` (type `Bot`), the identity `github.token` writes as, counts; a marker in a body or comment by anyone else is ignored. Issue reads retry on a 429 or 5xx; writes do not retry, so a failed run names the uncertainty in its job summary and the operator re-runs it. The issue closes itself on a later event from the settings automation in which every declared field is present and matching. A field the event does not report is neither drift nor a match: it is listed in the job summary, and it keeps the issue open, so if a field such as `require_last_push_approval` is never reported the operator closes the issue by hand. The workflow uses only `github.token` (`actions: read`, `contents: read`, `issues: write`), reports and never reverts, and the daily `Update Repo Settings` run stays the restorer.

### Renovate approver

The `Renovate Approve` workflow (`renovate-approve.yaml`) approves open Renovate PRs that carry `automerge`, as the `fro-bot` user, so the native auto-merge that Renovate armed can merge them. It starts when `Main`, `CodeQL`, `Dependency Review` or `Renovate` completes on a `renovate/` branch, on a schedule every 30 minutes at `:11` and `:41` (GitHub drops many slots of a schedule this frequent), and on dispatch. Every start is a full sweep: it never reads the event payload to pick a PR, it lists the open PRs against `main` and judges each one from current state, so a lost or replaced event costs nothing. No trigger runs a PR's workflow definition, and no step checks out or downloads anything from a PR: the PR is read through the API only.

A PR is a candidate when the Fro Bot App (type `Bot`, numeric id 109017866, never the login) is its author, its head is a `renovate/` branch in this repository and it carries `automerge`; anything else is not listed. A candidate is approved only when it has no `hold-merge` label, every commit was authored by the App and committed and signed by GitHub (the author resolves to the App, the top-level committer is `web-flow`, id 19864447, and the signature is verified with reason `valid`; `verified` authenticates the committer, so a person's own signed commit that names the App as author does not qualify), it changes, adds, removes or renames neither `default.json` nor `.github/renovate.json5`, it is up to date with `main` (measured by comparing the head with `main`, not by `mergeable_state`), and every required check of `main` has passed on its head (a skipped run counts as passed; a check run and a commit status of one name must both pass). The live required list is read first and must name every context declared in `.github/settings.yml`; one that is unreadable, empty or short stops the sweep with exit 1. The commits and changed files are read from the compare of `main` against the pinned head SHA, never by PR number, so a branch force-pushed away and back between the list and the approval cannot qualify the wrong commits. A result that cannot be shown complete (more than 250 commits, fewer returned than counted, 300 files, a malformed entry, a list of 50 pages) or a read that fails gives that PR an `error` and no approval; the others are still judged. A PR whose checks are pending or failed waits for the next sweep, and a new head starts over.

The sweep yields to people. Each approval lets auto-merge land a commit on `main`, and `main` requires branches to be up to date, so every approval puts any open pull request behind it and its author has to update the branch and go through review again. While at least one open pull request is not a draft, comes from a branch in this repository, is against `main` and is by a user account (the API `user.type` is not `Bot` and the login is not exactly `fro-bot`, Fro Bot's own service account whose pull requests, Remediate's among them, never count; a pull request by the App or another bot never counts, whatever its login), the sweep approves nothing, **security updates included**, and every candidate that is otherwise ready is reported `yielded`, naming the lowest-numbered pull request it yielded to and no title. A candidate that stops for its own reason (`held`, `behind`, `checks-failed` and the rest) keeps that outcome, so the summary still shows why it is not ready. A fork pull request never pauses the approver: the head repository id must be a number equal to this repository's, so a fork, a deleted fork and a missing or non-numeric id on either side never count, whatever the other fields say, because an outsider controls whether a fork pull request is open. A same-repository pull request whose `user.type`, `draft` flag or base cannot be read, or a `User` one whose login cannot be read, counts as one to yield to; a list that cannot be read to the end is the existing `CANDIDATES_UNREADABLE` stop. The check uses the list the sweep already reads, applies in a dry run too, exits 0 and is not an error; right before an approval the list is read once more, so a pull request that appeared since the first read yields the sweep as well (an approval already given is not withdrawn). To release it, merge the pull request, close it or convert it to draft; no variable or label turns the yield off.

One PR is approved per sweep, lowest number first, pinned to its head with `commit_id`; the others that are ready are reported `deferred`. The latest decisive review of `fro-bot`, across every head, decides: an approval of the current head is `already-approved` and a repeat sweep does nothing; a change request on any head is `changes-requested` (exit 0, no approval), because GitHub keeps it blocking across new commits until that reviewer approves or the review is dismissed; a dismissal, or an approval of an older head, clears nothing for the current head and the PR is judged as if unreviewed; and a comment does not count. Right before the approval a fresh read re-checks the PR (still a candidate, same head), the commits and files of the pinned head against the current `main` (so the commit, config and up-to-date rules apply again), the required list and, in a live sweep, the variable; it can only stop the approval. A review request that GitHub answers with a client error other than a timeout or a rate limit created no review: it is `approval-refused` (exit 1), the slot stays free and the sweep tries the next ready PR. An approval that fails any other way or is cut off (a server error, no response) is reconciled with one read of the reviews: a recorded approval at the head is `approved`, anything else is `approval-unknown` (exit 1) and the sweep sends no other review. A PR without armed auto-merge is approved and reported `approved-not-armed`; merging it stays with the operator. The approver has no merge, auto-merge or dismiss call.

Operator controls: the repository variable `RENOVATE_APPROVE` must be exactly `on` for any approval (unset or any other value is a dry run that reports `would-approve`; `gh variable set RENOVATE_APPROVE --body on` / `gh variable delete RENOVATE_APPROVE`), and the mode is fixed when the sweep step starts. A `hold-merge` label, removing `automerge` and turning the variable off stop an approval that has not been given. They do not undo one that was: a review already on the PR stays until someone dismisses it, and armed auto-merge stays armed. The report is the job summary of the latest run: one row per candidate with the PR number, the short head, an outcome code (`held`, `foreign-commit`, `config-change`, `behind`, `checks-failed`, `checks-pending`, `already-approved`, `deferred`, `yielded`, `head-moved`, `no-longer-qualifies`, `protection-changed`, `switch-off`, `would-approve`, `approved`, `approved-not-armed`, `approval-unknown`, `approval-refused`, `changes-requested`, `error`), the names of the required checks that are missing or failed and whether auto-merge is armed. A rate limit (a 429, or a 403 with the rate-limit headers or message) is never retried and stops the sweep: the PAT is shared, so the cooldown is account-wide. The request that was answered with it ends its PR as `error` with `rate-limited`, every remaining candidate gets the same row unjudged, nothing more is sent, the summary is still written and the run exits 1; a rate limit on the review request itself is `approval-unknown` with no reconcile read, and one on the first reads is the existing `REQUIRED_UNREADABLE` or `CANDIDATES_UNREADABLE` stop. `Retry-After` is not waited on; the next sweep tries again. An `error` row says why with a fixed code: `rate-limited`, `request-timeout`, `budget-exhausted`, `read-failed` or `a list reached the API cap`; stderr names each failing PR with the same code. It carries no PR title, branch name or response text. Each request has a cap of 30 seconds: one that stalls ends only the PR it was for. The sweep has one 10-minute budget for its requests and a further 2 minutes to reconcile a cut-off approval; the job has 30 minutes. `FRO_BOT_PAT` needs to read pull requests, commits, files, check runs, statuses, branch protection and repository variables, and to submit pull request reviews; it is passed to the sweep step alone, as step env, and no App token is minted.

Accepted limits: only the two Renovate config files are excluded, so a labelled PR that changes a workflow or a settings file can be approved (the required checks and the mutation gate still apply); a commit status satisfies its context by name, because statuses carry no app, but GitHub's merge still enforces the binding; and the 30-minute schedule is a cadence, not a bound, because GitHub can delay or drop scheduled runs (a dispatch is the manual recovery).

### The `data` branch lifecycle

`data` persists through promotions. Two rulesets in `.github/settings.yml` target it: one restricts writes to the Fro Bot App, and `data branch: no deletion` blocks deletion for every actor, App included, so the squash merge of a promotion PR does not delete it. `delete_branch_on_merge` stays on for every other branch.

Each `Merge Data Branch` run starts with a merge-back (`packages/registry/src/merge-back-data.ts`), before the privacy gates and the promotion compare. It writes one `fro-bot[bot]`-authored commit onto `data` with parents `[main, data]` and a tree that takes every data-owned path from `data` and every other path from `main`. Data-owned paths are the ones the authority guard covers (`scripts/check-wiki-authority.ts`); a data-owned path that `data` lacks is absent from the result. The promotion PR then shows only the writes made on `data` since the last promotion, and no PR opens when there are none. When `data` already contains `main`, nothing is written. When `data` is missing, the run bootstraps it from `main` first; the bootstrap is the recovery path, not part of the promotion cycle.

- **Unowned changes fail the run.** If `data` changed a path outside the data-owned set (for example `metadata/README.md`) to content that neither the merge base nor `main` holds, the merge-back writes nothing, the run fails, and a `Data merge-back blocked: unowned changes on data` issue lists the paths. Only the App writes `data`, so the path clears when the same content lands on `main` through an ordinary pull request.
- **Owned paths change only through `data`.** The authority guard blocks a revert PR on `main`, so revert a bad promotion with an App-authenticated write to `data`; the next promotion carries it.
- **Deleting `data` on purpose** needs the `data branch: no deletion` ruleset removed from `.github/settings.yml` first (merged to `main` and applied by `Update Repo Settings`). The next writer or merge-data run then bootstraps a fresh branch from `main`.

`metadata/README.md` (this file) and other human documentation remain editable through normal PRs to `main` — the guard targets only `metadata/*.{yaml,yml}`.

## Applying a rename

When a tracked public repository is renamed on GitHub and its old name still redirects, reconcile detects it and reports it. Reconcile never renames a row: the `metadata/repos.yaml` row and the repo's wiki page change together, in one commit, only when an operator dispatches the **Rename Tracked Repo** workflow.

### Detection

A rename is pending when a public row's node ID and owner are unchanged but GitHub reports a different repository name, either in the collaborator access list or when the stored name redirects. Reconcile then:

- opens one issue labelled `reconcile:rename-pending`, titled `[RENAME] Pending repository rename for <node_id>`. The title and body name the node ID and the dispatch command only, never an owner or repository name. Reconcile finds an existing issue by its `<!-- reconcile:subject:node_id=<id> -->` marker, so a second run does not open a duplicate;
- stops dispatching surveys for that row, on every path, until the rename is applied;
- counts it in `renamesPending` (and `renamePendingIssues`, `renamePendingDuplicatesSkipped`, `closedRenamePendingIssues`) in the run summary, counts only.

The issue stays open until the rename is applied. Reconcile closes it on a later run once the row matches GitHub, and it skips that close pass in any run where a probe failed or where owned-channel or contrib enumeration did not complete, since a partial access list cannot show that a rename was applied. `summary.renamed` is always 0: reconcile reports renames, it does not make them. The `reconcile:rename-pending` label is declared in `.github/settings.yml`.

An owner change is a transfer, not a rename. It is never applied and never dispatched, and appears only in the `transferBlocked` count. Transfers are not migrated by this workflow.

### Dispatching the rename

```bash
gh workflow run rename-tracked-repo.yaml -f node_id=<node_id>
```

The workflow reads `GET /repositories/{database_id}` for the row and proceeds only if GitHub returns the same node ID and the same owner, and `private` is `false`. The name GitHub returns becomes the new name; it is never an operator input. It then lands one non-force commit on `fro-bot/.github@data` that:

- renames the row, changing only `name`;
- moves the repo page to its new slug, or edits it in place when the slug does not change (case-only and punctuation-only renames);
- repairs `[[old-slug]]` wikilinks and `related:` entries under `knowledge/wiki/`;
- rebuilds `knowledge/index.md`;
- appends one `manual-edit` entry to `knowledge/log.md` naming only the public old and new names.

The workflow runs only from `main` (a dispatch from any other ref skips the job before the token is minted). The write uses a contents-write App token scoped to this repository. If another writer moves `data` mid-run, the workflow rebuilds from the new head and retries, up to 3 attempts. Run `Merge Data Branch` afterwards (or wait for the weekly run) to promote the change to `main`.

### The `old_name` residue input

If an earlier partial write already renamed the row but the page is still at the old slug, the row holds the new name and the workflow cannot tell the old name from the row alone. Pass it:

```bash
gh workflow run rename-tracked-repo.yaml -f node_id=<node_id> -f old_name=<owner>/<old-name>
```

The workflow then requires that `GET /repos/<owner>/<old-name>` still redirects to the same node, and that the page at the old slug lists exactly that old repository URL in its structured `sources`. If another repository has since taken the old name, the redirect no longer points at this node and the run blocks (`old-name-reused`). That is a dead end for the workflow: move the page by hand on `data` (below).

### Outcomes and blocked states

A run that finds the rename already applied (the row holds the new name and the page at the new slug carries this node's ID, with no other page for the node left behind; with `old_name` passed, a stray page at the old slug that cannot be parsed is also detected, and one with no ID is detected only if its structured `sources` list the old repository URL) exits 0 and prints `{"result":"noop"}`. A blocked run exits non-zero, writes nothing, and prints a fixed reason code:

| Reason | Meaning | Next step |
| --- | --- | --- |
| `both-pages-present` | Pages exist at both the old and the new slug, including when the rename otherwise looks applied. | Compare the two pages on `data`, remove the one that should not survive, then dispatch again. No merge is attempted. |
| `page-ahead-of-row` | A page already sits at the new slug while the row still holds the old name. | Rename the row by hand on `data` (see [Editing metadata files](#editing-metadata-files)), then dispatch again. |
| `slug-collision` | Another row, public or redacted, maps to the old or new slug. | Resolve the colliding row first. |
| `old-page-not-attributed` | The old page carries another node ID, or has none and its structured `sources` do not list the exact old URL. | Fix the page's frontmatter on `data`, then dispatch again. The body is never used as evidence. |
| `target-page-occupied` | The new slug holds a page that is not this repository's. | Resolve the page on `data`, then dispatch again. |
| `unparseable-page`, `invalid-index`, `invalid-wikilinks` | The wiki snapshot would not validate after the move. | Repair the named class of problem on `data` (a broken page, an index entry, or a wikilink such as `[[old#heading]]` that is neither a page slug nor a repairable link), then dispatch again. |
| `old-name-required` | The row holds the new name and no `old_name` was given. | Dispatch with `old_name`. |
| `old-name-mismatch`, `old-name-unverifiable`, `old-name-reused`, `residue-unproven` | `old_name` is for another owner, does not redirect to this node, now belongs to another repository, or the old page does not list its URL in `sources`. | Correct `old_name`, or move the page by hand on `data`. |
| `node-mismatch`, `owner-mismatch`, `repository-private`, `evidence-malformed` | GitHub's record does not prove a public same-owner rename of this node. | Do not retry; check the repository on GitHub. |
| `row-not-found`, `row-not-public`, `row-missing-database-id`, `row-name-unexpected` | The row is absent, private or redacted, lacks a `database_id`, or changed to an unexpected name during the run. | Check `metadata/repos.yaml` on `data`. Private and redacted rows never take part in a rename. |

Operational failures (a Git Data call failing, a truncated tree, a path or overwrite check, exhausted retries) exit non-zero with a code, a phase and an HTTP status, and nothing else.

### Private-name collisions

No private-name collision check runs, in this workflow or at promotion: private rows are stored redacted and the workflow never reads the access list. That is accepted, because a renamed repository is public, so its new name is already public information.

### Staleness window and manual follow-ups

- **Page body:** the move rewrites links and frontmatter, not prose. The body can keep the old name until the next scheduled survey refreshes it, up to one survey cadence interval (14, 21 or 30 days, by discovery channel).
- **In-flight surveys:** a survey that started before the rename lands re-checks the tracked row against `data` just before its wiki commit. It finds the old name gone, skips the commit and records `failure`, so it cannot recreate the old-slug page.
- **`allowlist.yaml`:** it is operator-edited and not rewritten. If a renamed repo is listed in `approved_contrib_repos`, re-list it under its new name on `data`.
- **`reset-survey-status`:** it matches rows by exact `owner/name`. After a rename, pass the new name.
- **Survey and invitation write-backs** match rows by node ID only and never change a row's owner or name. A survey whose target no longer matches its row records `failure`, not `success`.

## Archiving a repository

The **Rename Tracked Repo** workflow also archives and unarchives a tracked public repository, through its `action` input (`apply`, the default and the rename above; `archive`; `unarchive`). Dispatch it from `main` with the repository's node ID, the same identifier the rename uses (it is the `node_id` of the row; for a row that has none, see below):

```bash
gh workflow run rename-tracked-repo.yaml -f action=archive -f node_id=<node_id>
gh workflow run rename-tracked-repo.yaml -f action=unarchive -f node_id=<node_id>
```

Both actions read the repository's GraphQL node record (`node(id:)`: node ID, database ID, owner, name, visibility, archived flag) with the workflow's read-only `GITHUB_TOKEN`, and land one non-force commit on `fro-bot/.github@data` through the same writer, retry and branch checks as the rename. A null or failed lookup refuses the action. The run prints one line with the action, the outcome and the node ID. Archiving works before or after the repository is archived on GitHub.

**`archive`** requires GitHub to show the same node, public, with the `database_id` the row stores (if it stores one). It sets `onboarding_status: archived` and `private: false`, stores `node_id` and `database_id` when the row lacks them, writes `archived: YYYY-MM-DD` (today, UTC) and a one-sentence notice under the page's heading, rebuilds `knowledge/index.md` (the page moves under `## Archived`) and appends one `manual-edit` log entry. A repository with no page gets the row change and the log entry only.

- A `lost-access` row stored redacted (reconcile could not see the repository) gets its owner and name back from GitHub when GitHub shows the node public.
- A row with no `node_id` (a legacy row) is matched by GitHub's owner and name: exactly one such row must exist, and exactly one repo page, at that name's slug, must list the repository's URL in its `sources`. Otherwise the action refuses (`ambiguous-legacy-match`).
- A redacted row that is already archived (reconcile redacted it after the archive) is archived again only when GitHub shows the same node public under the name its page is attributed to; run `archive` again after such a redaction. Until then the page of a redacted row cannot be edited.
- An archived row with its real name is reported as already archived and nothing is written.

**`unarchive`** requires GitHub to show the node public and not archived. It sets `pending`, keeps every other field (the survey history and the eligibility date included, so reconcile surveys the row under its normal throttling), removes the page's date and notice, rebuilds the index and appends a log entry. A row that is not archived is reported and nothing is written. A redacted archived row is refused: archive it again first.

| Reason | Meaning |
| --- | --- |
| `row-not-found` | No row has this node ID, or no row without a node ID matches GitHub's owner and name. |
| `row-not-public` | The row is stored private or redacted and GitHub does not show it public. |
| `repository-private` | GitHub shows the repository not public. |
| `repository-archived` | `unarchive`: GitHub shows the repository archived. |
| `identity-not-confirmed` | GitHub returned nothing, something unusable or another node, the `database_id` differs, or a redacted archived row has no page attributed to the node at GitHub's name. |
| `duplicate-identity` | `archive`: another row shares the node ID or the database ID, or two rows share the node ID. |
| `ambiguous-legacy-match` | The legacy-row match above is not unique. |

A refusal names no repository and writes nothing. Before anything is written, a change check compares the row and the page before and after, field by field: `archive` may change the row's state, its ID fields when they were missing and its redaction, and the page's `archived` key and notice paragraph; `unarchive` may change the state and remove that key and paragraph. Any other difference fails the run.

## Commit conventions

- All programmatic metadata writes must go through `packages/registry/src/commit-metadata.ts` and target the `data` branch. There are two exceptions, both Git Data commits to `data`: `packages/registry/src/rename-tracked-repo.ts` (the operator-dispatched rename, archive and unarchive, which write `metadata/repos.yaml` together with the wiki page change in one atomic commit) and `packages/registry/src/merge-back-data.ts` (which merges `main` into `data` at the start of every merge-data run).
- Reconcile won't drop a public `owner/name` from `metadata/repos.yaml` while its wiki page exists on `data` or can't be read: it keeps the old name (and both rows of a blocked merge), skips that repo's dispatch, and logs a counts-only warning. Downgrades to private/unknown always apply. Other writers rely on the promotion privacy gate. To release a kept rename, repair the old page on `data` via an App-backed write, then rerun reconcile.
- Manual edits to `metadata/*.{yaml,yml}` also target `data` and are promoted via the `Merge Data Branch` workflow — see above.
- Metadata files are initialized in-repo first; automation updates existing files only.

## Learning-proposal capture

A weekly scheduled run (`capture-learnings.yaml`, Sunday 22:30 UTC) examines this repo's merged PRs for those that required multiple rounds of substantive Fro Bot reviews — the richest mistake→correction signal — and opens a GitHub issue proposing a candidate learning for each.

Each proposal is labeled `learning-proposal` and carries an immutable body marker (`<!-- captured-learning:merge_sha=<sha> -->`). The marker is the reset-resilient decision log: the run rebuilds its seen-set each week by querying all `learning-proposal` issues (state: all, including closed), so a data-branch reset cannot wipe the log.

**Privacy:** the harvest digest identifies candidates by merge commit SHA only — no owner, repo name, PR number, or title reaches the agent or the proposal body. The agent authors proposal bodies referencing the source by merge SHA only. Before any issue is created, the body is scanned against the private-repo token set from `metadata/repos.yaml` (fail-closed: a missing or unreadable overlay aborts the open step with no issues posted).

**Human review:** proposals are human-reviewed. There is no auto-merge or auto-promotion path. A human authors the final learning into `docs/solutions/` via `ce:compound` when a proposal is accepted.

**Cadence and cost:** weekly, capped at `MAX_LEARNINGS_PER_RUN` candidates, with a bounded lookback window. The step summary reports counts only (PRs examined, candidates after dedup, learnings opened, blocked on privacy).

## Metrics note

`metrics.yaml` is intentionally deferred. Operational telemetry is routed through the journal issue system. The metrics pipeline belongs to the deferred self-improvement plan.

## Reconcile auto-star

During each reconcile run, Fro Bot stars every collab- and contrib-channel repo it has access to that it has not already starred. Owned repos (`fro-bot/*`) are excluded — Fro Bot owns them and self-starring is pointless.

The star path is:

1. For each collab/contrib candidate, call `activity.checkRepoIsStarredByAuthenticatedUser` (204 = already starred, 404 = not starred).
2. On 404, call `activity.starRepoForAuthenticatedUser`.
3. Any failure increments `starFailures` and the loop continues — one failure never aborts the reconcile run.

This is self-healing: a repo that loses its star (manual unstar) is re-starred on the next reconcile run. Private repos are included — a star on a private repo is visible only to those with access.

**Credential:** stars are a user action and must use the `FRO_BOT_POLL_PAT` (the user PAT), never the App installation token. The App acts as `fro-bot[bot]` and cannot star as the user.

**Telemetry:** counts-only (`starsAdded`, `starsAlreadyPresent`, `starFailures`). Canonical owner/name never appears in any log or telemetry line.

## Reconcile run serialization

Reconcile runs are serialized by the `reconcile-repos.yaml` workflow's concurrency group (`group: reconcile-repos, cancel-in-progress: false`). A manual rerun queues behind the currently-running scheduled job and starts only after it fully completes — well over ten minutes (the staggered survey dispatches alone span the majority of that) — far longer than the GitHub Issues listing API's few-second eventual-consistency lag.

This serialization is what prevents cross-run duplicate rollup issues: because no two reconcile runs can overlap, a rollup created by one run has fully propagated through the API before any subsequent run begins its `selfHealRollups` pass. Manual reruns are therefore safe and do not require paging delays or pacing rules.

The within-run guard (`currentRunRollupOwners`) handles only the in-process race (a rollup POSTed in step 10 not yet visible to step 12's `listForRepo` call). Its activations are now counted as `raceSuppressedRollups` in the run summary so operators can distinguish same-run suppression from pre-existing rollups.

## Survey floor stuck-repo observability

The survey floor selects the oldest-surveyed onboarded repos to guarantee a minimum number of dispatches per run. Survey completion advances `last_survey_at`; the floor then moves to the next-oldest repo. A survey cancelled or killed before its resolve step completes records nothing, so `last_survey_at` never advances and the floor keeps re-selecting that repo every run, silently consuming a floor slot on a repo that cannot make progress.

This cancel-before-resolve window is a known, accepted residual. Rather than tracking dispatch state per repo, the reconcile run derives a `stuckCandidates` count from existing metadata: the number of `onboarded` entries whose `last_survey_at` is `null` or older than the staleness threshold (the longest channel interval plus a grace margin that exceeds the jitter range, so normal cadence never trips it). The count is reported counts-only in the run summary and step summary — no repo identifiers in logs.

A sustained non-zero `stuckCandidates` count across consecutive runs is the signal to implement stateful dispatch tracking (a `last_dispatched_at` field plus a cooldown that excludes recently-dispatched repos from floor selection). Until that signal fires, the lighter observability counter is sufficient.

The staleness threshold is calibrated to the longest channel interval (collab, 30d), so the detector surfaces stuck `owned` (14d) and `contrib` (21d) repos more slowly than their own cadence — acceptable for a counts-only canary, and a channel-aware threshold (`CHANNEL_INTERVAL_DAYS[channel] + grace`) is the refinement if per-channel sensitivity is later needed.
