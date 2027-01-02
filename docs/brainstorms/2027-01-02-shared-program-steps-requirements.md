---
date: 2027-01-02
topic: shared-program-steps
---

# Shared Program Steps: bfra-me/.github as a Second Control Plane

## Summary

`bfra-me/.github` becomes a control plane for the seven public `bfra-me` repositories by running the program steps that already work in `fro-bot/.github`, from the same code at a pinned version. Both control planes then gain five additions that let them act with less help and show whether their changes worked.

---

## Problem Frame

Programs in `fro-bot/.github` deliver. Four finished in December 2026 and produced 21 pull requests in target repositories. They cover two personal accounts only, because the code names its owners, its approver and its repository list as fixed values.

`bfra-me/.github` runs one daily agent pass over its seven repositories. It can open fix pull requests, but it has no way to bring all its repositories up to a written standard, and it remembers only a list of repository names and its reports.

The same month showed where the existing loops stop at the operator:

- A program part counts as done when a pull request link is posted. Nothing checks the standard after the merge.
- Findings stayed in the daily report for weeks when no loop could act on them. Some were one click for the operator.
- Every change to an agent's instructions that followed a failure was written by the operator. Nobody checked afterwards whether it worked.
- About 100 of the operator's 643 merged pull requests repeated one change across repositories.

---

## Actors

- A1. Operator: owns both control planes, approves larger changes and merges pull requests.
- A2. `fro-bot/.github`: the existing control plane and the home of the shared program steps.
- A3. `bfra-me/.github`: the new control plane, with its own standards, repository list, approvals and credentials.
- A4. Repository agent: the Fro Bot workflow in a target repository, which does a part and answers with a pull request, a decline or "not needed".
- A5. Shared program steps: the dispatch and tracking code, run by A2 and A3 at a pinned version.
- A6. Daily run: the scheduled audit and report of each control plane.

---

## Key Flows

- F1. First goal in `bfra-me`
  - **Trigger:** a goal issue in `bfra-me/.github` that names one standard and the repositories it applies to.
  - **Actors:** A1, A3, A4, A5
  - **Steps:** The operator approves the goal with a label. A3 mints its own token and runs the shared steps. Each named repository's agent receives its part and answers. The shared steps record each answer on the goal.
  - **Outcome:** every part has a pull request, a decline with a reason, or a "not needed" answer.
  - **Covered by:** R1, R2, R3, R4, R5, R9, R10, R11
- F2. Result check after a merge
  - **Trigger:** a part's pull request merges, or a part is answered "not needed".
  - **Actors:** A1, A3 or A2, A5
  - **Steps:** The control plane reads the standard against the default branch and records the result on the goal. A part that is not met or could not be checked is listed as a finding, and the operator sends it again or waives it.
  - **Outcome:** every part is met, declined or waived, and the goal closes.
  - **Covered by:** R13, R14, R15
- F3. A finding gets a route
  - **Trigger:** the daily run reports a finding.
  - **Actors:** A6, A1
  - **Steps:** The run fixes it, proposes it to the operator, or dismisses it with a reason. A check lists findings that have had no route for seven days.
  - **Outcome:** no finding repeats without a stated next step.
  - **Covered by:** R16
- F4. An instruction change is graded
  - **Trigger:** a pull request changes an agent's instructions and states the effect it expects, the signal, a minimum number of runs and a date.
  - **Actors:** A1, A6
  - **Steps:** After the merge, the trace audit watches the stated signal until the stated date and reports the result.
  - **Outcome:** the change is recorded as met, not met or not measurable.
  - **Covered by:** R17, R18
- F5. A fix reaches both control planes
  - **Trigger:** a `bfra-me` run shows a gap in the shared steps or the shared task text.
  - **Actors:** A1, A2, A3
  - **Steps:** The fix lands in `fro-bot/.github` and is released. Each control plane gets a version update, which the operator reviews and merges.
  - **Outcome:** both control planes run the fix, and neither runs a private copy.
  - **Covered by:** R1, R7, R23

---

## Requirements

**Shared program steps**

