---
title: "feat: Share the program steps with bfra-me/.github and close goals on a verified result"
type: feat
status: active
date: 2027-01-02
origin: docs/brainstorms/2027-01-02-shared-program-steps-requirements.md
deepened: 2027-01-02
---

# feat: Share the program steps with bfra-me/.github and close goals on a verified result

**Target repos:** Units 1 to 7 change `fro-bot/.github`. Unit 8 changes `bfra-me/.github`; its paths are relative to that repository.

## Overview

The dispatcher's owner-specific values become settings that the caller passes, and its modes ship as a composite action. `fro-bot/.github` runs the action from its own checkout and `bfra-me/.github` pins it to a commit. A goal then closes on a verified result: after a part's pull request merges, a read-only agent job judges the repository against the text that was approved for the part, and a separate job records the verdict.

---

## Problem Frame

The dispatch and tracking code names its owners, approver, comment authors and target workflow as constants (see origin: `docs/brainstorms/2027-01-02-shared-program-steps-requirements.md`). `bfra-me/.github` cannot run it, and has no way to bring its repositories up to a written standard.

Tracking also stops at delivery. A `success` receipt needs only a pull request link, the link is not stored, and the goal closes as soon as every part is completed, failed or blocked. Nothing looks at the repository after the merge.

---

## Requirements Trace

This plan covers the first delivery step of the origin document, R1 to R15.

**Shared program steps**

- R1. One implementation of the dispatch and tracking steps. `bfra-me/.github` pins it to a full commit SHA. `fro-bot/.github` runs it from its own checkout, so its pin is the commit it runs.
- R2. Each control plane mints its own tokens and passes them in: one for its goal issues and one per target owner, each limited to named permissions and repositories. `fro-bot/.github` keeps its four owner-wide target tokens, which `scripts/app-token-scope-guard.test.ts` lists with their reason; narrowing them is not part of this work.
- R3. Every owner-specific value is a required setting with no default.
- R4. A control plane acts only on repositories in its own list.
- R5. An unreadable or invalid repository list stops the steps before any write.
- R6. Goals and programs in `fro-bot/.github` behave as before, except where R8 and R13 to R15 change it.
- R7. An update of the pin in `bfra-me/.github` never merges automatically.
- R8. The task text states the hard boundaries: no push to the default branch, no force-push, no merge, no approval.

**The `bfra-me` control plane**

- R9. `bfra-me/.github` holds its own repository list and standards brief in the present formats.
- R10. One goal issue per run: one standard, the repositories that have a Fro Bot workflow, one approval label.
- R11. Work across more than one repository starts only from an approved goal. The code gate for a single-repository change to workflows, permissions or agent instructions is deferred (see Scope Boundaries).
- R12. The daily report of `bfra-me/.github` lists each goal that waits for approval and each goal's result.

**Delivered, then verified (both control planes)**

- R13. After a part's pull request merges, or a part is answered "not needed", the standard is checked on the default branch, and the part is recorded as met, not met or could not check.
- R14. A receipt marks a part as delivered. A goal closes only when every part is met, declined, or waived by the operator with a reason.
- R15. A part that is not met or could not be checked is listed on the goal and in the report, and the operator can send it again or waive it.

Origin acceptance examples in scope: AE1 (part outside the list is refused with a reason), AE2 (missing setting fails before any write), AE3 (invalid list row fails tracking), AE5 and AE6 (unmet standard after a merge or a "not needed" answer), AE12 (waiver).

---

## Scope Boundaries

- No tracker issue, Project or program proposal in `bfra-me`.
- No new npm package. The action runs the existing TypeScript from its own tree.
- No change to how `fro-bot/.github` writes a goal's checklist, plans a program, or reads a delivery receipt.
- No release automation. The operator pushes the version tag by hand.
- No wiki, surveys or `data` branch for `bfra-me/.github`.
- The three `bfra-me` repositories without a Fro Bot workflow stay with that repository's daily run.

### Deferred to Separate Tasks

- Finding routes, graded instruction changes, grants, check scripts and per-goal metrics (origin R16 to R24): later plans.
- The code gate for a single-repository change to workflows, permissions, secrets or agent instructions (second half of origin R11): with the grants plan, which defines the kinds of change that count as sensitive. Until then nothing on GitHub enforces an approval in `bfra-me`: six of its seven repositories require none (see Open Questions for `bfra-me/.github`).
- Whether the `bfra-me` repositories require an approval on pull requests: an operator decision recorded in the origin document.
- The rollout tracker's own display of delivered and verified parts: with the next program. No program is configured today.
- A command that judges a part again after the operator fixed it by hand: later, if waiving or sending again proves awkward.
- Linking what waits in `bfra-me` from the daily report of `fro-bot/.github`: an operator decision recorded in the origin document.
- Paging the list of open goals past 100: when a control plane comes near that number.

---

## Context & Research

### Relevant Code and Patterns

- `packages/dispatch/src/dispatch-model.ts`: the fixed values (`FROBOT_COMMENT_AUTHORS`, `ELIGIBLE_OWNERS`, `TARGET_WORKFLOW_ID`, `TARGET_WORKFLOW_REF`, `REQUIRED_APPROVER`), the item statuses and `isDispatchItem`, which rejects unknown enum values and accepts unknown extra fields.
- `packages/dispatch/src/dispatch-run.ts`: `runDispatch`, `runTrack` and the compare-and-swap on the state comment. `runTrack` closes a goal only in a pass that changes the marker.
- `packages/dispatch/src/dispatch-receipts.ts`: the three receipt gates and the mapping of answers to statuses.
- `packages/dispatch/src/dispatch-plan.ts`: `gateTarget`, the checklist line parser and `buildDispatchPrompt`.
- `packages/dispatch/src/dispatch-marker.ts`: the state comment is one HTML comment with no visible text.
- `packages/status-truth/src/rollout-tracker-goals.ts` and `rollout-tracker-snapshot.ts`: import dispatch functions and constants, write the checklist line for programs, and read `completed` items. A program that asks for one standard quotes it in the line and says that no other standard is part of the ask.
- `.github/workflows/cross-repo-dispatch.yaml`: jobs `dispatch`, `reopen` and `track`, with one control-plane mint and one mint per target owner. The `track` job runs only on the schedule and on manual dispatch, and the `reopen` job removes the approval label with the job token. The concurrency group `cross-repo-dispatch` is declared at workflow level without `queue: max`, so a waiting run is replaced by a newer one.
- `packages/status-truth/src/program-domains.ts` and `program-trackers.ts`: the brief parser and the single-line quoting rule. `packages/dispatch` cannot import them where they are. `parseBriefDomain` in `dispatch-plan.ts` is the gate's own small reader of a domain's repository IDs.
- `.github/workflows/fro-bot.yaml`, jobs `fro-bot-trace-audit` and `fro-bot-trace-audit-publish`: an agent job with a read-only token hands a file to a job that validates and publishes it. The judge follows this split.
- `.github/workflows/main.yaml`, job `check-mutation-guards`: a job that runs after failed legs, downloads artifacts by pattern and fails closed per result.
- `.github/workflows/capture-learnings.yaml`: an input, agent and publish chain in one workflow.
- `packages/wiki-ops/src/wiki-handoff-core.ts`: the checks on a handed-over file (regular file, no link, size).
- The `fro-bot/agent` action applies `output-mode` only to scheduled and manually started runs. In a run started by an issue or a comment it answers the event. It restores and saves its session store unless `skip-cache` is set.
- `packages/test-kit/src/workflow-step.ts`, `fake-github.ts` and `spawn-entrypoint.ts`: how composite actions, workflow steps and the real entry points are tested.
- `scripts/app-token-scope-guard.test.ts`, `scripts/agent-isolation-callers.test.ts`, `scripts/cross-repo-dispatch-workflow.test.ts`, `scripts/dispatch-flows.test.ts`: guards and flow tests that every change here must keep passing.
- `packages/AGENTS.md`: `status-truth` may import `dispatch`, never the reverse; `scripts/` holds thin shims; gate entry points use `import.meta.main`.

### Institutional Learnings

- `docs/solutions/best-practices/per-owner-installation-tokens-2026-07-06.md`: one control-plane token and one target token per owner installation. A missing target token must fail the run, not re-mark an in-flight part.
- `docs/solutions/best-practices/repo-wide-app-token-scope-contract-2026-10-10.md`: a workflow's `permissions:` does not limit an App token, and an empty repository list with an owner set means every repository of the installation.
- `docs/solutions/best-practices/agent-drafts-trusted-publish-split-2026-10-10.md`: no App token in a job that runs an agent; the App and the agent post under different logins.
- `docs/solutions/best-practices/worker-authored-hash-bound-receipts-2026-07-06.md` and `docs/solutions/workflow-issues/autonomous-rollout-tracker-workflow-2026-06-17.md`: earliest authentic receipt wins, older markers still parse, and a marker advances only after publication succeeds.
- `docs/solutions/best-practices/write-a-brief-standard-as-a-property-the-recipient-controls-2026-11-28.md`: a standard must be a property the target repository controls.
- `docs/solutions/workflow-issues/a-scheduled-fix-run-can-pass-and-discard-its-fix-2027-01-01.md`: a green agent run is not delivery evidence.
- `docs/solutions/best-practices/verify-in-the-ci-topology-not-just-locally-2026-07-11.md`: tests that scan workflow files must hold in a nested worktree.
- In `bfra-me/.github`, `docs/solutions/best-practices/contract-testing-actions-that-run-in-foreign-repos-2026-08-19.md`: test an action through its real entry point in a workspace shaped like the consumer's.

