---
title: A program's Project starts private until the start run makes it public
date: 2026-12-03
category: workflow-issues
module: .agents/skills/cross-repo-program
problem_type: workflow_issue
component: development_workflow
severity: medium
symptoms:
  - "The operator could not open Project 3, although tracker #4442 linked it"
  - "The tracker issue was not an item of its own Project"
root_cause: missing_workflow_step
resolution_type: documentation_update
tags:
  - cross-repo-program
  - github-projects
  - visibility
  - program-start
  - bootstrap
---

# A program's Project starts private until the start run makes it public

## Problem

The `cross-repo-program` skill's step 3 created the program's Project and recorded its URL in the
tracker issue, but never set its visibility. A Project owned by the `fro-bot` user is created
private, so the operator could not open Project 3 from tracker
[#4442](https://github.com/fro-bot/.github/issues/4442), and the tracker issue was not on its own
board.

## Symptoms

- [Start run 46699405719](https://github.com/fro-bot/.github/actions/runs/46699405719) ran
  `gh project create --owner fro-bot` and then added fields, with no visibility change.
- Project 2, from the harness-tools pilot, was public only because that start run
  ([45990614724](https://github.com/fro-bot/.github/actions/runs/45990614724)) chose on its own to
  run `gh project edit 2 --owner fro-bot --visibility PUBLIC`. Neither the skill nor the start
  prompt asked for it, and the next start did not repeat it.

## What Didn't Work

Relying on the model to remember a step that one earlier run improvised. A step that is not in the
procedure does not happen reliably.

## Solution

[#4457](https://github.com/fro-bot/.github/pull/4457) changes step 3 of the skill to, in order:

1. record the Project URL in the tracker issue body;
2. `gh project edit <number> --owner fro-bot --visibility PUBLIC`;
3. `gh project item-add <number> --owner fro-bot --url <tracker issue URL>`, so the issue's
   Projects sidebar shows the board.

Recording the URL first means a run that stops partway leaves a recorded Project, and a resumed
start repairs only the missing visibility and item.

Adding the tracker issue as an item broke a count. Bootstrap wakes on "a confirmed repo has no
Project item", so the tracker card made `fro-bot/.github` look bootstrapped whenever a program
confirmed that repository. The preflight now drops the exact tracker issue before both checks:

```ts
// packages/status-truth/src/rollout-tracker-snapshot.ts
const otherItems = items.filter(
  item => !(item.content_repo.toLowerCase() === trackerRepo.toLowerCase() && item.content_number === trackerNumber),
)
```

Domain programs read part issues from `otherItems` too, and the tracker's bootstrap prompt says "a
Project item other than the tracker issue itself". In a non-domain program, any other issue from
the same repository still counts; in a domain program, only a verified part issue counts.

## Why This Works

Visibility is now a written step, and the step that makes a new fact true (the tracker is a Project
item) comes with the change to every check that counts Project items.

## Prevention

- `scripts/agent-skills.test.ts` pins the three step-3 commands and their order.
- `packages/status-truth/src/rollout-tracker-snapshot.test.ts` covers a tracker-only Project that
  still bootstraps the tracker's repository, a separate issue that suppresses it, a tracker name in
  another case, and a domain program whose tracker body read fails.
- When a procedure adds a new item to a board or list, find every check that counts that list
  before merging.

## Related

- [autonomous-rollout-tracker-workflow-2026-06-17.md](autonomous-rollout-tracker-workflow-2026-06-17.md)
- [a-closing-keyword-in-a-pr-body-closes-the-issue-whatever-the-sentence-means-2026-11-28.md](a-closing-keyword-in-a-pr-body-closes-the-issue-whatever-the-sentence-means-2026-11-28.md)