- R1. The dispatch and tracking steps of programs run from one implementation in `fro-bot/.github`, which both control planes pin to a full commit SHA.
- R2. Each control plane mints its tokens in its own workflow and passes them to the shared steps: one for its own goal issues and one for each target owner, each short-lived and limited to named permissions and repositories. `fro-bot/.github` keeps its four owner-wide target tokens, which `scripts/app-token-scope-guard.test.ts` lists with their reason; narrowing them is not part of this work.
- R3. Every value that belongs to an owner is a setting that the owner's workflow passes, with no default: the eligible owners, the approver, the agent identities whose labels and comments count, the target workflow and ref, and the repository list.
- R4. A control plane acts only on repositories in its own list. The shared steps refuse a part that names any other repository.
- R5. When the repository list cannot be read or a row is invalid, the shared steps stop before any write.
- R6. Programs in `fro-bot/.github` keep their present behavior when they run through the shared steps, until one of R13 to R22 ships and changes it.
- R7. A version update of the shared steps never merges automatically in either control plane.
- R8. The task text that a repository agent receives states the hard boundaries: no push to the default branch, no force-push, and no merge or approval.

**The `bfra-me` control plane**

- R9. `bfra-me/.github` holds its own repository list and its own standards brief, in the formats `fro-bot/.github` uses.
- R10. The first runs use one goal issue each: one standard, the repositories that have a Fro Bot workflow, one approval label from the operator, then dispatch and tracking.
- R11. Rules decide which changes need the operator's approval before they start, never a model. A change needs it when it spans more than one repository, or touches workflows, permissions, secrets, agent instructions, the repository list, the standards brief, a check script or the shared-steps version.
- R12. The daily report of `bfra-me/.github` lists each goal that waits for approval and each goal's result.

**Additions for both control planes**

- R13. After a part's pull request merges, or a part is answered "not needed", the control plane checks the standard on the default branch and records the part as met, not met or could not check.
- R14. A receipt marks a part as delivered, and a goal closes only when every part is met, declined, or waived by the operator with a reason.
- R15. A part that is not met or could not be checked is listed as a finding under R16, and the operator can send it again or waive it.
- R16. Every finding in a daily report has a route: fixed by the run, proposed to the operator, or dismissed with a reason. A check that runs as code lists each finding without a route for seven days, and the report shows how long each proposal has waited and what the run dismissed.
- R17. A change to an agent's instructions states the effect it expects, the signal that shows it, a minimum number of runs and a date, and the trace audit reports it as met, not met or not measurable.
- R18. The trace audit only reports on R17. It never changes a threshold or a scoring rule, and it flags a change that alters the signal it is graded by.
- R19. When one kind of change in one repository has merged a set number of times in a row, with no edit or revert by the operator and no failed result check, the control plane proposes a grant for that kind, and the operator approves or rejects it.
- R20. A grant removes the operator's merge for that kind in that repository: code merges the pull request after its required checks and its review pass, and one edit or revert by the operator withdraws the grant.
- R21. A grant never covers a change that R11 lists. Code decides from the diff whether a change is of the granted kind, and each kind has an off switch and a label that stops one pull request.
- R22. A standard can carry a check script that the operator has reviewed. Where one exists, code finds the gaps and confirms the fixes.

**Learning between the control planes**

- R23. A gap that a `bfra-me` run shows in the shared steps or the shared task text is fixed there, and the fix names the failure it targets.
- R24. Each control plane records, for each goal, the operator's actions per merged part and the parts merged without an operator edit. The decision after three goals and R19 read these numbers.

---

## Acceptance Examples

