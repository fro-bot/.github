---
title: Rotate a daily report without losing open items
date: 2027-01-01
category: workflow-issues
module: .github/workflows/fro-bot.yaml
problem_type: workflow_issue
component: development_workflow
severity: medium
applies_when:
  - a scheduled run replaces one report issue with another
  - two scheduled runs write to the same report issue
  - a never-ending report issue is replaced by one issue per day
  - a pull request description says which issues a later run will close
tags:
  - daily-report
  - report-rotation
  - carry-forward
  - concurrency
  - closing-keywords
  - migration
---

# Rotate a daily report without losing open items

## Context

Eight repositories moved from never-ending report issues, or reports that stayed open for three days, to one issue per day. The old report is the only memory of open items, so the order of writes and closes matters.

## Guidance

1. **Read the previous report, write today's, read it back, and only then close older ones.** If the write fails, close nothing and say so.
2. **When two runs share an issue, give each its own section.** A run carries items only from the latest report that has its section. It copies the other section unchanged and never adds an empty heading for it. Until the other run has reported, one line links that run's latest report.
3. **Put the report runs in one concurrency group**, and look for today's issue again just before writing.
4. **List reports in every state.** The first run of a day closes yesterday's issue before the second run has carried its items over.
5. **On migration, read the old issue's older updates too.** The newest update need not repeat every open item. Check each item's current state and keep its earliest date.
6. **Keep closing keywords away from issue numbers in the migration pull request.** GitHub acts on `closes #N` in a description at merge, even in a sentence about what a later run will do.
7. **If a list comes back full, raise the limit.** The title filter runs after the listing cap.

## Why This Matters

Closing first turns a failed write into no report at all. An empty heading for the other run makes its next run read "nothing open".

Point 6 happened in six of these pull requests. One said "The first run after this merges closes #409 and #260", and GitHub closed [#409 at merge](https://github.com/marcusrbrown/marcusrbrown.com/issues/409), before a new report existed. #260 stayed open, because the keyword applies only to the number right after it.

In two repositories that also changed what the next run would read. The prompt takes "the open one created last, or, when none is open, the closed one created last". With [containers#533](https://github.com/marcusrbrown/containers/issues/533) closed, the newest match was a closed report from March. With [renovate-config#1314](https://github.com/marcusrbrown/renovate-config/issues/1314) closed, it was a different report, open since March. Both issues were reopened before the next run.

## When to Apply

Any report, dashboard or handoff issue that a later run reads as its input.

## Examples

The `Read the issue back` step, from [sparkle#2370](https://github.com/marcusrbrown/sparkle/pull/2370) ([`.github/workflows/fro-bot.yaml:222-224`](https://github.com/marcusrbrown/sparkle/blob/1ee63195ce9caad8f51ec62017eb1629b842d3bd/.github/workflows/fro-bot.yaml#L222-L224)):

```text
3. Read the issue back. Only when it is open and holds the new report, close
   every older open report with a one-line comment linking today's. If the
   write failed, close nothing and say so in the run summary.
```

The shared group is the `'daily-report'` value at [`.github/workflows/fro-bot.yaml:46`](https://github.com/marcusrbrown/sparkle/blob/1ee63195ce9caad8f51ec62017eb1629b842d3bd/.github/workflows/fro-bot.yaml#L46):

```text
# before
(github.event_name == 'schedule' && github.event.schedule) ||
# after
((github.event_name == 'schedule' || (github.event_name == 'workflow_dispatch' && inputs.mode != 'review' && !inputs.prompt)) && 'daily-report') ||
```

The first rotations, on 2027-01-01:

| Repository | New report | What it shows |
| --- | --- | --- |
| `containers` | [#927](https://github.com/marcusrbrown/containers/issues/927) | #533 was closed five seconds after the new issue opened |
| `renovate-config` | [#1815](https://github.com/marcusrbrown/renovate-config/issues/1815) | Carried two pending approvals that no update after December 23 had repeated, and closed five older reports after the write |
| `marcusrbrown` | [#1457](https://github.com/marcusrbrown/marcusrbrown/issues/1457) | Only `## Maintenance`, and a line linking the latest autohealing report |
| `marcusrbrown.com` | [#691](https://github.com/marcusrbrown/marcusrbrown.com/issues/691) | The same |
| `sparkle` | [#2373](https://github.com/marcusrbrown/sparkle/issues/2373) | The same |
| `.dotfiles` | [#3578](https://github.com/marcusrbrown/.dotfiles/issues/3578) | Closed the four dated reports that were still open |

Not proven yet: a second run adding its section to an issue the first run opened, and the following day's run in a repository with two.

## Related

- [A title or marker does not prove who wrote a report](../security-issues/a-title-or-marker-does-not-prove-who-wrote-a-report-2027-01-01.md)
- [fro-bot/agent#2827](https://github.com/fro-bot/agent/pull/2827) adds the same read-back-then-close order.
- [Part 0 comes from the operator, not from a comment run](part-0-comes-from-the-operator-not-a-comment-run-2026-12-03.md) also asks for issue references without a closing keyword.
