---
title: A closing keyword in a PR body closes the issue, whatever the sentence means
date: 2026-11-28
category: workflow-issues
module: .agents/skills/cross-repo-program
problem_type: workflow_issue
component: development_workflow
severity: medium
applies_when:
  - a pull request body or commit message mentions an issue that must stay open
  - generated text describes a cleanup or rollback step for an issue
  - a fix PR quotes the phrase that caused an earlier accidental close
symptoms:
  - "Merging start PR #4358 closed tracker issue #4357, which reopened 5 min 39 s later"
  - "The body named the tracker in a sentence about what to do if the PR were closed without merging"
root_cause: missing_validation
resolution_type: documentation_update
tags:
  - closing-keywords
  - pull-request
  - program-start
  - tracker-issue
  - cross-repo-program
---

# A closing keyword in a PR body closes the issue, whatever the sentence means

In any PR body that mentions an issue which must stay open, never put a closing keyword right before
the reference. GitHub acts on the keyword and the reference, not on the sentence around them.

## Context

A domain-program start PR names the tracker issue and the Project it created, so an operator can
remove both if the PR is rejected. The first one, [#4358](https://github.com/fro-bot/.github/pull/4358),
said: "If this PR is closed without merging, close #4357 and delete Project 2." Its merge at 11:47:46Z
on 2026-11-27 closed tracker [#4357](https://github.com/fro-bot/.github/issues/4357) at 11:47:49Z,
with the merger as the actor. The tracker bootstrapped while its issue was closed and reopened it at
11:53:28Z.

## Guidance

GitHub closes the referenced issue when a pull request that targets the default branch merges and its
description carries a closing keyword before the reference
([linking a pull request to an issue](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue)).
The keywords are `close`, `closes`, `closed`, `fix`, `fixes`, `fixed`, `resolve`, `resolves` and
`resolved`, with or without a colon, before `#n` or `OWNER/REPO#n`. A condition around them ("if this
PR is closed without merging") does not stop it, and neither does quoting.

Describe the step without the pattern. The cross-repo-program skill now gives the start PR one fixed
sentence ([#4360](https://github.com/fro-bot/.github/pull/4360), skill step 4):

```text
If this PR is closed without merging, the tracker issue #<n> and Project <number> are to be removed:
close the issue and delete the Project.
```

`scripts/agent-skills.test.ts` pins that sentence and scans the whole skill body for the keyword
pattern, including the qualified `OWNER/REPO#n` form and, as a precaution, an issue URL.

## Why This Matters

The close is silent and happens on merge, when nobody is reading the body. For a tracker issue it
flips the state that other automation keys on. The fix PR repeated the mistake: one version of the
#4360 description quoted the phrase and linked #4357 again, and it was edited out before merge.

## When to Apply

- Any PR body or squash-merge commit message that mentions an issue meant to stay open, including
  examples, quotes and rollback notes.
- Templates and skills that make an agent write PR bodies: pin the safe sentence with a test.

## Examples

- Unsafe: `close #4357`, `Closes: fro-bot/.github#4357`.
- Safe: "the tracker issue #4357 is to be removed: close the issue", or a plain reference with no
  keyword in front of it.

## Related

- `.agents/skills/cross-repo-program/SKILL.md`, step 4
- `docs/plans/2026-11-25-001-feat-foreman-domain-programs-plan.md`, Unit 7 Results
