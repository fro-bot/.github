---
title: "Agent drafts, trusted job publishes: a three-job split for agent-written docs"
date: 2026-10-10
last_updated: 2026-11-29
verified: 2026-10-10
category: best-practices
module: .github/workflows/draft-solutions.yaml
problem_type: architecture_pattern
component: development_workflow
severity: high
applies_when:
  - an agent writes files that will be committed to a repository
  - agent output must pass a privacy or path gate before any public write
  - a bot opens PRs that a human merges, and a required check gates on them
  - an agent step needs a token but must not hold write capability
  - an agent reads text other runs wrote and its result is posted as a comment a later job trusts
tags:
  - agent-output
  - trust-boundary
  - github-actions
  - least-privilege
  - fail-closed
  - lost-update
  - coverage-rows
  - drafted-solutions
  - app-token
  - trace-audit
---

# Agent drafts, trusted job publishes: a three-job split for agent-written docs

## Context

PR #3971 (merged 2026-10-09, merge commit `267cf77613a807e002465634cdaadb0cc381f793`) added a weekly pipeline in `.github/workflows/draft-solutions.yaml`. An agent drafts `docs/solutions/` entries from learning-proposal issues, and a human reviews and merges the resulting PR. Fro Bot found write-path defects in four review rounds before merge. The topology that survived those rounds is the reusable part.

The defects were never in what the agent wrote. Each was a fail-open gap between "validation passed" and "the write landed".

