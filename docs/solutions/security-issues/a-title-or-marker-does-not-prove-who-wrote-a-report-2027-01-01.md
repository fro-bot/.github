---
title: A title or marker does not prove who wrote a report
date: 2027-01-01
category: security-issues
module: .github/workflows/fro-bot.yaml
problem_type: security_issue
component: development_workflow
symptoms:
  - A daily report is found by its title or a body marker, with no author check
  - An issue from any account could be read, carried forward, reused or closed as a report
root_cause: missing_validation
resolution_type: workflow_improvement
severity: medium
applies_when:
  - a run finds its earlier report by title or by a marker in the body
  - a run reads, reuses or closes an issue it believes it opened
tags:
  - untrusted-input
  - trust-gate
  - issue-author
  - daily-report
  - gh-issue-list
  - prompt-contract
---

# A title or marker does not prove who wrote a report

## Problem

Anyone can open an issue with a report's title, or copy its marker. A run that finds reports that way can carry a stranger's text into the next report, or edit or close their issue. Require the author that publishes your reports, at every place that selects one.

## Symptoms

- No exploit was seen. A [title search on 2027-01-01](https://github.com/search?q=%22Daily+Autohealing+Report%22+in%3Atitle+is%3Aissue+org%3Afro-bot+org%3Abfra-me+user%3Amarcusrbrown+-author%3Afro-bot+-author%3Aapp%2Ffro-bot+-author%3Aapp%2Fgithub-actions+-author%3Amarcusrbrown&type=issues), repeated for the other report titles, found no public report from an outside account. It did not search bodies for markers.
- In `fro-bot/agent`, any open issue that carried the marker without today's title would have been closed ([fro-bot/agent#2827](https://github.com/fro-bot/agent/pull/2827)).

## What Didn't Work

One general sentence beside the old instructions. The first [review of #4649](https://github.com/fro-bot/.github/pull/4649#pullrequestreview-6581441319) found that the close clause still said "every older open issue whose title starts with", and that the digest job still looked up the report by title alone.

## Solution

Check the author inside each clause that selects. In `fro-bot/.github` at [`3b8af048`](https://github.com/fro-bot/.github/blob/3b8af04844fa072a482b13c4e0a7854b073a4445/.github/workflows/fro-bot.yaml):

| Place | Line | Check |
| --- | --- | --- |
| `OBSERVE_OUTPUT`, general rule | `.github/workflows/fro-bot.yaml:1159-1162` | `--author fro-bot`, then `author.login` |
| `OBSERVE_OUTPUT`, close clause | `.github/workflows/fro-bot.yaml:1167-1170` | "that `fro-bot` opened" |
| `Remediation handoff` comment target | `.github/workflows/fro-bot.yaml:2064-2067` | `--author fro-bot`; post nothing when there is no report |
| Trace handoff publisher, `reports=` | `.github/workflows/fro-bot.yaml:2292` | `--author fro-bot` (already present) |
| `Discover daily report URL` step | `.github/workflows/fro-bot.yaml:2636-2644` | `--author fro-bot` (added) |

```text
# before
report back, and only then CLOSE every older open issue whose title starts
# after
report back, and only then CLOSE every older open issue that `fro-bot` opened
```

`fro-bot/agent` requires author, exact title and marker together ([`.github/workflows/fro-bot.yaml:90-92`](https://github.com/fro-bot/agent/blob/1e2592cc3148cc7259d7d2650a3629b0eb4b45bc/.github/workflows/fro-bot.yaml#L90-L92), the `A report is` rule). Eleven more repositories got the same author check, among them [bfra-me/.github#3069](https://github.com/bfra-me/.github/pull/3069), [sparkle#2370](https://github.com/marcusrbrown/sparkle/pull/2370), [vbs#953](https://github.com/marcusrbrown/vbs/pull/953) and [mothership#280](https://github.com/marcusrbrown/mothership/pull/280).

## Why This Works

GitHub sets the author. The person who opens an issue chooses only the title and the body.

The author to trust is the account whose token publishes:

| Publisher | `gh issue list --author` | `author.login` in the JSON |
| --- | --- | --- |
| A user token | `fro-bot` | `fro-bot` |
| `GITHUB_TOKEN` | `github-actions[bot]` | `app/github-actions` |
| A GitHub App | `<slug>[bot]` | `app/<slug>` |

`--author app/<slug>` returned nothing with `gh` 2.108.0, and no error.

## Prevention

- Search the workflow for every read, edit, comment, link and close of a report, and put the check in each.
- When the publishing token changes, update the filter. `fro-bot/agent` reports were authored by `fro-bot[bot]` [on 2026-12-05](https://github.com/fro-bot/agent/issues/2548) and by `fro-bot` [on 2026-12-06](https://github.com/fro-bot/agent/issues/2566). A filter for one of them does not see the other.
- After adding a filter, confirm that the next run still finds and closes the previous report. A wrong author value fails silently.

The prompt rules are instructions to an agent, pinned by string tests in `scripts/fro-bot-workflow.test.ts`. Only the two workflow steps enforce the filter in code.

## Related Issues

- [Rotate a daily report without losing open items](../workflow-issues/rotate-a-daily-report-without-losing-open-items-2027-01-01.md)
- [Say what a rule prevents before you roll it out](../workflow-issues/say-what-a-rule-prevents-before-you-roll-it-out-2027-01-01.md): why this check shipped with no incident, and a related one did not.
- [A verified commit authenticates the committer, not the author](a-verified-commit-authenticates-the-committer-not-the-author-2026-11-16.md)
