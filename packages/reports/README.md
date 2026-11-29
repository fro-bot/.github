# `@fro-bot/reports`

The improvement-metrics loop, the daily digest counts, the gateway announcer and the trace-audit handoff check of the Fro Bot control plane. The loop is two jobs of `improvement-metrics.yaml`: `improvement-metrics-detect` computes a counts-only digest of codified solution classes and the proposal issues that may recur against them, and `improvement-metrics-report` upserts the perpetual report issue from that digest. `daily-digest-counts` derives the numbers the daily digest announces, and `gateway-announce` posts the invitation, survey and digest events to the gateway presence endpoint. `trace-audit-handoff` checks the file the trace-audit agent writes against a strict grammar and confirms that every repository it names is public, before the file is uploaded and again before it is posted. The package is private (`"private": true`), is never published, and exports `.ts` source with no build step, so Bun, Node strip-only loading, `tsc` and Vitest all load it as written.

It depends on `@fro-bot/core` (guards, env, JSON lines, retry, the Octokit client factory and the goke runner), `@fro-bot/privacy` (the fail-closed denylist, the redacted-ID loader and the public-output gate), `@fro.bot/wiki-write-core` (the frontmatter splitter that `improvement-metrics-detect` reads a solution doc's block through) and `yaml`. It imports no other domain package. Tests also import `@fro-bot/test-kit` (the spawn helper and the fake GitHub).

Nothing here holds a credential of its own. `improvement-metrics-report` routes every rendered surface through the public-output gate and writes nothing when the gate or the token load fails. `gateway-announce` signs the exact bytes it sends and never prints the secret, the signature, the body or the context. The detect half falls back to an empty digest and exits 0 on any failure, because detection must never fail the workflow; the report half throws on a GitHub error and exits 1. The detect-to-report digest file is an artifact contract between two jobs, so its key set and bytes do not change.

## Modules

| Subpath | Exports | Notes |
| --- | --- | --- |
| `@fro-bot/reports/improvement-metrics-core` | `buildClassKey`, `buildEdgeFingerprint`, `buildReportVersionMarker`, `parseReportVersionMarker`, `buildEdgeChecklistLine`, `parseEdgeChecklistLine`, `recoverPriorTickState`, `buildLiveStateSummary`, `parseLiveStateSummary`, `classifySourceType`, ... | Pure. The marker and checklist patterns are anchored or fixed-width and linear on a body of unclosed prefixes. |
| `@fro-bot/reports/improvement-metrics-detect`, `-cli` | `runImprovementMetricsDetect`, `computeMetrics`, `scoreCandidateLink`, `tokenizeText`, `splitFrontmatter`, `isMetricsDigest`, `loadGitAddDates`, `writeImprovementMetricsDigestFile`, ...; `improvementMetricsDetectCli`, `main` | Writes `{digest, edges}` to `IMPROVEMENT_METRICS_DIGEST_PATH` and prints a different, flat counts shape on stdout. |
| `@fro-bot/reports/improvement-metrics-report`, `-cli` | `runImprovementMetricsReport`, `renderReportBody`, `renderRunSummary`, `upsertReportIssue`, `ensureReportLabelExists`, `readDigestFile`, `trimTrailingSlashes`, `ReportRenderBlockedError`, ...; `improvementMetricsReportCli`, `main` | Gate-first: a blocked surface performs no create and no update. Writes the counts-only result to stdout and `IMPROVEMENT_METRICS_RESULT_PATH`. |
| `@fro-bot/reports/daily-digest-counts`, `-cli` | `deriveCounts`, `runDailyDigestCounts`; `dailyDigestCountsCli`, `main` | Never throws: a read or derive failure prints `count_status: "error"`. Counts the prior UTC day's surveys. An archived public row is counted in `repos_archived`, not in `repos_tracked`, and its survey date is not counted. |
| `@fro-bot/reports/gateway-announce`, `-cli` | `announce`, `runCli`, `runGatewayAnnounce`, `isEventType`, `EVENT_TYPES`; `gatewayAnnounceCli`, `main` | The HMAC payload is `v`, `event_type`, `fired_at`, `context`, `rendered_text`, signed as `<timestamp>.<body>`. `runCli` takes the context from `EVENT_CONTEXT_JSON` or, with `event`, from a typed builder; the builders keep the key order of the `jq` blocks they replaced, so the signed bytes did not change. The `daily_digest` context is `repos_tracked`, `surveys_today`, an optional `repos_archived` and `report_url`, in that order: `repos_archived` comes from `REPOS_ARCHIVED` with the same digits-only rule as the other counts, and an absent or invalid value leaves the field out instead of failing the announce. The gateway ignores keys it does not know, so it drops `repos_archived` until it renders it. |
| `@fro-bot/reports/trace-audit-handoff`, `-cli` | `validateHandoff`, `validateHandoffGrammar`, `parseTraceClasses`, `MAX_HANDOFF_BYTES`, `MAX_REPOSITORIES`, `PARTIAL_REASONS`, `FAILED_REASONS`; `runTraceAuditHandoff`, `isPublicOnGithub`; `traceAuditHandoffCli`, `main` | The grammar is pure: size and characters, the four header lines, the class section (every class of `trace-classes.json`, in file order, with its exact key and fix home) and the `other` items, each line one exact form with fixed reasons, counts, `owner/name` repositories, run links `https://github.com/<listed repo>/actions/runs/<digits>` and placeholder-only query templates. `validateHandoff` then asks `isPublic` about each distinct repository; a throw counts as not public. A rejection is a code and at most a line number, never text of the file. |

## CLIs

Each command declares `readOnly`, a static capability: `true` unless the command can mutate GitHub, `data`, an external service, or a tracked path in the checkout. A caller-supplied artifact path, `$GITHUB_OUTPUT`, the step summary and stdout do not count.

| CLI | Caller and argv | `readOnly` | Outputs and exit codes |
| --- | --- | --- | --- |
| `improvement-metrics-detect` | `improvement-metrics.yaml`: no argv, no pipe, `bash -Eeuo pipefail {0}` | `true` | The digest file (`.digest.state`, `.edges`), not stdout. Stdout is the flat result (`windowDays` to `gitHistoryUnavailable`) and is never redirected onto the digest path. Any failure falls back to an empty digest and exit 0. |
| `improvement-metrics-report` | `improvement-metrics.yaml`: no argv, `bash -Eeuo pipefail {0}`; the job is skipped on a dry run | `false` | Result file `.outcome .tokenLoadFailure .digestReadFailure`. An empty or missing `GITHUB_TOKEN` with a readable digest throws a message-only error, exit 1, and no result file. |
| `daily-digest-counts` | `fro-bot.yaml`: `metadata/repos.yaml "$TODAY_UTC"`, inside `RESULT="$(...)"` under `set -euo pipefail` | `true` | Stdout `.repos_tracked .surveys_today .repos_archived .count_status`; stderr `daily-digest-counts: ...`. Exit 0 on every data error, with `count_status: "error"`. The date is the second positional, else `TODAY_UTC`, else the UTC clock. |
| `gateway-announce` | `poll-invitations.yaml`, `survey-repo.yaml`, `fro-bot.yaml`: `--event <name>` and env only, each step-if gated | `false` | Stdout one JSON result; stderr `gateway-announce: ...`. Exit 0 on every outcome: the kill switch, a missing `EVENT_TYPE`, malformed context JSON, an `--event` context that cannot be built, a non-2xx, and any argv. |
| `trace-audit-handoff` | `fro-bot.yaml`: no argv; inputs `TRACE_AUDIT_HANDOFF_FILE`, `TRACE_AUDIT_RUN_URL`, `TRACE_AUDIT_ATTEMPT`, optional `TRACE_AUDIT_CLASSES_FILE` (default `trace-classes.json`) and `GITHUB_TOKEN`, a plain `run:` step in the trace-audit job (before the upload) and in the publish job (before the mint) | `true` | Stdout `trace-audit-handoff: ok` and exit 0, or one `::error::trace-audit-handoff: <code>[ line <n>]` line and exit 1. The Octokit client logs nothing, so a repository name never reaches the log. |

Argv that matches nothing declared, `--help` included, is a usage error: exit 1 and usage on stderr, with nothing run. `gateway-announce` sets its usage and error codes to 0, so no argv can fail a step; it posts nothing on a usage error. `gateway-announce` has two input sources. The workflow steps pass `--event daily_digest`, `invitation_accepted` or `survey_completed`, and the builder for that event reads the env the step sets: `REPOS_TRACKED`, `SURVEYS_TODAY` and `REPORT_URL`; `INVITATIONS_ACCEPTED` and `INVITATIONS_REPOS` (a JSON array of `{owner, name}` objects); `REPO_OWNER`, `REPO_NAME`, `REPO_SLUG` and `WIKI_PAGES_CHANGED` (empty means 0). Counts are non-negative integers written in digits. The older source, `EVENT_TYPE` with `EVENT_CONTEXT_JSON`, still works for callers that build their own JSON. `--event` together with either of those variables is refused (`failure: "conflicting-input"`, exit 0, no post). The kill switch is checked first, before a builder validates anything. A builder that cannot build its context prints one fixed line, `gateway-announce: <event> context invalid`, and a `::warning::` annotation with the same text, returns `failure: "invalid-context"`, makes no network call and exits 0; no input value is printed. `scripts/gateway-announce-steps.test.ts` checks that each step sets exactly the env names its builder reads.

A bare `-` is not read as a positional, so `daily-digest-counts metadata/repos.yaml -` runs as if the date were absent.

## Package diagram

```mermaid
C4Component
  title Components of @fro-bot/reports

  Container_Boundary(reports, "@fro-bot/reports") {
    Component(daily_digest_counts, "daily-digest-counts", "TypeScript", "Counts public repos, public archived repos and the surveys of the prior UTC day from metadata/repos.yaml; never throws")
    Component(daily_digest_counts_cli, "daily-digest-counts-cli", "TypeScript", "goke CLI; read-only; two optional positionals")
    Component(gateway_announce, "gateway-announce", "TypeScript", "HMAC-signed POST to the gateway presence endpoint; best-effort, one retry")
    Component(gateway_announce_cli, "gateway-announce-cli", "TypeScript", "goke CLI; POSTs; exits 0 on every outcome")
    Component(trace_audit_handoff, "trace-audit-handoff", "TypeScript", "Strict grammar of the trace-audit handoff file; confirms each named repository is public")
    Component(trace_audit_handoff_cli, "trace-audit-handoff-cli", "TypeScript", "goke CLI; read-only; prints ok or one fixed error code")
    Component(improvement_metrics_core, "improvement-metrics-core", "TypeScript", "Report states, class keys, edge fingerprints, markers and checklist lines; pure")
    Component(improvement_metrics_detect, "improvement-metrics-detect", "TypeScript", "Computes the metrics digest and edge list from solution docs and proposal issues")
    Component(improvement_metrics_detect_cli, "improvement-metrics-detect-cli", "TypeScript", "goke CLI; read-only")
    Component(improvement_metrics_report, "improvement-metrics-report", "TypeScript", "Renders the public-safe report and upserts the perpetual issue; gate-first")
    Component(improvement_metrics_report_cli, "improvement-metrics-report-cli", "TypeScript", "goke CLI; writing")
  }

  System_Ext(entrypoints, "scripts/<name>.ts", "Six-line entrypoints run by workflows")
  System_Ext(core, "@fro-bot/core", "cli, env, guards, json, retry, github")
  System_Ext(privacy, "@fro-bot/privacy", "capture-learnings-privacy, redacted-ids, status-truth-public-output")
  System_Ext(wwc, "@fro.bot/wiki-write-core", "frontmatter splitter")
  System_Ext(github, "GitHub", "REST API")
  System_Ext(gateway, "Gateway", "Presence endpoint, HMAC-signed POST")

  Rel(entrypoints, daily_digest_counts_cli, "main")
  Rel(entrypoints, gateway_announce_cli, "main")
  Rel(entrypoints, improvement_metrics_detect_cli, "main")
  Rel(entrypoints, improvement_metrics_report_cli, "main")
  Rel(entrypoints, trace_audit_handoff_cli, "main")
  Rel(daily_digest_counts_cli, daily_digest_counts, "imports")
  Rel(gateway_announce_cli, gateway_announce, "imports")
  Rel(improvement_metrics_detect, improvement_metrics_core, "imports")
  Rel(improvement_metrics_detect_cli, improvement_metrics_detect, "imports")
  Rel(improvement_metrics_report, improvement_metrics_core, "imports")
  Rel(improvement_metrics_report, improvement_metrics_detect, "imports")
  Rel(improvement_metrics_report_cli, improvement_metrics_report, "imports")
  Rel(trace_audit_handoff_cli, trace_audit_handoff, "imports")
  Rel(daily_digest_counts, core, "imports")
  Rel(daily_digest_counts_cli, core, "runs on")
  Rel(gateway_announce, core, "imports")
  Rel(gateway_announce_cli, core, "runs on")
  Rel(trace_audit_handoff_cli, core, "runs on")
  Rel(improvement_metrics_detect, core, "imports")
  Rel(improvement_metrics_detect, privacy, "imports")
  Rel(improvement_metrics_detect, wwc, "imports")
  Rel(improvement_metrics_detect_cli, core, "runs on")
  Rel(improvement_metrics_report, core, "imports")
  Rel(improvement_metrics_report, privacy, "imports")
  Rel(improvement_metrics_report_cli, core, "runs on")
  Rel(improvement_metrics_detect, github, "reads")
  Rel(improvement_metrics_report, github, "writes")
  Rel(gateway_announce, gateway, "POSTs")
  Rel(trace_audit_handoff_cli, github, "reads")

  UpdateRelStyle(entrypoints, daily_digest_counts_cli, $offsetX="41", $offsetY="-16")
  UpdateRelStyle(entrypoints, gateway_announce_cli, $offsetX="55", $offsetY="35")
  UpdateRelStyle(entrypoints, improvement_metrics_detect_cli, $offsetX="9", $offsetY="-32")
  UpdateRelStyle(entrypoints, improvement_metrics_report_cli, $offsetX="17", $offsetY="-49")
  UpdateRelStyle(entrypoints, trace_audit_handoff_cli, $offsetX="40", $offsetY="-60")
  UpdateRelStyle(daily_digest_counts_cli, daily_digest_counts, $offsetX="15", $offsetY="11")
  UpdateRelStyle(gateway_announce_cli, gateway_announce, $offsetX="-10", $offsetY="32")
  UpdateRelStyle(improvement_metrics_detect, improvement_metrics_core, $offsetX="37", $offsetY="38")
  UpdateRelStyle(improvement_metrics_detect_cli, improvement_metrics_detect, $offsetX="73", $offsetY="-21")
  UpdateRelStyle(improvement_metrics_report, improvement_metrics_core, $offsetX="62", $offsetY="-50")
  UpdateRelStyle(improvement_metrics_report, improvement_metrics_detect, $offsetX="79", $offsetY="-32")
  UpdateRelStyle(improvement_metrics_report_cli, improvement_metrics_report, $offsetX="32", $offsetY="-3")
  UpdateRelStyle(trace_audit_handoff_cli, trace_audit_handoff, $offsetX="20", $offsetY="30")
  UpdateRelStyle(daily_digest_counts, core, $offsetX="-39", $offsetY="-7")
  UpdateRelStyle(daily_digest_counts_cli, core, $offsetX="-27", $offsetY="-43")
  UpdateRelStyle(gateway_announce, core, $offsetX="67", $offsetY="-25")
  UpdateRelStyle(gateway_announce_cli, core, $offsetX="-61", $offsetY="15")
  UpdateRelStyle(trace_audit_handoff_cli, core, $offsetX="-20", $offsetY="45")
  UpdateRelStyle(improvement_metrics_detect, core, $offsetX="6", $offsetY="37")
  UpdateRelStyle(improvement_metrics_detect, privacy, $offsetX="23", $offsetY="-39")
  UpdateRelStyle(improvement_metrics_detect, wwc, $offsetX="-30", $offsetY="25")
  UpdateRelStyle(improvement_metrics_detect_cli, core, $offsetX="-76", $offsetY="-43")
  UpdateRelStyle(improvement_metrics_report, core, $offsetX="50", $offsetY="-22")
  UpdateRelStyle(improvement_metrics_report, privacy, $offsetX="-57", $offsetY="4")
  UpdateRelStyle(improvement_metrics_report_cli, core, $offsetX="33", $offsetY="-36")
  UpdateRelStyle(improvement_metrics_detect, github, $offsetX="28", $offsetY="-33")
  UpdateRelStyle(improvement_metrics_report, github, $offsetX="58", $offsetY="-10")
  UpdateRelStyle(gateway_announce, gateway, $offsetX="79", $offsetY="21")
  UpdateRelStyle(trace_audit_handoff_cli, github, $offsetX="60", $offsetY="-20")
```

## Adding a module

Add `src/<name>.ts` and an `exports` entry in `package.json`. A CLI adds `src/<name>-cli.ts`, which is the only kind of module that imports `@fro-bot/core/cli`, and a six-line `scripts/<name>.ts` that calls its `main`. Tests sit beside the module and import it by relative path. Then do all of these:

- Classify the module in `stryker.config.json` (`mutate`) or `mutation-guards.json` (`not-mutated`, with a measured score). A `mutate` entry also joins exactly one list under `shards` in `mutation-guards.json`.
- A test that reaches a file write or a git call passes only test-owned temp paths, as the working directory and the target. A function that accepts `cwd` passes it to every child process it starts.
- Time any regex that GitHub-controlled or agent-controlled text reaches in `src/regex-scaling.test.ts`, with a long run and with many separate matches in one document, and prove each input reaches the code under test.
- Update this diagram, the root `README.md` graph and `llms.txt`.
