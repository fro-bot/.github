# `@fro-bot/dispatch`

The dispatchers of the Fro Bot control plane: `cross-repo-dispatch`, which runs an approved multi-repository goal item by item and tracks its receipts, and `dispatch-renovate`, which plans and dispatches Renovate runs. `dispatch-report` is the read-only view of the goal items for the daily trace audit. The package is private (`"private": true`), is never published, and exports `.ts` source with no build step, so Bun, Node strip-only loading, `tsc` and Vitest all load it as written.

It depends on `@fro-bot/core` (the Octokit client factory, the `$GITHUB_OUTPUT` writer, retry, and the goke runner for the three CLI modules), `@fro.bot/wiki-write-core` (the `schemas` subpath, for the registry read), `@octokit/rest` and `yaml`. It depends on no other package in the workspace.

Each CLI keeps a `scripts/<name>.ts` entrypoint of a few lines: `main` from the package's `-cli` module under an entry guard. `cross-repo-dispatch` also runs through [an action](#the-action).

## Modules

`cross-repo-dispatch` is split by responsibility. The imports run one way: `dispatch-model` and `dispatch-policy` are leaves, and nothing imports `dispatch-cli`.

| Subpath | Exports | Notes |
| --- | --- | --- |
| `@fro-bot/dispatch/dispatch-model` | The goal, item, marker and plan types, `CrossRepoDispatchOctokitClient`, the constants (`MARKER_PREFIX`, `RECEIPT_SLA_MS`, `CAS_MAX_RETRIES`, ...), the status sets and the type guards | Imports nothing from the package. |
| `@fro-bot/dispatch/dispatch-policy` | `DispatchPolicy`, `DispatchAuthors`, `TrackPolicy`, `readDispatchPolicy` | What a control plane brings, read from [required settings](#the-policy). Imports nothing from the package. |
| `@fro-bot/dispatch/dispatch-marker` | `hashState`, `extractMarker`, `selectStateMarker`, `computeApprovalFingerprint`, `serializeMarker`, `buildMarkerComment` | The state marker embedded in a coordination issue's comments. The last marker by a state author wins. |
| `@fro-bot/dispatch/dispatch-receipts` | `parseDecomposition`, `extractItemPrompts`, `buildResultMarker`, `parseResult`, `repairJsonStringEscapes`, `resolveReceipts`, `linksDeliveredPullRequest`, `computeCorrelationId`, `mintNonce`, `hashNonce` | Text parsing of the planner checklist and the worker receipt, the three-gate receipt resolver, and the nonce primitives that bind a receipt to its item. |
| `@fro-bot/dispatch/dispatch-plan` | `gateTarget`, `classifyReceiptCapability`, `parseBriefReference`, `parseBriefDomain`, `checkBriefIdentity`, `planDispatch`, `planSnapshot`, `isPromptSafe`, `buildDispatchPrompt` | Pure planners and the prompt safety policy. `gateTarget` takes the eligible owners and blocks an archived row with `blocked-archived`; the target is looked up by name, so a renamed archived repository has no row and is `blocked-ineligible`. |
| `@fro-bot/dispatch/dispatch-run` | `runDispatch`, `runTrack`, `writeResult`, `readLatestMarker`, the input, counts and result types | The executors and the compare-and-swap marker write they share. |
| `@fro-bot/dispatch/dispatch-github` | `dispatchWorkflow`, `getRunConclusion`, `loadBriefFile`, `loadOpenGoalIssues`, `loadOtherOpenGoalMarkers`, `parseTargetTokens`, `createTargetClientResolver`, `buildTargetClients` | Adapters over an injected client. `dispatchWorkflow` sends the dispatch with `return_run_details: true` and returns the `workflow_run_id` of a 200, nothing for a 204; `getRunConclusion` reads one run by its ID. |
| `@fro-bot/dispatch/dispatch-cli` | `runDispatchCli`, `runTrackCli`, `crossRepoDispatchCli`, `main` | The production composition and the goke CLI. The only module here that imports the runner for this CLI. |
| `@fro-bot/dispatch/dispatch-renovate` | `buildDispatchPlan`, `planDispatchRepositories`, `runPlanMode`, `dispatchRenovate`, `runRenovatePlanCli`, `runRenovateDispatchCli` | Renovate plan and dispatch. The plan drops every repository an archived row of `metadata/repos.yaml` identifies (restored from `data` by the workflow), matched by node or database ID and, for a row with neither, by owner and name; an unreadable or invalid registry plans nothing and fails the step. |
| `@fro-bot/dispatch/dispatch-renovate-cli` | `dispatchRenovateCli`, `main` | The goke CLI over the two Renovate modes. |
| `@fro-bot/dispatch/dispatch-report` | `buildDispatchReport`, `serializeReport`, `createReportClient`, `runDispatchReportCli`, `MAX_REPORT_ROWS`, `REPORT_WINDOW_MS` | The goal items as the dispatcher reads them: it lists the open `cross-repo-goal` issues and those updated in the last 24 hours, picks each goal's state with `selectStateMarker` and settles each item with `settleItem` at the step's clock. Rows carry a goal URL, item ID, target, settled status (with `blockedReason` or `needsAttentionReason`), `runId`, `epoch` and `intentAt`, and no receipt summary, nonce, hash, prompt or comment text. A row is kept only when its target reads as a public repository right now (one `GET /repos/{owner}/{repo}` per distinct target; a 404, error or non-public answer drops the row silently, before the cap, with no name, count or log line). A closed goal keeps only the items inside the 24-hour window; at most 40 rows, newest first, with `truncated`; a failed read is a fixed `failed` or `partial` status. |
| `@fro-bot/dispatch/dispatch-report-cli` | `dispatchReportCli`, `main` | The goke CLI over the report: no argument, `readOnly`. |

## CLIs

Each command declares `readOnly`, a static capability: `true` unless the command can mutate GitHub, `data`, an external service, or a tracked path in the checkout. `$GITHUB_OUTPUT` and stdout do not count.

| CLI | Caller and argv | Runtime | `readOnly` | Exit codes and outputs |
| --- | --- | --- | --- | --- |
| `cross-repo-dispatch dispatch` | [The action](#the-action): argv `dispatch`, [settings](#the-policy) | Bun | `false` | The result file `.counts.{refused,dispatched,deferred,blocked,reconciled,skippedUnsafePrompt,casDeferred}`, also printed on stdout; `reconciled` is always 0 (nothing resumes an `intent` item), kept because the job summary reads it. Without `GITHUB_EVENT_PATH` it writes a message to stderr and exits 1. With a registry it cannot use, it exits 1 with no result file ([registry read](#the-coordination-contract)). |
| `cross-repo-dispatch track` | [The action](#the-action): argv `track`, [settings](#the-policy) | Bun | `false` | The result file `.counts.{goalsProcessed,itemsCompleted,itemsFailed,itemsBlocked,itemsStillOpen,goalsClosed,idempotentNoop,casDeferred}`. With a registry it cannot use, it exits 1 with no result file, open goals or none. |
| `dispatch-renovate plan` | `dispatch-renovate.yaml`: argv `plan` | Bun | `true` | `repositories=a,b` on `$GITHUB_OUTPUT`. Throws `GITHUB_OUTPUT is required in plan mode` when the variable is unset. With an unreadable registry it writes `repositories=`, then exits 1 with `dispatch-renovate: registry unreadable; planning no repositories` on stderr. |
| `dispatch-renovate` | `dispatch-renovate.yaml`: no argv, step-if `plan.outputs.repositories != ''` | Bun | `false` | A JSON summary on stdout; `dispatch-renovate: failed <name>: <error>` on stderr for each failed dispatch. |
| `dispatch-report` | `fro-bot.yaml`, the `Read the goal dispatches` step of `fro-bot-trace-audit`: no argv, token `github.token`, [settings](#the-policy) | Bun | `true` | One `rows=<json>` line (at most 16 KiB) on `$GITHUB_OUTPUT` and `dispatch-report: <status>, <n> rows` on stdout. A missing token or repository, or a failed read, is a `failed` report and exit 0; a missing or empty policy setting writes no output and exits 1 (the step continues on error); any argv is a usage error that reads nothing. |

`cross-repo-dispatch` declares one optional `mode` positional. A missing or unknown mode keeps the message `cross-repo-dispatch: expected argv[2] to be "dispatch" or "track"` on stderr and exits 1. Extra positionals, `--help` and unknown flags are usage errors.

`dispatch-renovate` accepts `plan` or no argument. Any other argv, `--help` and `pln` included, is a usage error: exit 1, usage on stderr, nothing planned or dispatched.

A thrown error prints its message and exits 1; no stack trace reaches stderr.

## The action

[`.github/actions/program-steps`](../../.github/actions/program-steps/action.yaml) runs `cross-repo-dispatch dispatch` or `track` against the workspace of the job that calls it. This repository calls it by local path; another repository calls it as `fro-bot/.github/.github/actions/program-steps@<commit SHA>`. It installs the Bun version its own `package.json` pins and this package's production dependencies in its own tree, then starts `scripts/cross-repo-dispatch.ts` in the caller's workspace with its own `bunfig.toml`, `--no-env-file` and `--no-install`, so the workspace's Bun configuration and `.env` files do not reach the run.

The caller checks out its repository and mints its tokens. A `dispatch` run reads the caller's `issues` event.

| Input | Reaches the dispatcher as |
| --- | --- |
| `mode` | The `dispatch` or `track` argument. |
| `control-plane-token` | `GITHUB_TOKEN` |
| `target-tokens` | `CROSS_REPO_DISPATCH_TARGET_TOKENS`, a JSON object of owner to token. It must hold a token for every eligible owner. |
| `eligible-owners`, `approver`, `state-authors`, `receipt-authors`, `target-workflow`, `target-ref`, `repository-list-path` | The [policy](#the-policy) setting of the same name. An empty one stops the run before any request. |
| `approve-label` | `CROSS_REPO_DISPATCH_APPROVE_LABEL`, `dispatch-approved` when empty. |
| `result-path` | `CROSS_REPO_DISPATCH_RESULT_PATH`, no result file when empty. |

## The policy

No owner, login or target workflow is fixed in the package. `cross-repo-dispatch dispatch`, `cross-repo-dispatch track` and `dispatch-report` each read all seven settings with `readDispatchPolicy` before they create a client. A missing or empty one exits 1 with `cross-repo-dispatch: <NAME> is required` and no request. No setting has a default. Lists are comma-separated.

| Setting                                    | Meaning                                                 |
| ------------------------------------------ | ------------------------------------------------------- |
| `CROSS_REPO_DISPATCH_ELIGIBLE_OWNERS`      | List. Owners whose repositories may be targets.         |
| `CROSS_REPO_DISPATCH_APPROVER`             | The one login whose approval label starts a dispatch.   |
| `CROSS_REPO_DISPATCH_STATE_AUTHORS`        | List. Logins whose state markers and checklists count.  |
| `CROSS_REPO_DISPATCH_RECEIPT_AUTHORS`      | List. Logins whose completion receipts count.           |
| `CROSS_REPO_DISPATCH_TARGET_WORKFLOW`      | The workflow file dispatched in a target.               |
| `CROSS_REPO_DISPATCH_TARGET_REF`           | The ref it is dispatched on.                            |
| `CROSS_REPO_DISPATCH_REPOSITORY_LIST_PATH` | The repository list, relative to the working directory. |

The token that writes state comments (`GITHUB_TOKEN`) must belong to a login in `CROSS_REPO_DISPATCH_STATE_AUTHORS`.

Owners and logins in the settings are matched exactly, including case, against the repository list and GitHub's login. Before a login is removed from the state authors, its open goals must be finished or closed: a marker by a login that is no longer listed is not read, and its in-flight work no longer holds its targets.

For `dispatch` and `track`, `CROSS_REPO_DISPATCH_TARGET_TOKENS` must hold a token for every eligible owner, and a blank value is no token. Otherwise the run exits 1 with `cross-repo-dispatch: CROSS_REPO_DISPATCH_TARGET_TOKENS has no token for <owner>` and no request.

The gate reads the `has_fro_bot_workflow` flag of a repository list row; for a control plane that sets another target workflow, the flag means "has the workflow this control plane dispatches".

The two workflows of this repository pass them as literals (`cross-repo-dispatch.yaml` as inputs of [the action](#the-action), `fro-bot.yaml` as environment), and `scripts/cross-repo-dispatch-workflow.test.ts` checks that they agree with each other and with the rollout tracker's `TRACKER_POLICY`.

## The coordination contract

- **Approval is scripted twice.** The workflow gates on the label and the sender, and `runDispatch` checks both again before any request. A label that is not the approval label is left alone: the run makes no request and counts `refused`. The approval label from anyone but the policy's approver is removed, and the run counts `refused`.
- **A withdrawn approval does not dispatch.** A run can wait behind others, so `runDispatch` then reads the issue's events, every page of 100. It goes on only when the newest `labeled` or `unlabeled` event for the approval label (by `created_at`, and of two at the same time the later in the response) is a `labeled` event by the policy's approver. Otherwise the run removes no label, writes no comment and sends nothing to a target; it counts `refused`, says so on stderr and exits 0. A failed read fails the run, and so does a history of 1,000 events or more. In this repository, the `reopen` job removes the approval label from a reopened goal unless the label was added or removed after the newest reopen.
- **A refusal says why.** A part the gate refuses is `blocked` with `refusalReason` in the marker: `blocked-ineligible` (no row in the repository list, an owner that is not eligible, or not public), `blocked-not-onboarded`, `blocked-archived` or `no-target-token`. It is optional on a marker item, so a marker written before it existed still loads, and any other value is rejected. A brief that cannot vouch for a target records `gateReason` instead.
- **No registry, no write.** Both executors read the repository list (here `metadata/repos.yaml`: the checkout's copy, with the `data` branch overlaid when it exists) before their first marker write. A file that cannot be read, or does not parse and validate, throws `cross-repo-dispatch: metadata/repos.yaml is <unreadable|invalid>; nothing was written`: no comment, label change, dispatch or close, no result file, exit 1, and no file content in the message. It is never read as an empty registry, which would block every dispatched item and close its goal. After a failed `dispatch` run the approval label is still on the issue: once the registry is fixed on `data`, re-run the job (it fetches the latest overlay) or remove and reapply `dispatch-approved`. A re-run checks out the original event's commit, so a repair made only on `main`, where no `data` overlay supplies the file, takes removing and reapplying the label. A registry that validates is taken as it is: a target with no row is gated, and that includes a file with zero rows. A `dispatch` run that stops at a gate (another label, another approver or a withdrawn approval), or whose issue has no marker and no usable checklist, does not read the registry.
- **Single writer.** Every marker write is a compare-and-swap against the hash the caller read, retried `CAS_MAX_RETRIES` times and then deferred, never overwritten. The executors re-read and re-compare the approval fingerprint before each item.
- **Receipts are the completion oracle.** A receipt resolves an item only if its author is a receipt author, its correlation id maps to an item, and `hashNonce` of its nonce equals the item's stored hash. The earliest authentic receipt wins. The statuses are `success` and `noop` (the item is `completed`; a `success` counts only when its `pr` is a pull request URL on the item's own target, `https://github.com/<owner>/<repo>/pull/<n>`, checked by `linksDeliveredPullRequest`, so a `success` with no `pr`, a malformed one or one on another repository never completes the item: `itemOutcomeForReceipt(receipt, target)`, the one mapping `runTrack` and `settleItem` share, resolves it to terminal `failed` (no reason is recorded for a `failed` item), the receipt is consumed like any terminal receipt (this applies to an otherwise parseable receipt: a non-string `pr` still fails validation and takes the `unparseable-receipt` path), and recovery, for a standalone dispatch goal, is a fresh goal (a failed rollout part is not eligible for `revise`); a commit URL is not accepted; the dispatch prompt tells the worker to read the pull request back from the remote before posting `success`, to post `failed` when the change was not delivered, and to name only repositories it saw `PUBLIC` in that run), `failed` (`failed`), and `declined` and `countered`, which end the attempt as terminal `blocked` with `blockedReason` set to the status: the item is not completed and never ages into `needs-attention/no-receipt`. A later receipt for a resolved item is ignored, so a `success` after a `declined` changes nothing. `blockedReason` is optional on a marker item, so a marker written before it existed still loads, and any other value is rejected. The read of a recorded run annotates an item that is already `needs-attention` and never changes its state.
- **The run is the one GitHub returned, recorded once.** `runDispatch` sends `return_run_details: true` as a top-level field beside the prompt-only `inputs`. GitHub answers 200 with `workflow_run_id`, which the confirm write records as `runId` (a positive safe integer; anything else, and a 204, record none). The dispatcher never lists runs to find one: a listing cannot tell this dispatch's run from a manual one. `intentAt` (ms) is stamped on the intent write and stays on the item through confirm and every later state, so a reader can tell an item written by this version from a legacy one; both fields are optional, and a marker without them loads and settles as before.
- **An `intent` item stays `intent`.** A dispatch that was refused, or whose confirm write failed, is left at `intent` at any age. Nothing resumes it, looks its run up or flips it by time; `track` and `settleItem` never move it, whatever receipt (malformed or authentic) matches its correlation ID, so the same-target guard keeps holding the target until the operator acts.
- **The no-receipt diagnostic reads the recorded run.** For an item that just became `needs-attention/no-receipt`, `track` reads `runId` through `getRunConclusion`: a completed run is `run-observed-no-receipt`; an unfinished run, a failed read or no recorded run is `dispatch-accepted-no-receipt`. The run of a target that the gate refuses, or whose owner has no token, is not read.
- **A domain item is checked against its brief, not against the preflight.** A checklist line of a domain program ends in `Brief: program-domains.json@<40 lowercase hex commit>#<domain key>`. Any occurrence of `program-domains.json` in an item's prompt makes it a domain item, and the prompt must then carry exactly one reference of exactly that form: the file name starts the prompt or follows whitespace, the key matches `[a-z0-9][a-z0-9-]*`, and the key ends the prompt or is followed by whitespace or by a full stop and then whitespace. A second mention of any form, a half-written reference or a key followed by a path (`#safe/../../other`) blocks the item (`brief-reference-invalid`). `runDispatch` then reads that file at that commit from the goal's repository (`loadBriefFile`, the control-plane client, public contents) and requires the item's target name to resolve to exactly one registry row, ignoring case, whose `node_id` equals the brief's node ID for that repository, with no other row carrying that node ID. The identity is read from the brief at the pinned commit and not carried in the line, so the approval's `target:promptHash` pairs bind the commit and the commit binds the identity.
  - **Blocked for good**, with `gateReason` in the marker (a closed vocabulary, optional on a marker item, never a worker answer): `brief-reference-invalid`, `brief-content-invalid` (the file at that commit is no usable brief for the domain), `brief-identity-mismatch` (a target the domain does not list, a row with another or no node ID, or a live repository with another node ID), `brief-identity-ambiguous` (a name or node ID on two rows) and `target-not-public` (the live repository is private or internal). A block found on a later run is written to the marker too.
  - **The live repository.** After the brief identity check passes, and before any intent is written, `runDispatch` reads the repository the name points at now (`loadLiveRepository`: one `repos.get` through the target owner's client) and requires its node ID to equal the brief's and its `visibility` to be `public` (the API's `visibility` field, not `private`; a `public` visibility that contradicts `private: true` counts as unknown). A name reused by another repository before the registry refreshed is blocked for good as `brief-identity-mismatch`; a matching repository that is now `private` or `internal` is blocked for good as `target-not-public`, since a visibility change does not change the node ID. A missing or unrecognized visibility is held, like a failed read. Token scoping is unchanged: the per-owner token still reaches every repository of its owner.
  - **Held, not blocked, and not retried by itself.** A brief that cannot be read, a live repository that cannot be read, or a run with no way to do either leaves the item `pending` with `hold: brief-read-failed` in the marker: nothing is dispatched for it and no `gateReason` is written. Nothing re-dispatches it. Scheduled and manual runs only `track`, so the `dispatch` run exits 1 with `brief read failed; remove and reapply dispatch-approved to retry` on stderr, counts the item in `held` (every item the gate held this run, including one the planner defers because another open goal has the same target in flight; it is counted in `deferred` too) and writes the instruction in the job summary, and `track` reports every such item the same way (`itemsHeld`, the same message on stderr and in its summary) without changing its exit code. The operator removes and reapplies `dispatch-approved`; the new `labeled` event runs `dispatch` again, and the run that dispatches or blocks the item clears the mark. The goal stays open meanwhile.
  - A prompt with no `program-domains.json` is dispatched as before, with no brief read. The check runs once, in `runDispatch`, before the first dispatch; `runTrack` does not repeat it, because it would re-block an item whose receipt is already pending.
- **One client per owner.** `fro-bot` and `marcusrbrown` are separate App installations, so every target-repo call (dispatch, run read) goes through the client built from that owner's token in `CROSS_REPO_DISPATCH_TARGET_TOKENS`. A target owner with no token is blocked, not dispatched with another owner's token.
- **15 s per request.** Every `cross-repo-dispatch` client is built with the core factory and a 15 s timeout.

## Component diagram

```mermaid
C4Component
  title Components of @fro-bot/dispatch

  Container_Boundary(dispatch, "@fro-bot/dispatch") {
    Component(model, "dispatch-model", "TypeScript", "Types, constants, type guards")
    Component(policy, "dispatch-policy", "TypeScript", "Settings a control plane passes")
    Component(marker, "dispatch-marker", "TypeScript", "State marker: hash, parse, serialize")
    Component(receipts, "dispatch-receipts", "TypeScript", "Checklist and receipt parsing, nonce binding")
    Component(plan, "dispatch-plan", "TypeScript", "Gate, dispatch plan, snapshot plan, prompt")
    Component(run, "dispatch-run", "TypeScript", "runDispatch, runTrack, CAS marker writes")
    Component(github, "dispatch-github", "TypeScript", "Run and goal-issue lookups, owner clients")
    Component(cli, "dispatch-cli", "TypeScript", "goke CLI: dispatch and track")
    Component(renovate, "dispatch-renovate", "TypeScript", "Renovate plan and dispatch")
    Component(renovatecli, "dispatch-renovate-cli", "TypeScript", "goke CLI: plan and dispatch")
    Component(report, "dispatch-report", "TypeScript", "Read-only goal item report for the trace audit")
    Component(reportcli, "dispatch-report-cli", "TypeScript", "goke CLI: the report")
  }

  System_Ext(entrypoints, "scripts/<name>.ts", "Six-line entrypoints run by workflows")
  System_Ext(core, "@fro-bot/core", "cli, github, retry")
  System_Ext(wwc, "@fro.bot/wiki-write-core", "schemas")
  System_Ext(gh, "GitHub", "Issues, comments, workflow runs, dispatches")

  Rel(entrypoints, cli, "main")
  Rel(entrypoints, renovatecli, "main")
  Rel(entrypoints, reportcli, "main")
  Rel(marker, model, "imports")
  Rel(run, policy, "imports")
  Rel(github, policy, "imports")
  Rel(cli, policy, "imports")
  Rel(report, policy, "imports")
  Rel(receipts, model, "imports")
  Rel(plan, marker, "imports")
  Rel(plan, model, "imports")
  Rel(plan, receipts, "imports")
  Rel(run, marker, "imports")
  Rel(run, model, "imports")
  Rel(run, plan, "imports")
  Rel(run, receipts, "imports")
  Rel(github, model, "imports")
  Rel(github, run, "imports")
  Rel(cli, model, "imports")
  Rel(cli, github, "imports")
  Rel(cli, receipts, "imports")
  Rel(cli, run, "imports")
  Rel(renovatecli, renovate, "runs")
  Rel(reportcli, report, "runs")
  Rel(report, marker, "imports")
  Rel(report, model, "imports")
  Rel(report, receipts, "imports")
  Rel(run, core, "runs on")
  Rel(github, core, "runs on")
  Rel(cli, core, "runs on")
  Rel(cli, wwc, "reads schemas from")
  Rel(renovate, core, "runs on")
  Rel(renovate, wwc, "reads schemas from")
  Rel(renovatecli, core, "runs on")
  Rel(run, gh, "writes marker comments and closes goals")
  Rel(github, gh, "looks up runs and goal issues")
  Rel(renovate, gh, "lists repos, dispatches Renovate")

  UpdateRelStyle(entrypoints, cli, $offsetX="-60", $offsetY="-20")
  UpdateRelStyle(entrypoints, renovatecli, $offsetX="-30", $offsetY="10")
  UpdateRelStyle(marker, model, $offsetX="0", $offsetY="-10")
  UpdateRelStyle(run, policy, $offsetX="-60", $offsetY="-20")
  UpdateRelStyle(github, policy, $offsetX="30", $offsetY="20")
  UpdateRelStyle(cli, policy, $offsetX="60", $offsetY="0")
  UpdateRelStyle(report, policy, $offsetX="90", $offsetY="30")
  UpdateRelStyle(receipts, model, $offsetX="30", $offsetY="20")
  UpdateRelStyle(plan, marker, $offsetX="60", $offsetY="0")
  UpdateRelStyle(plan, model, $offsetX="90", $offsetY="30")
  UpdateRelStyle(plan, receipts, $offsetX="-60", $offsetY="-20")
  UpdateRelStyle(run, marker, $offsetX="-30", $offsetY="10")
  UpdateRelStyle(run, model, $offsetX="0", $offsetY="-10")
  UpdateRelStyle(run, plan, $offsetX="30", $offsetY="20")
  UpdateRelStyle(run, receipts, $offsetX="60", $offsetY="0")
  UpdateRelStyle(github, model, $offsetX="90", $offsetY="30")
  UpdateRelStyle(github, run, $offsetX="-60", $offsetY="-20")
  UpdateRelStyle(cli, model, $offsetX="-30", $offsetY="10")
  UpdateRelStyle(cli, github, $offsetX="0", $offsetY="-10")
  UpdateRelStyle(cli, receipts, $offsetX="30", $offsetY="20")
  UpdateRelStyle(cli, run, $offsetX="60", $offsetY="0")
  UpdateRelStyle(renovatecli, renovate, $offsetX="90", $offsetY="30")
  UpdateRelStyle(run, core, $offsetX="-60", $offsetY="-20")
  UpdateRelStyle(github, core, $offsetX="-30", $offsetY="10")
  UpdateRelStyle(cli, core, $offsetX="0", $offsetY="-10")
  UpdateRelStyle(cli, wwc, $offsetX="30", $offsetY="20")
  UpdateRelStyle(renovate, core, $offsetX="60", $offsetY="0")
  UpdateRelStyle(renovate, wwc, $offsetX="90", $offsetY="30")
  UpdateRelStyle(renovatecli, core, $offsetX="-60", $offsetY="-20")
  UpdateRelStyle(run, gh, $offsetX="-30", $offsetY="10")
  UpdateRelStyle(github, gh, $offsetX="0", $offsetY="-10")
  UpdateRelStyle(renovate, gh, $offsetX="30", $offsetY="20")
```

## Verification

- `packages/dispatch/src/cross-repo-dispatch.test.ts` pins the pure modules and the executors against injected clients.
- `packages/dispatch/src/dispatch-policy.test.ts` pins the settings and that each is required. `packages/dispatch/fixtures/fro-bot-policy.ts` holds the values the other tests pass.
- `packages/dispatch/src/dispatch-cli.test.ts`, `dispatch-renovate-cli.test.ts` and `dispatch-report-cli.test.ts` pin the three CLI configs and their argv rules. `dispatch-report.test.ts` pins the report against injected clients: a newer invalid marker falls back to the older valid one (`selectStateMarker`), a receipt with a numeric `pr` leaves the item unsettled (`settleItem`), the closed-goal window and the cap.
- `scripts/program-steps-action.test.ts` pins the action's inputs and `run:` text. `scripts/program-steps-foreign-caller.test.ts` runs that text with the real Bun in another repository's workspace.
- `scripts/dispatch-flows.test.ts` runs the real `scripts/<name>.ts` shims in a child process against a fake GitHub API: the result-file keys the workflow reads, the per-owner token on each lookup, the mode errors, the Renovate usage errors and the `dispatch-report` output.

## Adding a module

1. Add `src/<name>.ts` and its subpath to `exports` in `package.json`. Use erasable TypeScript syntax only: Node strip-only loads the file, and Test Scripts Load fails on `enum`, `namespace` and parameter properties.
2. Add `src/<name>.test.ts` and import the module by relative path.
3. Keep the import direction: `dispatch-model` imports nothing from the package, and nothing imports `dispatch-cli`. A new `cross-repo-dispatch` module goes in the seam that owns its responsibility; keep every module under 2,000 lines.
4. List the module in `stryker.config.json` `mutate` (and its test in `testFiles`), or in `mutation-guards.json` `not-mutated` with a reason. `packages/ci-checks/src/mutation-guards-config.test.ts` fails an unlisted module. A `mutate` entry also joins exactly one list under `shards` in `mutation-guards.json`; the same test fails an entry in no list or in two.
5. Update the diagram above and the package graph in the root `README.md`.
6. A new CLI gets a `*-cli.ts` module (the only kind that may import `@fro-bot/core/cli`), a `scripts/<name>.ts` entrypoint, and a case in `scripts/dispatch-flows.test.ts`.
