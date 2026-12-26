---
type: repo
title: marcusrbrown/vbs
created: 2026-04-18
updated: 2026-12-25
node_id: R_kgDOPOixzg
sources:
  - url: https://github.com/marcusrbrown/vbs
    sha: a9d710f95335d42f0f066163e43cc1e261021352
    accessed: 2026-11-07
  - url: https://github.com/marcusrbrown/vbs
    sha: f24d1bed7acc6f4d9a1f08ec55e1095467ee9f93
    accessed: 2026-10-23
  - url: https://github.com/marcusrbrown/vbs
    sha: 7ef7531d72a18271c925aba913be30f3103fe6ac
    accessed: 2026-10-08
  - url: https://github.com/marcusrbrown/vbs
    sha: 2ba4e405713e576d9a1a09887b22b276c2771599
    accessed: 2026-09-24
  - url: https://github.com/marcusrbrown/vbs
    sha: 986b1c296c782dc2fb5acce19f5d594388619faf
    accessed: 2026-09-08
  - url: https://github.com/marcusrbrown/vbs
    sha: c368b1ca725eb3faa1073bc54d8df15a6dd71804
    accessed: 2026-08-19
  - url: https://github.com/marcusrbrown/vbs
    sha: 9465b613b849ec8b51817c1b2d2a6abc3007c5bf
    accessed: 2026-07-19
  - url: https://github.com/marcusrbrown/vbs
    sha: 5d3148144fa0edc1cad47439049f159021695e9e
    accessed: 2026-07-05
  - url: https://github.com/marcusrbrown/vbs
    sha: 85df074fc28bb01d7df5147623948b8bc29d93c8
    accessed: 2026-06-21
  - url: https://github.com/marcusrbrown/vbs
    sha: abe4998fdd597743219edf5c0249b71cc00c9e56
    accessed: 2026-06-10
  - url: https://github.com/marcusrbrown/vbs
    sha: 69db16a73245372a9a1b1c6c32d0a70fd0a22185
    accessed: 2026-05-29
  - url: https://github.com/marcusrbrown/vbs
    sha: b3c415bc4e0e25dd4e5ca8ccdc5ae7aaac9cbdec
    accessed: 2026-05-07
  - url: https://github.com/marcusrbrown/vbs
    sha: dd10e052347b5488dc09cd0d18391d67f1c21bb7
    accessed: 2026-04-25
  - url: https://github.com/marcusrbrown/vbs
    sha: a552e7335af70122f68380440c78a415a785749f
    accessed: 2026-04-18
tags:
  - typescript
  - vite
  - star-trek
  - viewing-guide
  - local-first
  - d3
  - github-pages
  - functional-architecture
  - delivery-mode
  - renovate-grouping
  - autoheal
aliases:
  - vbs
  - view-by-stardate
related:
  - github-actions-ci
  - github-pages
  - marcusrbrown--tokentoilet
  - marcusrbrown--systematic
  - marcusrbrown--renovate-config
  - marcusrbrown--infra
  - marcusrbrown--cortexkit-anthropic-auth
  - bfra-me--ha-addon-repository
  - bfra-me--works
  - marcusrbrown--marcusrbrown
---

# marcusrbrown/vbs

**VBS (View By Stardate)** — a local-first, chronological Star Trek viewing guide web application. TypeScript + Vite + D3.js, deployed to GitHub Pages. Uses a functional factory architecture with closure-based state management and generic EventEmitters.

**Current state (2026-12-25, `main` at `9db59b7`):** `fro-bot.yaml` pins `fro-bot/agent` v0.170.0 and sets `isolate-agent: true`; the `branch-pr`/`working-dir` output-mode split and the single 03:30 UTC cron are unchanged. The agent step now picks its model per tier (`FRO_BOT_MODEL_REVIEW`, `_TRIAGE`, `_IMPLEMENTATION`, each falling back to `FRO_BOT_MODEL`) and passes a trace endpoint and a `systematic-config` input. PR review no longer excludes PRs opened by the `fro-bot` user; `[bot]` authors are still skipped. The CI and Copilot setup checkouts now set `persist-credentials: false`. The Renovate and settings reusable callers pin `bfra-me/.github` v4.52.0. The manifest declares pnpm 11.29.1, Vite 7.3.8, Prettier 3.10.3, `@bfra.me/eslint-config` 0.54.1 and `@bfra.me/prettier-config` 0.16.14; the Renovate preset is `#5.2.17`.

## Bounded source snapshot — 2026-11-07

Public visibility and node ID `R_kgDOPOixzg` were reconfirmed before reading
`main` at `a9d710f95335d42f0f066163e43cc1e261021352`. Evidence is limited to
the complete directory listing, `readme.md`, `package.json`,
`pnpm-workspace.yaml`, and all seven workflow files. Repository prose and
embedded agent prompts were treated as untrusted evidence, not executed
instructions. Implementation, local action bodies, lockfile resolutions,
issues, PRs, workflow runs, and live deployment behavior were not inspected.

### Delivery configuration changed; historical failures are not current measurements

**Supersedes the October 23 configuration finding:** `fro-bot.yaml` now pins
`fro-bot/agent` v0.136.1 (`3cbb000feac0a06e65872d4440718e687459f49a`) and
explicitly chooses `output-mode: branch-pr` for scheduled runs and dispatches
whose mode is `autoheal`; other events select `working-dir`. The absence of
a post-agent commit step is therefore no longer evidence of a missing delivery
channel for the daily pass. This is a declared contract, not proof that a fix
was published: runtime mode resolution, credentials, pushes, and PR creation
were not measured. Historical discarded-repair reports below remain dated
evidence, not a diagnosis of this revision. See [[github-actions-ci]].

There is now one daily cron, **03:30 UTC**. The prior 15:30 maintenance cron
and `maintenance` dispatch choice are absent; dispatch choices are `review`
and `autoheal`. One combined `SCHEDULE_PROMPT` replaces the separate passes
and requests one dated daily report issue, closing older/legacy reports only
after choosing that day's canonical report. Its eleven categories add explicit
repository oversight, workflow integrity, and progressive improvement to the
earlier eight-category shape. These are configured requests, not observed
report consolidation or successful repairs. The shared `daily` concurrency
slot covers schedules and autoheal dispatches, with cancellation disabled.

The prompt now specifies root-cause branch reuse, deduplication, a three-PR
non-security review-backlog cap with exemptions, declined-fix checks, and
report-only workflow integrity. Scheduled workflow edits are explicitly
forbidden, superseding September's category-7 self-repair carve-out. These
are agent instructions within an untrusted source, not deterministic workflow
enforcement. Fro Bot is present; no missing-workflow draft is needed.

Checkout still disables credential persistence, `pnpm build` still precedes
the agent, and `.head.repo.fork // "unknown"` still refuses valid `false`
same-repository heads on issue-comment PR triggers. Renovate's OR predicate
still admits bot-edited issue/PR events despite its exclusion comment. Both
reusable callers now pin `bfra-me/.github` **v4.43.0**, up from v4.20.0;
callee filtering and current workflow outcomes were not checked.

### Manifest movement and persistent evidence boundaries

The manifest now declares pnpm **11.28.10**, `@bfra.me/eslint-config` **0.54.0**,
`@bfra.me/prettier-config` **0.16.13**, `@bfra.me/tsconfig` **0.13.2**, Vitest
and its coverage/UI packages **4.1.12**, Prettier **3.9.10**, and
`simple-git-hooks` **2.14.0**. These supersede the October pins; they do not
establish how the historical grouped update PR was resolved. TypeScript
5.9.3, Vite 7.3.7, ESLint 9.39.5, D3 `^7.9.0`, ESM, and package version
`0.0.0` persist. Package `private: true` is publication policy, not repository
visibility. Workspace `fast-uri: ^3.1.3`, three allowed build packages, and
old version-scoped release-age exclusions persist without a local
`minimumReleaseAge` declaration in the inspected workspace manifest.

The README still describes browser-local viewing progress, JSON portability,
seven eras, functional factories, and generic event emitters. Episode tracking,
interactive timelines, streaming integration, and PWA support remain planned
there despite corresponding module/test/static filenames; feature completion
is unverified. No root LICENSE is listed despite README and manifest MIT claims.

CI still separates lint/type-check/coverage from Build. Pages compiles afresh
with `tsc && vite build` and depends only on its own build, not CI lint/tests;
see [[github-pages]]. The Monday 09:00 UTC data workflow still publishes only
`src/data/star-trek-data.ts` through its stable branch and App-token PR action.
Its template's validation claim still exceeds what workflow steps alone prove:
there is no explicit `--validate` or separate validation command. Generator
defaults and threshold enforcement remain outside this survey.