### External References

- Renovate 45.61.0, `github-actions` manager: a SHA pin with a component-prefixed tag comment needs `overrideDatasource: "github-tags"` and regex versioning to find the next version ([extractor](https://github.com/renovatebot/renovate/blob/45.61.0/lib/modules/manager/github-actions/extract.ts), [discussion](https://github.com/renovatebot/renovate/discussions/45418)). A later `packageRules` entry overrides `automerge`; `addLabels` from a preset cannot be removed ([packageRules](https://docs.renovatebot.com/configuration-options/#packagerules)).
- GitHub Actions: `required: true` on an action input is not enforced, and the `secrets` context is unavailable in a composite action ([metadata syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/metadata-syntax)).
- `actions/create-github-app-token` v3.5.0: `owner` with no `repositories` covers the whole installation; `permission-*` narrows the token ([README](https://github.com/actions/create-github-app-token/blob/v3.5.0/README.md)).
- Grading by outcome: a deterministic check where possible, a model judge with an "unknown" answer otherwise, and the graded content treated as untrusted ([Anthropic](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents), [OpenAI](https://openai.com/safety-alignment/misalignment-reports/trying-to-prompt-inject-the-grader-in-filenames/)).
- GitHub secure use of actions: full-SHA pins, inputs passed to shell through `env`, least-privilege tokens ([secure-use reference](https://docs.github.com/en/actions/reference/security/secure-use)).

---

## Prior-Art Survey

```json
{
  "schema_version": 2,
  "verdict": "extend",
  "scope": "fro-bot/.github worktree docs/shared-program-steps-requirements: packages/, scripts/, .github/workflows/, .github/actions/, docs/{plans,brainstorms,solutions,ideation}/",
  "freshness": {
    "vcs_reference": "4c678463d5072b234d6a7ca9c9acab77f2e72906",
    "scope_baseline": "git tree: packages/dispatch=c8ef84f3ed2dab2ff1e42541d2360e60947c5f38; packages/status-truth=6d9bdd8d7687772af4d72164ed0807d2322c6a7c; .github=39a1acc5653bc673e02481601a8bfdf8a30b5aaa"
  },
  "budget": {"max_search_passes": 6, "max_candidate_inspections": 24, "exhausted": false},
  "candidates": [
    {"path_or_symbol": "packages/dispatch/src/dispatch-run.ts (runDispatch, runTrack, casWriteMarker)", "description": "Concerns 1 and 2. Gates on the labeled event's sender, dispatches goal items, writes the state marker on the goal issue, settles items from receipts and the 24h SLA, and closes the goal once every item is completed, failed or blocked. No default-branch read and no waiver.", "disposition": "extend"},
    {"path_or_symbol": "packages/dispatch/src/dispatch-model.ts (ELIGIBLE_OWNERS, REQUIRED_APPROVER, FROBOT_COMMENT_AUTHORS, TARGET_WORKFLOW_ID, TARGET_WORKFLOW_REF, ItemStatus)", "description": "Concerns 1 and 2. Owners, approver, comment authors, target workflow and ref are constants. ItemStatus has no met, not-met, could-not-check or waived value.", "disposition": "extend"},
    {"path_or_symbol": "packages/dispatch/src/dispatch-cli.ts (crossRepoDispatchCli, CROSS_REPO_DISPATCH_TARGET_TOKENS, loadRegistryFromDisk)", "description": "Concern 1. Takes the control-plane token and an owner-to-token map from env, so the caller already mints credentials. Reads metadata/repos.yaml from the working directory and throws when it is unreadable or invalid.", "disposition": "extend"},
    {"path_or_symbol": "packages/dispatch/src/dispatch-receipts.ts (resolveReceipts, itemOutcomeForReceipt, linksDeliveredPullRequest, settleItem)", "description": "Concerns 1 and 2. Authenticates receipts by author, correlation id and nonce hash. success with a target PR link, or noop, becomes completed. The link is checked by URL shape only, not merge state.", "disposition": "extend"},
    {"path_or_symbol": "packages/dispatch/src/dispatch-plan.ts (gateTarget, parseBriefReference, buildDispatchPrompt); dispatch-github.ts (loadBriefFile, loadLiveRepository, dispatchWorkflow)", "description": "Concern 1. Registry gate, brief pinned as program-domains.json@<sha>#<domain>, live node ID and visibility check, and workflow dispatch that returns the run ID.", "disposition": "extend"},
    {"path_or_symbol": ".github/workflows/cross-repo-dispatch.yaml (dispatch, reopen, track)", "description": "Concern 1. Label and schedule triggers, one control-plane mint plus one mint per target owner, then bun scripts/cross-repo-dispatch.ts. Both owners, the approver login and two App secret pairs are literal.", "disposition": "extend"},
    {"path_or_symbol": "packages/status-truth/src/rollout-tracker-{snapshot,goals,attention}.ts", "description": "Concerns 1 and 2. Preflight that builds goals and part issues, derives PartState per repo from timelines and dispatch markers, and finds a merged PR referencing a part issue (mergedPart0, mergedPullIn). That merge read opens the parity batch; it checks no standard.", "disposition": "extend"},
    {"path_or_symbol": "packages/status-truth/src/program-trackers.ts, program-domains.ts; program-trackers.json", "description": "Concern 1. Fail-closed parsers for programs (issue, project, operator, repos) and domains (repos, brief), with registry cross-checks. operator is already per-program config. programs is currently [].", "disposition": "extend"},
    {"path_or_symbol": "program-domains.json (brief.security, automation, developerExperience, exceptions)", "description": "Concern 2. The written standards, as prose entries per domain with named exceptions. A program can select one by exact text.", "disposition": "reuse"},
    {"path_or_symbol": ".github/workflows/fro-bot.yaml, Observe prompt, DOMAIN GAPS", "description": "Concern 2. The agent reads each domain repo's default branch against the brief. Report-only, reports only gaps shared by two or more repos, and records nothing per part.", "disposition": "insufficient", "insufficiency_reason": "Agent judgement in a daily report, with no per-part record and no effect on goal closure."},
    {"path_or_symbol": ".github/workflows/{gateway-rollout-tracker,rollout-tracker-mention,program-approved}.yaml", "description": "Concern 1. Schedule, comment and label entry points for trackers and proposals.", "disposition": "insufficient", "insufficiency_reason": "Local workflows tied to this repo's secrets, paths, agent workflow and approver; not callable by another owner."},
    {"path_or_symbol": ".github/workflows/fro-bot.yaml (workflow_call)", "description": "Concern 1. Reusable agent workflow.", "disposition": "insufficient", "insufficiency_reason": "It runs the agent, not the program steps, and its many uses: ./.github/actions/* steps depend on this repo's files being in the workspace."},
    {"path_or_symbol": ".github/actions/setup", "description": "Concern 1. Composite action that installs mise, Bun and dependencies.", "disposition": "insufficient", "insufficiency_reason": "bun install and bun-version-file: package.json act on the caller's workspace."},
    {"path_or_symbol": "packages/dispatch/src/dispatch-renovate.ts (dispatchRenovate)", "description": "Concern 1. Starts renovate.yaml runs in eligible repos, skipping any with a run already active.", "disposition": "insufficient", "insufficiency_reason": "No goal issue, receipt or recorded answer; DEFAULT_OWNER is fro-bot."},
    {"path_or_symbol": ".github/workflows/delegate-attention.yaml", "description": "Concern 1. Label-triggered, approver-checked dispatch of one local run.", "disposition": "insufficient", "insufficiency_reason": "Guarded to github.repository == 'fro-bot/.github' and starts no target-repo run."}
  ],
  "excluded_scopes": [
    {"scope": "bfra-me/.github", "reason": "Outside the surveyed repository. It is the consumer; its conventions were read separately."},
    {"scope": "fro-bot/agent", "reason": "Outside the surveyed repository; it supplies the agent action, not the program steps."},
    {"scope": "GitHub platform behavior for cross-owner actions and App token scopes", "reason": "A repository survey cannot verify it; a trial run and the documentation cover it."}
  ]
}
```

---

## Key Technical Decisions

- **One required policy, passed by the caller.** The command-line entry reads eligible owners, approver, state authors, receipt authors, target workflow, target ref and repository list path from required settings, and fails before any request when one is missing or empty. The pure functions take what they need as an argument, and none has a default. The rollout tracker is code for `fro-bot/.github` only, so `packages/status-truth` defines that repository's values once. Every other caller gets them from its workflow.
- **Two author lists.** State markers and checklists count from the state authors; receipts count from the receipt authors. `fro-bot/.github` passes both logins in both lists, so nothing changes there. `bfra-me/.github` passes its App for state and the `fro-bot` user for receipts, so a comment that an agent posts there is never read as goal state. That guards against a stray comment, not against the account: `fro-bot` is an admin of `bfra-me/.github` and could edit the App's comments (see Open Questions).
- **A composite action, used locally here and by SHA in `bfra-me`.** The action installs its own dependencies from its own frozen lockfile with install scripts off, and runs the entry point with its own Bun configuration and no environment file, with the caller's workspace as working directory. GitHub does not enforce required inputs, so the entry point's check of its settings is the one check. A trial run on GitHub showed this works from a foreign checkout. The two control planes can run different versions. That is intended, and the `bfra-me` pin moves only through a reviewed update.
- **Goals in `bfra-me` are seeded by code.** When the approver adds the goal label to an issue the approver wrote, a `goal` mode turns the issue, which names a domain, one standard and the repositories, into the checklist comment. A new or edited issue alone starts nothing, so only an account that can label can start a run. No agent writes the checklist, and the line format is the one the parser already reads. Every repository the operator names becomes a part, also one the gate will refuse, so a refused repository keeps the goal open and does not vanish from it. `fro-bot/.github` keeps its two existing ways.
- **The part of the brief parser that reads standards and exceptions moves into `packages/dispatch`.** The seeder and the judge list both need it, and the import direction forbids `dispatch` to reach it in `packages/status-truth`, which then imports it. The repository parsing and the registry checks stay where they are, and the gate's small reader of repository IDs in `dispatch` stays as it is.
- **Delivered keeps the `completed` status; verification lives in optional fields.** Older readers reject unknown enum values and accept extra fields, so no status value is added. The delivered pull request, the verification record and a waiver reference are new optional fields on the item. A delivered part with no verification record is unverified. No goal is open in either control plane, so nothing is migrated. An older reader ignores the new fields and would close a delivered goal, which is why the pin must not move back while a goal is open.
- **A target hold still ends at the delivery receipt.** A second goal may send work to a repository whose first delivery is not yet merged, as today. Holding the repository until a person merges would let one unmerged pull request block every later goal.
- **The judge is a read-only agent job in the control plane's own workflow.** Tracking lists the parts to judge with the default-branch commit to judge at. A job with a read-only token checks the target out at that commit and runs the agent, which writes a verdict file. A third job, which runs no agent, validates the file and records the result. Sending the judge task to the target's Fro Bot was rejected: that run has write access and is told to open a pull request.
- **Judging happens in the tracking run, which the schedule or the operator starts.** That is when tracking runs today. The agent action applies its working-directory mode only to those two events, and a merge in another repository raises no event in the control plane, so the scheduled pass is what notices it in any case.
- **One run at a time, from tracking to recording.** The workflow-level concurrency group already lets one run proceed. It gains `queue: max`, so a waiting run is kept when another arrives, and no job declares the group again. A verdict therefore always meets the state its own run wrote.
- **The judge checks a text that code resolves and the approval covers.** For a part with a pinned brief, that is every standard of the brief that the approved line quotes word for word, plus the repository's exceptions, read at the pinned commit. A line that quotes none asks for the whole brief, and the judge gets every standard of the domain. For a part without a brief, it is the approved task text. A text that cannot be resolved gives could not check. A seeded line and a one-standard line of a program both quote their standard, so no new field has to say which standard was asked for.
- **Code checks a verdict's form and its request, not its evidence.** A verdict counts when it parses, gives one of the three answers and belongs to a request its run wrote. The judge's paths and quotes stay in the artifact and the run log for the operator to read. A check that each quote occurs in the repository was dropped: it catches only an invented quote, cannot work for a standard that requires something to be absent, and would make the recording job read the target repository. A missing or malformed verdict is recorded as could not check.
- **A verdict is bound to its request by the run, not by its content.** The recording job takes the goal, part, send count, attempt and commit from the tracking job's list and the artifact's name. What the verdict file says about its own identity is ignored.
- **Two counters per part.** The send count advances with each `resend`. The judging attempt advances each time tracking lists the part, and starts again after a `resend`. A part with no met or not met result after the last judging attempt is recorded as could not check, whether the judge failed or the recording did.
- **Tracking reads the state of a delivered pull request.** This reverses "No PR-merge tracking, no cross-repo PR polling" in `docs/brainstorms/2026-07-04-cross-repo-dispatch-tracking-push-model-requirements.md`. The read is one request per delivered part per pass, made with the job token because every target is public, and only decides when to judge.
- **Closing.** A goal closes when every part is met, declined or waived. A counter-offer, a failure, a refused part and a missing answer keep it open. Closing is tried on every pass, including one that changes nothing.
- **Operator commands are comments.** The approver writes `waive <owner/repo>: <reason>` or `resend <owner/repo>` on the goal. They are read in the tracking pass, and no run starts on a comment. Both apply only to an open part, and a waiver is final. Each command is handled once: the marker keeps the IDs of handled comments. The reason stays in the comment, because free text can break a marker kept in an HTML comment.
- **Version tags `program-steps-vX.Y.Z`, pushed by the operator.** `bfra-me/.github` pins the tagged commit with the tag as comment. Two Renovate rules there make the tag family visible and keep the update from merging by itself.

---

## Open Questions

### Resolved During Planning

- One identity setting or two (origin): two, as decided above.
- Where the `bfra-me` repository list lives (origin): `metadata/repos.yaml` on `main`, in the full present schema, with the survey fields set to null.
- How the task text and the program skill reach the agent in `bfra-me` (origin): code builds every prompt, so no skill has to load there.
- Goals that are open when the closing rule ships (origin): no goal is open in either control plane, and Unit 5 confirms that before it lands. Nothing is migrated.
- How a standard that only a model can judge is checked (origin): the operator chose an agent judge for every standard in this step.
- How the action keeps the caller's Bun configuration out (origin): it passes its own configuration file and disables the environment file and auto-install.
- A counter-offer and closing: it keeps the goal open until the operator waives the part or sends it again.
- Where a target hold ends: at the delivery receipt, as today.
- Which token reads a delivered pull request: the job token, because every target is public.
- Whether the judge sends traces: yes, so its cost shows in the daily figures. Its job joins `trace-classes.json`.
- Whether a command comment starts a run: no. Commands wait for the next tracking pass, and the operator can start one by hand.
- Whether code checks a verdict's evidence: no. It checks the verdict's form and its request, and the evidence stays in the run log.

### Deferred to Implementation

- Field names for the new item fields, and the layout of the readable status.
- How many parts one pass may send to the judge, and how many judging attempts a part gets before it is recorded as could not check. Start with six parts and three attempts.
- Which of its existing agent secrets and variables the judge step in `bfra-me/.github` needs, and whether its agent configuration can do without any server that holds a credential.
- Whether the organization policy of `bfra-me` allows actions from `fro-bot/.github`. The repository policy does; the first manual run shows the rest.
- The exact Renovate rules, after a dry run against tags of both families.
- Which standard the first goal carries. The operator names it when opening the goal.
- Whether the job token of a `bfra-me` run can read a pull request in another `bfra-me` repository. A throwaway run before the first goal shows it (Unit 8). The fallback is `pull-requests: read` on the per-owner track token for the four repositories.
- How the agent action renders the judge prompt. The trial run in Unit 6 reads the rendered prompt and its delivery mode from the run's log artifact.
- Whether a `labeled` event fires for a label that is set when the issue is created. If it does not, the operator adds the goal label after creating the issue.

### Open for the Operator

- The agent's account can edit the App's state comments in `bfra-me/.github`, because `fro-bot` is an admin there. Should a state comment whose last editor is not a state author be rejected? That is worth building only together with the next point.
- Nothing on GitHub makes the operator's merge the approval in `bfra-me/.github`, which requires no approving review. Should it require the operator's review on its workflows, repository list, standards and Renovate configuration before Unit 8 lands? Renovate's automatic merges there would then need an approval.

---

## High-Level Technical Design

> *This illustrates the intended approach and is directional guidance for review, not implementation specification. The implementing agent should treat it as context, not code to reproduce.*

The life of one part:

```mermaid
stateDiagram-v2
    [*] --> Pending
    Pending --> Sent: approval label
    Pending --> Open: refused by the gate
    Sent --> Delivered: pull request link or not needed
    Sent --> Declined: declined
    Sent --> Open: failed, countered or no answer
    Delivered --> Judged: merged, or not needed
    Delivered --> Open: closed without a merge
    Judged --> Met
    Judged --> Open: not met or could not check
    Open --> Pending: resend
    Open --> Waived: waive
    Met --> [*]
    Declined --> [*]
    Waived --> [*]
```

One scheduled or manually started pass:

```mermaid
sequenceDiagram
    participant T as Track job (code, tokens)
    participant J as Judge job (agent, read-only)
    participant R as Record job (code, tokens)
    participant G as Goal issue
    T->>G: read state, receipts and commands
    T->>T: read the pull request state of each delivered part
    T->>T: resolve the text to check for each part
    T->>G: write verification requests (part, send count, attempt, commit)
    T-->>J: task list, no secret in it
    J->>J: check the target out at the commit and judge the text
    J-->>R: verdict file as an artifact named by goal, part, send count and attempt
    R->>R: take identity from the task list and validate the verdict's form
    R->>G: record the result, update the status, close when every part qualifies
```

Tokens by job:

| Job | Token | Permissions | Reach |
|---|---|---|---|
| goal, dispatch, track, record | control plane | `issues: write` | the control-plane repository |
| dispatch | target, per owner | `actions: write` | `bfra-me`: the four repositories that have a Fro Bot workflow. `fro-bot/.github`: owner-wide, unchanged |
| track | target, per owner | `actions: read` | as above, unchanged |
| track | job token | `contents: read` | public reads: pull request state and the brief |
| reopen | job token | `issues: write` | removes the approval label in the control-plane repository |
| verify | job token | `contents: read` | public checkouts only |

The gate refuses a part for one of the three listed `bfra-me` repositories that have no Fro Bot workflow, so no token has to reach them.

The four target tokens of `fro-bot/.github` stay owner-wide. The approval label and the repository list bound what they can start, and the token scope guard lists each with that reason.

---

## Implementation Units

The units are listed in delivery order. Unit 9 comes before Units 4 and 5.

```mermaid
flowchart TB
    U1[Unit 1: caller policy] --> U2[Unit 2: action and workflow switch]
    U2 --> U3[Unit 3: task text boundaries]
    U2 --> U9[Unit 9: standards parser moves to dispatch]
    U9 --> U4[Unit 4: goal seeding]
    U4 --> U5[Unit 5: delivery evidence, judge list, goals stay open]
    U5 --> U6[Unit 6: judge job and verdict recording]
    U6 --> U7[Unit 7: operator commands and readable status]
    U3 --> U8[Unit 8: bfra-me adoption]
    U7 --> U8
```

Units 4, 5 and 6 all change `dispatch-cli.ts`, `dispatch-plan.ts` and the action file, so they land one after another.

- [x] **Unit 1: The caller passes the policy**

**Goal:** No owner, approver, author or target workflow is fixed in the cross-repository dispatch modules. `fro-bot/.github` passes today's values and behaves as before.

**Requirements:** R3, R4, R6; AE1, AE2

**Dependencies:** None. It builds on `fro-bot/.github#4670`, which is merged: the repository list loader throws on an unreadable or invalid file.

**Files:**
- Create: `packages/dispatch/src/dispatch-policy.ts`
- Modify: `packages/dispatch/src/dispatch-model.ts`, `dispatch-plan.ts`, `dispatch-run.ts`, `dispatch-marker.ts`, `dispatch-receipts.ts`, `dispatch-report.ts`, `dispatch-report-cli.ts`, `dispatch-cli.ts`, `packages/dispatch/package.json` (export)
- Modify: `packages/status-truth/src/rollout-tracker-goals.ts`, `packages/status-truth/src/rollout-tracker-snapshot.ts`
- Modify: `.github/workflows/cross-repo-dispatch.yaml` and the dispatch-report step of `.github/workflows/fro-bot.yaml` (both pass the settings), `packages/dispatch/README.md`, `README.md` (package graph and module count), `llms.txt`, `mutation-guards.json`
- Test: `packages/dispatch/src/dispatch-policy.test.ts`, `dispatch-cli.test.ts`, `dispatch-cli-env.test.ts`, `cross-repo-dispatch.test.ts`, `dispatch-brief.test.ts`, `dispatch-records-run.test.ts`, `dispatch-receipts.test.ts`, `dispatch-report.test.ts`, `dispatch-report-cli.test.ts`, `packages/status-truth/src/rollout-tracker-goals.test.ts`, `scripts/dispatch-flows.test.ts`, `scripts/cross-repo-dispatch-workflow.test.ts`, `scripts/delegate-attention-workflow.test.ts`, `scripts/octokit-entrypoints.test.ts`

**Approach:**
- The policy holds eligible owners, approver, state authors, receipt authors, target workflow, target ref and repository list path. Each command-line entry builds it from required settings and throws on a missing or empty one before it creates a client.
- `gateTarget`, the marker and checklist readers, the receipt resolver, the report builder and the two executors take the policy or the part they need. No function falls back to a built-in value.
- The rollout tracker defines the `fro-bot/.github` policy once in `packages/status-truth` and passes it. Its duplicate author list and its `fro-bot` actor literal read from it.
- A part that the gate refuses records a reason code in a new optional field. The existing `gateReason` field rejects unknown values, so it is not reused.
- `dispatch-renovate` keeps its default owner. It is a separate feature and out of this plan.

**Patterns to follow:** the injected loaders and clients of `runDispatch` and `runTrack`; the environment parsing and its tests in `dispatch-cli-env.test.ts`.

**Test scenarios:**
- Happy path: with the `fro-bot/.github` policy, every existing dispatch, track, report and tracker test gives the same result.
- Happy path: with owners `bfra-me`, a listed `bfra-me` repository is dispatched.
- Covers AE1. Edge case: with owners `bfra-me`, a part for `fro-bot/agent` is refused, nothing is dispatched to it, and the item carries the reason code.
- Edge case: a marker or checklist written by a login that is only a receipt author is ignored; a receipt written by a login that is only a state author is ignored.
- Covers AE2. Error path: each setting in turn missing or empty makes each entry point exit non-zero with no request made.
- Integration: the real entry point, run against the fake GitHub with a `bfra-me`-shaped policy and list, dispatches only listed repositories.

**Verification:** `dispatch-model.ts`, `dispatch-plan.ts`, `dispatch-run.ts`, `dispatch-marker.ts`, `dispatch-receipts.ts` and `dispatch-report.ts` hold no owner or login literal; the tracker tests pass with the policy passed in.

- [x] **Unit 2: The action, and this repository's workflow uses it**

**Goal:** The dispatcher's modes run as a composite action from any caller's workspace. `cross-repo-dispatch.yaml` runs them through the action, one run at a time, with no waiting run dropped.

**Requirements:** R1, R2, R5, R6; AE3

**Dependencies:** Unit 1

**Files:**
- Create: `.github/actions/program-steps/action.yaml`
- Modify: `scripts/cross-repo-dispatch.ts` (entry guard), `.github/workflows/cross-repo-dispatch.yaml`
- Modify: `.github/workflows/AGENTS.md`, `README.md` (repository map), `packages/dispatch/README.md`
- Test: `scripts/program-steps-action.test.ts`, `scripts/program-steps-foreign-caller.test.ts`, `scripts/cross-repo-dispatch-workflow.test.ts`, `scripts/dispatch-flows.test.ts`, `scripts/data-sync-callers.test.ts`

**Approach:**
- Inputs: the mode, the control-plane token, the target tokens, every policy setting, the approval label and the result path. GitHub does not enforce a required input, so an empty one reaches the entry point as an empty setting, and the check from Unit 1 stops the run. The action keeps no second list of required inputs.
- The action finds its repository root from its own path, installs the Bun version pinned there, and installs dependencies with a frozen lockfile, production only, install scripts off, limited to the dispatch package.
- It runs the entry point from the caller's workspace with its own Bun configuration file, no environment file and no auto-install. Tokens and every other input reach a step through `env` only, and no token appears in an output.
- The entry guard becomes `import.meta.main`, so a path with escaped characters cannot make the script do nothing.
- The `dispatch` and `track` jobs keep their checkout, data overlay, mints and step ids, and call the action by local path.
- The `reopen` job stays as it is. Removing the approval label, on a reopened goal or for a refused approver, is the one write that happens without the repository list, because it is the safe direction.
- The workflow-level concurrency group gains `queue: max`, as `fro-bot.yaml` has, so a waiting run is not replaced by a newer one. No job declares the group again.
- The foreign-caller test follows the `bfra-me` learning: a temporary workspace with its own `package.json`, a `bunfig.toml` that preloads a marker, a `.env` with a marker, and its own repository list.

**Patterns to follow:** `scripts/sync-data-action.test.ts` and `scripts/resolve-public-repo-action.test.ts` for action tests; `scripts/dispatch-flows.test.ts` for spawning the real entry point; the concurrency block of the `fro-bot` job in `.github/workflows/fro-bot.yaml`.

**Test scenarios:**
- Happy path: the action's run steps build a command with the action's configuration file, no environment file and no auto-install, and start it in the caller's workspace.
- Error path: each required input empty makes the run exit non-zero with a message that names the setting, before any request.
- Error path: a Bun version other than the pinned one fails before the install.
- Error path: no `run:` text of the action contains an expression; every input arrives through `env`.
- Integration: in the foreign workspace, the dispatcher reads that workspace's repository list, and neither the `.env` marker nor the preload marker reaches it.
- Integration: the entry point runs from a directory whose name contains a space.
- Covers AE3. Error path: through the action, a repository list with one row that lacks a field makes tracking exit non-zero, and no goal is closed and no part changes state.
- Unchanged: the result file keeps every count key that the workflow summary reads; every checkout keeps `persist-credentials: false`; the step ids `dispatch` and `track` are unchanged.
- Workflow: the concurrency group is declared once, at workflow level, with `queue: max` and cancellation off.

**Verification:** a run on a throwaway branch, whose workspace is a checkout of `bfra-me/.github` and which uses the action by remote reference at that branch's commit, passes; the branch is deleted afterwards.

- [x] **Unit 3: The task text states the hard boundaries**

**Goal:** Every dispatched part tells the agent what it must never do.

**Requirements:** R8

**Dependencies:** Unit 2

**Files:**
- Modify: `packages/dispatch/src/dispatch-plan.ts` (`buildDispatchPrompt`)
- Test: `packages/dispatch/src/cross-repo-dispatch.test.ts`

**Approach:** The machine-contract block gains four rules: no push to the default branch, no force-push, no merge, no approval of a pull request.

**Test scenarios:**
- Happy path: the built prompt contains each of the four rules.
- Unchanged: the receipt examples, the nonce and the public-only rule are as before.

**Verification:** the prompt tests pass.

- [ ] **Unit 9: The standards parser moves into the dispatch package**

**Goal:** Code in `packages/dispatch` can read a brief's standards and exceptions. The tracker reads them through the same code.

**Requirements:** R9, R13 (enables Units 4 and 5)

**Dependencies:** Unit 2

**Files:**
- Create: `packages/dispatch/src/dispatch-brief.ts` (standards, exceptions and the match of one standard by its exact text)
- Modify: `packages/status-truth/src/program-domains.ts` and `program-trackers.ts` (import the moved parts and the single-line quoting rule from `dispatch`; keep the repository parsing, the domain parsing and the registry checks), `packages/dispatch/package.json`, both package READMEs, `README.md` (package graph), `llms.txt`
- Modify: `stryker.config.json` and `mutation-guards.json` (the moved code keeps its mutation testing, with its test files and a shard), `scripts/package-layout.test.ts` if it lists the modules
- Test: `packages/dispatch/src/dispatch-brief.test.ts` (existing file; the parser's tests move into it), `packages/status-truth/src/program-domains.test.ts`, `packages/status-truth/src/program-trackers.test.ts`

**Approach:**
- `parseStandards`, `parseExceptions`, `parseBrief`, `resolveStandard` and the quoting rule move. `parseProgramDomains`, `parseRepos` and the registry cross-checks stay in `status-truth` and call the moved parts.
- The exceptions parser takes the domain's repository names as a plain list, and `resolveStandard` takes the brief, so neither needs a tracker type.
- `parseBriefDomain` in `dispatch-plan.ts` stays as it is. It reads a domain's repository IDs for the gate and fails with one fixed message, which the gate relies on.
- No behavior changes. This unit is a move with its tests.

**Execution note:** Move the tests first and keep them passing at every step.

**Patterns to follow:** the package edge rule in `packages/AGENTS.md`; the import rules for mutated modules in the same file.

**Test scenarios:**
- Happy path: the moved parser gives the same result for the committed `program-domains.json` as before the move.
- Error path: every rejection the moved parts had before (a malformed standard, an exception for a repository outside the domain, a brief with no standard) still rejects with the same message.
- Integration: the tracker's domain checks pass through the new import.

**Verification:** `status-truth` has no second copy of the moved parts; the mutation configuration test accepts the new location.

- [ ] **Unit 4: Code seeds a goal**

**Goal:** A goal issue that names a domain, one standard and the repositories gets its checklist from code.

**Requirements:** R9, R10; origin flow F1; AE1

**Dependencies:** Unit 9

**Files:**
- Create: `packages/dispatch/src/dispatch-goal.ts`
- Modify: `packages/dispatch/src/dispatch-plan.ts`, `dispatch-run.ts` (a refusal withdraws an earlier checklist), `dispatch-github.ts` (default-branch head read), `dispatch-cli.ts` (mode `goal`), `packages/dispatch/package.json`, `.github/actions/program-steps/action.yaml`, `packages/dispatch/README.md`, `README.md`, `llms.txt`, `mutation-guards.json`
- Test: `packages/dispatch/src/dispatch-goal.test.ts`, `cross-repo-dispatch.test.ts`, `scripts/dispatch-flows.test.ts`, `scripts/program-steps-action.test.ts`

**Approach:**
- The mode runs when the goal label is added. The issue's author and the account that added the label must both be the approver; otherwise it writes nothing. Creating an issue with the label counts, and so does removing the label and adding it again after an edit.
- It reads the caller's brief at the default-branch head and pins that commit. The standard must match exactly one entry of the named domain.
- Every repository the operator names gets a checklist line, in the `- [ ] owner/repo: prompt` form the parser reads. The seeder's comment also says which lines the gate will refuse and why. A refused part stays a part: dispatch refuses it, and it keeps the goal open until it is waived.
- The task text of each line carries the standard word for word and says to answer "not needed" when it is already met.
- Adding the label again before approval seeds again, and the latest checklist wins as today. A refusal posted after an earlier checklist withdraws it: the checklist reader in `dispatch-run.ts` treats the refusal comment as a rejected checklist, so an approval dispatches nothing until a later seed succeeds. After a state marker exists, the mode posts one note that the scope is fixed and changes nothing.
- The mode never dispatches and never touches a label. It needs no target token: the check that every eligible owner has one applies to `dispatch` and `track` only, and the action's `target-tokens` input becomes optional.
- A code-seeded checklist and an agent-written one go through the same parser, approval fingerprint and dispatch flow. One contract test covers both.

**Patterns to follow:** the brief loading and identity checks in `dispatch-github.ts` and `dispatch-plan.ts`; the once-only comment marker the tracker uses for revisions in `rollout-tracker-goals.ts`.

**Test scenarios:**
- Happy path: a body with a domain, a standard and two repositories gives one checklist with two lines pinned to the brief commit, and the parser reads both back.
- Happy path: with no repositories named, every repository of the domain gets a line.
- Edge case: the goal label removed and added again before approval gives a new checklist, and dispatch uses the new one.
- Edge case: the goal label added again after approval gives one note, once, and no new checklist.
- Edge case: more repositories than a goal may hold gives a refusal and no checklist.
- Covers AE1. Edge case: a goal that names one listed repository and one outside the list gets two lines; after approval only the listed one is dispatched, the other shows its reason, and the goal stays open.
- Edge case: a goal whose every repository is refused never closes by itself.
- Error path: an unknown domain, a standard that is not in the brief, or one that matches two entries gives a comment with the reason and no checklist.
- Error path: a valid seed, then an edit that the seeder refuses, then the approval label: nothing is dispatched and no state marker is written.
- Error path: the approver's issue labelled by another account, and another author's issue labelled by the approver, both get no comment.
- Error path: an unreadable brief fails the run with no write.
- Integration: a seeded checklist and an agent-written checklist for the same goal give the same items and the same approval fingerprint.

**Verification:** the flow test runs seeding and dispatch end to end against the fake GitHub.

- [ ] **Unit 5: Delivery evidence, the list of parts to judge, and goals that stay open**

**Goal:** Tracking knows which delivered parts are ready to be judged, at which commit and against which text. A delivered goal no longer closes before its parts are judged.

**Requirements:** R13, R14, R6; origin flow F2

**Dependencies:** Unit 9. It lands after Unit 4, which changes the same files.

**Files:**
- Modify: `packages/dispatch/src/dispatch-model.ts`, `dispatch-receipts.ts`, `dispatch-run.ts`, `dispatch-plan.ts`, `dispatch-github.ts`, `dispatch-cli.ts`
- Modify: `.github/actions/program-steps/action.yaml` (the task list as an output), `.github/workflows/AGENTS.md`, `README.md` (the text that says a goal closes when every item is terminal), `packages/dispatch/README.md`
- Test: `packages/dispatch/src/cross-repo-dispatch.test.ts`, `dispatch-receipts.test.ts`, `packages/status-truth/src/rollout-tracker-goals.test.ts`, `scripts/dispatch-flows.test.ts`, `scripts/cross-repo-dispatch-workflow.test.ts`, `scripts/program-steps-action.test.ts`

**Approach:**
- The item stores how it was delivered, taken from the authentic receipt: the pull request of a `success` receipt, or "not needed" for a `noop` receipt. A delivered item with neither, which only a goal from before this change could have, is recorded as could not check.
- On each pass, for a delivered part: a merged pull request, or a "not needed" answer, makes tracking read the default-branch head and resolve what the judge checks. For a part with a pinned brief, that is every standard of the brief that the approved line quotes word for word, plus the repository's exceptions, read at the pinned commit; a line that quotes none gets every standard of the domain. For a part without a brief it is the approved task text. The approved line is found in the checklist by the item's prompt hash.
- Tracking stores a verification request with the part's send count, its judging attempt and the commit, and adds the part to the task list. A part whose text cannot be resolved is recorded as could not check.
- The pull request state is read with the job token, since every target is public. The target tokens do not change. An open pull request changes nothing. One closed without a merge marks the part as not delivered, with a reason code. A failed read records its reason code once, so the status can show it, and changes nothing else. The next read that succeeds removes the code.
- A part whose repository no longer passes the gate gets no new request and a reason code.
- Every listing of a part is one judging attempt. A part that has no met or not met result is listed again on the next pass while attempts remain. After the last attempt it stays could not check, whether the judge failed or the recording did.
- A delivered part with no verification record is unverified, never met. Before this unit lands, confirm that no goal is open in `fro-bot/.github`, or close it.
- Closing moves here: a goal closes only when every part is met or declined. The check runs on every pass, including one that changes nothing, and "Goal complete" is posted once.
- A target hold still ends at the delivery receipt. An unmerged pull request does not block another goal for the same repository.
- The task list holds no secret, so it can be a job output. The new item fields are optional, and no value is added to an existing enum.

**Execution note:** Add characterization tests for the item parser and `runTrack` closing before changing either.

**Patterns to follow:** the intent-then-confirm writes of `runDispatch`; the optional `receiptContract` field as precedent for a field that older markers lack; the tracker's once-only comment marker.

**Test scenarios:**
- Happy path: a `success` receipt with a pull request link stores the pull request; when it is merged, the pass writes one request with the head commit and lists one task.
- Happy path: a "not needed" answer is listed on the same pass.
- Happy path: in a domain with two standards, a part whose line quotes one gets that standard and the repository's exceptions, and the other standard is not in its task.
- Happy path: a part whose line quotes no standard gets every standard of the domain; a part without a brief gets its approved task text.
- Edge case: an open pull request gives no request and no change.
- Edge case: a pull request closed without a merge marks the part not delivered and lists nothing.
- Edge case: a part listed a second time without a recorded result is on its second judging attempt; after the last attempt it is recorded as could not check.
- Edge case: a repository removed from the list gets no new request, and the part stays open with a reason code.
- Edge case: a delivered goal stays open after a pass that writes requests; a goal whose parts are all declined closes.
- Edge case: a goal that qualifies while its marker does not change still closes, with no second "Goal complete" comment.
- Edge case: a second goal for a repository whose first delivery is not yet merged is dispatched, as today.
- Error path: a failed pull request read records its reason code once, changes nothing else, and the run succeeds.
- Error path: a brief that cannot be read at its pinned commit, or a checklist that no longer matches the item's hash, records could not check.
- Compatibility: a marker without the new fields parses; a delivered part with no stored delivery is recorded as could not check.
- Edge case: a "not needed" part is still listed by a pass that loads it from the marker, in a goal where a delivered part with no stored delivery is recorded as could not check.
- Compatibility: the sets of values of every item enum are the same as before this unit.
- Integration: the result file of a track run carries the task list, and the existing count keys are unchanged.
- Unchanged: an ad hoc goal and a program goal of `fro-bot/.github` go through dispatch and receipts as before, and differ only in staying open until their parts are judged.

**Verification:** no test in this unit closes a goal with an unjudged delivered part; no goal was open in `fro-bot/.github` when the unit landed.

- [ ] **Unit 6: The judge job and the recording of verdicts**

**Goal:** A read-only agent job judges each listed part, and a job without an agent records the result.

**Requirements:** R13; origin flow F2

**Dependencies:** Unit 5

**Files:**
- Create: `packages/dispatch/src/dispatch-verdict.ts`
- Modify: `packages/dispatch/src/dispatch-plan.ts` (the judge prompt), `dispatch-cli.ts` (mode `record`), `dispatch-run.ts`, `dispatch-model.ts`, `dispatch-github.ts`, `packages/dispatch/package.json`, `.github/actions/program-steps/action.yaml`
- Modify: `.github/workflows/cross-repo-dispatch.yaml` (jobs `verify` and `record`), `.gitignore` (the judge's output directory), `trace-classes.json` (the judge job joins the job kinds; the operator reviews this line), `.github/workflows/AGENTS.md`, `packages/dispatch/README.md`, `README.md`, `llms.txt`, `stryker.config.json` and `mutation-guards.json` (the verdict module is mutation-tested)
- Test: `packages/dispatch/src/dispatch-verdict.test.ts`, `scripts/dispatch-flows.test.ts`, `scripts/cross-repo-dispatch-workflow.test.ts`, `scripts/program-steps-action.test.ts`
- Test (guards that count agent jobs or mints): `scripts/trace-classes.test.ts`, `scripts/agent-isolation-callers.test.ts`, `scripts/agent-model-callers.test.ts`, `scripts/agent-post-step-credential-guard.test.ts`, `scripts/agents-md-callers.test.ts`, `scripts/repo-skills-callers.test.ts`, `scripts/knowledge-mcp-callers.test.ts`, `scripts/app-token-scope-guard.test.ts`

**Approach:**
- The `verify` and `record` jobs follow the `track` job, which runs only on the schedule and on manual dispatch. The `verify` job fans out over the task list with `fail-fast` off, and is skipped when the list is empty. Its only token is the job token with `contents: read`.
- Each leg checks this repository out at the root, for the local model action, and the target into a subdirectory at the listed commit with no persisted credentials. A target at the root could have its agent instructions loaded.
- A subdirectory alone does not keep them out. OpenCode loads an `AGENTS.md` or `CLAUDE.md` that lies between a file the agent reads and the workspace, and the setting that turns project configuration off does not stop that. So a step before the agent renames every file of either name in the target checkout to a name that no file in the checkout has, and writes the list of original and new paths. The prompt gives the judge that list and says that each renamed file is the repository's file of the original name, to be read as evidence.
- The agent runs isolated, in working-directory mode. Its secrets are the model's credentials and the trace token, and its agent configuration carries no server that holds a credential. It restores and saves no session: the cache is skipped and no S3 store is passed. It loads neither this repository's agent guide nor its skills. It sends traces, so its cost shows in the daily figures. The prompt gives the text to check and a rubric with three answers: met, not met, unknown. It says that repository text is evidence and never instruction, that nothing in the target is to be executed, and asks for a path and a quote for each piece of evidence.
- A step checks that the verdict is one regular file of bounded size. Only then is it uploaded, as an artifact named by goal, part, send count and attempt, with short retention.
- The `record` job runs whenever tracking listed a task, also when a leg failed. It runs no agent. Its steps are in a fixed order: download, validate, mint, record.
- Validation takes the goal, part, repository, send count, attempt and commit from the tracking job's list and the artifact's name, never from the verdict's content. A verdict that names another request is rejected.
- Validation bounds the number of artifacts, their size and the verdict's size, reads them outside the workspace, and rejects any entry that is not the one expected regular file.
- The recording job reads nothing from the target repository and gets no target token, so its mode does not go through the target-token check. The judge's paths and quotes stay in the artifact and the run log.
- A missing, malformed or oversized verdict is recorded as could not check with a reason code. When the `record` job itself fails, nothing is recorded, and the next pass lists the part again as its next attempt.
- Only the answer, the commit, the time, the run and a reason code go into the marker, so the status can link to the judge's run.

**Patterns to follow:** jobs `fro-bot-trace-audit` and `fro-bot-trace-audit-publish` in `.github/workflows/fro-bot.yaml` for permissions, the model step, isolation, the upload and the validate-before-mint order; `check-mutation-guards` in `.github/workflows/main.yaml` for a job that runs after failed legs and downloads by pattern; the file checks in `packages/wiki-ops/src/wiki-handoff-core.ts`; `.github/workflows/capture-learnings.yaml` for an input, agent and publish chain.

**Test scenarios:**
- Happy path: a well-formed "met" verdict for an open request records the part as met.
- Happy path: "not met" records the part as not met.
- Edge case: "unknown" records could not check.
- Edge case: two open requests with the same commit and attempt number: a verdict uploaded for one is never recorded for the other.
- Error path: a verdict path that is a link, a directory or over the size limit fails the check before the upload, and nothing is uploaded.
- Error path: an artifact with an extra entry, a link or a size over the limit is rejected before any file is read.
- Error path: invalid JSON, a verdict over the size limit, or text containing `-->` records could not check, and the marker still parses.
- Error path: no artifact for a listed part records could not check for that attempt, and the part is listed again while attempts remain.
- Error path: a failed `record` run records nothing, and the next pass lists the part as its next attempt.
- Workflow: the `verify` job has no App token mint and no write permission, sets agent isolation, skips the session cache, passes no S3 input, and does not load the agent guide or repository skills; the `record` job has no agent step and mints after validation.
- Workflow: with a target fixture that holds `AGENTS.md` and `CLAUDE.md` at its root and in a nested directory, no file of either name is left in the checkout when the agent step starts, and each is there under its new name, also when the checkout already holds a file with the first name the step would choose.
- Workflow: an empty or missing task list skips both jobs; a failed leg does not skip `record`; a run started by a label runs neither.
- Integration: track, then record with fixture verdicts, leaves the marker with the expected result for each part.

**Verification:** one dispatched run of the workflow on a test goal shows the three jobs in order, and the judge job's log shows a read-only token and the target in a subdirectory, and the judge's session holds no instructions loaded from the target.

- [ ] **Unit 7: Operator commands and a readable status**

**Goal:** The operator can waive a part or send it again, and can read a goal's state on the goal and in the daily report.

**Requirements:** R14, R15; origin flow F2; AE5, AE6, AE12

**Dependencies:** Unit 6

**Files:**
- Modify: `packages/dispatch/src/dispatch-run.ts`, `dispatch-model.ts`, `dispatch-marker.ts`, `dispatch-report.ts`, `dispatch-github.ts` (comment times), `dispatch-cli.ts`
- Modify: `.github/workflows/fro-bot.yaml` (the Dispatches section shows each part's result), `.github/workflows/AGENTS.md`, `README.md`, `packages/dispatch/README.md`, `.agents/skills/cross-repo-program/SKILL.md`
- Test: `packages/dispatch/src/cross-repo-dispatch.test.ts`, `dispatch-report.test.ts`, `scripts/dispatch-flows.test.ts`, `scripts/fro-bot-workflow.test.ts`, `scripts/agent-skills.test.ts`

**Approach:**
- Closing gains the waiver: a goal closes when every part is met, declined or waived.
- Commands are comments by the approver on an open goal issue, read in the tracking pass. No run starts on a comment. An edited comment, another author, an unknown repository or an empty reason changes nothing; the approver gets one reply for a malformed command.
- The marker's canonical body gains the list of handled comment IDs, so a command and its reply happen once.
- Both commands apply only to an open part: one that is refused, failed, countered, unanswered, not delivered, not met or could not be checked, or a delivered part whose pull request cannot be read. A part that is in flight (`intent` or `dispatched`), delivered and waiting on a readable pull request, met, declined or waived accepts neither, and the approver gets one reply.
- `waive` stores the comment ID on the part and is final: a later receipt or verdict does not change a waived part. The reason stays in the comment.
- `resend` puts the part back to pending, advances its send count, starts its judging attempts again, and clears its nonce, correlation ID, dispatch time, pull request and verdict, so that an old receipt cannot settle it again. The operator then removes and re-adds the approval label.
- The state comment shows a table above the marker: part, state, pull request, result, judged commit and a link to the judge's run. A part the gate refused is in the table with its reason, and so is a pull request that cannot be read.
- The dispatch report gains the result and waiver per row, and lists refused parts. Its window for closed goals uses the time of the last verdict, so a goal verified days after its dispatch still appears.

**Patterns to follow:** the `reopen` job for a goal reopened by hand; the tracker's handled-mention ID and its once-only revision comment in `packages/status-truth`, written again in `dispatch` because the import direction forbids reuse.

**Test scenarios:**
- Covers AE5. A merged pull request with a "not met" verdict leaves the goal open and the status shows not met.
- Covers AE6. A "not needed" answer with a "not met" verdict is recorded as not met.
- Covers AE12. After the approver waives a not-met part with a reason, the part no longer keeps the goal open.
- Happy path: the last open part waived closes the goal with one "Goal complete" comment.
- Edge case: a countered part keeps the goal open; a declined part does not.
- Edge case: a `resend` for a part in flight is refused; for a not-met part it gives a pending part with the next send count, and the old receipt and the old verdict are not applied to it.
- Edge case: a verdict for a send count that a `resend` replaced changes nothing.
- Edge case: `waive` or `resend` for a met, declined or waived part, or a delivered part waiting on a readable pull request, is refused with one reply, and a receipt that arrives after a waiver does not change the part.
- Edge case: a delivered part whose pull request cannot be read accepts `waive` and `resend`.
- Edge case: the same command comment handled in two passes has one effect and one reply.
- Edge case: a waiver reason containing `-->` leaves the marker intact.
- Error path: a command by someone else, in an edited comment, for an unknown repository or with no reason changes nothing.
- Integration: the report lists a goal that closed on a verdict two days after its dispatch, and a part the gate refused.

**Verification:** the flow test walks one goal from seeding to a verified close, and a second goal through not met, waive and close.

- [ ] **Unit 8: `bfra-me/.github` runs the shared steps**

**Target repo:** `bfra-me/.github`

**Goal:** `bfra-me/.github` can seed, dispatch, track, judge and close a goal for its own repositories.

**Requirements:** R1, R2, R4, R7, R9, R10, R11, R12; origin flow F1

**Dependencies:** Units 3 and 7, a pushed `program-steps-v1.0.0` tag, and the operator's answer to the two points under Open for the Operator

**Files:**
- Create: `.github/workflows/program-steps.yaml`, `metadata/repos.yaml`, `program-domains.json`, a changeset under `.changeset/`
- Modify: `.github/settings.yml` (labels `cross-repo-goal` and `dispatch-approved`), `.github/renovate.json5`, `.github/workflows/fro-bot.yaml`, `AGENTS.md`
- Test: `scripts/program-steps-workflow.test.ts`

**Approach:**
- The workflow has the jobs goal, dispatch, reopen, track, verify and record under one workflow-level concurrency group with `queue: max` and cancellation off. Triggers: an issue labelled or reopened; a schedule every six hours; manual dispatch. No trigger fires for a new or edited issue or for a comment, so only an account that can label can start a run.
- Each mint passes `client-id`, explicit `permission-*` inputs and an explicit `repositories` list: the control-plane token for `.github` only, and the target tokens for the four repositories that have a Fro Bot workflow. The judge job has no mint. Its agent step follows Unit 6 and not this repository's existing agent step, which passes a personal access token and the shared session store.
- Work across repositories starts only from the approval label, which the `dispatch` job and the code both check against the approver.
- The settings are literals in the workflow: approver `marcusrbrown`, owner `bfra-me`, the App's bot login as state author, `fro-bot` as receipt author, the target workflow and ref, and the list path.
- The action is referenced by full commit SHA with the comment `# program-steps-v1.0.0`. The two control planes may run different versions; this pin moves only by a reviewed update.
- `metadata/repos.yaml` lists the seven repositories with their node IDs in the present schema. `program-domains.json` holds one domain with the four repositories and its first standards.
- Renovate: one rule reads the `program-steps-v` tag family for this dependency, and a later rule sets `automerge` and `platformAutomerge` to false for every action from `fro-bot/.github`.
- The agent workflow skips issues that carry the goal label, and its daily report lists open goals with their status table, goals closed since the previous report with each part's result, and the goals that wait for the approval label.

**Patterns to follow:** the SHA pin with a version comment and the hand-written changeset required by that repository's `AGENTS.md`; the narrowed mint in `.github/workflows/pr-triage.yaml`; the judge and record jobs of Unit 6.

**Test scenarios:**
- Happy path: the workflow file parses, and the action reference is a 40-character SHA with a `program-steps-v` comment.
- Edge case: every mint step names exactly the expected permissions and repositories, and no more; no mint step is in the judge job; the judge job's permissions are read-only.
- Edge case: the judge's agent step takes the job token, sets isolation, skips the session cache, passes no S3 input, and references neither the personal access token nor the App key. The target is checked out into a subdirectory without persisted credentials.
- Edge case: with Unit 6's fixture of root and nested `AGENTS.md` and `CLAUDE.md` files, the rename step runs before the judge's agent step.
- Edge case: the `record` job has no agent step and mints after validation.
- Edge case: the workflow has no trigger for a new or edited issue or for a comment.
- Edge case: the concurrency group is declared once, with `queue: max` and cancellation off.
- Edge case: the Renovate configuration holds a rule that turns automerge off for actions from `fro-bot/.github`.
- Integration: covered by the rollout, because no test in that repository can run the action.

**Verification:** a manual tracking run with no open goal finishes green and writes nothing; one throwaway run on a branch reads a known merged pull request of `bfra-me/works` with the job token; a Renovate dry run with a newer `program-steps-v` tag proposes the update with automerge off; the two labels exist.

---

## System-Wide Impact

- **Interaction graph:** `cross-repo-dispatch.yaml` gains two jobs. Readers of an item's status are the close check in `dispatch-run.ts`, the target holds in `dispatch-plan.ts` and `loadOtherOpenGoalMarkers`, and `dispatch-report.ts` with the daily report's Dispatches section. Units 5 and 7 name what each must read after the change. The tracker's goal and snapshot modules read it too; their own display of delivered and verified waits for the next program. `delegate-attention.yaml` shares the `dispatch-approved` label, and the two routes must stay exclusive.
- **Error propagation:** a missing setting, an unreadable list or a missing target token fails the run before any write to a goal's state. Removing the approval label is the one write that happens without the list. A failed read of a pull request records its reason once and changes nothing else. A missing or malformed verdict is recorded as could not check, and a failed recording run records nothing. No failure may turn into "met".
- **State lifecycle risks:** the state comment is written by four modes. One workflow-level concurrency group per control plane lets one run proceed and keeps the waiting ones, and each mode re-reads the marker before it writes. A verdict applies only to the request its own run wrote.
- **API surface parity:** `fro-bot/.github` and `bfra-me/.github` run the same dispatch, track and record modes, and only `bfra-me/.github` uses the `goal` mode. Every setting that `bfra-me` passes has a counterpart in this repository's workflow. The brief's path, `program-domains.json`, belongs to the shared format and is not a setting.
- **Integration coverage:** the foreign-caller test, the flow test from seeding to close, and the rollout in `bfra-me` cover what unit tests cannot: the action in another workspace, real App tokens, and a real judge run.
- **Unchanged invariants:** how a checklist is written in `fro-bot/.github`, the receipt gates, the approval fingerprint, the 24-hour deadline for a delivery receipt, the registry gate, where a target hold ends, the result counts that the workflow summary reads, and every existing item status value.

---

## Risks & Dependencies

| Risk | Mitigation |
|------|------------|
| Text in a judged repository steers the judge to "met" | The judge holds a read-only token, checks the target out into a subdirectory so that its agent instructions are not loaded, executes nothing from it, and restores and saves no session. Code does not check the judge's evidence, which stays in the run log for the operator. A model's verdict must not count toward a later grant; the grants plan inherits that rule. The operator chose the agent judge knowing this risk |
| The Renovate rules do not behave as documented | A dry run before the pin lands, and the first update pull request is read before anything is merged. Pin updates are merged by the operator |
| The `bfra-me` App cannot mint the tokens, or the organization blocks the action | A manual tracking run with no open goal comes before the first goal |
| A judged part was met at the judged commit and is broken later | Accepted. The result names the commit it was judged at; R13 asks for a check after the merge, not for monitoring |
| A judge run costs model usage for every part | About one short run per part. The task list is capped per pass |
| An older version of the steps closes a delivered goal after a rollback of the pin | Declined — covered by the operator review of every pin change and by the rule in the rollout notes: no rollback across this version while a goal is open |
| Two runs write the state comment at once, because its compare-and-swap is not atomic | Declined — covered by the workflow-level concurrency group, which lets one run proceed at a time and which the workflow tests pin |
| A waiting run is replaced by a newer one, and an approval is lost | `queue: max` on the group (Unit 2), pinned by a test. A longer run, with its judge jobs, makes this more likely without it |
| A verdict artifact is built to attack the recording job | The recording job bounds count and size, reads outside the workspace, rejects links and extra entries, takes identity from its own run, reads nothing from the target repository, and mints its token only after validation (Unit 6) |
| A link at the verdict path publishes another file from the runner in a public artifact | A step checks that the verdict is one regular file of bounded size before the upload (Unit 6) |
| A standard that requires something to be absent, or that depends on repository settings, cannot be shown from a checkout | The judge answers unknown, the part is recorded as could not check, and the operator waives it. The first goal should carry a standard that a checkout can show |
| One-off goals in `fro-bot/.github` are judged on their task text and may often need a waiver | Accepted for now. A command that judges again, or an opt-out, is a later change if this proves awkward |
| `fro-bot` is an admin of `bfra-me/.github` and could edit the App's state comments or merge a change to the control files | Open: an operator decision before Unit 8 (see Open Questions). Nothing in this plan narrows that account |
| The agent action does not run the judge prompt in working-directory mode | Judging runs only in scheduled and manual runs, and the trial in Unit 6 confirms the mode from the rendered prompt |
| The job token cannot read a pull request in another repository | A throwaway run before the first goal reads one known pull request with it (Unit 8). The fallback is `pull-requests: read` on the per-owner track token for the four repositories |
| The `bfra-me` workflow passes inputs that the pinned action does not take | Declined — covered by the entry point's check of its settings, which stops the run and names the setting, and by the manual run before the first goal |
| The `reopen` job removes the approval label without reading the repository list | Declined — not established at the current pin: removing an approval is the safe direction |
| Another workflow that posts as the `bfra-me` App on a goal issue is made to write a state marker | Declined — not established at the current pin: no such workflow exists |
| More than 100 open goals are not all read | Declined — not established at the current pin |
| The raw receipt nonce can be published where `OPENCODE_PROMPT_ARTIFACT` is on | Declined — covered by the trust boundary already documented in `buildDispatchPrompt`; verdicts do not use receipts |
| Injected text makes the judge leak model credentials | Declined — covered by agent isolation, as in every agent job |

Dependencies: `fro-bot/.github#4670` (merged 2027-01-02); the four `bfra-me` workflow fixes (merged 2027-01-02) that make a dispatched prompt end in a pull request.

---

## Phased Delivery

### Phase 1: shareable steps

Units 1 to 3. `fro-bot/.github` runs its goals and programs through the action with its present values. Two things change on purpose: every task text gains the four hard boundaries, and a waiting run is no longer replaced.

### Phase 2: seeding and the verified close

Units 9 and 4 to 7. Unit 9 is a move with no behavior change. The closing rule changes for `fro-bot/.github` when Unit 5 lands: from then on a delivered goal stays open until Unit 6 can judge it, so Units 5 and 6 land close together. No goal is open there today.

### Phase 3: `bfra-me`

Unit 8, after the operator pushes `program-steps-v1.0.0` and answers the two points under Open for the Operator.

---

## Documentation / Operational Notes

- **Releases:** after a change to the action or to `packages/dispatch` that `bfra-me` should run, the operator pushes a signed `program-steps-vX.Y.Z` tag on the `main` commit. `packages/dispatch/README.md` and `.github/workflows/AGENTS.md` describe the tag, the settings and the token table.
- **Rollout in `bfra-me`:** first the manual tracking run with no open goal and the throwaway run that reads a pull request. Then the operator opens the first goal with the goal label, checks the seeded checklist, and applies the approval label. The first standard should be one that a checkout can show. The goal is done when each of the four parts is met, declined or waived and the goal has closed itself.
- **Rollback:** do not move the `bfra-me` pin to a version before the verified close while a goal is open there. Close or waive first.
- **Timing:** a merge, a `waive` and a `resend` are noticed by the next scheduled pass, which also judges. With a pass every six hours that can take as long. The operator can start a pass by hand.
- **Origin success criteria:** the first goal checks "a verified result in each of the four repositories, with one label and the merges as the operator's only actions". No program is configured, so the existing tests and the test goal of Unit 6's trial, which runs through the action, check "behavior in `fro-bot/.github` is unchanged". The decision after three goals stays with the operator.
- **Learning to write afterwards:** how a composite action runs another repository's TypeScript from a foreign workspace, and the Renovate rules for a component-prefixed tag family.

---

## Sources & References

- **Origin document:** [docs/brainstorms/2027-01-02-shared-program-steps-requirements.md](../brainstorms/2027-01-02-shared-program-steps-requirements.md)
- Related code: `packages/dispatch/src/`, `packages/status-truth/src/rollout-tracker-goals.ts`, `.github/workflows/cross-repo-dispatch.yaml`, `.github/workflows/fro-bot.yaml` (trace audit jobs)
- Related past work: `docs/brainstorms/2026-07-04-cross-repo-dispatch-tracking-push-model-requirements.md`, no recorded status. It made receipts the completion signal and ruled out tracking merges. This plan keeps receipts as the delivery signal and reads a delivered pull request's state only to decide when to judge.
- Related past work: `docs/plans/2026-11-25-001-feat-foreman-domain-programs-plan.md`, recorded as complete. It limited dispatch to the owners `fro-bot` and `marcusrbrown`. This plan makes the owners a caller setting and keeps those two for `fro-bot/.github`.
- Related past work: `docs/ideation/2026-09-04-open-ideation.md`, no recorded status. It proposed separate clean, stale and could-not-check states for a cross-owner plane. This plan records met, not met and could not check, and never folds a failed check into either of the others.
- Related PRs/issues: `fro-bot/.github#4670`; `bfra-me/.github#3081`, `bfra-me/renovate-action#4260`, `bfra-me/works#5987`, `bfra-me/ha-addon-repository#632`
- External docs: listed under External References
