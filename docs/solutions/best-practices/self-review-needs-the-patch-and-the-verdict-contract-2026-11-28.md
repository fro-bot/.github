---
title: A self-review needs the patch and the action's verdict contract
date: 2026-11-28
category: best-practices
module: .github/workflows/fro-bot.yaml
problem_type: best_practice
component: development_workflow
severity: medium
applies_when:
  - the agent reviews pull requests opened by its own account (the `fro-bot` user)
  - the review job checks out the base commit so no pull request code runs
  - a review prompt tells the agent which GitHub review event to submit
tags:
  - self-review
  - fro-bot-agent
  - verdict-frontmatter
  - git-diff
  - base-checkout
  - prompt-contract
---

# A self-review needs the patch and the action's verdict contract

When the agent reviews its own pull request from a base checkout, give it the patch and keep the
action's verdict frontmatter; let the action choose the GitHub review event.

## Context

GitHub rejects APPROVE and REQUEST_CHANGES from a pull request's own author. A repository that lets
Fro Bot review pull requests opened by the `fro-bot` user (a `User` account, not the `fro-bot[bot]`
App) therefore gets a COMMENT review. In `systematic`'s parity PR
([#1551](https://github.com/marcusrbrown/systematic/pull/1551)) the review job checked out the base
commit, so no pull request code ran, and the prompt told the agent to "submit a COMMENT review".
Fro Bot's review found three gaps, checked against `fro-bot/agent` at
[`96b57cf9`](https://github.com/fro-bot/agent/tree/96b57cf98b0bb51b6dd30f6b878cd01617a6bc2f):

- The action's diff context lists file names and line counts only, with no patch hunks
  (`src/features/agent/diff-context.ts:42-54`), and the base checkout does not hold the head.
- `gh` is not available in a pull request review run (`packages/runtime/src/agent/prompt.ts:246`).
- The action refuses a pull request review with no verdict frontmatter and posts nothing
  (`missing-verdict`, `src/features/agent/response-post.ts:533-542`). It already turns an approve or
  request-changes verdict into a COMMENT review on a self-authored pull request (`:623-655`).

## Guidance

1. Keep the base checkout with `persist-credentials: false`.
2. Fetch both commits from the event without running anything:
   `git fetch --no-tags origin "$HEAD_SHA" "$BASE_SHA"`, with the SHAs passed through `env`.
3. Tell the reviewer to read the patch with `git diff <base>...<head>` (or `git diff <base> <head>`
   without a merge base). If it cannot read the patch, it says so in the review body and issues no
   passing verdict.
4. Choose the self-review prompt from the same event-author check that chooses the base checkout. A
   separate API lookup that fails would drop the diff instruction.
5. Keep the verdict frontmatter and put blockers in the review body. Let the action choose the review
   event.

## Why This Matters

A reviewer without the patch can only read file names and the base, so it either misses changed code
or passes a change it never saw. A prompt that contradicts the response protocol can make the run post
nothing at all. Both fail without an error that anyone reads.

## When to Apply

Any repository whose Fro Bot review job admits pull requests by the `fro-bot` user, and any prompt
that names a GitHub review event.

## Examples

- `systematic` at [`b4a6596d`](https://github.com/marcusrbrown/systematic/blob/b4a6596d/.github/workflows/fro-bot.yaml):
  the fetch step, the event-author selection and the `git diff` instruction. The final review passed.
- [opencode-copilot-delegate#621](https://github.com/marcusrbrown/opencode-copilot-delegate/pull/621)
  replaced "submit a COMMENT review only" with "keep the verdict frontmatter … the action chooses the
  GitHub review event".
- Not yet covered: an end-to-end check that the reviewer reads the fetched patch. The fetch tests stub
  Git.

## Related

- `docs/solutions/best-practices/worker-authored-hash-bound-receipts-2026-07-06.md` — the 2026-11-28
  update: a dispatched protocol must fit the worker's output limit
- `docs/solutions/best-practices/agent-drafts-trusted-publish-split-2026-10-10.md` — pull requests by
  the `fro-bot[bot]` App are a separate case
