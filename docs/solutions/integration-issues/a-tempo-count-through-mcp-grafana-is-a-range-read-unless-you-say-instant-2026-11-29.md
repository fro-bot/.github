---
title: A Tempo count through mcp-grafana is a range read unless you say instant
date: 2026-11-29
category: integration-issues
module: .github/workflows/fro-bot.yaml
problem_type: integration_issue
component: tooling
severity: medium
symptoms:
  - "The trace audit reported tool-permission-refused as 21 where an instant read of the same query and window gives 20"
  - "A search_tempo_traces result below its limit carries no sign of whether every search job finished"
root_cause: wrong_api
resolution_type: code_fix
tags:
  - tempo
  - grafana
  - mcp-grafana
  - traceql
  - trace-audit
  - query-tempo-metrics
  - range-vs-instant
  - search-completeness
---

# A Tempo count through mcp-grafana is a range read unless you say instant

Count with `query_tempo_metrics` using `type: "instant"`. The default, `range`, returns step-aligned buckets whose first one can start before your window, so a sum of them can count spans outside it.

## Problem

The daily trace audit (#4387) is a job that counts agent failures in Tempo traces by failure class (for example `tool-permission-refused`), through the `traces-grafana` MCP server. Its counts came out one too high. Separately, on this deployment a search that returns fewer traces than its limit can't be shown complete.

## Symptoms

- Scheduled run 46234309711 reported `tool-permission-refused` as 21 across seven public repositories. Re-running the agent's exact query and window as an instant read, with the inputs taken from the audit's own trace, returns 20. The extra span is one `marcusrbrown/infra` rejection from the bucket before the window.
- The prompt did not name a type, so the result depended on the model's choice. In the earlier branch run 46228808943 the agent passed `type: "instant"` on its own and counted correctly (15, matching an instant re-read).
- On this deployment's `/api/ds/query` path, `search_tempo_traces` returns `{"traces": [...]}` with no `metrics` block and no partial-results note.

## What Didn't Work

- Looking for a setting that brings the completion metrics back. mcp-grafana picks its search path from the Grafana version alone, and no option forces the older datasource-proxy path, which keeps them.

## Solution

**Counts.** The range response returned 5-minute buckets (the query's `step`), and the audit's sum included the first one. That bucket is aligned down to a boundary before the window starts: the traced query started at 06:38:00Z and its first sample is stamped 06:35:00Z. #4396 makes the prompt name the type (`.github/workflows/fro-bot.yaml:509-512`):

> runs it through `query_tempo_metrics` with `type: "instant"`, never `range`: a range read sums step buckets whose first bucket starts before the window and can count spans outside it.

The pin in `scripts/fro-bot-workflow.test.ts:3186` changed with it.

**Search completeness.** This one has no local fix. On Grafana 12.3 or later, or when the version is unknown, mcp-grafana sends `search_tempo_traces` through Grafana's `/api/ds/query` (`tools/tempo_ds_query.go`, `tempoDSQuerySearchSince = [2]int{12, 3}`). The Tempo datasource's non-streaming search parses the response's job counts and drops them before it builds frames (`pkg/tempo/search.go`, `Search` and `transformTraceSearchResponse`). The partial-results note that mcp-grafana added in #1407 reads those counts, so it can't appear on this path. The deployment runs Grafana 13.3.2 with mcp-grafana 2.4.0. Two upstream issues track it: [grafana/grafana-tempo-datasource#325](https://github.com/grafana/grafana-tempo-datasource/issues/325) asks for the counts on the traces frame, and [grafana/mcp-grafana#1727](https://github.com/grafana/mcp-grafana/issues/1727) asks mcp-grafana to read them.

Until both ship, the audit prompt treats a search slice that returns fewer traces than its limit as finished. A slice at the limit is split in halves down to 15 minutes, and a 15-minute slice still at the limit leaves that failure class `unknown`. This is an accepted gap as of 2026-11-29: a search cut short by unfinished jobs can still read as complete. Only `repeated-identical-call` and the discovery reconciliation count through search; every other class is counted with an instant metrics read. Re-check the two upstream issues before building on search completeness.

## Why This Works

An instant query evaluates once over exactly the window it is given. A range query returns a series of buckets aligned to the step, so its sum can include spans from before the window.

## Prevention

- Name the query type in any prompt or code that counts through `query_tempo_metrics`, and pin it in a test.
- When a count is off by a little near a window edge, compare the range buckets with an instant read of the same query and window. Read the agent's own tool inputs from its trace first; that is how the range type was found here.
- When a tool moves behind another API, check each guarantee it used to give. Here the lost guarantee was search completeness.

## Related Issues

- [Agent drafts, trusted job publishes](../best-practices/agent-drafts-trusted-publish-split-2026-10-10.md): the trace audit's job split.