- AE1. **Covers R3, R4.** Given a goal in `bfra-me/.github` that lists `fro-bot/agent`, when the operator approves it, the shared steps refuse that part, dispatch nothing to it and say why on the goal.
- AE2. **Covers R3.** Given a caller that leaves out the approver setting, when the shared steps start, they fail before any write.
- AE3. **Covers R5.** Given a repository list with one row that lacks a field, when tracking runs, it fails, and no goal is closed and no part changes state.
- AE4. **Covers R11.** Given a fix that touches one repository's README, when the daily run prepares it, no approval label is needed before the pull request opens. Given a change to two repositories' workflows, nothing starts until the operator approves the goal.
- AE5. **Covers R13, R14, R15.** Given a merged pull request that left the standard unmet, when the check runs, the part is recorded as not met and listed as a finding, and the goal stays open.
- AE6. **Covers R13.** Given a part answered "not needed", when the check finds the standard unmet on the default branch, the part is recorded as not met.
- AE7. **Covers R16.** Given a finding first reported eight days ago with no fix, proposal or dismissal, when the check runs, the finding is listed as having no route.
- AE8. **Covers R17, R18.** Given an instruction change that expects a failure class to stop within 14 days, when fewer runs than the change named have happened by that date, the result is not measurable, and nothing is closed.
- AE9. **Covers R20.** Given a granted kind of change, when the operator reverts one such pull request, the grant ends and the next change of that kind waits for the operator.
- AE10. **Covers R7.** Given a new release of the shared steps, when Renovate opens the update in a control plane, the pull request waits for the operator.
- AE11. **Covers R21.** Given a grant for documentation changes, when a pull request of that kind also changes a workflow file, code does not merge it, and it waits for the operator.
- AE12. **Covers R14, R15.** Given a part recorded as not met, when the operator waives it with a reason, the part no longer keeps the goal open.

---

## Success Criteria

- The first goal in `bfra-me/.github` ends with a verified result in each of the four repositories that have a Fro Bot workflow, and the operator only applied one label and merged the pull requests.
- The December programs' behavior in `fro-bot/.github` is unchanged, shown by its existing tests and one program run through the shared steps.
- After three goals in `bfra-me`, the operator decides one of two things: `bfra-me` adopts the full tracker, or `fro-bot/.github` adopts the short path.
- Thirty days after R16 ships, no daily report carries a finding older than seven days without a route, and fewer findings wait for the operator than on the day it shipped.
- Every instruction change merged after R17 ships has a recorded result.
- A planner can build the first run from this document without choosing who approves, what counts as done, or which repositories are in scope.

---

## Scope Boundaries

- No new engine and no rewrite of programs. The existing steps are made usable by a second owner.
- No new npm package for the program code. That comes when something outside GitHub Actions needs it.
- No tracker issue, Project or program proposal in `bfra-me` during the first runs.
- No wiki, surveys or `data` branch for `bfra-me/.github`.
- The three `bfra-me` repositories without a Fro Bot workflow stay with the daily run of `bfra-me/.github`.
- No kind of change merges without the operator until a grant under R19 to R21 allows it.
- No supervisor agent, agent framework, agent-to-agent messages or automated prompt optimization.

---

## Key Decisions

- Two control planes, not one: the operator asked for `bfra-me/.github` to be a separate control plane, so that organization's App key, approvals and standards stay in the organization. One control plane that covers both owners was not chosen.
- Reuse over rewrite: a smaller replacement engine was considered and rejected, because it would leave two program systems to maintain.
- An action, not reusable workflows: with an action, the owner's workflow mints the token and the shared code never holds the owner's App key. A trial on GitHub confirmed the form: a workflow whose workspace was a checkout of `bfra-me/.github` ran the dispatcher from this repository at a pinned commit, with the install taking under a second.
- Settings are checked by the shared steps themselves. GitHub does not enforce `required: true` on an action's inputs, so an empty setting has to fail in code.
- The short path first: one goal, sent and tracked, proves the shared steps with the fewest moving parts. The decision after three goals keeps it from becoming a second program system for good.
- Delivery order: the first step is R1 to R15 and ends with the first verified goal in `bfra-me`. Finding routes (R16), graded instruction changes (R17, R18) and check scripts (R22) follow as separate steps, and none of them blocks the first goal. Grants (R19 to R21) come last, because a grant needs a measured record.
- Each addition is built once and lands in `fro-bot/.github` first. `bfra-me/.github` takes it after it has recorded results here.
- Finding routes build on what the daily report already has: key lines, first-seen dates, the "Awaiting you" list, `attention-tracking` issues and the delegation label. No second record of findings is added.
- R19 and R22 each start with a test that can stop them. For R19, a script reads the last 100 merged agent pull requests, and the work stops if no kind of change would qualify. For R22, three check scripts are compared with December's findings, and an unexplained difference stops it.
- Documentation changes and dependency security fixes are the only kinds considered for a grant at first.

---

## Dependencies / Assumptions