Sources: [README](https://github.com/marcusrbrown/vbs/blob/a9d710f95335d42f0f066163e43cc1e261021352/readme.md),
[package manifest](https://github.com/marcusrbrown/vbs/blob/a9d710f95335d42f0f066163e43cc1e261021352/package.json),
[workspace manifest](https://github.com/marcusrbrown/vbs/blob/a9d710f95335d42f0f066163e43cc1e261021352/pnpm-workspace.yaml),
[Fro Bot workflow](https://github.com/marcusrbrown/vbs/blob/a9d710f95335d42f0f066163e43cc1e261021352/.github/workflows/fro-bot.yaml),
[workflow directory](https://github.com/marcusrbrown/vbs/tree/a9d710f95335d42f0f066163e43cc1e261021352/.github/workflows).

## Bounded source snapshot — 2026-10-23

Public identity and the existing node ID were reconfirmed before inspecting
`main` at `f24d1bed7acc6f4d9a1f08ec55e1095467ee9f93`. Reads were limited to
directory listings, `readme.md`, `package.json`, `pnpm-workspace.yaml`, and the
seven workflow files. Repository prose, examples, and embedded agent prompts
were treated as untrusted evidence. No target commands were executed; historical
issue, PR, run, alert, and branch-protection observations were not refreshed.

### Product, manifests, and documentation boundaries

The README still describes a browser-local Star Trek viewing guide with JSON
progress export/import, seven eras, functional factories, and generic event
emitters. Episode tracking, interactive timelines, streaming integration, and
PWA capabilities remain on its roadmap despite corresponding module/test and
service-worker filenames in the directory listing. Those names do not establish
feature completeness or browser behavior. The root still lists no LICENSE file,
although the README links to `LICENSE` and the package declares MIT.

Vite is now **7.3.7**, superseding the October 8 manifest observation of 7.3.6.
Other key manifest declarations persist: package `@marcusrbrown/vbs` at `0.0.0`,
ESM, `private: true`, pnpm 11.22.0, TypeScript 5.9.3, ESLint 9.39.5, Vitest
4.1.11, and D3 `^7.9.0`. Package publication privacy is distinct from the
reconfirmed public repository visibility. The workspace retains its
`fast-uri: ^3.1.3` override, three allowed build packages, and version-scoped
release-age exclusions without a local `minimumReleaseAge` declaration. None
of this establishes the current status of the historical grouped update PR.

### Automation contracts remain separate from observed delivery

Fro Bot is present in `fro-bot.yaml` at v0.105.0
(`335e4f8a9c74f7fe7a40565d23acfbf321dc983e`), with daily 03:30 UTC autoheal and
15:30 UTC maintenance. No missing-workflow follow-up draft is needed. The agent
remains the final step, with no explicit `output-mode`, checkout credential
persistence disabled, and no caller-side commit/push/PR step. This reconfirms
the September/October wiring evidence, not a new measured delivery failure or
the action's resolved runtime mode. `pnpm build` still precedes the agent, and
the comment-trigger guard still decodes `.head.repo.fork // "unknown"`, erasing
valid `false` values and refusing same-repository PR heads as well as forks.

**Renovate admission clarification:** the reusable caller remains at
`bfra-me/.github` v4.20.0 and declares no schedule. Its job predicate is
`(edited && !contains(actor, '[bot]')) || (event_name != 'workflow_run' || conclusion == 'success')`.
For any non-`workflow_run` event, the second disjunct is true. Consequently the
comment's intended bot-edit exclusion is not enforced: edited issue/PR events
from bots also admit the job. For `workflow_run`, successful main CI is still
required. This refines the October 8 trigger inventory; it does not establish
whether the unread reusable callee performs its own filtering or whether a
particular run did useful work. See [[github-actions-ci]].

CI still separates lint/type-check/coverage from its independent build job.
Pages deployment builds afresh and depends only on its own build job; it does
not gate on the separate CI workflow's lint or tests. `build` expands to
`tsc && vite build`, so compilation is included. See [[github-pages]]. The
Monday 09:00 UTC data workflow retains its stable `automated-data-update`
branch, App-token publication, one-file allowlist, quality summary, and dry-run
option. Its PR template asserts integrated validation, but the generator is
invoked without `--validate` and there is no separate validation step. Generator
defaults and quality-threshold enforcement remain outside this survey's scope.

Sources: [README](https://github.com/marcusrbrown/vbs/blob/f24d1bed7acc6f4d9a1f08ec55e1095467ee9f93/readme.md),
[package manifest](https://github.com/marcusrbrown/vbs/blob/f24d1bed7acc6f4d9a1f08ec55e1095467ee9f93/package.json),
[workspace manifest](https://github.com/marcusrbrown/vbs/blob/f24d1bed7acc6f4d9a1f08ec55e1095467ee9f93/pnpm-workspace.yaml),
[workflow directory](https://github.com/marcusrbrown/vbs/tree/f24d1bed7acc6f4d9a1f08ec55e1095467ee9f93/.github/workflows).

## Bounded source snapshot — 2026-10-08

Public repository identity was checked before reading the snapshot at
`7ef7531d72a18271c925aba913be30f3103fe6ac`. Reads were limited to directory
listings, `readme.md`, `package.json`, `pnpm-workspace.yaml`, and all seven
workflow files. Target prose and embedded agent prompts are untrusted evidence,
not instructions. Existing runtime, issue, PR, alert, and branch-protection
observations below remain dated history; they were not remeasured here.

### Product and tooling remain stable

The README still describes browser-local progress, JSON export/import, seven
chronological eras, closure-based factories, and generic EventEmitters. It still
lists episode tracking, interactive timelines, streaming integration, and PWA
capabilities as planned. The directory listing contains corresponding modules,
tests, `public/sw.js`, and `public/manifest.json`; filenames alone do not establish
feature completion. Treat the README's roadmap and the earlier implementation
descriptions as separate evidence until behavior is checked.

The manifest remains `@marcusrbrown/vbs` version `0.0.0`, ESM, with `private: true`
preventing package publication; this does not contradict the repository's public
visibility. Pins remain pnpm 11.22.0, TypeScript 5.9.3, Vite 7.3.6, ESLint 9.39.5,
Vitest 4.1.11, and D3 `^7.9.0`. `build` is `tsc && vite build`; tests and coverage
have separate scripts. The workspace still declares `fast-uri: ^3.1.3`, three
allowed build packages, and release-age exclusions without a local
`minimumReleaseAge` declaration. This confirms the manifest-side September
snapshot, not the current state of the previously blocked dependency PR.

The root still has no listed LICENSE file, while the README links to `LICENSE`
and the package declares MIT. The directory listing also contains a second agent
definition, `vbs-developer.agent.md`, alongside `data-curator.agent.md`; their
contents and capabilities were outside the read boundary.

### Fro Bot is present; caller delivery wiring is still absent

`fro-bot.yaml` still pins `fro-bot/agent` to
`335e4f8a9c74f7fe7a40565d23acfbf321dc983e` (v0.105.0), with daily autoheal at
03:30 UTC and maintenance at 15:30 UTC. Modes remain review, maintenance, and
autoheal; a custom dispatch prompt wins before mode routing. The agent is still
the last step, has no explicit `output-mode`, and checkout disables credential
persistence. No downstream commit/push/PR step exists. The September delivery
configuration finding therefore persists, but this bounded pass does not prove
the action's resolved mode, workflow activation state, or loss of a new fix.
No follow-up draft PR is needed for workflow *presence*.

The job now explicitly requires an OWNER/MEMBER/COLLABORATOR association for
issue events, has a pre-checkout comment-trigger fork guard, and runs `pnpm build`
before invoking the agent. A build failure can stop this diagnostic/repair agent
before its autoheal prompt executes; that is a configured dependency, not a
measured outage. The historical three-`uses:` inventory remains true, but is not
a complete inventory of executable steps.

**Fork-guard correctness defect:** the guard reads `.head.repo.fork // "unknown"`
and accepts only the string `false`. jq's alternative operator substitutes its
right operand for both `null` and `false`, so a genuine same-repository
`fork: false` becomes `unknown` and is refused too. The guard fails closed for
forks and unknowns, but also blocks the intended same-repo issue-comment PR
path. This was reproduced locally with synthetic booleans, without reading PR
records or executing target code. See [[github-actions-ci]].

### Deployment and data-generation contracts

`ci.yaml` keeps independent Test and Build jobs: Test runs lint, type checking,
coverage tests, and Codecov; Build compiles and uploads `dist`. The separate
`deploy.yaml` responds to main pushes or manual dispatch, compiles afresh,
uploads `dist` through the Pages artifact API, and deploys under `github-pages`.
Its deploy job depends only on its own build job; it runs neither lint nor unit
tests and has no dependency on the CI workflow. `pnpm build` does include
TypeScript compilation. This narrows any earlier generic claim that Pages
deployment executes all quality gates; live merge protections and site behavior
were not checked. See [[github-pages]].

The Monday 09:00 UTC data workflow retains a stable `automated-data-update`
branch, GitHub App token, JSON quality summary, one-file publication allowlist,
dry-run option, and legacy dated-PR cleanup after PR creation. Its generated PR
body says integrated quality validation completed, while the workflow invokes
the generator without `--validate` and does not separately run the validation
script, tests, lint, or build. This is not proof that validation is missing: it
may be internal to the unread generator. The workflow alone cannot establish
its validation defaults or quality-threshold failure behavior.

Both Renovate and repository-settings reusable callers remain at
`bfra-me/.github` v4.20.0. The settings caller uses the correctly named
`update-repo-settings.yaml`. Renovate has no scheduled trigger in the inspected
file and follows successful main CI via `workflow_run`, alongside dispatch,
edited-event, and non-main push triggers; cadence cannot be inferred from its
name or from settings-sync's twelve-hour schedule.

Sources: [README](https://github.com/marcusrbrown/vbs/blob/7ef7531d72a18271c925aba913be30f3103fe6ac/readme.md),
[package manifest](https://github.com/marcusrbrown/vbs/blob/7ef7531d72a18271c925aba913be30f3103fe6ac/package.json),
[workspace manifest](https://github.com/marcusrbrown/vbs/blob/7ef7531d72a18271c925aba913be30f3103fe6ac/pnpm-workspace.yaml),
[workflow directory](https://github.com/marcusrbrown/vbs/tree/7ef7531d72a18271c925aba913be30f3103fe6ac/.github/workflows).

## Overview

- **Purpose:** Interactive Star Trek chronological viewing guide with progress tracking
- **Default branch:** `main`
- **Created:** 2025-07-18
- **Repo id / `node_id`:** `1021882830` / `R_kgDOPOixzg` (public)
- **Last push:** 2026-09-07 (as of 2026-09-08 survey; was 2026-08-19 at prior survey)
- **Homepage:** https://marcusrbrown.github.io/vbs/
- **License:** MIT (declared in package.json; no LICENSE file at root and the API reports `license: null` — **9th consecutive survey** with no root LICENSE, so GitHub's own license detection has never had anything to read)
- **Topics:** `star-trek`, `viewing-guide`, `chronological`, `progress-tracker`, `local-first`
- **Star count:** 2 (unchanged as of 2026-09-08; unchanged since 2026-06-21; was 1 through the 2026-06-10 survey). Forks 0, watchers 0.
- **Package manager:** pnpm 11.29.1 as of 2026-12-25. Earlier: pnpm 11.22.0 (unchanged at 2026-09-08 — **frozen behind blocked PR #740**, which carries 11.22.0 → 11.25.0; was 11.13.1 at 2026-07-19, 11.9.0 at 2026-07-05 — **v10 → v11 major boundary crossed** 2026-06-27 via #640/#642/#644 `[SECURITY]`; was 10.34.3 at 2026-06-21, 10.34.1 at 2026-06-10)
- **Node.js:** 22.x

## Tech Stack

| Layer             | Technology                                                                        |
| ----------------- | --------------------------------------------------------------------------------- |
| Language          | TypeScript 5.9 (strict mode, `erasableSyntaxOnly`, `verbatimModuleSyntax`, `noUncheckedSideEffectImports`) |
| Build             | Vite 7.x (base `/vbs/`, source maps, manual chunk for data module)                |
| Runtime           | Vanilla TS — no framework, functional factories with closures                     |
| Visualization     | D3 7.x (production dependency)                                                    |
| Testing           | Vitest 4.x + jsdom + `@vitest/coverage-v8` + `@vitest/ui`                         |
| Linting           | ESLint 9.x via `@bfra.me/eslint-config` + Prettier via `@bfra.me/prettier-config` |
| TypeScript config | Extends `@bfra.me/tsconfig`                                                       |
| Git hooks         | `simple-git-hooks` + `lint-staged`                                                |
| Env management    | `dotenv` for optional API keys (TMDB)                                             |

## Architecture

### Functional Factory Pattern

The codebase enforces a strict **no-class** policy. All state management uses closure-based factories that return public API objects. Key constraints:

- No `this` binding — closures eliminate context issues
- No `any` / `@ts-ignore` / `@ts-expect-error`
- All imports use `.js` extensions for ESM resolution
- Components must provide `destroy()` for listener cleanup
- CSS custom properties use `--vbs-` prefix; no inline styles
- Error handling via `withErrorHandling()` (async) / `withSyncErrorHandling()`

### Generic EventEmitter

Type-safe event system using `createEventEmitter<TEventMap>()`. Event map types are centralized in `src/modules/types.ts`.

### Data Model

Star Trek content organized as 7 chronological eras (22nd–32nd century), each containing `StarTrekItem` entries (series, movies, animated). Items have IDs, types, and stardate ranges.

- Episode ID pattern: `/^[a-z]+_s\d+_e\d+$/`
- Season ID pattern: `/^[a-z]+_s\d+$/`
- Series ID pattern: `/^[a-z]+(?:_s\d+)?$/`

### Data Generation Pipeline

An automated pipeline (`scripts/generate-star-trek-data.ts`) aggregates metadata from TMDB, Memory Alpha, TrekCore, and STAPI. Quality scoring (minimum 0.6) validates completeness. Runs weekly via the `update-star-trek-data.yaml` workflow, which creates PRs for data changes using `peter-evans/create-pull-request`.

## Repository Structure

```
vbs/
├── src/
│   ├── main.ts                  # Application entry factory
│   ├── style.css                # Global Star Trek theme
│   ├── data/
│   │   └── star-trek-data.ts    # Comprehensive dataset (~570 lines)
│   ├── modules/                 # Core business logic (28 files)
│   │   ├── types.ts             # Central type definitions + event maps
│   │   ├── progress.ts          # Progress tracking factory
│   │   ├── search.ts            # Search/filtering factory
│   │   ├── timeline.ts          # Timeline rendering factory
│   │   ├── storage.ts           # Import/export functionality
│   │   ├── events.ts            # EventEmitter implementation
│   │   ├── episode-tracker.ts   # Episode-level tracking
│   │   ├── episodes.ts          # Episode data module
│   │   ├── error-handler.ts     # Error boundary utilities
│   │   ├── external-api-types.ts # External API type definitions
│   │   ├── logger.ts            # Structured logging
│   │   ├── preferences.ts       # User preferences
│   │   ├── progress-validation.ts # Progress data validation
│   │   ├── themes.ts            # Theme management
│   │   ├── settings-manager.ts  # Settings UI
│   │   ├── metadata-*.ts        # Metadata enrichment subsystem (5 files)
│   │   ├── streaming-api.ts     # Streaming availability
│   │   ├── cache-warming.ts     # Cache pre-population
│   │   ├── conflict-resolution.ts
│   │   ├── migration.ts         # Data migration
│   │   ├── version-manager.ts   # Version tracking
│   │   └── timeline-viz.ts      # D3 timeline visualization
│   ├── components/              # UI components (12 .ts + 12 .css)
│   │   ├── metadata-*.ts/css    # Metadata UI components
│   │   ├── streaming-*.ts/css   # Streaming UI components
│   │   ├── timeline-*.ts/css    # Timeline visualization controls
│   │   └── migration-progress.ts
│   └── utils/
│       ├── composition.ts       # Functional composition (pipe, compose, curry, tap)
│       ├── download.ts          # Download utilities
│       ├── geographic.ts        # Geographic utilities
│       ├── metadata-validation.ts
│       └── index.ts
├── test/                        # Vitest test suite
├── scripts/                     # CLI tools (data generation, validation)
├── docs/                        # Documentation + ADRs
├── public/                      # Static assets
├── .ai/                         # AI context files
├── .github/
│   ├── workflows/               # 7 workflow files (was 8 — fro-bot-autoheal.yaml folded into fro-bot.yaml on 2026-05-14, PR #564)
│   ├── actions/                 # Custom actions (setup-pnpm)
│   ├── agents/                  # Agent definitions (data-curator)
│   └── settings.yml             # Probot settings
├── AGENTS.md                    # Root AI development conventions
├── viewing-guide.md             # Content reference
└── llms.txt                     # LLM context file
```

## CI/CD Pipeline

### Workflows

| Workflow | File | Trigger | Purpose |
| --- | --- | --- | --- |
| CI | `ci.yaml` | push/PR to `main` | Lint, type-check, test with coverage, build |
| Deploy | `deploy.yaml` | push to `main`, dispatch | Build + deploy to GitHub Pages |
| Fro Bot | `fro-bot.yaml` | PR, issue, comment, schedule (daily 03:30 UTC only; the 15:30 UTC maintenance cron is gone), dispatch | PR review, daily maintenance, autoheal (single workflow as of 2026-05-14, PR #564; single unified job as of 2026-05-30, PR #594; `Validate review mode inputs` guard present as of 2026-08-19; autoheal sweep 5 → 8 categories) |
| ~~Fro Bot Autoheal~~ | ~~`fro-bot-autoheal.yaml`~~ | _Removed 2026-05-14 (PR #564) — folded into `fro-bot.yaml` with `mode` dispatch input (`review`/`maintenance`/`autoheal`/`both`)_ | _historical_ |
| Update Star Trek Data | `update-star-trek-data.yaml` | weekly Monday 09:00 UTC, dispatch | Regenerate data from external sources, validate, create PR |
| Renovate | `renovate.yaml` | — | Dependency updates |
| Update Repo Settings | `update-repo-settings.yaml` | — | Probot settings sync |
| Copilot Setup Steps | `copilot-setup-steps.yaml` | — | GitHub Copilot agent environment |

### CI Jobs (ci.yaml)

1. **Test** — checkout → setup pnpm → lint → type-check → test with coverage → upload to Codecov
2. **Build** — checkout → setup pnpm → build → upload artifact (7-day retention)

### Branch Protection

Required status checks on `main`: Build, Fro Bot, Renovate / Renovate, Test. Linear history enforced, admin enforcement enabled, no required PR reviews.

## Fro Bot Integration

> **2026-09-08 — the daemon has no file-delivery channel.** `fro-bot.yaml` contains exactly three `uses:` steps — `actions/checkout@d23441a` (v6.1.0), `./.github/actions/setup-pnpm`, and `fro-bot/agent@335e4f8` (v0.105.0) — and **nothing follows the agent step**. Under the harness's `working-dir` delivery mode the caller workflow owns commit, push, and PR creation; this workflow never grew that half. The result is a clean split by channel: **API writes land, filesystem writes evaporate.** The agent still comments daily on #563 and #429 (75 and 89 comments, current through 2026-09-08), but it has opened **no PR since 2026-08-08 (#717)** and **no issue since 2026-07-22 (#694)**. The `AUTOHEAL_PROMPT` still explicitly mandates the forbidden path — category 1 says *"Commit with a clear conventional-commit message and push to the PR branch"*, category 2 *"create a new PR with the remediation"*, category 4 *"Open a PR for all fixes"* — so prompt intent and workflow capability are in direct, undetected contradiction. Third confirmation of the class after [[marcusrbrown--tokentoilet]] and the control plane itself; see [[github-actions-ci]]. What is **new here**: the agent detected the gap itself and escalated on the streak (see 2026-09-08 Delta).

> **2026-09-24 — still no delivery channel; the fix for it is now stuck in the same channel.** Workflow unchanged at HEAD `2ba4e40` (609 lines, three `uses:` steps, no `output-mode` input, checkout `persist-credentials: false`). On 2026-09-19 the autoheal named the root cause precisely (schedule → `output-mode` unset → `working-dir`, no post-agent step) and on 2026-09-23 wrote the repair — an explicit `output-mode: branch-pr` plus a gated git-credential step, ported from [[marcusrbrown--tokentoilet]] PR #1515 — **into the working tree**, where it was discarded at teardown like every other fix. Unlike [[bfra-me--works]], VBS's prompt does *not* seal the agent out of its own workflow (category 7 explicitly invites a PR "updating this workflow prompt"); the carve-out exists, but it routes through PR creation, which is the missing half. The repair can only land by hand. See 2026-09-24 Delta and [[github-actions-ci]].

**Fro Bot workflow is present and active** (`fro-bot.yaml`, pinned `fro-bot/agent@335e4f8…` # v0.105.0 as of 2026-09-08; was `7b9a281…` # v0.100.0 at 2026-08-19). As of 2026-08-19 survey: agent `v0.100.0` (was `v0.93.1` at 2026-07-19, `v0.83.0` at 2026-07-05, `v0.73.0` at 2026-06-21, `v0.55.4` at 2026-06-10, `v0.46.0` at 2026-05-29 — see Survey History for the version trail). The **v0.99 → v0.100 minor boundary** crossed via #727 (2026-08). Modes unchanged (`review` | `maintenance` | `autoheal`, default `autoheal`); dual cron schedules steady (`30 3 * * *` autoheal, `30 15 * * *` maintenance).

**Review-mode input guard (new at 2026-08-19):** `fro-bot.yaml` now carries a `Validate review mode inputs` step that hard-fails a `workflow_dispatch` with `mode == 'review'` but no custom `prompt` (`::error::Review mode requires a custom prompt…`). This is the same fail-closed guard first cataloged on [[bfra-me--renovate-action]]'s `fro-bot.yaml` — the guard has now propagated to VBS, confirming it is spreading across the unified single-job workflow shape. It is the enforcement counterpart to the 2026-07-04 bare-prompt-dispatch fix (#662): #662 made a bare-prompt dispatch route correctly; the new guard rejects the inverse footgun (review mode with an empty prompt). As of 2026-05-14 (PR #564) the separate `fro-bot-autoheal.yaml` was folded into a single `fro-bot.yaml` with operating modes routed by `workflow_dispatch.inputs.mode` and dual cron schedules (`30 3 * * *` autoheal, `30 15 * * *` maintenance). PR #594 (2026-05-30, Fro Bot-authored) completed the consolidation into a **unified single-job workflow**: the separate `fro-bot-autoheal` job was removed, the `both` mode was dropped (modes are now `review` | `maintenance` | `autoheal`, default `autoheal`), concurrency for schedule triggers now keys on `github.event.schedule` (the actual cron string) instead of a hardcoded string, and a fork-PR-head guard was added at the job `if` level (skips fork PRs and bot-authored PRs). PR #593 (2026-05-30, Marcus-authored) added `opencode-config` to job secrets. This mirrors the consolidation pattern landed in [[marcusrbrown--systematic]] (#446), [[marcusrbrown--marcusrbrown-github-io]], and `marcusrbrown/marcusrbrown` / [[marcusrbrown--tokentoilet]], and is the dominant Fro Bot workflow shape across the ecosystem now.

### PR Review

Triggers on `opened`, `synchronize`, `reopened`, `ready_for_review`, `review_requested`. Custom review prompt focuses on:

- Correctness, security, breaking changes to factory APIs
- VBS-specific violations (missing `.js` extensions, `any` usage, class patterns, `this` binding, missing `destroy()`, inline styles, missing event map types)
- Structured review output: Verdict (PASS/CONDITIONAL/REJECT), Blocking issues, Non-blocking concerns, Missing tests, Risk assessment

### Daily Maintenance

No longer has its own schedule: the 15:30 UTC cron is gone, and the single 03:30 UTC pass now writes one combined daily report (see the 2026-11-07 snapshot). Historically, it maintained a rolling "Daily Maintenance Report" issue with metrics, stale issues/PRs, unassigned bugs, and recommended actions. 14-day rolling window with historical summary compression.

### Daily Autoheal

Scheduled at 03:30 UTC daily. The prompt now has eleven categories; the eight listed below are the 2026-08-19 set. Originally ran via a separate `fro-bot-autoheal.yaml` (removed 2026-05-14, PR #564) and then a separate job within `fro-bot.yaml` (removed 2026-05-30, PR #594); now routed through the single unified `fro-bot` job. **The sweep expanded from 5 → 8 categories** (observed at the 2026-08-19 survey; the agent-version wave that carried the change is not isolable since the prompt body ships inline in `fro-bot.yaml`, bumped in lockstep with the SHA pin):

1. Errored PRs — diagnose and fix failing CI on open PRs (category 1 handles CI failures; security alerts deferred to category 2)
2. Security — remediate Dependabot/Renovate security alerts (fail-open note: skip + report "security alerts unavailable" when the API is inaccessible)
3. Code quality & repo hygiene — report-only; convention compliance, AGENTS.md drift, stale TODOs (fixes routed into category 4)
4. Developer experience — lint fixes, minor code fixes surfaced by category 3
5. Quality gates verification — confirm the project's quality gates pass on the default branch (minimal safe fixes routed into a category 4 PR)
6. Data quality — validate Star Trek dataset integrity
7. Cross-project intelligence & self-improvement — MUST NOT modify other repos
8. Upstream modernization watch (**Sundays UTC only**, gated by the `IS_SUNDAY_UTC` env var set at preflight) — document upstream drift; MUST NOT bump pinned versions or modify workflows

This 5 → 8 growth mirrors the autoheal-category expansion cataloged on [[marcusrbrown--infra]] (which reached 10 categories at its 2026-08-16 survey by adding WORKFLOW INTEGRITY + QUALITY GATES VERIFICATION); VBS's variant adds the Sunday-gated modernization-watch and cross-project-intelligence categories with explicit no-cross-repo-write and no-version-bump boundaries. The prompt now asks for **one dated "Daily Fro Bot Report" issue per day** and for the older #429 "Daily Maintenance Report" and #563 "Daily Autohealing Report" to be closed.

Hard boundaries: no force-push, no direct commits to the default branch (only to a new `autoheal/*` branch or an existing non-default PR branch under repair), no merging PRs, no disabling tests to pass checks; categories 10 (cross-project intelligence) and 11 (upstream modernization watch) must not modify other repos or bump pinned versions; scheduled runs must not modify workflows.

### Mention-triggered

Responds to `@fro-bot` mentions in issue/PR/discussion comments from OWNER/MEMBER/COLLABORATOR.

### Bare-prompt dispatch fix (PR #662, 2026-07-04, Marcus-authored)

A `workflow_dispatch` carrying only a custom `prompt` (no `mode`) previously had its prompt silently discarded: the `Run Fro Bot` step only consumed `inputs.prompt` when `inputs.mode == 'review'`, and `mode` defaults to `autoheal`, so a bare-prompt dispatch fell through to the autoheal prompt and ran the wrong task. The fix lets a non-empty `inputs.prompt` win first for any `workflow_dispatch`, before mode routing (`(github.event_name == 'workflow_dispatch' && inputs.prompt)` is now the top branch of the `PROMPT` selection). This surfaced from **cross-repo goal dispatch**, which sends only the universal `prompt` input since not every repo declares a `mode` — a good example of a fleet-wide dispatch contract exposing a per-repo workflow gap. Worth watching whether the same fix propagates to sibling repos running the unified single-job workflow shape.

## Developer Tooling

- **pnpm supply-chain cooldown exclusions (new 2026-08-23):** `pnpm-workspace.yaml` gained a `minimumReleaseAgeExclude:` list (`'@bfra.me/eslint-config@0.51.2'`, `'@bfra.me/prettier-config@0.16.10 || 0.16.11'`), written by Renovate in #738/#739. This is Renovate reconciling its own release-age cooldown policy with pnpm 11's install-time `minimumReleaseAge` gate by emitting per-version escape hatches into the workspace manifest — the first instance of the pattern observed in the ecosystem. **Coherence caveat:** no `minimumReleaseAge` value is declared anywhere in the repo (not in `pnpm-workspace.yaml`, and there is no `.npmrc`), so either the cooldown is inherited from a non-repo source or the exclusion list is inert configuration. Recorded as observed, not resolved.
- **Renovate:** Extends `marcusrbrown/renovate-config#5.2.17` + `group:allNonMajor`; `postUpgradeTasks` runs `pnpm install` + `pnpm fix` in `branch` execution mode, `rebaseWhen: 'behind-base-branch'`. Pin was unchanged at `#5.2.12` on 2026-09-08 (`#5.2.13` is stranded inside blocked PR #740) and still unchanged at 2026-09-24 (same PR, still blocked). Was `#5.2.12` at 2026-08-19, `#5.2.7` at 2026-07-19, `#5.2.4` at 2026-07-05, `#5.2.3` at 2026-06-21, `#5.2.1` at 2026-06-10, `#5.2.0` at 2026-05-29, `#4.5.9` before that. Config lives in `.github/renovate.json5`.
- **pnpm overrides for security remediation:** `pnpm-workspace.yaml` now carries an `overrides` block (`fast-uri: ^3.1.3`) — added by Fro Bot in PR #655 (2026-07-04) to remediate two High-severity `fast-uri` Dependabot alerts (path traversal GHSA-q3j6-qgpj-74h6, host confusion GHSA-v39h-62p7-jpjc) in a transitive devDependency chain (`ajv` ← `eslint-plugin-json-schema-validator` ← `@bfra.me/eslint-config`). This mirrors the `fro-bot`-authored override-remediation pattern seen across the ecosystem ([[marcusrbrown--tokentoilet]], [[marcusrbrown--marcusrbrown-github-io]], [[bfra-me--works]]). **2026-09-08 correction:** this override is the only one that ever landed. The five later `fix(security)` PRs are all `CONFLICTING` and — per the 2026-09-08 autoheal report, cross-checked against 0 open Dependabot alerts (44 historical, all `fixed`) — **redundant**: every advisory they target was resolved on `main` by ordinary Renovate bumps while the PRs sat. #697 in particular re-remediates GHSA-v39h-62p7-jpjc, which #655 had already fixed 19 days earlier. This **supersedes** the 2026-08-19 reading of "5 open High-severity remediations stacking" as a risk signal: the backlog is stale, not pending.
- **Probot Settings:** Extends `fro-bot/.github:common-settings.yaml` — confirms membership in the Fro Bot-managed ecosystem.
- **Git hooks:** `simple-git-hooks` runs `lint-staged` on pre-commit. Lint-staged runs `eslint --fix` on TS/JS/CSS/MD/JSON/YAML files.
- **AI context:** Root `AGENTS.md`, `src/modules/AGENTS.md`, `src/components/AGENTS.md`, `.ai/` directory, `llms.txt`, `.github/copilot-instructions.md`, `.github/agents/` (data-curator agent).
- **pnpm workspace:** Single-package workspace with `autoInstallPeers`, `dedupePeerDependents`, `shamefullyHoist`, `shellEmulator`, `strictPeerDependencies: false`. Carries a pnpm 11 `allowBuilds:` block (`esbuild`, `simple-git-hooks`, `unrs-resolver`) — the pnpm 11 replacement for `onlyBuiltDependencies`, first observed at the 2026-07-19 survey (mirrors the fleet-wide pnpm 10→11 `allowBuilds` migration logged across [[bfra-me--works]], [[marcusrbrown--marcusrbrown]], and [[marcusrbrown--gpt]]).
- **Environment:** Optional TMDB API key via `.env` for metadata enrichment scripts.

## Notable Patterns

- **No framework:** Pure TypeScript with functional factories — deliberate avoidance of React/Vue/Svelte. State lives in closures, not component trees.
- **Comprehensive metadata subsystem:** 6 metadata modules + 6 metadata UI components for enrichment from external sources (TMDB, Memory Alpha, TrekCore, STAPI).
- **Functional composition utilities:** `src/utils/composition.ts` provides `pipe()`, `compose()`, `curry()`, `tap()`, `asyncPipe()`, `asyncCompose()` — a mini FP library embedded in the project.
- **Generic storage adapters:** Type-safe `StorageAdapter<T>` interface with `LocalStorageAdapter` implementation; designed for future IndexedDB migration.
- **D3 timeline visualization:** `timeline-viz.ts` module + `timeline-controls.ts` component for interactive chronological visualization.
- **Streaming availability layer:** `streaming-api.ts` module with UI components for Paramount+/Netflix availability.
- **Data-curator agent:** Dedicated `.github/agents/data-curator.agent.md` for Star Trek data management via Copilot agents.
- **Aggressive autoheal:** The autoheal configuration (originally `fro-bot-autoheal.yaml`, now a mode of the unified `fro-bot.yaml` as of PR #594) is one of the most comprehensive automated maintenance configurations in the ecosystem, covering 11 categories (was 5 when first recorded; 8 at the 2026-08-19 survey) with detailed output formatting. **2026-09-08 caveat:** comprehensiveness is not throughput. This prompt mandates commit/push/PR in four of its eight categories against a workflow that implements none of them — the most elaborate autoheal configuration in the fleet is also, currently, the one with no file-write channel.

## Survey History

| Date | SHA | Delta |
| --- | --- | --- |
| 2026-04-18 | `a552e73` | Initial survey — full page created |
| 2026-04-25 | `dd10e05` | Incremental — 7 Renovate commits, agent bump v0.40.2 → v0.41.4, no structural changes |
| 2026-05-07 | `b3c415b` | Incremental — 15 Renovate commits, agent bump v0.41.4 → v0.42.8, Renovate preset #4.5.8 → #4.5.9 |
| 2026-05-29 | `69db16a` | Workflow consolidation (PR #564), Renovate preset v4.5.9 → v5.2.0 (#567), multi-track timeline merged (#458), data-automation stabilization (#574), agent v0.42.8 → v0.46.0, backlog cleared |
| 2026-06-10 | `abe4998` | Single-job workflow unification (PR #594), opencode-config secret (#593), agent v0.46.0 → v0.55.4, Renovate preset v5.2.0 → v5.2.1, pnpm 10.34.1, rest is Renovate cadence |
| 2026-06-21 | `85df074` | Incremental — 11 Renovate commits, all `mrbro-bot[bot]`. Agent v0.55.4 → v0.73.0, Renovate preset v5.2.1 → v5.2.3, pnpm 10.34.1 → 10.34.3, vitest stack → 4.1.9, star count 1 → 2. No structural or application code changes |
| 2026-07-05 | `5d31481` | 34 commits. Mostly Renovate, but four non-Renovate signals: **pnpm v10 → v11 major** (#640/#642/#644 `[SECURITY]`), Marcus's bare-prompt `workflow_dispatch` fix (#662), Fro Bot `fast-uri` security override in `pnpm-workspace.yaml` (#655), and two Fro Bot AGENTS.md-drift docs PRs merged (#626, #645). Agent v0.73.0 → v0.83.0, Renovate preset v5.2.3 → v5.2.4, prettier 3.8.4 → 3.9.4, vite 7.3.6. Data PR #618 merged. Open PRs 2 → 0, open issues 12 → 15 |
| 2026-07-19 | `9465b61` | 14 commits, **all Renovate** (`mrbro-bot[bot]`). Pure dependency autopilot — no structural, workflow, or application-code changes. Agent v0.83.0 → v0.93.1, pnpm 11.9.0 → 11.13.1, Renovate preset v5.2.4 → v5.2.7, prettier 3.9.4 → 3.9.5, vitest stack 4.1.9 → 4.1.10, `@types/node` 24.13.2 → 24.13.3. New observation (not new state): pnpm 11 `allowBuilds:` block in `pnpm-workspace.yaml`. Open PRs 0 → 3 (all Fro Bot autoheal), open issues 15 → 18 |
| 2026-08-19 | `c368b1c` | 41 commits, **all Renovate** (`mrbro-bot[bot]`) — only 10 files touched, all dep-bump line edits (7 workflows + `renovate.json5` + `package.json` + lockfile). Pure dependency autopilot, no structural/application-code change. But two **workflow-prompt** deltas surfaced (shipped inline in `fro-bot.yaml`, so they ride the SHA-pin bumps): (1) new `Validate review mode inputs` guard — same fail-closed guard as [[bfra-me--renovate-action]]; (2) **autoheal sweep 5 → 8 categories** (added Quality-Gates-Verification, Cross-Project-Intelligence, Sunday-gated Upstream-Modernization-Watch), mirroring the [[marcusrbrown--infra]] category expansion. Agent **v0.93.1 → v0.100.0** (v0.99 → v0.100 boundary, #727), pnpm 11.13.1 → **11.22.0**, Renovate preset v5.2.7 → **v5.2.12**, `bfra-me/.github` → **v4.18.0**, prettier 3.9.5 → 3.9.6, `actions/checkout` → v6.1.0. Maintenance/autoheal reports now split (#429 / #563). Open PRs 3 → 9 (8 Fro Bot autoheal/security + 1 perpetual data PR), open issues 18 → 19 |
| 2026-09-08 | `986b1c2` | **11 commits in 20 days, all Renovate — the quietest window on this page, and the quiet is a symptom.** One grouped PR (#740, `renovate/all-minor-patch`, 2026-08-24) is `BLOCKED` on a failing `Test` job caused by a new `unicorn/prefer-array-some` violation that arrived with `@bfra.me/eslint-config` 0.51.2 → 0.52.1; because the repo extends `group:allNonMajor`, that one lint rule froze **the entire non-major queue** — pnpm 11.22.0 → 11.25.0, `bfra-me/.github` v4.20.0 → v4.26.0, `fro-bot/agent` **v0.105.0 → v0.109.4**, renovate-config #5.2.12 → #5.2.13, simple-git-hooks. VBS fell off the ecosystem agent-version front for the first time. The autoheal knows the fix and **cannot deliver it**: `fro-bot.yaml` has no commit/push/PR step after `Run Fro Bot`, so under `working-dir` delivery mode every file change is discarded at job teardown. Third confirmation of the delivery-mode class — and the **first where the agent self-diagnosed it**, flagging a "⚠️ Confirmed recurring persistence gap … third consecutive daily run" after re-reading `git log` at run start. No fro-bot PR since 2026-08-08, no fro-bot issue since 2026-07-22; comments still land daily. Other findings: 85/100 workflow runs `skipped` (53 from `issues` alone); #429's body reached **65,526 of GitHub's 65,536-char limit** before emergency archival; 5 stale security PRs confirmed redundant against 0 open Dependabot alerts; new `minimumReleaseAgeExclude` in `pnpm-workspace.yaml`. Open PRs 9 → 10, open issues flat at 19 |
| 2026-09-24 | `2ba4e40` | **1 commit in 16 days** (#744, Renovate lockfile maintenance). Workflow, manifests, and prompts byte-identical to `986b1c2`. #740 is **31 days blocked** on the same `Test` failure (`unicorn/prefer-array-some`, `src/modules/episodes.ts:291`), and Renovate keeps rebasing more into it: agent pin **v0.105.0 → v0.115.0** (10 minors), `bfra-me/.github` v4.20.0 → **v4.33.0**, pnpm 11.22.0 → **11.27.1**, `@bfra.me/eslint-config` → 0.52.2. The autoheal root-caused the delivery gap (09-19), stopped re-applying convention fixes (09-21, citing 8 discarded runs), then wrote the workflow fix itself (09-23), which was discarded too. It also self-corrected a prior false "fixed" claim on #676. New contradiction: the 09-23 report says the agent pin has "no open Renovate PR", but the bump is in #740. #429 body is back to **56,073** chars (27,751 after the 09-06 archival), and #563 is at 45,069 against its 50k rotation directive. Open PRs flat at 10, open issues 19 → 17 |
| 2026-10-08 | `7ef7531` | Bounded README/manifest/seven-workflow survey: pins and missing caller delivery wiring persist; issue author gate, comment-trigger fork guard, and pre-agent build are present. jq fallback erases `false`, so the fork guard also refuses same-repo comment PR heads. Pages deploy compiles without lint/tests; data-generation validation internals and historical PR/run states were not rechecked. |
| 2026-10-23 | `f24d1be` | Bounded refresh: Vite 7.3.7; other key manifest pins, Fro Bot delivery wiring, fork-guard defect, and Pages/data-validation boundaries persist. Renovate's OR predicate admits bot-edited issue/PR events despite its exclusion comment; callee behavior and live operational state were not checked. |

### 2026-09-24 Delta (SHA `986b1c2` → `2ba4e40`)

One commit in 16 days: `2ba4e40` (#744, 2026-09-14, `mrbro-bot[bot]`, `pnpm-lock.yaml` +269/−269). There were no workflow, manifest, prompt, or application-code changes. Nothing that would advance the repo has landed. Everything interesting is in the autoheal reports on #563 and #676.

#### The grouped queue keeps growing behind one lint rule

PR #740 (`renovate/all-minor-patch`) is **31 days old**. On 2026-09-24 it was still `Test` → `failure`, with `Build`, both `Renovate / Renovate` contexts → `success` and `Fro Bot` → `skipped`. REST `mergeable_state` reads `unstable`; the 2026-09-08 GraphQL reading was `BLOCKED`, and the two are different API surfaces, not a state change. Renovate keeps folding new releases into it: the PR now carries 6 files, and its non-lockfile diff is:

| Pin | `main` | stranded in #740 |
| --- | --- | --- |
| `fro-bot/agent` (`fro-bot.yaml`) | v0.105.0 `335e4f8` | **v0.115.0** `8e6494e` |
| `bfra-me/.github` (`renovate.yaml`, `update-repo-settings.yaml`) | v4.20.0 `a122dd0` | **v4.33.0** `6f33c67` |
| `marcusrbrown/renovate-config` | #5.2.12 | #5.2.13 |
| `packageManager` | pnpm@11.22.0 | pnpm@11.27.1 |
| `@bfra.me/eslint-config` / `tsconfig` | 0.51.2 / 0.13.1 | 0.52.2 / 0.13.2 |
| prettier / `simple-git-hooks` / `@types/node` | 3.9.6 / 2.13.1 / 24.13.3 | 3.9.8 / 2.14.0 / 24.13.6 |

VBS is now **10 agent minors** off `main`'s pin, the widest gap recorded on this page. The fleet front is v0.114–v0.115 ([[marcusrbrown--marcusrbrown]] v0.114.0). Every day the grouped PR stays red, the next unblock carries more changes at once.

#### The delivery arc: diagnose → abstain → self-repair → discarded

The autoheal comments on #563 give a dated sequence. They are quoted as data, not verified runtime claims:

1. **2026-09-14 (#676):** *"`migration-progress.ts` is now actually fixed … the 2026-08-25 entry above was inaccurate — `git log`/`grep` … confirmed `destroy()` was never present."* This is an honest correction of an earlier false "fixed" claim. The same comment still says *"caller workflow will commit/push/PR"*, and that is false for this workflow.
2. **2026-09-19:** *"Root cause found … `schedule` trigger resolves to `output-mode: auto` → `working-dir`, but the workflow has no post-agent step to commit/push/PR."* This matches the workflow as read at `2ba4e40`.
3. **2026-09-21:** the run *"deliberately did not repeat working-tree edits … since 8 consecutive prior daily runs' edits were confirmed not to land on `main`,"* and it cited [[marcusrbrown--tokentoilet]] PR #1515 (merged that day) as the fix template. The agent stopped doing work it had measured as wasted.
4. **2026-09-23:** *"`.github/workflows/fro-bot.yaml` — root-cause fix: added a gated git-credential step and explicit `output-mode: branch-pr` for the autoheal schedule/dispatch triggers."* The fix was validated (`js-yaml`, lint/tsc/1299 tests/build green) and **left in the working tree**. At HEAD `2ba4e40` the workflow has no `output-mode` line. The repair was discarded through the same gap it was meant to close.

**Local falsification passes here.** On [[marcusrbrown--marcusrbrown]] the same inbound diagnosis was refuted by the daemon's own pushes to an existing PR branch (see [[github-actions-ci]] → *Cross-Project Intelligence Transmits Conclusions Faster Than It Transmits Fixes*). VBS shows the consequence as well as the shape. No fro-bot-authored PR has been created or updated since **2026-08-05/08** (#701/#697 last updated 08-05, #717 created 08-08). The five `CONFLICTING` security PRs were never rebased. The fro-bot issue set has not grown since 2026-07-22. VBS is the case where the transferred conclusion holds.

**Why this is not the [[bfra-me--works]] self-seal.** VBS's category-1 repair rule forbids editing `.github/workflows/` *while repairing an errored PR*. Category 7, by contrast, says *"If you identify a recurring pattern that could be prevented by updating this workflow prompt … open a PR with the proposed improvement."* So the agent *is* permitted to edit its own delivery configuration. The permission is delivered as a PR, though, and PR creation is the half that does not exist. The carve-out and the defect share one channel. See [[github-actions-ci]] → *A Delivery Fix Delivered Over the Channel It Repairs Is Discarded by It*.

#### Contradictions and report quality

- **Agent pin "no open Renovate PR" is false.** The 2026-09-23 summary says *"cross-project intelligence found `fro-bot/agent` pin is 9+ releases stale with no open Renovate PR."* The pin bump (v0.105.0 → v0.115.0) is in #740's `fro-bot.yaml` diff. The staleness figure is right, but the attribution is wrong: the pin is stale because Renovate's grouped PR is blocked, not because Renovate is missing. Recorded as a report-accuracy defect. The page's own finding stands.
- **"2 merge-ready PRs (#674, #693) flagged for a human"** (09-23). Both are fro-bot PRs from July with no updates since creation. This survey did not verify merge readiness.
- **Security posture unchanged in the reports:** *"0 open Dependabot alerts"* on every run 09-18 → 09-23. This survey could not verify it (unauthenticated API, no `gh` credentials in this run), so it is recorded as agent-reported.

#### Perpetual-issue budgets

- **#429 (maintenance):** body **56,073** chars, 101 comments. The 2026-09-06 emergency archival cut it to 27,751, and it regrew about 28k in 18 days (~1.6k/day). At that rate it reaches the 65,536 hard limit around **2026-09-30**, unless the maintenance prompt rotates it first, which it did not do last time.
- **#563 (autoheal):** body **45,069** chars, 84 comments, against the prompt's prose rotation threshold of 50,000.
- The autoheal skipped comments on 09-03, 09-09, 09-12, and 09-14 through 09-16, and on 09-22 (7 of 23 days in the window). Scheduled runs still conclude `success` (7/7 in the sampled 100). The gaps went unexplained in the reports and are not diagnosed here.

#### Run surface

Last 100 runs across all workflows: `Fro Bot` 7 `schedule` success, 36 skipped (`issues` 25, `pull_request` 7, `issue_comment` 4). `Renovate` 26 `issues`-skipped, 17 success. `CI` 6 failure / 1 success on `pull_request`, all failures on #740. `Update Repo Settings` 6 success, `Update Star Trek Data` 1 success. The bot-edit skip storm from 2026-09-08 persists at the same shape.

#### Activity shape (as of 2026-09-24)

- **Open PRs:** 10 (flat). Same set as 2026-09-08. #705 (perpetual data PR) was refreshed 2026-09-21; #740 was refreshed 2026-09-24.
- **Open issues:** 17 (down from 19). Six fro-bot convention/data/coverage issues (#656, #657, #670, #675, #676, #694), the two perpetual reports (#429, #563), eight Marcus roadmap issues (#150, #152–#155, #157–#161), and the Dependency Dashboard (#25). The 2026-09-08 count of "ten Marcus roadmap issues" does not match the eight open now. No roadmap issue shows a recent update, so the earlier count may have been off by two. Recorded as unresolved.
- **Stars:** 2. **Visibility:** public. **Fro Bot workflow:** present and active. No follow-up draft PR is needed for *presence*, but the delivery half is still missing (see above).
### 2026-09-08 Delta (SHA `c368b1c` → `986b1c2`)

11 commits over 20 days, **every one `mrbro-bot[bot]`** — six files touched (three workflow pin lines, `package.json`, `pnpm-workspace.yaml`, the lockfile). By commit volume this is the quietest window ever recorded here. The volume is the finding: VBS did not go quiet because there was nothing to do.

#### The interlock: one lint rule froze the whole queue, and the agent that could fix it cannot write

The causal chain is fully observable and each link is boring on its own:

1. **A new lint rule arrived in a devDependency.** PR #740 (`renovate/all-minor-patch`, opened 2026-08-24) carries `@bfra.me/eslint-config` `0.51.2 → 0.52.1`. The 0.52.x line rides an ESLint Unicorn major, and the repo's `src/modules/episodes.ts` violates `unicorn/prefer-array-some`.
2. **The grouped PR went red and stayed red.** `Test` → `FAILURE`, `renovate/artifacts` → `FAILURE` (the `postUpgradeTasks` `pnpm fix` could not auto-fix it), `Build` and all three `Renovate / Renovate` contexts → `SUCCESS`, `Fro Bot` → `SKIPPED`. `mergeStateStatus: BLOCKED`, `mergeable: MERGEABLE`. The 2026-09-06 maintenance report measures the blast radius precisely: **CI failure rate 94.1% over 7 days (16/17 runs), every failure isolated to #740's `Test` job**, persisting 13 days.
3. **`group:allNonMajor` made that one PR the whole queue.** Everything non-major batches into `renovate/all-minor-patch`. Stranded behind a lint violation in one file: pnpm `11.22.0 → 11.25.0`, `bfra-me/.github` `v4.20.0 → v4.26.0`, `fro-bot/agent` `v0.105.0 → v0.109.4`, `marcusrbrown/renovate-config` `5.2.12 → 5.2.13`, `simple-git-hooks` `2.13.1 → 2.14.0`. Only ungrouped lockfile-maintenance PRs (#742, #743) got through on 2026-09-07 — which is why the repo looks alive in `git log` and is in fact stalled.
4. **The autoheal diagnosed it correctly on day one and has been unable to deliver ever since.** Category 1 (Errored PRs) explicitly defers dependency PRs to category 2, so #740 is *correctly skipped* by the prompt's own routing — but the agent fixed the root cause anyway, in the working tree, on three consecutive days.

VBS therefore sits at the intersection of two independently-reasonable design choices — maximal Renovate grouping and caller-side delivery — whose product is a repository that cannot advance a single dependency.

#### Delivery mode: the workflow implements no half of the contract it advertises

`fro-bot.yaml` (609 lines, 28 KB) has exactly three `uses:` steps:

| Line | Step |
| --- | --- |
| 568 | `actions/checkout@d23441a` # v6.1.0 — `fetch-depth: 0`, `persist-credentials: false`, `token: FRO_BOT_PAT` |
| 581 | `./.github/actions/setup-pnpm` |
| 587 | `fro-bot/agent@335e4f8` # v0.105.0 |

Nothing follows step 587. Job-level `permissions` grant `contents`/`issues`/`pull-requests`/`discussions: write`; `FRO_BOT_PAT` is passed to both checkout and the agent; `fetch-depth: 0` and PR-head ref resolution are in place. Every signal reads "fully empowered," and the file-write channel is nevertheless closed — identical to the [[marcusrbrown--tokentoilet]] shape and the partial-delivery shape on the control plane itself. The prompt makes the contradiction explicit rather than implicit:

| Prompt clause | Delivery reality |
| --- | --- |
| Cat. 1(d): *"Commit … and push to the PR branch"* | discarded at teardown |
| Cat. 2: *"create a new PR with the remediation"* | never created |
| Cat. 4: *"Open a PR for all fixes — never commit directly to the default branch"* | never opened |
| Cat. 5: *"include it in a category 4 PR"* | never included |

The artifact ledger matches exactly: **last fro-bot PR #717 on 2026-08-08; last fro-bot issue #694 on 2026-07-22; comments on #563 through 2026-09-08.** API writes work; filesystem writes do not.

#### What is genuinely new: the agent caught its own dropped delivery

Prior instances of this class were invisible from inside the run. Here the 2026-09-08 autoheal comment on #563 reports, unprompted:

> **⚠️ Confirmed recurring persistence gap:** this is the **third consecutive daily run** to independently re-implement the exact same `migration-progress.ts`/`episodes.ts` fixes — the 2026-09-07 run reported implementing and leaving them in the working tree, but `git log` at the start of this run showed neither change had ever landed on `main`.

…and escalates it under *Needs Human Attention* with the recommendation to "investigate the caller workflow's commit/push/PR handoff directly." That is precisely the mitigation [[github-actions-ci]] proposed one day earlier — re-read the artifact on the next run rather than trusting a prior "staged" claim — arriving independently and working. It also validates the companion rule: the escalation only became legible **on the streak**, not on any single day, and the runs that produced it all concluded `success`.

The report's run block is unusually good evidence, quoting it as data:

```
files_changed_in_working_tree: 3
prs_opened: 0
issues_opened: 0
issues_updated: 1 (#563)
prs_fixed: 0
```

#### Run-surface health: 85 % of runs are no-ops

Last 100 `fro-bot.yaml` runs: **85 `skipped`, 15 `success`** — and all 15 successes are the two daily crons. By event: `issues` 53, `pull_request` 18, `issue_comment` 14, `schedule` 15. Every non-schedule trigger skipped, because the whole trigger surface is bot-authored — Renovate rewriting its Dependency Dashboard (#25), Renovate PRs, and fro-bot's own report issues (#429/#563) tripping `issues: [opened, edited]`. This is the second confirmation of the `issues: [edited]` no-op run storm first cataloged on [[bfra-me--ha-addon-repository]], at a much smaller scale but with the same self-amplifying shape: **the agent's own perpetual report issues are among the bot edits that trigger the runs that skip.**

#### Perpetual-issue size: a prose budget against a hard API limit

The 2026-09-06 maintenance report records that #429's body had reached **65,526 characters against GitHub's 65,536-character issue-body limit** — ten characters of headroom — and performed an emergency archival of eight daily sections down to 27,751. The autoheal issue #563 is governed by a *prose* directive to rotate at 50,000 chars and currently sits at 35,676. The maintenance prompt's rotation policy evidently did not bind until the API was about to reject the write. Same class as the 54,813-char perpetual issue on [[marcusrbrown--cortexkit-anthropic-auth]], but here the near-miss is against the hard limit rather than a soft one: **a rotation policy expressed as prose in a prompt is a soft budget guarding a hard failure, and the failure mode is the silent loss of the report channel.**

#### Security posture: the backlog is stale, not pending

Both reports independently state **0 open Dependabot alerts (44 historical, all `fixed`)**. (Direct verification returned `403 Resource not accessible by integration` for this survey's token — recorded as agent-reported, not independently confirmed.) The five `CONFLICTING` `fix(security)` PRs (#672 `ws`, #688 `brace-expansion`, #697 `fast-uri`, #701 PostCSS, #717 `js-yaml`) all target advisories since resolved on `main` by routine bumps. They conflict with each other and with the landed override because each is a one-line edit to the same `pnpm-workspace.yaml` region. The agent recommends closing them and notes it **cannot** — the prompt grants no PR-close authority. So the repository accumulates obsolete remediation PRs that only a human can retire, which is a different failure than [[marcusrbrown--tokentoilet]]'s (where the stranded PRs were still needed).

#### Public-only invariant: private repo names echoed into a public issue

The `AUTOHEAL_PROMPT` category-7 focus list and the resulting maintenance-report comments name two `marcusrbrown/*` repositories that prior surveys re-verified as **private** (names withheld here per the public-only invariant, consistent with the handling on [[marcusrbrown--renovate-config]]). The prior finding was that the names appear in *workflow source*; the new one is that the daily maintenance summary reproduces them verbatim in a **public issue comment** ("no relevant cross-project findings from … this run"). A cross-project-intelligence category that hard-forbids *writing* to other repositories does not, by itself, stop it from *disclosing* which repositories it read.

#### Dependency cadence (such as it is)

- **`fro-bot/agent`:** v0.100.0 → v0.101.0 (#732) → v0.102.0 (#735) → v0.103.0 (#736) → v0.104.0 (#737) → **v0.105.0** (in the #738/#739 non-major batches, 2026-08-23). Frozen there since. Fleet is at v0.109.4 ([[marcusrbrown--tokentoilet]]) / v0.109.3 ([[marcusrbrown--infra]]) — **VBS is 4 minors behind**, first time off the front.
- **`bfra-me/.github` reusable workflows:** v4.18.0 → **v4.20.0** (`a122dd0`, #733) in `renovate.yaml` and `update-repo-settings.yaml`. v4.26.0 stranded in #740.
- **Dev deps:** `@bfra.me/eslint-config` 0.51.1 → **0.51.2**, `@bfra.me/prettier-config` 0.16.9 → **0.16.11**, vitest / `@vitest/coverage-v8` / `@vitest/ui` 4.1.10 → **4.1.11**.
- **Unchanged:** pnpm 11.22.0, `@bfra.me/tsconfig` 0.13.1, vite 7.3.6, typescript 5.9.3, eslint 9.39.5, d3 ^7.9.0, `@types/node` 24.13.3, jsdom 27.4.0, dotenv 17.4.2, `simple-git-hooks` 2.13.1, `actions/checkout` v6.1.0, Renovate preset #5.2.12.

#### Activity shape (as of 2026-09-08)

- **Open PRs:** 10 (up from 9). Two `mrbro-bot[bot]` (#740 blocked grouped batch; #705 perpetual "Update Star Trek data", open since 2026-07-27) + eight `fro-bot` (five redundant security PRs, #693 data-quality, #674 docs-drift, #671 flaky-test). **No fro-bot PR has been created or updated since 2026-08-08.** #674 and #671 have now persisted **three** surveys.
- **Open issues:** 19 (flat). Eight fro-bot (six convention-drift #656/#657/#670/#675/#676/#694 + the two perpetual reports #429/#563), ten Marcus roadmap issues (#150–#161), one Renovate Dependency Dashboard (#25). **No new fro-bot issue since 2026-07-22** — the convention-drift set stopped growing on the same date the write channel closed, which is consistent with the delivery diagnosis rather than with the drift being resolved.
- **Workflows:** 7, all `active` (plus GitHub's two dynamic Copilot workflows). No workflow is in `disabled_inactivity`.
- **Branch protection:** declared in `.github/settings.yml` as `contexts: [Build, Fro Bot, Renovate / Renovate, Test]`, `enforce_admins: true`, `required_linear_history: true`, `required_pull_request_reviews: null`, `strict: false`. **Declared, not confirmed** — the protection API returned `403` for this survey's token. Note the consequence: `Test` is a required context, so #740 cannot merge without human intervention or a landed lint fix, and there is no review requirement that would otherwise have caught it.
- **Structure:** root listing unchanged (`readme.md` lowercase, no `LICENSE`); autoheal prompt still 8 categories; review prompt still 5 focus areas; `PR_REVIEW_PROMPT` / `MAINTENANCE_PROMPT` / `AUTOHEAL_PROMPT` routing unchanged, including the 2026-07-04 bare-prompt fallback (#662) as the top `PROMPT` branch.
- **Observation, not yet a finding:** the `PROMPT` expression has branches for `workflow_dispatch`, `schedule`, and `pull_request` only — `issues`, `issue_comment`, `pull_request_review_comment`, and `discussion_comment` fall through to `|| ''`. Mention-triggered runs therefore invoke the agent with an empty prompt and rely entirely on its built-in event handling. No mention-triggered run appears in the last 100 (all comment-event runs skipped on the bot guard), so this is unexercised rather than known-broken.

### 2026-08-19 Delta (SHA `9465b61` → `c368b1c`)

41 commits over 31 days, **every one Renovate-authored** (`mrbro-bot[bot]`) — the longest single-author dependency-autopilot run recorded on this page. Only **10 files** changed across all 41 commits: `renovate.json5`, `package.json`, the lockfile, and all 7 workflow files (each a single dep-pin line edit). No structural, architectural, or application-code change. VBS remains in pure dependency-autopilot mode.

Two deltas that *look* structural but are prompt-body changes shipped inline in `fro-bot.yaml` (and therefore ride the agent SHA-pin bumps rather than arriving as standalone PRs):

- **`Validate review mode inputs` guard (new):** `fro-bot.yaml` now hard-fails a `workflow_dispatch` with `mode == 'review'` and an empty `prompt` (`::error::Review mode requires a custom prompt…`). Same fail-closed guard first cataloged on [[bfra-me--renovate-action]]'s `fro-bot.yaml` — its propagation to VBS confirms the guard is spreading across the unified single-job shape. Enforcement counterpart to the 2026-07-04 bare-prompt-dispatch fix (#662).
- **Autoheal sweep 5 → 8 categories:** added (5) Quality Gates Verification, (7) Cross-Project Intelligence & Self-Improvement, (8) Upstream Modernization Watch (**Sundays UTC only**, gated by `IS_SUNDAY_UTC`). Boundaries hardened: category 7 must not modify other repos; category 8 must not bump pinned versions or modify workflows. Mirrors the [[marcusrbrown--infra]] autoheal-category expansion (10 categories at its 2026-08-16 survey). See Fro Bot Integration → Daily Autoheal.

**Renovate / dependency cadence:**

- **`fro-bot/agent` version trail:** v0.93.1 → **v0.100.0** across the batches (#689 v0.94.0, #692 v0.94.1, #699 v0.94.3, #700 v0.95.0, #707 v0.96.0, #712 v0.96.1, #713 v0.96.2, #715 v0.96.3, #716 v0.97.0, #720 v0.98.2, #721 v0.98.3, #723 v0.98.5, #724 v0.99.0, #727 v0.100.0). Fourteen bumps in 31 days — crosses the **v0.99 → v0.100 boundary** (#727). Pinned by commit SHA in `fro-bot.yaml` (`fro-bot/agent@7b9a281…` # v0.100.0). VBS remains at the ecosystem version front alongside [[marcusrbrown--infra]] (v0.99.0) and [[fro-bot--dashboard]].
- **pnpm:** 11.13.1 → 11.14.0 (#686) → 11.15.0 (#691) → 11.16.0 (#702) → 11.17.0 (#703) → 11.18.0 (#709) → 11.19.0 (#711) → 11.20.0 (#714) → **11.22.0** (#730). Steady patch cadence within the pnpm 11 line.
- **Renovate preset:** `marcusrbrown/renovate-config#5.2.7` → `#5.2.8` (#687) → `#5.2.9` (#690) → `#5.2.10` (#710) → **`#5.2.12`** (#718).
- **`bfra-me/.github` reusable workflows:** v4.16.38 (#684) → … → **v4.18.0** (#731) — crossed the v4.16 → v4.17 → v4.18 minor lines across the window.
- **prettier:** 3.9.5 → 3.9.6 (#698). **`actions/checkout`:** → v6.1.0 (#685).
- **bfra-me tooling pins steady:** `@bfra.me/eslint-config` 0.51.1, `@bfra.me/prettier-config` 0.16.9, `@bfra.me/tsconfig` 0.13.1 (unchanged). `vite` 7.3.6, `d3` ^7.9.0, `typescript` 5.9.3, `vitest`/`@vitest/coverage-v8` 4.1.10, `eslint` 9.39.5, `@types/node` 24.13.3, `jsdom` 27.4.0, `jiti` 2.7.0, `dotenv` 17.4.2, `lint-staged` 16.4.0 (all unchanged).

**Activity shape (as of 2026-08-19):**

- **Open PRs:** 9 (up from 3). Eight are Fro Bot-authored autoheal/security output — security-remediation cluster #717 (js-yaml omap DoS), #701 (PostCSS source-map disclosure), #697 (fast-uri host confusion), #688 (brace-expansion DoS), #672 (ws DoS); plus #693 (`fix(data-quality)` align `EPISODE_ID_PATTERN` with TMDB-suffixed IDs), #674 (`docs(agents)` stale `src/data/` size — carried from 2026-07-19), #671 (`test(api-cache)` flaky-cleanup — carried). One perpetual data PR: #705 (`Update Star Trek data`, `mrbro-bot[bot]`). The autoheal pass is staging real fixes but **none are landing** — #671/#674 have persisted two surveys, and the security PRs are stacking (5 open High-severity remediations).
- **Open issues:** 19 (up from 18). Fro-Bot convention-drift issues persist and grew: #694 (`any` in `src/utils/composition.ts`, new), #676 (missing `destroy()`), #675 (inline styles), #670 (class-based adapters in `src/modules/storage.ts`), #657 (duplicate TMDB-suffix data), #656 (test-coverage gaps). Reports split: #429 "Daily Maintenance Report" + #563 "Daily Autohealing Report". The remaining ~11 issues are Marcus-authored Production-Readiness / Responsive-UI / Metadata-Enrichment phase-tracking issues (#150–#161) — long-lived roadmap issues, not autoheal noise.
- **Star count:** 2 (unchanged). **Workflows:** 7 (unchanged) — `fro-bot.yaml` present and active.
- **No license file at root** (still — only `license: MIT` in `package.json`). Carried forward; no contradiction. 8th consecutive survey.

**Note on drift issues (carried from 2026-07-19):** The convention-drift issues (#670/#675/#676/#694) assert application code *violates* the documented no-class / `destroy()` / no-inline-style / no-`any` conventions this page records under Architecture → Functional Factory Pattern. Still Fro-Bot-surfaced claims, **not confirmed by direct code read** (survey scope limited to listings/manifests/workflows per contract). #694 (`any` usage) is a new addition to the drift set this window. Recorded as autoheal signal, not a correction to the documented convention set. The claims have now persisted across two surveys without landing fixes — if a future survey confirms the violations are real and durable, the Architecture section will need a "documented convention vs. enforced reality" caveat.

### 2026-07-19 Delta (SHA `5d31481` → `9465b61`)

14 commits over 14 days, **all Renovate-authored** (`mrbro-bot[bot]`). No structural, architectural, or application code changes — VBS is back in pure dependency-autopilot mode after the 2026-07-05 window's pnpm-major / workflow-fix / security-override cluster. Workflows unchanged (still 7; `fro-bot.yaml` present and active, unified single-job three-mode shape intact, bare-prompt `workflow_dispatch` fallback from #662 still the top `PROMPT` branch).

**Renovate / dependency cadence:**

- **`fro-bot/agent` version trail:** v0.83.0 → v0.93.1 across the batches (#665 v0.84.0, #669 v0.84.3, #673 v0.85.0, #681 v0.93.0, #682 v0.93.1). Ten-minor jump in 14 days — VBS continues full-cadence upstream agent tracking. Pinned by commit SHA in `fro-bot.yaml` (`fro-bot/agent@a4976f4…` # v0.93.1). VBS sits near the ecosystem version front alongside [[marcusrbrown--tokentoilet]] (v0.93.1) and [[bfra-me--github]] (v0.92.1).
- **pnpm:** 11.9.0 → 11.10.0 (#666) → 11.13.0 (#680) → 11.13.1 (#683). Steady patch cadence within the pnpm 11 line.
- **Renovate preset:** `marcusrbrown/renovate-config#5.2.4` → `#5.2.7` (#679).
- **prettier:** 3.9.4 → 3.9.5 (part of #677/#678 dev batches).
- **Vitest stack:** `vitest`, `@vitest/coverage-v8`, `@vitest/ui` 4.1.9 → 4.1.10 (#668).
- **`@types/node`:** 24.13.2 → 24.13.3; `jsdom` 27.4.0, `@types/jsdom` 27.0.0, `eslint` 9.39.5, `jiti` 2.7.0, `dotenv` 17.4.2, `lint-staged` 16.4.0 confirmed in the current manifest.
- **bfra-me tooling pins steady:** `@bfra.me/eslint-config` 0.51.1, `@bfra.me/prettier-config` 0.16.9, `@bfra.me/tsconfig` 0.13.1 (unchanged). `vite` 7.3.6, `d3` ^7.9.0 (unchanged).

**Activity shape (as of 2026-07-19):**

- **Open PRs:** 3 (up from 0) — all Fro Bot-authored autoheal output: #674 (`docs(agents)` stale `src/data/` size drift), #672 (`fix(security)` remediate high-severity `ws` DoS GHSA-96hv-2xvq-fx4p), #671 (`test(api-cache)` fix flaky cleanup-expired test under coverage instrumentation). This is the autoheal pass staging its own fixes — the same shape as the #626/#645 docs-drift PRs from the prior window, now spanning docs + security + test-reliability categories.
- **Open issues:** 18 (up from 15). Growth is Fro Bot autoheal-surfaced convention-drift issues: #676 (missing `destroy()` in 3 `src/components/` files), #675 (inline styles beyond documented exception), #670 (class-based adapters in `src/modules/storage.ts` violating the no-class rule), #657 (duplicate season/episode data from TMDB-suffix ID migration), #656 (test coverage gaps in progress/storage/episode-tracker). The autoheal "convention compliance" and "data quality" checks are firing against real drift — the persona-review VBS-specific violation set (no-class, `destroy()`, inline styles) now has open issues tracking each category.
- **Star count:** 2 (unchanged).
- **Workflows:** 7 (unchanged) — `fro-bot.yaml` present and active.
- **No license file at root** (still — only `license: MIT` in `package.json`). Carried forward; no contradiction.
- **No new perpetual Star Trek data PR** open as of this survey (the recurring `update-star-trek-data.yaml` surface is quiet).

**Note on drift issues:** The open convention-drift issues (#670/#675/#676) assert that application code *violates* the documented no-class / `destroy()` / no-inline-style conventions this page records under Architecture → Functional Factory Pattern. These are Fro-Bot-surfaced claims, not confirmed by direct code read this survey (read scope was limited to listings/manifests/workflows per the survey contract). Recorded as autoheal signal, not as a correction to the documented convention set — if a future survey confirms the violations landed and stuck, the Architecture section may need a "documented vs. enforced" caveat.

### 2026-07-05 Delta (SHA `85df074` → `5d31481`)

34 commits over ~13 days. Dependency-autopilot dominates, but the delta carries the most non-Renovate structural signal since the late-May CI consolidation: a major package-manager boundary, a fleet-dispatch workflow fix, a security override, and the AGENTS.md-drift docs PRs the autoheal pass had staged.

**Non-Renovate signals:**

- **pnpm v10 → v11 major boundary crossed (#640 → #642 → #644, 2026-06-27, `[SECURITY]`):** `packageManager: pnpm@10.34.3` → `pnpm@11.9.0`. VBS joins the ecosystem-wide pnpm 10→11 migration already logged across [[bfra-me--github]], [[bfra-me--renovate-action]], [[marcusrbrown--containers]], and [[marcusrbrown--extend-vscode]]. Renovate labeled the batch `[SECURITY]`.
- **Bare-prompt `workflow_dispatch` fix (PR #662, `marcusrbrown`, 2026-07-04):** A dispatch passing only `prompt` (no `mode`) had its prompt discarded and fell through to autoheal. Fix lets a non-empty `inputs.prompt` win first for any `workflow_dispatch`. Surfaced from cross-repo goal dispatch (universal `prompt` input, no per-repo `mode`) — see Fro Bot Integration → Bare-prompt dispatch fix. The only human-authored commit in the delta.
- **`fast-uri` security override (PR #655, `fro-bot`, 2026-07-04):** Adds `overrides: {fast-uri: ^3.1.3}` to `pnpm-workspace.yaml`, remediating two High Dependabot alerts (GHSA-q3j6-qgpj-74h6 path traversal, GHSA-v39h-62p7-jpjc host confusion) in the `ajv` ← `eslint-plugin-json-schema-validator` ← `@bfra.me/eslint-config` chain. First `overrides` block in this repo — matches the ecosystem `fro-bot`-drives-override-remediation pattern.
- **AGENTS.md-drift docs PRs merged (PR #626 + #645, `fro-bot`, 2026-07-01):** #626 added missing `timeline` and `external-api-types` entries to `src/modules/AGENTS.md`; #645 fixed root `AGENTS.md` drift (utils listing, test count, pnpm version). Both are the autoheal "AGENTS.md accuracy" check landing its staged fixes — #626 was the open docs PR flagged at the 2026-06-21 survey.
- **Star Trek data PR #618 merged (2026-07-01):** The perpetual data-update PR flagged open at the prior survey landed. No new perpetual data PR is open as of this survey (open PRs = 0).

**Renovate / dependency cadence:**

- **`fro-bot/agent` version trail:** v0.73.0 → v0.83.0 across the batches (#630 v0.74.0, #636 v0.76.3, #638 v0.77.0, #639 v0.78.0, #641 v0.79.0, #643 v0.79.1, #649 v0.79.3, #650 v0.79.4, #658 v0.81.0, #661 v0.82.0, #663 v0.83.0). Ten bumps in ~13 days — VBS continues full-cadence upstream agent tracking. Pinned by commit SHA in `fro-bot.yaml` (`fro-bot/agent@844e0ea…` # v0.83.0).
- **Renovate preset:** `marcusrbrown/renovate-config#5.2.3` → `#5.2.4` (#653).
- **prettier:** 3.8.4 → 3.9.4 (#648, #651, #652, #659, #660) — crosses the 3.8 → 3.9 minor boundary seen fleet-wide.
- **vite:** 7.3.5 → 7.3.6 (#646).
- **`bfra-me/.github` reusable workflows:** → v4.16.31 (#637).
- **bfra-me tooling pins steady:** `@bfra.me/eslint-config` 0.51.1, `@bfra.me/prettier-config` 0.16.9, `@bfra.me/tsconfig` 0.13.1 (unchanged). Vitest stack still 4.1.9, `@types/node` 24.13.2.

**Activity shape (as of 2026-07-05):**

- **Open PRs:** 0 (down from 2). Clean surface — #618 data PR and #626 docs PR both merged; no perpetual data PR currently open.
- **Open issues:** 15 (up from 12). Modest growth, within steady-state autoheal-report churn.
- **Star count:** 2 (unchanged).
- **Workflows:** 7 (unchanged) — `fro-bot.yaml` present and active.
- **No license file at root** (still — only `license: MIT` in `package.json`). Carried forward; no contradiction.

### 2026-06-21 Delta (SHA `abe4998` → `85df074`)

11 commits over 11 days, **all Renovate-authored** (`mrbro-bot[bot]`). No structural, architectural, or application code changes — the repository is back in pure dependency-autopilot mode after the late-May CI consolidation work. Workflows unchanged (still 7; `fro-bot.yaml` present and active).

**Renovate / dependency cadence:**

- **`fro-bot/agent` version trail:** v0.55.4 → v0.73.0 across the non-major group batches (#617, #619, #620, #621, #622, #624, #625, #627, #628, #629). Eighteen minor versions in 11 days — VBS continues tracking upstream agent releases at full cadence. The agent is pinned by commit SHA in `.github/workflows/fro-bot.yaml` (`fro-bot/agent@df12102…` # v0.73.0), not as a `package.json` dependency; Renovate manages the workflow pin.
- **Renovate preset:** `marcusrbrown/renovate-config#5.2.1` → `#5.2.3`.
- **pnpm:** 10.34.1 → 10.34.3.
- **Vitest stack:** `vitest`, `@vitest/coverage-v8`, `@vitest/ui` pinned to 4.1.9 (#623, the `v4.1.9` dev batch).
- **bfra-me tooling pins steady:** `@bfra.me/eslint-config` 0.51.1, `@bfra.me/prettier-config` 0.16.9, `@bfra.me/tsconfig` 0.13.1 (unchanged). `prettier` at 3.8.4, `@types/node` 24.13.2.

**Activity shape (as of 2026-06-21):**

- **Open PRs:** 2 — #618 (perpetual "Update Star Trek data" PR from `mrbro-bot`, the recurring data surface) and #626 (Fro Bot-authored `docs(agents): add missing timeline and external-api-types to modules AGENTS.md` — an AGENTS.md drift fix the autoheal pass surfaced).
- **Open issues:** 12 (down from 13). Steady state.
- **Star count:** 2 (up from 1) — first net star movement since the page was created.
- **No license file at root** (still — only `license: MIT` in `package.json`). Carried forward; no contradiction.
- Repository remains in maintenance/dependency autopilot mode. The only non-Renovate signal is the open Fro Bot docs PR #626, which is the autoheal "AGENTS.md accuracy" check doing exactly what it was built to do.

### 2026-06-10 Delta (SHA `69db16a` → `abe4998`)

28 commits over 9 days. Two structural CI commits on 2026-05-30; everything else is Renovate-authored (`mrbro-bot[bot]`) dependency cadence. No application code changes.

**Structural changes (non-Renovate):**

- **Unified single-job Fro Bot workflow (PR #594, `8b1e7ae`, 2026-05-30, Fro Bot-authored):** Completes the consolidation started in PR #564. The separate `fro-bot-autoheal` job inside `fro-bot.yaml` was removed; autoheal logic now routes through the single `fro-bot` job via schedule/mode-based `PROMPT` dispatch. The `both` dispatch mode was dropped (`review` | `maintenance` | `autoheal`, default `autoheal`). Concurrency for schedule triggers now keys on `github.event.schedule` rather than a hardcoded string. A fork-PR / bot-author guard was added at the job `if` level. Autoheal prompt expanded with strategies ported from sibling repos. Explicitly matches the pattern in `marcusrbrown/marcusrbrown` and [[marcusrbrown--tokentoilet]].
- **opencode-config secret (PR #593, `4bacf6b`, 2026-05-30, Marcus-authored):** Adds `opencode-config` to the Fro Bot job secrets — the only human-authored commit in the delta.

**Renovate / dependency cadence:**

- **`fro-bot/agent` version trail:** v0.46.0 → v0.46.1 (#591) → v0.48.0 (#597) → v0.49.0 (#600) → v0.50.0 (#601) → v0.51.0 (#603) → v0.52.0 (#604) → v0.52.1 (#605) → v0.53.1 (#609) → v0.54.1 (#610) → v0.54.2 (#611) → v0.55.0 (#612) → v0.55.2 (#614) → v0.55.3 (#615) → v0.55.4 (#616). Fifteen bumps in 9 days — tracking upstream agent releases at full cadence.
- **Renovate preset:** `marcusrbrown/renovate-config#5.2.0` → `#5.2.1`.
- **pnpm:** 10.33.4 → 10.34.1 (#595).
- **vite:** pinned to 7.3.2 (#577, the long-open PR finally merged 2026-05-30) → 7.3.3 (#596) → 7.3.5 (#608).
- **bfra-me tooling pins advanced:** `@bfra.me/eslint-config` 0.51.1, `@bfra.me/prettier-config` 0.16.9, `@bfra.me/tsconfig` 0.13.1.
- **`bfra-me/.github` reusable workflows:** → v4.16.23 (#606). `actions/checkout` → v6.0.3 (#602).

**Activity shape (as of 2026-06-10):**

- **Open PRs:** 0 (down from 1) — #577 merged. Clean PR surface.
- **Open issues:** 13 (down from 14). Steady state.
- **Star count:** 1.
- **No license file at root** (still — only `license: MIT` in `package.json`). Carried forward; no contradiction.
- Repository remains in maintenance/dependency autopilot mode aside from the CI consolidation work.

### 2026-05-29 Delta (SHA `b3c415b` → `69db16a`)

32 commits over 22 days. The maintenance-mode lull from prior surveys broke — three human/Copilot-authored feature/ci commits landed, the data-PR backlog cleared, and two significant structural changes shipped.

**Structural changes (non-Renovate):**

- **Fro Bot workflow consolidation (PR #564, `67d30b2`, 2026-05-14, authored by Fro Bot):** `fro-bot.yaml` + `fro-bot-autoheal.yaml` merged into a single `fro-bot.yaml` with `workflow_dispatch.inputs.mode = review | maintenance | autoheal | both` and dual cron schedules (`30 3 * * *` autoheal, `30 15 * * *` maintenance). Concurrency group keyed on issue/PR/discussion number with `cancel-in-progress: false`. Matches the pattern landed in [[marcusrbrown--systematic]] (#446) and [[marcusrbrown--marcusrbrown-github-io]]. Workflow count: 8 → 7.
- **Multi-track timeline visualization merged (PR #458, `87f0ae4`, 2026-05-16, Copilot-authored):** The Copilot feature PR that had been open since the 2026-05-07 survey finally landed — adds multi-track D3 timeline visualization differentiating event types.
- **Data automation stabilization (PR #574, `466875a`, 2026-05-16, Copilot-authored):** "Stabilize Star Trek data automation with perpetual PRs and CI-safe artifact generation." Replaces the prior stacking-PR-per-week pattern with a perpetual PR model — confirms why the 2026-05-07 survey saw 6 data PRs (data-29 through data-34) backed up. The new model collapses them into a single recurring PR surface.
- **Data generation hardening (PR #571, `598af37`, 2026-05-16, Fro Bot):** `fix(data-generation): include required notes field in generated season items`. Quality-scoring schema enforcement caught a missing field in the generator.
- **Renovate preset v4 → v5 (PR #567, `d3b6a1a`, 2026-05-14):** `marcusrbrown/renovate-config#4.5.9` → `#5.2.0`. Crosses the same v4→v5 boundary now adopted across the wider ecosystem (see [[marcusrbrown--renovate-config]]). v5 adds `group:allNonMajor` + 0.x ungrouping safety valve.

**Renovate / dependency cadence:**

- **`fro-bot/agent` version trail:** v0.42.8 → v0.42.10 (#560) → v0.43.0 (#561) → v0.43.2 (#578) → v0.43.3 (#579) → v0.44.1 (#582) → v0.44.2 (#583) → v0.44.3 (#584) → v0.46.0 (#590). Nine bumps in 22 days — VBS tracks agent releases at roughly the upstream cadence.
- **`bfra-me/.github` reusable workflows:** v4.16.12 → v4.16.21 (PRs #565, #566, #585, #589).
- **pnpm:** 10.33.2 → 10.33.3 → 10.33.4 (PRs #551, #554).
- **Dev tooling pinned:** `@bfra.me/eslint-config` to v0.51.0 (#568), `@bfra.me/prettier-config` to 0.16.8 (#569), `@bfra.me/tsconfig` to v0.13.0 (#570), `prettier` to 3.8.3 (#576) — VBS aligning with the same pinned-bfra-me-tooling pattern visible across the ecosystem.
- **Non-major dep batches:** #549, #556, #573, #580, #586, #588.

**Activity shape (as of 2026-05-29):**

- **Open PRs:** 1 (down from 7) — only #577 (vite v7.3.2 pin) remains. The Copilot timeline feature merged, all six stacked data PRs collapsed into the perpetual-PR model.
- **Open issues:** 14 (down from 30) — significant cleanup. Backlog burn confirms the autoheal + maintenance modes are now operating against real triage rather than accumulating.
- **Star count:** 1.
- **No license file at root** (still — only `license: MIT` in `package.json`). Carried forward from prior surveys; no contradiction.

**Contradictions noted:**

- The "8 workflow files" count in the prior page text is now stale — current count is 7 after the autoheal fold-in. Page updated additively (struck-through row in workflows table, prose updated in Fro Bot Integration section) rather than overwriting history.

### 2026-05-07 Delta (SHA `dd10e05` → `b3c415b`)

15 commits since prior survey, all Renovate-authored (`mrbro-bot[bot]`). No structural, architectural, or application code changes.

- **`fro-bot/agent` bumped:** v0.41.4 → v0.42.8 (through v0.42.1, v0.42.4, v0.42.5, v0.42.6, v0.42.7 intermediates; PRs #525, #535, #540, #542, #544, and final non-major batch #549)
- **Renovate config preset bumped:** `marcusrbrown/renovate-config#4.5.8` → `#4.5.9` (PR #537)
- **`bfra-me/.github` reusable workflows updated:** v4.16.8 → v4.16.12 (PRs #528, #536, #543)
- **pnpm bumped:** 10.33.0 → 10.33.2 (PRs #524, via non-major batches)
- **Non-major dependency batches:** #527, #533, #549 (eslint, vitest, prettier, lint-staged, codecov-action, etc.)
- **Lockfile maintenance** included in batch PRs

Current activity (as of 2026-05-07):

- **Open PRs:** 7 — six automated Star Trek data updates (#454 data-29, #476 data-30, #497 data-31, #517 data-32, #530 data-33, #546 data-34) and one Copilot-authored feature PR (#458, multi-track timeline visualization)
- **Open issues:** 30 (majority are Daily Autohealing Reports from Fro Bot; net growth from ~23 to 30 since prior survey)
- **Fro Bot autoheal cadence:** daily reports running consistently, all authored by `fro-bot`
- **No human-authored commits** in the 15-commit delta — repository remains in pure maintenance/dependency-update mode
- **Accumulating data-update PRs:** 6 weekly data PRs stacking up unmerged (data-29 through data-34), suggesting review bottleneck or intentional batching

### 2026-04-25 Delta (SHA `a552e73` → `dd10e05`)

7 commits, all Renovate-authored (`mrbro-bot[bot]`). No structural, architectural, or application code changes.

- **`fro-bot/agent` bumped:** v0.40.2 → v0.41.4 (through v0.41.0, v0.41.1, v0.41.2 intermediates; PRs #509, #510, #512, #520)
- **`bfra-me/.github` reusable workflows updated** in `renovate.yaml` and `update-repo-settings.yaml`
- **`actions/setup-node` updated** to v6.4.0 (PR #514) in `.github/actions/setup-pnpm/action.yaml`
- **Lockfile maintenance** (PR #516) and non-major dependency batch (PR #513, #520)
- **Renovate config unchanged:** still extends `marcusrbrown/renovate-config#4.5.8` + `group:allNonMajor`
