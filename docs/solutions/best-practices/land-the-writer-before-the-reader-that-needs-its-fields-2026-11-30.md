---
title: Land the writer before the reader that needs its fields
date: 2026-11-30
category: best-practices
module: packages/dispatch
problem_type: best_practice
component: development_workflow
severity: medium
applies_when:
  - a new reader depends on fields that a separate writer must start emitting
  - a reader keeps a heuristic fallback (a time window, a name match) for records that lack the new fields
  - a prompt or a script re-derives state that another component already settles
tags:
  - cross-repo-dispatch
  - trace-audit
  - producer-consumer
  - heuristic-fallback
  - dispatch-report
  - selectStateMarker
  - settleItem
---

# Land the writer before the reader that needs its fields

When a new reader depends on fields that a separate writer must start emitting, land the writer first,
or gate the reader on it. A heuristic fallback can attribute the wrong record, and the reader cannot
tell.

## Context

The trace audit's Dispatches section ([#4410](https://github.com/fro-bot/.github/pull/4410)) follows
each dispatched goal item into the target repository's run and reports what that run did. It needs the
run the dispatch started. `workflow_dispatch` returned no run ID, so the dispatcher could not record
one. [#4409](https://github.com/fro-bot/.github/pull/4409) made the dispatcher send
`return_run_details: true`, record the returned run as `runId` on the confirm write and stamp
`intentAt` on the intent write (`packages/dispatch/README.md`, "The run is the one GitHub returned,
recorded once").

The first review of #4410
([review](https://github.com/fro-bot/.github/pull/4410#pullrequestreview-6105129357)) found that the
PR's base had neither. The dispatcher wrote no `intentAt` or `runId` and discarded the dispatch
response, so every new item would take the legacy time-window match. If the real run was missing from
the window, one unrelated manual run in it became the item's run and outcome, and nothing in the report
marked the match as a guess. The review asked to rebase on the producer change or gate the section until
it lands, and to cover the no-ID response with an unrelated run in the window. The author rebased onto
#4409, and the re-review
([review](https://github.com/fro-bot/.github/pull/4410#pullrequestreview-6105365715)) recorded the
dependency as resolved.

## Guidance

1. **Land the writer first, or gate the reader on it.** Merge the producer change before the consumer,
   or keep the consumer off until it lands. Reviewing the consumer against a base that lacks the
   producer's fields tests the fallback, not the feature.
2. **Make the new field the discriminator for the fallback.** The audit prompt takes the time match only
   for a legacy row: an `epoch`, no `runId` and no `intentAt`. A row with an `intentAt` and no `runId`
   (still in `intent`, or accepted with no ID returned) gets no run attributed and no time match,
   whatever runs the window holds. A missing ID does not mean the run never happened: the audit still
   reports `answered` for a decline or counter receipt, and uses `no-run-found` only when that does not
   apply (`.github/workflows/fro-bot.yaml`, the Dispatches section of the trace-audit prompt). The field
   that says "this writer wrote me" is what turns the guess off.
3. **Test the case the fallback gets wrong.** Cover a record that has the new marker and no ID, with an
   unrelated record inside the fallback's window, and assert that the reader attributes none. Here the
   reader is a prompt, so the repository pins only the prompt text (`scripts/fro-bot-workflow.test.ts`,
   "gives an item with intentAt and no runId no run and no time lookup, even when one unrelated run sits
   in the minute"); the scenario itself is left to a live run.
4. **Correlate with the producer's own parsers, not a restatement of them.** The first #4410 prompt
   selected the last marker-shaped comment, where `selectStateMarker` selects the last valid marker, and
   accepted a receipt on an author, correlation and nonce match without the `summary` that `settleItem`'s
   parser requires. The re-review found two more gaps: a marker whose `runId` is a string passes the
   prompt's check but `selectStateMarker` rejects it and keeps an older marker, and a decline receipt
   with a string `summary` and a numeric `pr` passes the prompt's listed checks but `parseResult`
   rejects it. A report built on the prompt's copy disagrees with the dispatcher on which run and which
   state. `scripts/dispatch-report.ts` now runs `selectStateMarker` and `settleItem` over each goal's
   comments before the agent starts, and the prompt receives the settled rows as `<dispatch_rows>`
   ("never re-settle a row").

## Why This Matters

A heuristic fallback fails quietly. A time-window match that finds one run reports it as the run, and
the report reads the same whether the run is the right one or a stranger's. The reader has no signal to
act on, so the only defense is to make sure the fallback never meets a record the new writer produced.
Restated parsing fails the same way: the report and the dispatcher each look right and disagree.

## When to Apply

- A pull request adds a reader (a report, an audit, a dashboard) for fields that an open or unmerged
  change makes a writer emit.
- A reader keeps a legacy path for records written before the new fields existed.
- A prompt describes how to parse or settle a marker, receipt or status that the code already parses or
  settles.

## Related

- [When a platform gives no reliable correlation handle, invert poll to a worker-authored hash-bound receipt](worker-authored-hash-bound-receipts-2026-07-06.md): the receipt and marker contract the dispatcher's parsers enforce.
- [Agent drafts, trusted job publishes](agent-drafts-trusted-publish-split-2026-10-10.md): the publisher that posts the audit handoff.
- `packages/dispatch/README.md`, `@fro-bot/dispatch/dispatch-report`: the read-only report that reuses `selectStateMarker` and `settleItem`.