- The four `bfra-me` workflows accept a dispatched prompt and deliver a pull request: `bfra-me/.github#3081`, `bfra-me/renovate-action#4260`, `bfra-me/works#5987` and `bfra-me/ha-addon-repository#632`.
- The `fro-bot` user is the agent identity in the `bfra-me` repositories. Its labels and comments there were checked against public events.
- GitHub blocks direct pushes and force-pushes to `main` in all seven `bfra-me` repositories. Six of them require no approval on a pull request, so only the task text of R8 and the agent's own rules keep the agent's account from merging its own pull request there. This is the case today, without this work.
- Unverified: the `bfra-me` App can mint a token that may start a workflow run in the `bfra-me` repositories and write to issues in `bfra-me/.github`.
- Unverified: the organization allows actions from `fro-bot/.github` and the Bun setup action.
- The dispatcher has no mode that plans without writing. The first real goal is therefore the first live test of reads, dispatch and tracking together.

---

## Outstanding Questions

### Deferred to Planning

- [Affects R3][User decision] Whether comments that record a goal's state count only from the App, with the agent identity counting only for receipts. Today one list lets either write state, in `fro-bot/.github` too.
- [Affects R8][User decision] Whether the `bfra-me` repositories should require an approval on pull requests. It would stop the agent's account from merging its own pull request, and Renovate's automatic merges there would then need an approver.
- [Affects R17, R18][User decision] Whether the trace audit in `fro-bot/.github` also grades instruction changes in `bfra-me`, or `bfra-me/.github` gets its own.
- [Affects R13 to R22][Technical] Where each addition lives: in the shared steps, or as prompt text that ships with them.
- [Affects R14][Technical] How a goal that is open when R13 to R15 ship moves to the new closing rule. No program is active today.
- [Affects R16][Technical] Which parts of the daily report's routing `bfra-me/.github` has to adopt.
- [Affects R20][Technical] Which identity merges under a grant in each control plane. `fro-bot/.github` has code that merges promotions, and `bfra-me/.github` has none.
- [Affects R2][Technical] How the action keeps the caller's Bun configuration and environment file from loading. The trial showed both load unless the action passes its own configuration.
- [Affects R10][User decision] Which standard the first goal carries. Candidates: remove `OPENCODE_PROMPT_ARTIFACT` from the agent workflows, or make each README's setup and verification commands match the repository.
- [Affects R8, R10][Technical] How the shared task text and the program skill reach the agent in `bfra-me`, where repository skills load from that repository's default branch.
- [Affects R9][Technical] Where the `bfra-me` repository list lives, given that it has no `data` branch, and which fields of the present format it needs.
- [Affects R12][User decision] Whether the daily report of `fro-bot/.github` also links to what waits in `bfra-me`.
- [Affects R19][Needs research] The number of merges in a row that earns a proposal, and what counts for a change that has no result check. Twenty is the starting guess.
- [Affects R13, R22][Technical] How a standard that only a model can judge is checked after a merge.

---

## Sources / Research

- `packages/dispatch/src/dispatch-model.ts`: the fixed owners, approver, comment authors, target workflow and ref.
- `packages/dispatch/src/dispatch-receipts.ts`: a `success` receipt needs only a pull request link, and `noop` needs no evidence.
- `packages/dispatch/src/dispatch-plan.ts`: `gateTarget` and `buildDispatchPrompt`, the task text every repository agent receives.
- `.github/workflows/cross-repo-dispatch.yaml`: the dispatch and track jobs and their token mints.
- `.github/workflows/fro-bot.yaml` (the daily report prompt) and `.github/workflows/delegate-attention.yaml`: key lines, first-seen dates, the "Awaiting you" list, `attention-tracking` issues and the delegation label that R16 builds on.
- `.agents/skills/cross-repo-program/SKILL.md`: the short path for work without a long-lived status.
- `docs/brainstorms/2026-11-25-foreman-domain-programs-requirements.md` and `docs/plans/2026-11-25-001-feat-foreman-domain-programs-plan.md`: how programs work today.
- `bfra-me/.github` `docs/solutions/best-practices/contract-testing-actions-that-run-in-foreign-repos-2026-08-19.md`: test a shared action the way a foreign caller runs it.
- [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents), [Demystifying evals for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) and [GitHub Agentic Workflows: safe outputs](https://github.github.com/gh-aw/reference/safe-outputs/): code keeps the control flow and the writes, agents do the judging, and results are graded by outcome.