Items 10-12 were added after the trace audit (#4387) and apply the split beyond docs.

## Guidance

1. **Three jobs, one trust direction.**
   - `harvest` is read-only, mints no App token and runs no agent. It writes the digest and pins two commits: `draft_base_sha`, the commit the agent edits, and `main_sha` (`draft-solutions.yaml:20-25`).
   - `draft` runs the agent under a read-only `GITHUB_TOKEN` (`:99-102`, with the rationale at `:228-231`). The agent step still receives the model credentials (`:232-235`). The job cannot write to the repository, but it is not free of secrets.
   - `publish` runs trusted default-branch code and is the only job that mints a write token (`:357-370`). The single mint is scoped to this repository with contents, pull-requests and issues write.

   The step that builds the handoff runs inside `draft`, so it is not a trust boundary. `publish` re-validates everything.

2. **Validate the artifact as data at the boundary.** Reject any mode other than `100644`, symlinks, backslash paths and traversal (`packages/wiki-ops/src/wiki-handoff-core.ts:436`, `:256`, `:526`). Build the handoff from staged git blobs rather than working-tree paths, so nothing on the runner can swap a file between check and copy (`:376-388`).

3. **Separate "absent" from "probe failed".** The metadata overlay uses the `case "$status"` form (`draft-solutions.yaml:309-323`). The contract is documented in [Agent credential preflights make checkout persistence a workflow contract](../workflow-issues/agent-credential-preflights-are-workflow-contracts-2026-10-09.md), which also lists every site that follows it. This document does not restate it.

4. **Don't build a review exception for a first-party App's PRs.** A job skipped by a job-level `if:` reports Success, and when that job's check is required, the skip satisfies it ([Quote required-status-check contexts that contain a colon](../workflow-issues/quoted-required-status-check-context-2026-06-09.md)). The required `Fro Bot` job skips bot-authored PRs on purpose: Fro Bot does not review them, Renovate PRs report skipped. The `Renovate Approve` workflow approves the ones that qualify as the `fro-bot` user when the repository variable `RENOVATE_APPROVE` is `on`; any other needs a person's review to merge.

   The drafted PR is authored by `fro-bot[bot]`. The agent skips bot-authored PRs, and its self-review guard never approves a PR whose author matches the reviewer once `[bot]` is stripped ([fro-bot/agent#1520](https://github.com/fro-bot/agent/issues/1520)). So the operator reviews and merges the drafted PR, and the `Fro Bot` job keeps its plain bot exclusion. A bot exception in a required check whose reviewer cannot act lets the check pass without a review.

   Before building plumbing so an agent reviews a PR, confirm the agent accepts that PR's author and trigger. If a bot exception is ever needed, make it an exact predicate (author, branch and repository all matched), because a loose one widens a required check's silent pass.

5. **Never write what nobody verified.** Unverified proposals are rejected from the coverage table (`packages/knowledge/src/drafted-solutions-pr-body.ts:255-262`) and closed directly with a comment. They never appear in the PR body, because a `Closes #N` line there would close them as completed when the PR merges (`:340` renders those lines). `closeProposal` closes only a `covered` row as completed and everything else as `not_planned` (`packages/knowledge/src/drafted-solutions-publish.ts:547`).

6. **Guard against lost updates.**
   - Pin `draft_base_sha` at harvest.
   - At publish, compare each handoff path's blob at the live base against its blob at the draft base, and refuse on any difference (`checkDraftBaseUnmoved`, `:277-297`).
   - Update refs with `force: false` (`:493`). Create the branch with `createRef`, which fails if the ref exists (`:507`), after a last check for an open PR (`:504`).

7. **Fail closed on stale branches.** Never reuse a branch left behind by a PR that was closed without merging (`:573-575`):

   ```ts fragment
   if (openPr === null && files.length > 0 && (await readRefSha(octokit, owner, repo, DRAFTED_UPDATE_REF)) !== null) {
     throw new DraftedSolutionsError(STALE_BRANCH_MESSAGE)
   }
   ```

8. **Bound the rendered body before any write.** GitHub rejects an oversize PR body after the branch writes have landed, so the check comes first (`:603`; `PR_BODY_MAX_LENGTH = 65_536` at `packages/knowledge/src/drafted-solutions-pr-body.ts:63`):

   ```ts fragment
   if (body.length > PR_BODY_MAX_LENGTH) throw new DraftedSolutionsError(PR_BODY_TOO_LONG_MESSAGE)
   ```

9. **Key idempotency on the decision, not the issue.** A changed body or outcome is a new decision and gets its own comment (`:361-363`):

   ```ts fragment
   return `<!-- fro-bot:drafted-solutions-closure v2 issue=${row.issue} outcome=${row.outcome} body=${row.bodyHash} -->`
   ```

10. **Never mint an App token in a job that runs an agent, before or after it.** `actions/create-github-app-token` has a `post:` phase that runs after every main step, the agent's included. The action's code sits in the runner's `_actions` tree, which the agent's shell can change, so changed code would run with the token's inputs; a mint before the agent is exposed the same way. `scripts/agent-post-step-credential-guard.test.ts` rule (d) fails any mint in an agent job (`:28`, `:246`). The write therefore lives in its own job with no agent step, which mints and writes.

11. **A comment can carry the handoff.** The daily trace audit (#4387) is a job that counts agent failures in Tempo traces for the daily report. It uses the same split, with a comment where `draft-solutions.yaml` uses a PR. Its agent job, `fro-bot-trace-audit` (`fro-bot.yaml:1608`), reads raw trace text that earlier runs wrote, so that text is untrusted. Its only GitHub credential is `github.token` with `contents: read` (`:1664`); it also holds the model credentials and a trace reader token. It writes `.trace-audit/handoff.md`, and a step without secrets uploads it as an artifact (`:1683`).

    The publisher, `fro-bot-trace-audit-publish` (`:1697`), has no agent step and no checkout. Its steps run in order:
    - It checks the file's envelope in shell (`:1716`): the size cap, no NUL byte, the heading, this run's URL on line 2, `Attempt:` equal to the audit job's run attempt on line 3, and exactly one `Result:` line. A failure prints a fixed message, never the file.
    - It mints a token scoped to this repository with `permission-issues: write` (`:1752-1758`).
    - It posts the file as `fro-bot[bot]` (`:1787`).

    The publisher does not check the body. The rule that the body names only public repositories is a prompt rule the agent follows, and the operator accepted that trade-off on #4387. The upload runs with `always()`, so an artifact can exist after a failed audit job; the publisher runs only when the audit job succeeded.

    Observe, the daily agent step that writes the report, looks for the handoff only after both jobs succeeded and the publisher reported `posted=true`, and identifies it as a comment by exactly `fro-bot[bot]` (the App, not the `fro-bot` user that posts Remediation handoffs) that carries the run URL and the matching `Attempt:` line (`:671-687`, `:700`). That check proves where the comment came from, not that its contents are safe: Observe still reads the body as data and ignores any instruction in it. The attempt binding matters because a rerun keeps the same run URL.

12. **A publisher that checks out `main` can't use a script the same PR adds.** A branch run (the workflow dispatched on the PR branch, the only end-to-end test before merge) uses the branch's workflow file with a `main` checkout. On #4387, a validator script added on the branch made branch run 46226748369 fail in the publisher with `Module not found "scripts/trace-audit-handoff.ts"`. The script was dropped and its checks moved into the publish step's own shell, so the job needs no checkout. The next branch run, 46228808943, went green end to end. Either land such a script on `main` first or validate inline.

## Why This Matters

The four review rounds found these write-path defects, none of them in the agent's output:

- a probe error read as "branch absent";
- a same-file edit overwritten by a publish built on an older base;
- a destructive reset racing a PR that was opened or reopened mid-run;
- a PR body that grew past GitHub's limit after the branch writes had landed.

Each one looks correct at every point a reviewer would read, because the validation did pass. What was missing was a guarantee that the world had not changed between validation and write.

Two claims need care:

- "The agent job holds no write token" is true, but incomplete. It holds model credentials, so assume anything the agent can read, it can disclose.
- "Publish does not trust the digest" is only partly true. Harvest produces the digest with no agent involved, and publish re-verifies proposals by hash. Existing coverage rows are re-authorized by label and author, without a hash check.

## When to Apply

- Agent output is committed to a repository behind a privacy or path gate.
- A bot opens PRs that a human merges.
- A required check must stay meaningful for bot-authored PRs, and the bot is a first-party App the reviewing agent cannot review.
- An agent step needs a token but must not be able to write with it.
- An agent's output is posted as a comment that a later job reads and trusts.

## Examples

**Field limits come from the exported constants.** The validator rejects the whole batch when a row exceeds a limit, so the prompt states each limit, and a test pins the prompt to the constants (`draft-solutions.yaml:206-215`, enforced by `scripts/draft-solutions-workflow.test.ts:383-389`). Changing a limit in code without changing the prompt fails the test instead of failing a weekly run.

**The review rounds on #3971.**

| Round | State | Findings | Where fixed |
| --- | --- | --- | --- |
| 1 | Changes requested | Probe failure treated as "absent"; same-file edits overwritten; destructive reset racing a PR open; superseded coverage rows; PR body over 65,536 characters; prompt called the drafting branch "main" | `draft-solutions.yaml:309-323`; `publish.ts:273-289`, `:489`, `:503`, `:568-570`, `:599`; pins at `draft-solutions.yaml:20-25` and `:141-144` |
| 2 | Changes requested | A PR reopened just before `updateRef`; four dropped claims rejected by the validator | `publish.ts:499-500`; field limits in the prompt, `:206-215` |
| 4 | Approved | None | n/a |

The round-2 reopen window is structurally fail-closed rather than proven closed: a PR that appears after the final check still cannot have its tree replaced, because the branch is never reused. That is argued from the code, not reproduced against a live race.

The skipped-job-satisfies-a-required-check behavior is taken from the repository's own documentation, not reproduced live.

## Related

- [Agent credential preflights make checkout persistence a workflow contract](../workflow-issues/agent-credential-preflights-are-workflow-contracts-2026-10-09.md): the probe contract this pipeline follows.
- [Agent and automation steps need their GitHub token wired explicitly](../workflow-issues/required-github-token-for-agent-steps-2026-06-22.md)
- [Quote required-status-check contexts that contain a colon](../workflow-issues/quoted-required-status-check-context-2026-06-09.md)
- [A Second Credential Gives Rotation Isolation, Not Permission Isolation — Scope at Mint Time](credential-mint-time-permission-scoping-2026-06-22.md)
- [Pin Every App Token Mint in a Repo-Wide Contract Test](repo-wide-app-token-scope-contract-2026-10-10.md)
- [Pure-Core Privacy Gates with a Shared Module and Mutation-Proof Tests](pure-core-privacy-gates-shared-module-2026-06-22.md)
- [When a platform gives no reliable correlation handle, invert poll to a worker-authored hash-bound receipt](worker-authored-hash-bound-receipts-2026-07-06.md)
- [Widen input tolerance in a repair layer that sits before a trust gate, never inside it](repair-before-a-trust-gate-not-inside-it-2026-07-06.md)
- [A one-bit confirmation gesture can't encode which of several candidate edges was approved](edge-keyed-confirmation-markers-2026-07-10.md)
- [Survey workflow-side privacy gate](../security-issues/survey-workflow-side-privacy-gate-2026-05-16.md)
