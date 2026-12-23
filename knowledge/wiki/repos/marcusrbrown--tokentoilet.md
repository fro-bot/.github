---
type: repo
title: marcusrbrown/tokentoilet
created: 2026-04-18
updated: 2026-12-23
node_id: R_kgDOJ3rINw
sources:
  - url: https://github.com/marcusrbrown/tokentoilet
    sha: 0ed90a61784b5b85dcf925bb1255e794c4f5d6a3
    accessed: 2026-04-18
  - url: https://github.com/marcusrbrown/tokentoilet
    sha: 97e96c1425a9232e5b783c680cade8505e1c8de1
    accessed: 2026-04-24
  - url: https://github.com/marcusrbrown/tokentoilet
    sha: 97e96c1425a9232e5b783c680cade8505e1c8de1
    accessed: 2026-04-25
  - url: https://github.com/marcusrbrown/tokentoilet
    sha: 0aa1d9a02f1a8ba5cbd95818fb6157318cf9f20b
    accessed: 2026-05-06
  - url: https://github.com/marcusrbrown/tokentoilet
    sha: db6dbcc2d289d23377d3d80b19d5e4273008a1b2
    accessed: 2026-05-28
  - url: https://github.com/marcusrbrown/tokentoilet
    sha: 76d543e213abdc2823c1e0c2a7b0fdcdf7bc9727
    accessed: 2026-06-09
  - url: https://github.com/marcusrbrown/tokentoilet
    sha: 3be6b7675bab3d7f207c3ea6e1dc439c541cb0c8
    accessed: 2026-06-20
  - url: https://github.com/marcusrbrown/tokentoilet
    sha: c6e10e0515d83d00fcece101f1b6d6b0549f5a95
    accessed: 2026-07-04
  - url: https://github.com/marcusrbrown/tokentoilet
    sha: 8d7648c7e0e57fafbb13778689ae1b7bacbe72d0
    accessed: 2026-07-18
  - url: https://github.com/marcusrbrown/tokentoilet
    sha: 74368593b059e21ede67df7d0e2524cedb3b75e4
    accessed: 2026-08-19
  - url: https://github.com/marcusrbrown/tokentoilet
    sha: b81e74b9e6bb9fab1de88a80f28bcf9c5642b0c1
    accessed: 2026-09-07
  - url: https://github.com/marcusrbrown/tokentoilet
    sha: 2c51ee39e7a83f5ae7e09044471785dda1c6ac64
    accessed: 2026-10-07
  - url: https://github.com/marcusrbrown/tokentoilet
    sha: 2c51ee39e7a83f5ae7e09044471785dda1c6ac64
    accessed: 2026-10-22
tags:
  - next-js
  - react
  - web3
  - defi
  - wagmi
  - reown-appkit
  - tailwindcss
  - vitest
  - storybook
  - vercel
  - typescript
  - sepolia
  - alchemy
  - viem
  - code-splitting
  - override-ledger
  - propose-without-merge
  - delivery-mode
  - prompt-drift
  - autoheal
aliases:
  - tokentoilet
related:
  - marcusrbrown--ha-config
  - marcusrbrown--vbs
---

# marcusrbrown/tokentoilet

A [[web3-defi]] application for disposing of unwanted ERC-20 and ERC-721 tokens, converting "wallet dust" into charitable contributions. Built with Next.js 16, React 19, TypeScript 6, Wagmi v3, and Reown AppKit. Deployed to Vercel.

## Overview

**Current state (`6716b1a`, 2026-12-23):** `fro-bot.yaml` pins agent **v0.168.0** and sets `isolate-agent: 'true'`. The `Enable authenticated git push for autoheal fixes` step and the `omo-providers` input are gone. Schedule, dispatch-autoheal and a dispatched custom prompt outside `review` mode select `branch-pr` (#1791); other events select `working-dir`, and checkout keeps `persist-credentials: false`, now on every `ci.yaml` and `copilot-setup-steps.yml` checkout too (#1792). PRs opened by the `fro-bot` user are now reviewed from the base checkout via `git diff` (#1796), the model is chosen per tier (review, triage, implementation variables, falling back to `FRO_BOT_MODEL`; #1800), and the agent receives `systematic-config` and a `traces.fro.bot` trace endpoint (#1793, #1815). Agent sessions are kept in S3 (`s3-backup: 'true'`) behind one job-level `fro-bot-action-session-store` queue, the job is capped at 45 minutes, and both PR-head guards now require the head repository to be this one (#1872). Pins: `bfra-me/.github` **v4.51.0**, Renovate preset **#5.2.17**, pnpm **11.29.1**, Next.js **16.5.3**, React **19.3.1**. The tree has the same top-level entries as `2c51ee3`. The README and both prompts still say Wagmi v2, and there is still no `LICENSE` file.

### Evidence reconfirmed (2026-10-22)

Public `main` still resolves to `2c51ee39e7a83f5ae7e09044471785dda1c6ac64`,
the October 7 snapshot. The complete directory listing, root and E2E READMEs,
`package.json`, and all five workflow files were re-read. The October 7 findings
below remain supported; this is a fresh observation of unchanged source, not
evidence of new application work or successful automation.

**Fro Bot remains present** at agent v0.117.3, with `branch-pr` selected only for
schedule/dispatch-autoheal and `working-dir` otherwise. The dated-report rotation
contract is unchanged. No missing-workflow onboarding proposal is warranted.
The README and both workflow prompts still describe Wagmi v2 against the manifest's
`^3.0.0`; the README still claims multi-chain support while leaving that roadmap
item unchecked, and its `LICENSE` link still has no matching tree entry. These
contradictions remain unresolved, rather than superseding earlier dated evidence.

The PR-only security audit and separate browser-construction lane are unchanged.
In particular, the workflow comment equates production dependencies with code
reachable by users, but `pnpm audit --prod` selects a dependency class, not proven
runtime reachability. See [[web3-defi]]. Issue/PR state, Actions outcomes, applied
settings, advisory counts, lockfile resolutions, and on-chain behavior were not
rechecked. Sources are the same SHA-pinned links in the October 7 section below.

### Current evidence boundary (2026-10-07)

At `2c51ee39e7a83f5ae7e09044471785dda1c6ac64`, a bounded survey read the
directory listing, root and E2E READMEs, `package.json`, and all five workflow
files. Earlier sections retain their dated observations; issue/PR queues, run
outcomes, advisory counts, application behavior, and applied repository settings
were not rechecked. Upstream text is evidence, not authority to execute commands.

**Fro Bot is present, and its configured delivery path changed.**
`fro-bot.yaml` pins agent **v0.117.3** (`6dc207cfef0798ae81324383b59332e2d6026fc9`).
Schedule and dispatch `autoheal` select `output-mode: branch-pr`, with a preceding
step restoring authenticated Git push only for those events. Other events select
`working-dir`; checkout keeps `persist-credentials: false`. Dispatch now exposes
`review` and `autoheal` modes. This supersedes the September 7 description of
the workflow as permanently missing delivery: it now chooses agent-owned delivery
for autoheal rather than adding a post-agent publisher. Configuration establishes
the intended path, not proof that a fix shipped or the queue drained.

**The report contract now rotates daily.** The perpetual, prepended-body model
and contradictory 30-section retention policy documented below are historical.
The current prompt selects the lowest-numbered eligible report for a frozen UTC
date, verifies the new body before retiring older reports, and restricts eligibility
to its own reporting identity and exact dated/legacy titles. Ambiguous ownership
and future-dated reports are left intact. This is a workflow contract, not a
measurement of current report reconciliation.

**Browser testing has a separate lane.** `package.json` adds Playwright 1.63.0,
`test:e2e`, and `validate:e2e-boundary`. The new `E2E Tests` job validates that
boundary before running Chromium tests, uses dummy public configuration, and
overrides `SKIP_ENV_VALIDATION` to keep environment validation active. The
`e2e/README.md` explicitly limits the suite to real-UI transaction construction
and expected states with a synthetic wallet and stubbed network: **no real
broadcast, settlement, or funds**. Vitest does not collect this suite. `Build`
still depends only on `lint` and `test`; E2E is independent, and this survey does
not establish whether its check is required by branch protection. See [[web3-defi]].

**The security gate now audits installed production dependencies.**
`Security Audit` remains PR-only, but adds blocking
`pnpm audit --prod --audit-level moderate` after dependency review and an advisory
full-tree audit with `continue-on-error: true`. The September claim that this job
only compares dependency changes is superseded. There is still no push/scheduled
default-branch audit in this CI workflow; no present vulnerability count follows
from reading it.

Current manifest pins: Next.js **16.3.8**, React **19.3.0**, TypeScript **6.0.3**,
Wagmi **^3.0.0**, AppKit **^1.7.18**, pnpm **11.28.3**, Vitest **4.1.11**,
Storybook core **10.6.1**, ESLint **10.11.0**, `@bfra.me/eslint-config` **0.54.0**,
and viem **2.57.2**. These are declarations, not lockfile resolutions. Both shared
workflow callers now pin `bfra-me/.github` **v4.36.0** (`5fb6633c`).

**Contradictions remain visible.** Both Fro Bot prompts and the root README
still say Wagmi v2 despite the v3 manifest. The README advertises Ethereum,
Polygon, and Arbitrum support while leaving multi-chain and disposal unchecked
in its roadmap; these claims do not supersede the earlier Sepolia MVP evidence.
It also claims MIT and links `LICENSE`, but the complete tree has no such file.
`validate` still omits the Next.js production build and the separate E2E suite.
The tree now includes `web3-conventions.test.ts`, superseding its September
absence from `main`; neither its assertions nor passing execution were inspected.

Sources: [manifest](https://github.com/marcusrbrown/tokentoilet/blob/2c51ee39e7a83f5ae7e09044471785dda1c6ac64/package.json),
[CI](https://github.com/marcusrbrown/tokentoilet/blob/2c51ee39e7a83f5ae7e09044471785dda1c6ac64/.github/workflows/ci.yaml),
[Fro Bot](https://github.com/marcusrbrown/tokentoilet/blob/2c51ee39e7a83f5ae7e09044471785dda1c6ac64/.github/workflows/fro-bot.yaml),
[E2E README](https://github.com/marcusrbrown/tokentoilet/blob/2c51ee39e7a83f5ae7e09044471785dda1c6ac64/e2e/README.md),
[root README](https://github.com/marcusrbrown/tokentoilet/blob/2c51ee39e7a83f5ae7e09044471785dda1c6ac64/readme.md).

### Historical overview (2026-09-07)

- **Purpose:** Web3 DeFi token disposal and charity donation platform
- **Default branch:** `main`
- **Created:** 2023-07-05
- **`node_id`:** `R_kgDOJ3rINw`
- **Last push:** 2026-09-07 (HEAD `b81e74b`, `chore(deps): update bfra-me/.github action to v4.26.0 (#1465)`, `mrbro-bot[bot]`, 2026-09-07T01:13:09Z)
- **Homepage:** https://v0-token-toilet-mrbro-dev.vercel.app (note: `ci.yaml`'s trailing comment claims "production deployment to tokentoilet.com" — no such homepage is set on the repository; recorded as drift, not as a second deployment target)
- **Description:** "Chump and dump" (set before the 2026-08-19 survey; unchanged 2026-09-07)
- **Topics:** `next-js`, `react`
- **License:** None specified (seventh consecutive survey; `license: null` on the API)
- **Visibility:** Public, `archived: false`
- **Stars / forks:** 2 / 1 (stars 1 → 2 since 2026-08-19)
- **Package manager:** pnpm 11.25.0 (11.22.0 → 11.25.0 this cycle)
- **Tracked blobs:** 299 (`components/` 132, `lib/` 41, `docs/` 42, `hooks/` 30, `app/` 7, `public/` 4, `.storybook/` 3, `config/` 2, `scripts/` 2, `tests/` 1)
- **Open issues:** 7 — **the identical set as 2026-08-19** (#995 Dependency Dashboard, #1013 Daily Autohealing Report, #1171 E2E migration, #1189 copilot-instructions pnpm drift, #1241 coverage regression, #1284 AGENTS.md overstates `pnpm validate`, #1347 AGENTS.md command-reference drift). Zero opened, zero closed in ~3 weeks.
- **Open PRs:** 9 (`open_issues_count` 16 = 7 issues + 9 PRs). Seven are fro-bot-authored and carried from the prior survey: six `fix(security)` `pnpm.overrides` PRs (#1303 axios, #1309 fast-uri, #1310 sharp, #1326 js-yaml, #1327 brace-expansion, #1370 nanoid) plus #1298 (`chore(web3): enforce component hook abstraction`). **All seven are green on all six required contexts**; four are `MERGEABLE`, and #1303/#1370 are `CONFLICTING` on `pnpm-lock.yaml` only. Two new Renovate PRs: #1415 (`@bfra.me/eslint-config` v0.52.1, red `Lint`, open since 2026-08-23) and #1432 (`eslint-plugin-react-refresh` v0.5.6, mergeable). #1400 lockfile maintenance merged.

## Core Concept

Users send unwanted tokens (dust, defunct DAO governance tokens, worthless airdrops, abandoned NFTs) to Token Toilet. The application provides:

- Token disposal with on-chain proof (NFT receipts)
- Random token fountain (receive random tokens for charitable contributions)
- Automatic charity donation routing
- Multi-chain support planned: Ethereum, Polygon, Arbitrum

### MVP Status (as of 2026-04-17)

The MVP ERC-20 disposal flow landed in PR #911. The application now has a functional disposal path on Sepolia testnet:

- **Sepolia only for v1.0** — `SUPPORTED_CHAIN_IDS` locked to `[11155111]`; mainnet chains deferred
- **Burn address mechanism** — tokens are sent to a burn address (no smart contract yet); custom `TokenToilet.sol` / `CharitySprinkler.sol` / `ProofOfDisposal.sol` contracts remain on the roadmap
- **`/flush` route** — new page with multi-step `DisposalFlow` component
- **`NetworkGuard` component** — validates the user is on Sepolia before allowing disposal
- **`NetworkSwitcher` / `NetworkBadge`** — UI for switching to and displaying the required network
- **`useTokenDisposal` hook** — orchestrates ERC-20 burn transfers
- **Keyed `DisposalExecutor`** — each token gets a fresh hook instance to prevent stale state across multi-token disposals
- **`NEXT_PUBLIC_SEPOLIA_RPC_URL`** — new env var replacing hardcoded Alchemy demo key
- **Vercel deployment refactored** — redundant CI deploy jobs removed; Vercel GitHub integration handles preview (PRs) and production (main push) deploys; `framework: nextjs` added to `vercel.json`
- **Docs:** `docs/brainstorms/2026-04-16-mvp-rebaseline-requirements.md` and `docs/plans/2026-04-16-001-feat-mvp-disposal-flow-plan.md` (marked completed)

Still not implemented: smart contracts, NFT receipts, charity integration, token fountain, multi-chain support.

### Post-MVP Feature Work (as of 2026-07-03)

The 2026-06-20 → 2026-07-03 cycle broke the long dependency-churn-only streak with real application code — the first substantive feature work since the MVP disposal flow. This is the disposal path maturing from scaffold to functional:

- **Real token discovery via Alchemy** (PR #1179) — `use-token-discovery` now enumerates a connected wallet's actual ERC-20 holdings through `alchemy_getTokenBalances`, replacing any hardcoded/mock token list. Discovery is **fail-closed**: without `NEXT_PUBLIC_ALCHEMY_API_KEY` the app shows a "discovery unavailable" state rather than falling back to a static list. The Alchemy key is browser-exposed, so `.env.example` documents domain-allowlisting as the abuse control.
- **Transfer simulation before signature** (PR #1175) — disposal now simulates the transfer before prompting the user to sign, catching reverts before they cost a signature/gas. A concrete win from the Web3-security review rubric ("simulate before prompting signature").
- **Discovery error hardening** — three follow-up fixes: skip unmapped chains instead of aborting the whole scan (#1180), treat a rejected Alchemy key as *unavailable* rather than a retryable transient error (#1183), and surface structured discovery error messages in the UI instead of swallowing them (#1184). A `docs/solutions` learning was captured on provider error-shape (#1186) and consumer-verification (#1181).
- **Mainnet readiness spike — NO-GO** (#1178): an explicit spike concluded mainnet is deferred until discovery is proven correct. The Sepolia-only lock (`SUPPORTED_CHAIN_IDS: [11155111]`) stands. Stale multi-chain RPC env vars were dropped and the Sepolia override documented (#1176); invalid multi-chain integration tests were removed with E2E gaps tracked in #1171 (#1172).
- **Privacy: analytics telemetry defaults to opt-in / off** (PR #1174) — analytics is now off unless explicitly enabled. This aligns the app with Marcus's baseline no-unconsented-telemetry constraint; worth noting the default was flipped deliberately rather than shipping opt-out.
- **`viem` promoted to a direct devDependency** (2.54.1) — previously transitive under wagmi. Its appearance as a first-class dep tracks the token-enumeration/simulation work that reaches for viem primitives directly.

Still not implemented after this cycle: smart contracts, NFT receipts, charity routing, token fountain, mainnet/multi-chain. The roadmap items are unchanged — but the disposal path is now reading real chain state instead of stubs.

### Performance & Bundle Work (as of 2026-07-18)

The 2026-07-04 → 2026-07-18 cycle shifted from correctness to weight. The headline is a **Dynamic Loading Infrastructure** for the Web3 component tree (`CHANGELOG.md` Unreleased):

- **Module-level dynamic imports for Web3 components** — 10+ dynamic component wrappers with Suspense boundaries and loading skeletons (#641–#646). The heavy wallet/token UI is now code-split behind `next/dynamic`, deferring wagmi/AppKit chrome off the initial payload.
- **Loading-state infrastructure** — 7 specialized skeleton loaders so the deferred components degrade to shaped placeholders, not layout shift (#644).
- **Error boundary with exponential backoff retry** — dynamic-import failures retry `1s→2s→4s→8s` (capped) instead of hard-failing a chunk load (#644). This is the same failure-retry discipline the discovery hardening applied, now at the module-load layer.
- **Telemetry for dynamic-import performance** — import timings are instrumented (#644). Note this is performance telemetry, distinct from the opt-in analytics; worth watching that it respects the same no-unconsented-telemetry baseline.
- **Bundle target:** infrastructure is built to shave 50–100 KB (10–18%) off the initial bundle **once integrated into feature pages** — the CHANGELOG explicitly marks status as "infrastructure complete, awaiting feature-page implementation." The win is staged, not yet realized on the main route.
- **New deps tracking this work:** `@tanstack/react-virtual` (^3.13.12, token-list virtualization), `lru-cache` (^11.2.4, likely discovery/metadata caching), and `std-env` (^4.0.0). `viem` bumped to a direct devDep at 2.55.2.
- **Details:** `docs/performance/dynamic-loading-summary.md`.

Concurrent hygiene refactors landed in the same Unreleased window and resolved lint debt flagged in prior surveys:

- **Fast Refresh compliance** — variant/util exports extracted out of component files (`badgeVariants`→`badge-variants.ts`, `buttonVariants`→`button-variants.ts`, `inputVariants`, `skeletonVariants`, `toast`/`toastNotifications`; #601–#605). Eliminated all 7 Fast Refresh ESLint warnings; APIs 100% backwards compatible.
- **React hooks best-practices refactor** — direct `setState`-in-effect and ref-capture warnings fixed in `theme-toggle.tsx`, `use-transaction-queue.ts`, and test mocks (#619–#622). This retires the "2 setState-in-effect / 2 ref naming" lint warnings that had been standing on `main` across prior surveys.

Still not implemented after this cycle: smart contracts, NFT receipts, charity routing, token fountain, mainnet/multi-chain. Sepolia-only lock unchanged.

### Hygiene & Dependency Cycle (as of 2026-08-19)

The 2026-07-18 → 2026-08-19 window is **dependency-churn-dominated with two durable hygiene wins** — no new feature code. The `CHANGELOG.md` Unreleased section is byte-for-byte unchanged from the prior survey: the Dynamic Loading Infrastructure is still marked "infrastructure complete, awaiting feature page implementation." The staged bundle win has now sat un-integrated for a full cycle — the "dead chrome" risk flagged at 2026-07-18 is materializing.

Two structural hygiene changes did land, both resolving tensions this wiki has tracked for months:

- **`process.env` access is now enforced-centralized.** A new root `process-env.test.ts` recursively scans `app/`, `components/`, `hooks/`, `lib/` for any `process.env` reference and fails the suite unless the only offender is `env.ts` (`allowedFiles = new Set(['env.ts'])`, excluding `.test.tsx?`/`.stories.tsx?`). This retires the "`process.env.NODE_ENV` used in 4 source files directly instead of the `env` import" footgun noted across prior surveys — the mandate is now a test gate, not a convention. `env.ts` also moved to the repository root (from `config/`), so the typed-env module sits alongside `next.config.ts`.
- **Hook-abstraction enforcement in flight.** PR #1298 (`chore(web3): enforce component hook abstraction`) routes `WalletAutoConnect`'s auto-reconnect through `useWallet` instead of calling AppKit directly from a component, and adds a regression test that fails when components reach past the abstraction. This is the "components never import wagmi/AppKit directly" architecture rule (see Architecture Patterns) being converted from documented convention to enforced invariant — the same convention-to-gate move as `process-env.test.ts`. Open, clean, not yet merged.

- **`readme.md` lowercased** — filename normalized to lowercase `readme.md` (matches the lowercase-community-file pattern seen in sibling repos like [[bfra-me--works]]).

The dependency churn underneath: Fro Bot agent **v0.93.1 → v0.100.0** (SHA `7b9a281`; crossed the v1.00 milestone pin), `bfra-me/.github` reusable workflows **v4.16.37 → v4.18.0** (SHA `647b362`), Renovate preset **#5.2.7 → #5.2.12**, pnpm **11.11.0 → 11.22.0**, Next.js **16.2.10 → 16.3.1** (minor), React **19.2.7 → 19.2.8**, viem **2.55.2 → 2.55.16**, Storybook core **10.5.0 → 10.5.8** (alpha addons unchanged — 5th cycle), ESLint **10.7.0 → 10.8.1**, Vite **8.1.4 → 8.2.1**, postcss → 8.5.26, prettier 3.9.6, `@types/node` 24.13.3, `lucide-react` 0.577.0. `actions/checkout` v6.1.0, `actions/upload-artifact` v7.0.1, `actions/dependency-review-action` v5.0.0 pinned in `ci.yaml`.

Still not implemented after this cycle: smart contracts, NFT receipts, charity routing, token fountain, mainnet/multi-chain. Sepolia-only lock unchanged.

### The Daemon Went Report-Only (as of 2026-09-07)

The 2026-08-19 → 2026-09-07 window has **no application code change at all** and one dominant finding: the Fro Bot daemon runs green every night, produces a thorough report every night, and has not written anything to the repository since **2026-08-09**.

The cause is legible in the daemon's own words. Every retained section of the perpetual issue #1013 carries the same sentence in a different wrapper:

> *"…this scheduled run is in **working-dir delivery mode** with branch checkout, commit, push, and PR creation forbidden."*

The harness moved delivery out of the agent and into the caller workflow — the contract is that the agent writes files into the checked-out tree and the *workflow* owns diff detection, commit, push, and PR creation. `fro-bot.yaml` never grew that half. Its last step is `Run Fro Bot`; there is nothing after it. So:

- The workflow grants **more** authority than it uses: job-level `permissions: contents/issues/pull-requests/discussions: write`, `FRO_BOT_PAT` passed to both the checkout and the agent, `fetch-depth: 0`. Every permission needed to deliver is present and every delivery path is closed.
- Prompt categories **1 (errored PRs)**, **2 (security remediation)** and **4 (developer experience)** all mandate branch pushes or PRs. All three are dead letters. Category 1 has logged the same skip for #1415 on five consecutive days.
- The daemon still reports honestly — it names the mode, names the blocked PRs, and files everything under *Needs Human Attention*. This is the correct behavior for an agent that cannot act. It is also why nothing looks broken.

**Measured consequences, all from public run and PR metadata:**

| Signal | Value |
| --- | --- |
| Scheduled runs, last 20 | 19 `success`, 1 `failure` (2026-08-20) |
| Last fro-bot-authored PR | **#1370, 2026-08-09** (29 days before survey) |
| Last fro-bot-authored issue | **#1347, 2026-08-01** |
| fro-bot artifacts created ≥ 2026-07-20 | **11, all still open** (7 PRs + 4 issues) |
| fro-bot artifacts created < 2026-07-20 | all closed (#1191, #1166, #1157, #1156, #1144, #1143, #1142) |
| `pnpm audit` on `main` | **24 vulnerabilities** (12 high / 11 moderate / 1 low) |
| Open Dependabot alerts, moderate+ | **19** |

The date boundary is unusually clean: **everything the daemon produced on or after 2026-07-20 is still open; everything before it is closed.** That is the shape of a productive automation whose drain was removed, not of a daemon that stopped working.

The second half of the same story is that the daemon's *reviewer* is starved too. Of the **last 100 `Fro Bot` workflow runs (2026-09-05 → 2026-09-07), 98 concluded `skipped`** — 50 `pull_request`, 34 `issues`, 14 `issue_comment`, every one filtered by the bot-author guard, because effectively every PR is `mrbro-bot[bot]` Renovate churn and every issue event is the daemon editing its own report. Only the 2 scheduled runs executed. The workflow fires ~50 times a day and does work twice.

Neither half of this is visible from run conclusions, branch protection, or the workflow file. See [[github-actions-ci]] § *A Delivery Contract With Only One Half Implemented*.

### The Security Queue Is Not Blocked — It Is Undrained (2026-09-07)

The 2026-08-19 survey asked whether the six `fix(security)` PRs would "automerge or calcify." Answer: **calcify**, and for a reason worth stating precisely, because it is not the one the prior survey guessed.

Each of the six is a **one-line addition to the `pnpm-workspace.yaml` override ledger**, plus a lockfile update:

| PR | Age at survey | Ledger line proposed | Merge state |
| --- | --- | --- | --- |
| #1303 | 48 d | `axios@>=1.0.0 <1.18.0: '>=1.18.0'` (widens an existing floor) | `CONFLICTING` (lockfile only) |
| #1309 | 47 d | `fast-uri@>=3.0.0 <3.1.5: 3.1.5` | `MERGEABLE` |
| #1310 | 47 d | `sharp@<0.35.0: 0.35.0` | `MERGEABLE` |
| #1326 | 44 d | `js-yaml@>=5.0.0 <=5.2.1: 5.2.2` | `MERGEABLE` |
| #1327 | 44 d | `brace-expansion@<=5.0.8: 5.0.9` | `MERGEABLE` |
| #1370 | 29 d | `nanoid@<3.3.17: '>=3.3.17'` | `CONFLICTING` (lockfile only) |

All six are `SUCCESS` on `Lint`, `Test`, `Build`, `Build Storybook`, `Security Audit`, and `Renovate / Renovate` — the complete required-context set from `.github/settings.yml`. `required_pull_request_reviews` is declared `null`. **Four of them have been merge-eligible, with nothing red anywhere, for six to seven weeks.** `Fro Bot` reports `SKIPPED` on each (bot-author guard) and is not a required context here, so it does not gate them either.

What is missing is a *drain*. Renovate automerge covers `mrbro-bot[bot]` PRs — which is why 30+ dependency PRs merged same-day during the same window — and there is no equivalent path for `fro-bot`-authored PRs. This is the propose-without-merge class from [[marcusrbrown--sparkle]] and [[marcusrbrown--marcusrbrown-com]], but it is the sharpest instance the wiki has: **green, mergeable, review-free, single-line, security-labelled, and still parked for 47 days** while the same repo's daily report re-states "24 vulnerabilities / 19 open Dependabot alerts" and cites the exact PR numbers that would fix them.

The two `CONFLICTING` ones conflict on `pnpm-lock.yaml`, not on the ledger line — the override-PR-vs-lockfile-drift race noted at 2026-08-19, now confirmed to be self-inflicted by the delay rather than by the change.

**Security posture regressed materially.** The 2026-06-09 survey recorded "0 moderate+ vulnerabilities on `main`." The 2026-09-07 daily report records `pnpm audit --audit-level moderate` failing with 24 (12 high / 11 moderate / 1 low) and 19 open moderate-or-higher Dependabot alerts, with `fast-uri`, `browserslist`, `js-yaml`, and `axios` named. The `Security Audit` CI job is `actions/dependency-review-action` on PRs only — it compares a PR's diff against advisories and does not audit the default branch, so this regression produces no red anywhere in CI. Six of the nineteen have had a merge-ready fix sitting in the queue for over a month.

### Structural and Governance Deltas (2026-09-07)

- **`fro-bot.yaml` grew a governance layer.** 561 lines / 26,308 bytes. Autoheal categories **5 → 7**: new **6. CROSS-PROJECT INTELLIGENCE (INBOUND ONLY)** (survey sibling repos for adoptable patterns; hard boundaries forbid modifying, cloning, or filing in any other repo) and **7. UPSTREAM MODERNIZATION WATCH (SUNDAYS UTC ONLY)**, gated by an `IS_SUNDAY_UTC` env var set in a preflight step — the day-gated-category mechanism first recorded at [[marcusrbrown--systematic]], now propagated to a second repo. New top-level prompt clauses: `EXECUTION MODEL` (serial mutations, clean tree between), `DEDUPLICATION`, `SCOPE CAP`, `DEPENDENCY OWNERSHIP`, `TRUSTED AUTHORS` (an explicit four-bot allowlist), and a hard boundary forbidding "making checks pass by disabling tests, deleting failing assertions, lowering coverage/performance budgets, weakening lint/type rules, or editing workflows/configuration only to suppress failures."
- **A new comment-trigger fork guard, and it fails open.** A first step, `Refuse fork PR heads from comment triggers`, closes a real gap: `issue_comment` events carry no `pull_request` payload, so the job-level `!github.event.pull_request.head.repo.fork` check cannot see a comment-triggered checkout of `refs/pull/N/head`. The step resolves the PR via the API and refuses forks. But the predicate is `is_fork=$(gh api … --jq '.head.repo.fork // "unknown"')` followed by `if [ "$is_fork" = "true" ]; then exit 1; fi` — **anything that is not the literal string `true` proceeds**, including the `"unknown"` the fallback was written to produce (reachable when `head.repo` is null, e.g. a deleted fork). A guard whose whole purpose is to refuse untrusted code defaults to admitting it when it cannot tell. See [[github-actions-ci]] § *A Fork Guard That Fails Open on `unknown`*.
- **Delivery hardening that did land:** `persist-credentials: false` on the checkout, `discussion_comment` added as a trigger with matching `discussions: write`, `OPENCODE_PROMPT_ARTIFACT: 'true'`, and an inline comment documenting the `FRO_BOT_PAT` scope ("contents/issues/pull-requests/discussions write, scoped to this repo only. No org/admin/secrets scopes").
- **The Storybook alpha pin is not a footgun — it is a documented decision. Correction.** Five prior surveys called the `core 10.x` / `addons 9.0.0-alpha.*` split a mixed-pin footgun calcifying into "sediment." `pnpm-workspace.yaml` now carries an explicit `peerDependencyRules.allowedVersions` block pinning eight `@storybook/*` addons against `storybook: '10'`, with the comment *"Storybook 9.alpha addons work with Storybook 10 (no v10 addons released yet)."* The split is deliberate and load-bearing: the addons have no v10 line to move to. Core advanced 10.5.8 → **10.6.0** this cycle; the four alpha addons did not, and correctly should not. The prior "footgun/sediment" reading is superseded — the finding was real as an observation and wrong as a diagnosis.
- **The override ledger consolidated on `main`.** `pnpm-workspace.yaml` now carries **~28 `overrides` entries** (axios, bn.js, brace-expansion + `@isaacs/brace-expansion`, flatted, follow-redirects, form-data, hono, js-yaml, lodash + lodash-es, minimatch, next, picomatch ×2, postcss, qs, rollup, serialize-javascript, socket.io-parser, storybook, undici, vite ×2, ws, yaml, and both deprecated `@metamask/sdk*` packages), plus `allowBuilds` (pnpm 11) retained alongside a legacy `onlyBuiltDependencies` block "kept for pnpm v10 compatibility", a `minimumReleaseAgeExclude` for `@bfra.me/prettier-config`, `allowAny` for typescript/zod/react, and `shamefullyHoist: true`. This joins [[marcusrbrown--marcusrbrown-github-io]] and [[marcusrbrown--marcusrbrown]] as a single-source override-ledger repo — with the distinction that six further entries are stranded in unmerged PRs.
- **Docs restructured; two agent-context files removed.** Root `RFCs/` moved to `docs/archive/RFCs/` (10 RFCs + index), joined by `docs/archive/legacy-planning/` (8 legacy plan docs + notes), `docs/archive/{FEATURES,RULES,plan,prd}.md`. Root `.ai/` and `.cursorrules` are **gone** — the prior page's Repository Structure entries for both are superseded. New: `docs/performance/bundle-monitoring-strategy.md`, `docs/brainstorms/2026-06-21-{mainnet-readiness-spike,wallet-token-enumeration-requirements}.md`, `docs/plans/2026-06-21-001-feat-wallet-token-enumeration-plan.md`.
- **The convention-gate move is half-landed.** `process-env.test.ts` is on `main`. Its sibling `web3-conventions.test.ts` — the hook-abstraction regression test from #1298 — exists **only in the unmerged PR**. One of the two 2026-08-19 "convention became a test gate" wins is stuck in the same undrained queue as the security fixes.
- **CI runs Node 22 while the type surface says Node 24.** `.github/actions/setup` declares `node-version: { default: '22' }`; there is no `.node-version` file, no `engines` field in `package.json`, and no caller overrides the input. Meanwhile `@types/node` is pinned at **24.13.3**. `tsc` therefore type-checks against a Node 24 API surface that the CI runtime does not provide. The runtime version for the entire pipeline lives in a composite-action input default — the least visible place it could live, and invisible to the repo's own convention checks.
- **Repo/CI hygiene, unresolved:** `.github/workflows/copilot-setup-steps.yml` still uses `.yml` against the prompt's own stated `.yaml` convention (the daemon flags it every run and cannot fix it).

### Prompt and Doc Drift (2026-09-07)

The daemon audits `AGENTS.md` every run under category 3 and reports on it in a dedicated `AGENTS.md accuracy` row. It does not audit the two larger agent-context surfaces in the same repository, and both are wrong:

| File | Size | State |
| --- | --- | --- |
| `AGENTS.md` | 1,711 B | **Audited every run.** Still claims `pnpm validate # Full validation: lint + types + test + build`; `package.json`'s `validate` is `lint && type-check && test && validate:design-system && build-storybook` — no `build`. Issue #1284 has tracked exactly this since 2026-07-16. |
| `.github/copilot-instructions.md` | 14,179 B | **Never audited.** States `**Package Manager**: pnpm@11.7.0 (enforced via packageManager field)` — actual is **11.25.0** — and describes the stack as `Wagmi v2`. Issue #1189 has tracked the pnpm line since 2026-06-22 (~11 weeks); the drift has widened from 2 patches to 18 minor releases, and the Wagmi line is not covered by any issue. |
| `fro-bot.yaml` prompt prose | 26,308 B | **Never audited.** Both `PR_REVIEW_PROMPT` and `SCHEDULE_PROMPT` open by describing the project as `Wagmi v2`. |

`wagmi` crossed **v2 → v3** in this repository on **2026-05-28** — ~3.5 months ago. The reviewing agent is primed with a superseded major version of the single most safety-critical dependency in a Web3 app, while its own review rubric devotes a whole elevated-scrutiny section to Web3 correctness. Both prompts also carry the correct instruction *"Read AGENTS.md for full project conventions before reviewing"* immediately below the stale version restatement — the fix is to delete the restatement, not to update it.

This is a measured instance of the mitigation proposed at [[marcusrbrown--marcusrbrown-com]] (*"the same category-3 sweep that audits `AGENTS.md` should audit the prompt block that defines it"*): here the audited file is **1.7 KB** and the unaudited agent context is **40.5 KB**.

### The Perpetual Issue's Retention Arithmetic (2026-09-07)

Issue #1013 at survey time: **31,441 characters, 5 dated sections, 85 comments**, carrying `_[Archived 6 older updates on 2026-09-03 to stay under issue body size limits.]_`.

The prompt's rule: *"When the issue body approaches 50,000 characters, archive older updates by removing all but the 30 most recent daily sections."* A complete section here runs ~6,300 characters. 50,000 ÷ 6,300 ≈ **7.9**. The "keep 30" clause can never fire while sections stay under 30, and the byte cap bites at about eight — so the agent hit the cap, found the retention clause inapplicable, and **silently invented its own retention number** (down to 11, then to 5), disclosing only "to stay under issue body size limits" and none of the arithmetic.

Same class as [[marcusrbrown--systematic]] #153, at a gentler ratio (~4× rather than 30×) and with *less* self-reporting. Two independent repos, two different section sizes, the same unsolvable constraint pair — this is a defect in the prompt family, not an accident in one file. See [[github-actions-ci]] § *A Retention Policy With Two Numbers Nobody Multiplied* (2026-09-07 addendum).

A separate contradiction in the same prompt: *"DO NOT comment on individual issues or PRs unless category 1 fixed a failing PR."* The daemon has posted **82 comments** on #1013 (85 total, 3 from Marcus) since 2026-05-14 — one run-summary comment per run, carrying the harness's `<!-- RUN_SUMMARY_START -->` marker. The harness's run-notice convention and the repo prompt's comment boundary are in direct conflict, and the harness wins. Nothing is harmed; it is simply an example of a repo-authored boundary that the runtime overrides without either side noticing.

**Withheld:** category 6 names two focus repositories in plaintext workflow source. Neither resolves under a public-scope token. Per the wiki's public-only invariant, their names are not recorded here — same handling as the equivalent list in [[marcusrbrown--renovate-config]].

## Tech Stack

Versions below are at HEAD `b81e74b` (2026-09-07); the parenthetical is the 2026-08-19 value where it moved.

| Layer      | Technology                  | Version                        |
| ---------- | --------------------------- | ------------------------------ |
| Framework  | Next.js (App Router)        | 16.3.4 (was 16.3.1)            |
| UI library | React                       | 19.2.8                         |
| Language   | TypeScript                  | 6.0.3                          |
| Web3       | Wagmi v3 + Reown AppKit     | wagmi ^3.0.0 / appkit ^1.7.18  |
| Styling    | Tailwind CSS v4 (CSS-first) | 4.3.3                          |
| Testing    | Vitest                      | 4.1.11 (was 4.1.10)            |
| Components | Storybook                   | core 10.6.0 (was 10.5.8); four addons deliberately held at `9.0.0-alpha.*` via `peerDependencyRules.allowedVersions` — see the 2026-09-07 correction |
| Deployment | Vercel (GitHub integration) | —                              |
| State      | TanStack React Query        | ^5.66.0                        |
| Virtualization | TanStack React Virtual  | ^3.13.12 (token list rendering) |
| Validation | Zod                         | ^4.1.8                         |
| Chain RPC  | viem (direct devDep)        | 2.56.3 (was 2.55.16)           |
| Discovery  | Alchemy (`alchemy_getTokenBalances`) | via `NEXT_PUBLIC_ALCHEMY_API_KEY` |
| Build      | Vite (dev tooling)          | 8.2.2 (was 8.2.1)              |
| Lint       | ESLint                      | 10.9.1 (was 10.8.1)            |
| Runtime (CI) | Node.js                   | **22** — from `.github/actions/setup` input default; no `.node-version`, no `engines`, while `@types/node` is 24.13.3 |
| Package manager | pnpm                   | 11.25.0 (was 11.22.0)          |

Other pins at HEAD: `postcss` 8.5.28, `prettier` 3.9.6, `tsx` 4.23.13, `jsdom` 29.1.1, `lint-staged` 17.4.1, `simple-git-hooks` 2.14.0, `lucide-react` ^0.577.0, `@types/node` 24.13.3, `@bfra.me/eslint-config` 0.51.1 (v0.52.1 pending in the stalled #1415), `@bfra.me/prettier-config` 0.16.11.

## Repository Structure

### Key Directories

| Directory     | Purpose                                                                                            |
| ------------- | -------------------------------------------------------------------------------------------------- |
| `app/`        | Next.js App Router pages (layout, page, providers, globals.css, flush route)                       |
| `components/` | React components — `ui/` (design system), `web3/` (wallet/token components), theme, error boundary |
| `hooks/`      | Custom React hooks — wallet management, token operations, transaction queue                        |
| `lib/`        | Shared utilities and library code                                                                  |
| `config/`     | Build env, stubs, Web3 config                                                                      |
| `tests/`      | Test infrastructure                                                                                |
| `docs/`       | Development guides, design system docs, architecture                                               |
| `scripts/`    | Validation scripts (design system, Web3 integration)                                               |
| `.storybook/` | Storybook configuration                                                                            |
| `public/`     | Static assets                                                                                      |

**2026-09-07 correction:** root `RFCs/` and `.ai/` no longer exist. The RFC corpus moved to `docs/archive/RFCs/`, and `.ai/` plus root `.cursorrules` were removed outright. `docs/` now carries `archive/` (RFCs, legacy planning, FEATURES/RULES/plan/prd), `brainstorms/`, `plans/`, `solutions/`, `design-system/`, `development/`, `deployment/`, and `performance/`.

Root-level gate files: `process-env.test.ts` (the enforced `process.env` centralization test). `web3-conventions.test.ts` is also on `main`.

### Custom Hooks

The `hooks/` directory is extensive, with co-located tests for each hook:

- `use-wallet.ts` — Core wallet abstraction (wraps wagmi/AppKit). Components must use this, not direct wagmi hooks.
- `use-token-approval.ts` — ERC-20 token approval flows
- `use-token-balance.ts` — Token balance queries
- `use-token-discovery.ts` — Token discovery/listing
- `use-token-disposal.ts` — Token disposal operations
- `use-token-filtering.ts` — Token list filtering logic
- `use-token-metadata.ts` — Token metadata resolution
- `use-token-price.ts` — Token price feeds
- `use-transaction-queue.ts` — Transaction batching/sequencing
- `use-wallet-error-handler.ts` — Wallet error classification and handling
- `use-wallet-persistence.ts` — Wallet connection persistence
- `use-wallet-switcher.ts` — Multi-wallet switching

Wallet-specific test suites exist for MetaMask, WalletConnect, and Coinbase Wallet, plus integration and error classification tests.

### Design System

A violet-branded glass morphism design system with 14+ components in `components/ui/`:

- CSS-first Tailwind v4 — no `tailwind.config.ts`, no `@apply`
- Design tokens via CSS custom properties in `@theme` blocks
- Violet color palette (`violet-50` through `violet-900`) with semantic Web3 state tokens
- Glass morphism patterns (`bg-white/80 backdrop-blur-md`)
- WCAG 2.1 AA accessible
- Dark mode via `next-themes`
- Storybook for interactive component exploration

## CI/CD Pipeline

### Workflows

| Workflow | File | Trigger | Purpose |
| --- | --- | --- | --- |
| CI/CD Pipeline | `ci.yaml` | PR, push to `main`, dispatch | Lint, test, build, Storybook build, security audit |
| Fro Bot | `fro-bot.yaml` | PR, issues, comments (issue/review/**discussion**), schedule (03:30 UTC), dispatch | AI agent for PR review, autohealing, triage |
| Renovate | `renovate.yaml` | Issue edit, PR events, push, CI completion, dispatch | Dependency management |
| Update Repo Settings | `update-repo-settings.yaml` | Push to `main`, daily cron (21:12 UTC), dispatch | Probot settings sync via `bfra-me/.github` |
| Copilot Setup Steps | `copilot-setup-steps.yml` | Dispatch, path-filtered push/PR | Copilot coding-agent environment bootstrap |

All five are `state: active` as of 2026-09-07 (plus three GitHub-managed `dynamic/` Copilot workflows). Both reusable-workflow callers point at `bfra-me/.github@5310cfc4` (**v4.26.0**, up from v4.18.0 — eight minor boundaries in ~3 weeks), and `update-repo-settings.yaml` calls the correctly-pathed `update-repo-settings.yaml` upstream — contrast the mis-pathed `uses:` at [[marcusrbrown--esphome-life]].

Local composite `.github/actions/setup`: `pnpm/action-setup@ea17c68` (v6.1.0) → `actions/setup-node@2499707` (v6.5.0, `node-version` input **default `'22'`**, pnpm cache) → `pnpm install --prefer-offline` → a version-echo step → `actions/cache@caa2961` (v5.1.0) for `.next/cache`, `.cache`, `**/tsconfig.tsbuildinfo`.

### CI Jobs (ci.yaml)

Six jobs, with build depending on lint + test:

1. **Lint** — TypeScript type check (`tsc --noEmit`) + ESLint
2. **Test** — Vitest (coverage on push to `main`, basic run on PRs)
3. **Build** — Next.js production build (depends on lint + test)
4. **Build Storybook** — Storybook static build (depends on lint)
5. **Security Audit** — `actions/dependency-review-action`, a blocking `pnpm audit --prod --audit-level moderate`, and an advisory full-tree audit (PR only)
6. **E2E Tests** — Playwright on Chromium, after `validate:e2e-boundary` (independent of build)

Environment: `SKIP_ENV_VALIDATION=true` for CI builds, cleared for the E2E job.

### Deployment

Vercel handles deployment via its GitHub integration:

- PRs receive preview deployments
- Pushes to `main` trigger production deployment
- `vercel.json` configures security headers (X-Content-Type-Options, X-Frame-Options, X-XSS-Protection, Referrer-Policy, Permissions-Policy) and a `/health` rewrite to `/api/health`
- Deployment branches: `main`, `staging`

## Fro Bot Integration

**Fro Bot workflow is present** (`fro-bot.yaml`) — 734 lines / 36,836 bytes. Pinned to `fro-bot/agent@v0.168.0` (SHA `f327a8d1b21661dfd3522d7ac482894a1824887e`) with:

- **PR Review:** Structured review with Web3 security focus, mandatory verdict (PASS/CONDITIONAL/REJECT), sections for blocking issues, Web3 security assessment, missing tests, risk assessment. Explicitly instructs the agent **not** to invoke `ce:review` or any multi-agent Systematic review workflow — "too slow and too costly for per-PR CI"; a single-pass rubric review is mandated.
- **Daily Autohealing (schedule, `30 3` UTC):** **Seven**-category sweep (was five) — errored PRs, security, code quality/hygiene, developer experience, quality gates, **cross-project intelligence (inbound only)**, **upstream modernization watch (Sunday UTC only)**. Prefixed by `EXECUTION MODEL`, `DEDUPLICATION`, `SCOPE CAP`, `DEPENDENCY OWNERSHIP`, and a `TRUSTED AUTHORS` allowlist (`renovate[bot]`, `dependabot[bot]`, `mrbro-bot[bot]`, `fro-bot`). Maintains one dated `Daily Autohealing Report — YYYY-MM-DD (UTC)` issue per day and closes the older ones once the new body is verified.
- **Cadence gating:** a `Detect Sunday UTC for category 7 cadence` step writes `IS_SUNDAY_UTC` to `$GITHUB_ENV` on `schedule`/`workflow_dispatch`, passed through as `IS_SUNDAY_UTC: ${{ env.IS_SUNDAY_UTC || 'false' }}` (fail-closed default).
- **Fork guard for comment triggers:** a `Refuse fork PR heads from comment triggers` step resolves `issue_comment`-triggered PRs via the API and exits non-zero unless `head.repo.full_name` equals this repository. A missing head repository is refused, which closes the fail-open `"unknown"` path in the 2026-09-07 note (#1872).
- **Dispatch:** `mode` (`review` or `autoheal`, default `autoheal`) plus a custom prompt input; an empty prompt in `autoheal` mode falls through to the schedule prompt.
- **Concurrency:** Per-issue/PR/discussion (schedule collapses to `scheduled-maintenance`), then one job-level `fro-bot-action-session-store` group for the whole repository. Both are non-canceling with `queue: max`.
- **Permissions:** workflow default `contents: read`; job-level `contents: write`, `issues: write`, `pull-requests: write`, `discussions: write`.
- **Auth:** `FRO_BOT_PAT` for GitHub (scope documented inline as contents/issues/pull-requests/discussions write, repo-scoped, no org/admin/secrets), `OPENCODE_AUTH_JSON` + `OPENCODE_CONFIG` for agent runtime, a static S3 key pair for the session store, model from the per-tier variables with `vars.FRO_BOT_MODEL` as fallback, `timeout-minutes: 45` on the job.
- **Checkout:** Full history (`fetch-depth: 0`), PR head ref resolution for comment-triggered runs, `persist-credentials: false`.
- **Setup:** Uses `.github/actions/setup` (local composite action).

The workflow conditionals filter out fork PRs, bot-authored PRs/issues, and non-collaborator comment triggers. **Effect as of 2026-09-07: 98 of the last 100 runs concluded `skipped`** — the guards are correct and the trigger surface is almost entirely bot-generated.

**The agent owns delivery.** The job's last step is still `Run Fro Bot`, but `output-mode` resolves to `branch-pr` for schedule, dispatch-autoheal and dispatched prompts outside `review` mode, so those runs may push a branch and open a PR. Other events get `working-dir`, and no later step delivers their file changes.

## Developer Tooling

- **AGENTS.md:** Concise AI coding agent instructions — commands, code style, key patterns, references. 1,711 bytes; the only agent-context file the autoheal loop audits.
- **`.github/copilot-instructions.md`:** 14,179 bytes of stack/architecture/testing guidance. **Not audited by any check**, and stale on both pnpm (`11.7.0` vs 11.25.0) and Wagmi (`v2` vs v3) as of 2026-09-07.
- **`llms.txt`:** Full documentation links for LLM context.
- **`.cursorrules`:** ~~AI development guidelines~~ — **removed** from the tree as of the 2026-09-07 survey.
- **Copilot Setup Steps:** `copilot-setup-steps.yml` workflow present for GitHub Copilot coding agent.
- **simple-git-hooks + lint-staged:** Pre-commit runs ESLint --fix on staged files.
- **Prettier:** `@bfra.me/prettier-config/120-proof` (120 char line width).
- **ESLint:** `@bfra.me/eslint-config` with React, Next.js, and Prettier plugins.
- **Bundle analysis:** `@next/bundle-analyzer` available via `NEXT_BUILD_ENV_ANALYZE=true`.
- **Environment:** `@t3-oss/env-nextjs` + Zod for typed environment validation. Access via `import {env} from '@/env'`, never `process.env`.
- **Renovate:** Via reusable workflow, extends `marcusrbrown/renovate-config#5.2.13` (bumped 5.2.12 → 5.2.13 on 2026-09-05; tracks the [[marcusrbrown--renovate-config]] release line). Config lives in `.github/renovate.json5` — 542 bytes, one `packageRules` entry. Post-upgrade tasks run `pnpm install` + `pnpm run fix` (branch execution mode). Custom rule: `lucide-react` 0.x minor automerge monthly; v1 pending approval in Dependency Dashboard. Same preset ecosystem as [[marcusrbrown--ha-config]] and [[marcusrbrown--vbs]]. **Automerge is the only merge path in this repo, and it only covers Renovate's own PRs** — see the 2026-09-07 undrained-queue finding.
- **Abandoned dependencies flagged by Renovate:** `@testing-library/user-event` (last updated 2025-01-21), `class-variance-authority` (2024-11-26), `clsx` (2024-04-23), `consola` (2025-03-18), `crypto-js` (2023-10-24), `vitest-axe` (2025-01-22). These are in the Dependency Dashboard #995 but no replacements have been actioned.
- **Deprecated packages:** `@metamask/sdk` and `@metamask/sdk-communication-layer` flagged as deprecated with no available replacement PRs.
- **Probot Settings:** Extends `.github:common-settings.yaml` via `bfra-me/.github` reusable workflow (pinned **v4.26.0**, SHA `5310cfc4`, as of 2026-09-07; was v4.18.0 / `647b362` prior survey). Declared branch protection requires: Build, Build Storybook, Lint, `Renovate / Renovate`, Security Audit, Test — `strict: false`, `required_linear_history: true`, `enforce_admins: true`, `required_pull_request_reviews: null`, `restrictions: null`. Note `Fro Bot` is **not** a required context here, unlike [[marcusrbrown--marcusrbrown]] and [[bfra-me--ha-addon-repository]]. Survey caveat: the branch-protection API returned `403 Resource not accessible by integration` under the token available this run, so the above is the *declared* manifest, not a confirmed applied state — the declared-vs-applied distinction from [[probot-settings]].

## Architecture Patterns

- **Web3 hook abstraction:** All wallet/chain interaction is mediated through custom hooks in `hooks/`. Components never import wagmi or AppKit directly — they use `useWallet` and the token-specific hooks.
- **`'use client'` boundary:** Web3 components require the React Server Components client directive.
- **Import alias:** `@/*` path alias enforced project-wide.
- **Error handling:** Web3 operations wrapped in try/catch with `console.error`. Connect/disconnect operations never throw.
- **Functional state updates:** `setX(prev => ...)` pattern enforced in useEffect to avoid stale closures.
- **CSP configuration:** Content Security Policy in `next.config.ts` whitelists WalletConnect, Reown, Alchemy, Infura, and CoinGecko endpoints.
- **Webpack/Turbopack aliases:** Stubs for `pino`, `thread-stream`, `sonic-boom` (server-only deps from MetaMask SDK); `@react-native-async-storage/async-storage` aliased to `false`.

## Security Configuration

- **CSP headers:** Defined in both `next.config.ts` and `vercel.json`
- **Security headers:** X-Content-Type-Options, X-Frame-Options, X-XSS-Protection, Referrer-Policy, Permissions-Policy
- **Remote image patterns:** Whitelisted domains for token images (CoinGecko, GitHub raw, IPFS gateways)
- **Dependency review:** `actions/dependency-review-action` on PRs (fail on moderate+)
- **Web3-specific:** No private keys in source, RPC endpoints via env vars, address validation, checksummed addresses
- **Permissions-Policy:** Camera, microphone, geolocation all denied

## Validation Scripts

- `scripts/validate-design-system.ts` — Verifies design system completeness
- `scripts/validate-web3-integration.ts` — Verifies Web3 integration patterns

## Shared Ecosystem Patterns

This repo participates in the same developer tooling ecosystem as [[marcusrbrown--ha-config]] and [[marcusrbrown--vbs]]:

| Pattern              | tokentoilet                            | ha-config       | vbs      |
| -------------------- | -------------------------------------- | --------------- | -------- |
| Probot settings base | `fro-bot/.github:common-settings.yaml` | Same            | Same     |
| Renovate preset      | `marcusrbrown/renovate-config#5.2.17`  | `#4.5.8`        | `#4.5.8` |
| ESLint config        | `@bfra.me/eslint-config`               | N/A (YAML repo) | Same     |
| Prettier config      | `@bfra.me/prettier-config/120-proof`   | N/A             | Same     |
| Package manager      | pnpm 11.29.1                           | N/A (YAML repo) | pnpm     |
| Fro Bot workflow     | Present (v0.168.0; autoheal `branch-pr`) | **Missing**     | Present  |
| Copilot setup steps  | Present                                | Not present     | Present  |
| AGENTS.md            | Present                                | Not present     | Present  |

## Notable Observations

- **MVP shipped:** The ERC-20 disposal flow (PR #911) is the first functional Web3 feature — burns tokens to a dead address on Sepolia. Smart contracts, NFT receipts, charity integration, token fountain, and multi-chain support remain on the roadmap.
- **Heavy test infrastructure:** Co-located tests for every hook, with wallet-specific test suites (MetaMask, WalletConnect, Coinbase). 1103 tests passing, 12 skipped as of 2026-06-09. Coverage: ~61% statements/lines, ~57% functions. 4 stale TODOs in `hooks/use-wallet.integration.test.ts` (2025-09-29, >240 days old) requesting E2E migration. **Update (2026-09-07):** the suite is now **69 files, 1461 passing, 7 skipped**, and coverage has climbed to **65.18% statements / 65.91% branches / 58.98% functions / 65.56% lines** (per the daily report's own `test:coverage` run). Stale TODOs are now `0` — the only remaining annotation lives in `docs/archive/` and is under 90 days. Issue #1241 ("Investigate daily coverage regression") remains open despite coverage having risen ~4 points since it was filed; nothing has re-evaluated it.
- **Storybook alpha:** Using Storybook 10.4.6 / 9.0.0-alpha.* releases — mixed pinning is a known footgun (addons at alpha vs. core at stable). **Update (2026-07-03):** the 5-of-15 missing component test/story files were completed in #1168 (design-system coverage closed, #1143 resolved); the alpha-vs-stable addon split itself persists. **Correction (2026-09-07): the split is deliberate, not drift.** `pnpm-workspace.yaml` carries an explicit `peerDependencyRules.allowedVersions` block mapping eight `@storybook/*` addons onto `storybook: '10'`, commented *"Storybook 9.alpha addons work with Storybook 10 (no v10 addons released yet)."* Five surveys of "mixed-pin footgun / sediment" language are superseded — the observation was accurate, the diagnosis was not. Core moved 10.5.8 → 10.6.0; the alphas correctly did not move, because there is nowhere for them to move.
- **TypeScript 6:** Early adopter of TS 6.0.3.
- **No license:** The repo has no license file specified, which is unusual for a public repository.
- **Persistent lint warnings (not errors):** As of 2026-07-03 there were 8 lint warnings on `main`: 4 `@eslint-react/jsx-no-leaked-dollar` false positives (currency `$` display in JSX), 2 ref naming, 2 setState-in-effect. **Update (2026-07-18):** the ref-naming and setState-in-effect warnings were retired by the hooks best-practices refactor (#619–#622) and Fast Refresh compliance work (#601–#605). The `jsx-no-leaked-dollar` currency false positives are the likely remainder. **Update (2026-08-19):** the `process.env`-in-source tension is now resolved by enforcement — `process-env.test.ts` gates all `app`/`components`/`hooks`/`lib` files to `env.ts`-only `process.env` access. If direct-`NODE_ENV` usage remained, that test would be red; its presence on `main` means the source was cleaned to satisfy the gate.
- **Web3 validation false positives:** `scripts/validate-web3-integration.ts` flagged 2 issues: multi-chain support config.ts false-positive, and Button missing Web3 variant styles. These persisted without resolution across multiple daily autohealing runs — **resolved 2026-07-03 in #1168**, which realigned the validator to actual MVP scope (Sepolia-only) rather than the deferred multi-chain vision.
- **Security posture clean:** 0 moderate+ vulnerabilities on `main` as of 2026-06-09. 1 low advisory (elliptic, no patched version). `qs` advisory resolved in a prior cycle. The two fro-bot security override PRs opened 2026-06-20 (#1156 undici/ws/form-data/js-yaml, #1144 esbuild) both merged this cycle. **Superseded (2026-09-07): the posture has regressed to 24 `pnpm audit` findings (12 high / 11 moderate / 1 low) and 19 open moderate-or-higher Dependabot alerts** — `fast-uri`, `browserslist`, `js-yaml`, `axios` named as roots. Six of these have had a green, single-line, merge-ready fix waiting in the PR queue for 29–48 days. The `Security Audit` CI job is `dependency-review-action` on pull requests only; it never audits the default branch, so the regression is invisible in CI. The difference between the two readings is not that the repo got worse at finding vulnerabilities — it is that it stopped merging the fixes.
- **Blocked eslint-config PR, recurrence:** #1033 (`@bfra.me/eslint-config` v0.51.1) was the longest-blocked item in survey history — 35+ days red on `Lint` from test-file type errors, landed 2026-06-20. **The same package is stalled the same way again**: #1415 (v0.52.1) has been open since 2026-08-23 with a failing `Lint` and a failing `renovate/artifacts` status, and the daily report traces it to stricter rules newly firing in `components/ui/token-input.test.tsx`, `components/web3/wallet-dashboard.test.tsx`, and `vitest.setup.ts`. Category 1 cannot repair it (dependency-owned *and* delivery-blocked). The pinned config is consequently still at **0.51.1** — the repo's lint baseline has been frozen for a full minor release of its own shared config.
- **Fro Bot agent rapid churn:** v0.45.0 → v0.59.0 between 2026-05-28 and 2026-06-09 (14 separate Renovate PRs merged). Aggressive Renovate automerge cadence for `fro-bot/agent` is intentional per workflow config.
- **Blocked Renovate PR (resolved):** `@bfra.me/eslint-config` v0.51.1 (PR #1033) was open since 2026-05-16 with lint failures from TypeScript type errors in test files. **Landed 2026-06-20** after 35+ days — the longest-blocked item in survey history finally cleared. The pinned `@bfra.me/eslint-config` is now `0.51.1`.
- **Deprecated MetaMask SDK:** `@metamask/sdk` and `@metamask/sdk-communication-layer` flagged deprecated with no replacement. The `useWallet` abstraction layer may buffer downstream impact, but the upstream abandonment is a risk to watch.
- **Abandoned deps accumulating:** 6 packages flagged as abandoned in Dependency Dashboard. `crypto-js` (last updated 2023) is the highest-risk given its role in cryptographic operations.

## Survey History

| Date       | SHA       | Delta |
| ---------- | --------- | ----- |
| 2026-04-18 | `0ed90a6` | Initial survey — frontend scaffolding, no functional disposal flow |
| 2026-04-18 | `0ed90a6` | Follow-up — added cross-references, Renovate/branch-protection details |
| 2026-04-24 | `97e96c1` | MVP disposal flow shipped (PR #911), Fro Bot v0.41.4, Next.js 16.2.4, TS 6.0.3 |
| 2026-04-25 | `97e96c1` | No code changes — SHA unchanged, open issues 25→26, lockfile maintenance PR #929 opened |
| 2026-05-06 | `0aa1d9a` | Dependency bumps only: Fro Bot v0.41.4→v0.42.6, pnpm 10.33.0→10.33.2, tailwindcss 4.2.2→4.2.4, postcss→8.5.12. Open issues 26→30. Copilot agent branches observed. |
| 2026-05-28 | `db6dbcc` | **Three majors crossed**: wagmi v2→v3, pnpm v10→v11 (11.3.0), Renovate preset v4→v5 (#5.2.0). Fro Bot v0.42.6→v0.45.0. Next.js 16.2.4→16.2.6, React 19.2.5→19.2.6, tailwindcss 4.2.4→4.3.0, postcss→8.5.15 (qs advisory patched, stale `pnpm.overrides` removed in #1064), vitest 4.0.7→4.1.7, vite→8.0.14, eslint→10.4.0. Fro Bot prompt updated (PR #1067) to port silent-outage workflow-health heuristics from marcusrbrown/marcusrbrown. Open issues 30→3, open PRs 6→1 — triage sweep. |
| 2026-06-09 | `76d543e` | **Dependency velocity sprint**: 20 commits since 2026-06-04, all Renovate non-major bumps + Fro Bot agent releases. Fro Bot v0.45.0→v0.59.0 (14 releases merged). pnpm 11.3.0→11.5.2. Next.js 16.2.6→16.2.7. React 19.2.6→19.2.7 (react monorepo). vite→8.0.16, vitest→4.1.8, eslint→10.4.1, Storybook→10.4.2. Renovate preset bumped to #5.2.1. bfra-me/.github reusable workflow→v4.16.24. Only 1 PR open (PR #1033, blocked). Perpetual autohealing issue #1013 active, design system / Web3 validation failures stable for 12+ days. |
| 2026-06-20 | `3be6b76` | **Continued Renovate/Fro Bot churn, no structural change**: ~40 commits since 2026-06-09, all dependency bumps. Fro Bot v0.59.0→v0.71.0 (~20 releases merged). pnpm 11.5.2→11.7.0. Next.js 16.2.7→16.2.9. Storybook→10.4.6, vitest→4.1.9, eslint→10.5.0, tailwindcss→4.3.1, prettier→3.8.4. Renovate preset #5.2.1→#5.2.3, bfra-me/.github→v4.16.27. Open PRs 1→5: two new fro-bot security overrides (#1156 undici/ws/form-data/js-yaml, #1144 esbuild) + lint cleanup #1157 + Renovate #1153; #1033 still blocked (35+ days). Autoheal extracted its two stable human-decision blockers into standalone issues #1142 (stale wallet-test TODOs) and #1143 (design-system/Web3 validation gates). New root docs: `CHANGELOG.md`, `CONTRIBUTING.md`, `mvp.md`, `.env.example`. |
| 2026-07-03 | `c6e10e0` | **Feature work resumes — disposal path matures from scaffold to functional**: the churn-only streak broke. Real token discovery via Alchemy `getTokenBalances` (#1179, fail-closed — no static fallback), transfer simulation before signature (#1175), discovery error hardening (#1180/#1183/#1184), analytics telemetry flipped to opt-in/off (#1174, privacy), design-system coverage completed + Web3 validator aligned to MVP (#1168, closes #1143), mainnet readiness spike → NO-GO (#1178). `viem` promoted to direct devDep (2.54.1). Dep churn continued underneath: Fro Bot v0.71.0→v0.82.0 (~15 releases), pnpm 11.7.0→11.9.0, Renovate preset #5.2.3→#5.2.4, prettier→3.9.4, vite→8.1.2, eslint→10.6.0, tailwindcss→4.3.2, bfra-me/.github→v4.16.33. Open PRs 5→0 (queue fully cleared; #1033 landed). Open issues: #1142 closed, #1143 resolved; new #1171 (E2E migration) and #1189 (docs drift). |
| 2026-08-19 | `7436859` | **Hygiene-gate + dependency cycle — no new feature code.** Two conventions became CI-enforced test gates: new root `process-env.test.ts` fails if any `app`/`components`/`hooks`/`lib` file touches `process.env` outside `env.ts` (retires the long-tracked process.env footgun), and PR #1298 adds a regression test enforcing the `useWallet` hook abstraction. `env.ts` moved to repo root; `readme.md` lowercased. CHANGELOG Unreleased byte-identical to prior — Dynamic Loading Infrastructure still staged/un-integrated (bundle win aging in place). Security cluster: PR queue 0 → 8 with six fro-bot `fix(security)` override PRs (axios #1303, fast-uri #1309, sharp #1310, js-yaml #1326, brace-expansion #1327, nanoid #1370 — #1370/#1303 dirty on lockfile drift) + hook-abstraction #1298 + lockfile #1400. Dep churn: Fro Bot v0.93.1 → **v0.100.0** (SHA `7b9a281`, crossed v1.00 pin), bfra-me/.github v4.16.37 → v4.18.0, Renovate preset #5.2.7 → #5.2.12, pnpm 11.11.0 → 11.22.0, Next.js 16.2.10 → 16.3.1, React 19.2.7 → 19.2.8, viem 2.55.2 → 2.55.16, Storybook core 10.5.0 → 10.5.8 (alpha addons unchanged, 5th cycle), ESLint 10.7.0 → 10.8.1, Vite 8.1.4 → 8.2.1. Open issues 4 → 7 (new #1241 coverage regression, #1284/#1347 AGENTS.md accuracy). Description set to "Chump and dump". |
| 2026-09-07 | `b81e74b` | **The daemon went report-only; no application code changed.** Headline: the Fro Bot autoheal runs under **working-dir delivery mode** — the harness moved commit/push/PR to the caller workflow and `fro-bot.yaml` never grew that half, so a daemon holding `contents/issues/pull-requests/discussions: write` has written nothing since **2026-08-09**. Every fro-bot artifact created on or after 2026-07-20 is still open (7 PRs + 4 issues); everything before is closed. **98 of the last 100 workflow runs concluded `skipped`** (trigger surface is ~100% bot-authored); only the 2 scheduled runs executed, 19/20 green. Six `fix(security)` PRs — each a **one-line `pnpm-workspace.yaml` override**, all six green on all six required contexts, four `MERGEABLE`, zero required reviews — are parked 29–48 days while `pnpm audit` reports **24 vulnerabilities** and **19 open moderate+ Dependabot alerts** (regressed from "0 moderate+" in June); `Security Audit` is PR-only and never audits `main`. `fro-bot.yaml` grew to 561 lines / 26 KB: categories **5 → 7** (+cross-project intelligence inbound-only, +Sunday-gated upstream modernization watch via `IS_SUNDAY_UTC`), new comment-trigger fork guard (**fails open on `"unknown"`**), `persist-credentials: false`, `discussion_comment` trigger. **Corrections:** the five-survey "Storybook alpha footgun" is a *documented* `peerDependencyRules.allowedVersions` decision, not drift; root `RFCs/` moved to `docs/archive/RFCs/` and `.ai/` + `.cursorrules` were removed. Prompt drift: both `fro-bot.yaml` prompts and the 14 KB `copilot-instructions.md` say **Wagmi v2** (repo crossed v3 on 2026-05-28) and pnpm **11.7.0** (actual 11.25.0) — 40.5 KB of unaudited agent context vs the 1.7 KB `AGENTS.md` the daemon audits nightly. #1013 retention: 31,441 chars / 5 sections, "keep the 30 most recent" is unsatisfiable at a ~6,300-char section floor. CI runs **Node 22** (composite-action input default, no `.node-version`, no `engines`) against `@types/node` 24.13.3. Dep churn: agent v0.100.0 → **v0.109.4**, `bfra-me/.github` v4.18.0 → **v4.26.0**, Renovate preset #5.2.12 → **#5.2.13**, pnpm 11.22.0 → 11.25.0, Next 16.3.1 → 16.3.4, viem 2.55.16 → 2.56.3, Storybook core 10.5.8 → 10.6.0, ESLint 10.8.1 → 10.9.1, Vite 8.2.1 → 8.2.2, Vitest 4.1.10 → 4.1.11. Coverage 61% → **65.18%**; tests 1103 → **1461**. Open issues flat at 7 (identical set); stars 1 → 2. |
| 2026-07-18 | `8d7648c` | **Performance/bundle cycle — disposal path gets code-split.** Headline: Dynamic Loading Infrastructure (`CHANGELOG.md` Unreleased) — 10+ `next/dynamic` wrappers for Web3 components with Suspense boundaries, 7 skeleton loaders, error boundary with `1s→2s→4s→8s` retry backoff, and import telemetry (#641–#646). Targets 50–100 KB (10–18%) initial-bundle reduction, but staged: "infrastructure complete, awaiting feature-page implementation." New deps track this: `@tanstack/react-virtual` (^3.13.12), `lru-cache` (^11.2.4), `std-env`. Concurrent lint-debt cleanup retired prior warnings: Fast Refresh compliance (variant/util extraction, #601–#605) and hooks best-practices refactor (setState/ref-in-effect fixes, #619–#622). Dep churn: Fro Bot v0.82.0→v0.93.1 (~11 releases, SHA `a4976f4`), pnpm 11.9.0→11.11.0, Next.js 16.2.9→16.2.10, Renovate preset #5.2.4→#5.2.7, viem 2.54.1→2.55.2, Storybook core 10.4.6→10.5.0 (alpha addons still 9.0.0-alpha.*), eslint→10.7.0, vite→8.1.4, vitest→4.1.10, prettier→3.9.5, bfra-me/.github v4.16.33→v4.16.37. **Note:** GitHub API rate-limited on the shared runner IP this run — issue/PR counts not re-verified; durable data sourced from raw manifests, workflows, CHANGELOG, and `.env.example` at HEAD. |

## Notable Deltas (2026-09-07)

Digest only — the full analysis lives in the four dated subsections under Core Concept above.

- **The write path is gone, the authority is not.** Working-dir delivery mode + a workflow with no delivery half = a fully-permissioned daemon that has not mutated the repo in 29 days. Nothing red anywhere.
- **The security queue is undrained, not blocked.** Six one-line override PRs, all green, four mergeable, no required reviews, 29–48 days old, against 24 live audit findings.
- **Zero application code changed.** `CHANGELOG.md` `[Unreleased]` carries the same entries and the same verbatim status line — *"Infrastructure complete, awaiting feature page implementation"* — for the **third consecutive survey**, ~7 weeks after the Dynamic Loading Infrastructure landed. Its own text still cites "1000/1012 tests passing" against an actual 1461, so the CHANGELOG is now a third stale-context surface alongside `copilot-instructions.md` and the prompts.
- **Two corrections to prior surveys:** the Storybook alpha addons are a documented `peerDependencyRules` decision, not a footgun; and `RFCs/` / `.ai/` / `.cursorrules` no longer exist at root.
- **New instance of an old class:** `@bfra.me/eslint-config` is stalled on a red `Lint` again (#1415), exactly as #1033 was for 35+ days — same package, same failure shape, and this time the repair daemon is structurally unable to touch it.

## Notable Deltas (2026-08-19)

- **Two conventions became test gates.** The headline is not feature code — it's enforcement. A new root `process-env.test.ts` fails the suite if any file under `app/`/`components/`/`hooks/`/`lib/` touches `process.env` outside `env.ts`, retiring the "process.env used directly in 4 source files" footgun this wiki flagged repeatedly. In parallel, PR #1298 adds a regression test that fails when a component reaches past the `useWallet` abstraction to AppKit. Both moves convert long-documented conventions ("access env via the `env` import", "components never import wagmi/AppKit directly") into CI-enforced invariants. This repo has a habit of turning its own advice into daemons that guard the boundary.
- **`env.ts` migrated to the repo root** (from `config/`), sitting beside `next.config.ts`, and `readme.md` was lowercased — small structural normalization, no behavior change.
- **The staged bundle win is now aging in place.** `CHANGELOG.md` Unreleased is byte-identical to the 2026-07-18 survey: Dynamic Loading Infrastructure still "awaiting feature page implementation." A full cycle with the 50–100 KB reduction machinery built but un-integrated. The "dead chrome" caveat from last survey is no longer hypothetical — infrastructure that ships but never gets wired in is exactly this.
- **Security-remediation cluster refilled the PR queue (0 → 8).** Six fro-bot `fix(security)` PRs remediate transitive advisories via `pnpm.overrides`: axios (#1303), fast-uri (#1309), sharp (#1310), js-yaml (#1326), brace-expansion (#1327), nanoid (#1370). Four are mergeable-clean; #1370 and #1303 have gone `dirty` on lockfile conflicts as newer bumps land underneath — the same override-PR-vs-lockfile-drift race seen in sibling override-ledger repos ([[marcusrbrown--marcusrbrown-github-io]], [[marcusrbrown--marcusrbrown]]). Watch whether these automerge or calcify. Plus #1298 (hook-abstraction enforcement) and #1400 (`mrbro-bot[bot]` lockfile maintenance).
- **Agent crossed the v1.00 milestone pin.** `fro-bot/agent` v0.93.1 → **v0.100.0** (SHA `7b9a281`). No `fro-bot.yaml` logic change beyond the pin — schedule still `30 3` UTC, workflow-health heuristics intact.
- **`bfra-me/.github` crossed a minor-family boundary** v4.16.37 → **v4.18.0** (SHA `647b362`) across both `renovate.yaml` and `update-repo-settings.yaml`; Renovate preset #5.2.7 → **#5.2.12**; pnpm 11.11.0 → **11.22.0** (11-minor jump).
- **New hygiene issues from the autoheal loop.** Three fresh issues surfaced: #1241 (daily coverage regression — worth watching against the ~61% statements baseline), #1284 (AGENTS.md overstates what `pnpm validate` covers), #1347 (AGENTS.md command-reference drift). The autoheal daemon is now largely policing its own internal docs — the #1189 pnpm-11.7.0 doc-drift issue from 2026-07-03 is still open, joined by two more AGENTS.md accuracy flags.
- **Storybook alpha pin persists (fifth consecutive cycle).** Core 10.5.0 → 10.5.8, but `addon-essentials` (9.0.0-alpha.12), `addon-interactions` (9.0.0-alpha.10), `blocks` (9.0.0-alpha.17), `test` (9.0.0-alpha.2) unchanged. Sediment, not drift — this footgun is now a permanent fixture.
- **Description set to "Chump and dump."** The GitHub repo description now carries a terse token-disposal pun. Cosmetic, but worth recording as the first description change observed. (A transient `isArchived: true` appeared in one org-list snapshot but did not hold — direct repo read confirms `archived: false`.)

## Notable Deltas (2026-07-18)

- **The disposal path is now code-split.** The headline delta: a Dynamic Loading Infrastructure moves the heavy Web3 component tree behind `next/dynamic` with Suspense boundaries (10+ wrappers, #641–#646). Wagmi/AppKit chrome no longer rides the initial payload. This is the first performance-oriented feature cycle — where 2026-07-03 made discovery *correct*, this cycle makes the shell *lighter*.
- **The bundle win is staged, not banked.** `CHANGELOG.md` is explicit: "infrastructure complete, awaiting feature-page implementation." The 50–100 KB (10–18%) reduction target exists in the machinery but hasn't landed on the main route yet. Worth tracking whether the follow-through integration actually ships — infrastructure that never gets wired in is dead chrome.
- **Module-load failures now retry like chain calls.** Dynamic-import errors retry `1s→2s→4s→8s` (capped) via a dedicated error boundary (#644). The same exponential-backoff discipline the 2026-07-03 discovery hardening applied to Alchemy calls now guards chunk loads. Consistent failure semantics across two very different I/O layers.
- **New telemetry — watch the consent boundary.** Import-performance telemetry was added (#644). This is distinct from the opt-in analytics flipped off in #1174. Performance instrumentation is generally lower-stakes, but the no-unconsented-telemetry baseline still applies — flagging it so a future survey confirms it isn't quietly phoning home.
- **Virtualization enters the stack.** `@tanstack/react-virtual` (^3.13.12) is new — token-list rendering is being virtualized, which tracks with discovery now returning real (potentially long) wallet holdings. `lru-cache` (^11.2.4) and `std-env` also appear, likely discovery/metadata caching and env detection.
- **Prior lint debt finally retired.** The "2 setState-in-effect / 2 ref naming" warnings that stood on `main` across multiple surveys are resolved: the hooks best-practices refactor (#619–#622) fixed the effect patterns, and Fast Refresh compliance (#601–#605) extracted variant/util exports out of component files, eliminating all 7 Fast Refresh warnings. APIs stayed 100% backwards compatible.
- **Storybook alpha pin persists (fourth consecutive cycle).** Core bumped 10.4.6 → 10.5.0, but `addon-essentials` (9.0.0-alpha.12), `addon-interactions` (9.0.0-alpha.10), `blocks` (9.0.0-alpha.17), and `test` (9.0.0-alpha.2) are unchanged on the 9.0 alpha line. This footgun is now a permanent fixture across every survey — not drift, sediment.
- **Fro Bot agent churn continues at portfolio-leading pace.** v0.82.0 → v0.93.1 (~11 releases in ~15 days, SHA `a4976f4`). No `fro-bot.yaml` logic change beyond the pin; schedule still 03:30 UTC, workflow-health heuristics intact.
- **Survey caveat: issue/PR counts unverified this run.** The unauthenticated GitHub API hit its 60/hr rate limit on the shared Actions runner IP before repo/issue metadata could be fetched. Durable structural findings above are sourced from raw file reads (manifests, workflows, CHANGELOG, `.env.example`) at HEAD `8d7648c`. Open-issue/PR state from the 2026-07-03 survey (#1171 E2E migration, #1189 docs drift, #995 Dependency Dashboard, #1013 autoheal report) is carried forward unconfirmed.

## Notable Deltas (2026-07-03)

- **Disposal path reads real chain state now.** The headline delta: token discovery enumerates a connected wallet's actual ERC-20 holdings via Alchemy (`alchemy_getTokenBalances`, #1179) instead of any mock/hardcoded list. The design is deliberately fail-closed — no `NEXT_PUBLIC_ALCHEMY_API_KEY` means a "discovery unavailable" state, never a silent static fallback. Since the key is browser-exposed, the abuse control is a domain allowlist configured in the Alchemy dashboard (documented in `.env.example`). This is the first cycle since the MVP that shipped substantive application code, not just dependency bumps.
- **Simulate before you sign.** Disposal now simulates the transfer before prompting for a signature (#1175), catching reverts before they burn a signature or gas. This is the Web3-security rubric enforcing itself in code — the same "simulate before prompting signature" line the Fro Bot PR-review prompt has been asserting.
- **Discovery error handling hardened three ways.** Skip unmapped chains instead of aborting the entire scan (#1180); treat a rejected Alchemy key as *unavailable* rather than a retryable transient (#1183, avoids a hot-loop retry against a permanently-bad key); surface structured discovery errors in the UI rather than swallowing them (#1184). Two `docs/solutions` learnings captured (provider error-shape #1186, consumer-verification #1181) — the autohealing knowledge-compounding loop working as intended.
- **Mainnet: explicit NO-GO.** A readiness spike (#1178) concluded mainnet stays deferred until discovery is proven correct. Stale multi-chain RPC env vars were dropped and the Sepolia override documented (#1176); invalid multi-chain integration tests removed with gaps tracked in #1171 (#1172). The Sepolia-only lock is now a documented decision, not just an unfinished feature.
- **Privacy default flipped the right way.** Analytics telemetry now defaults to opt-in / off (#1174). The default was deliberately set to off rather than shipping opt-out telemetry — consistent with the no-unconsented-telemetry baseline. Worth flagging as a principled default choice, not an accident.
- **Both long-standing autoheal blockers resolved.** #1143 (design-system: 5 missing component test/story files + Web3 validator false positives) is closed — #1168 completed design-system coverage and realigned the Web3 validator to actual MVP scope, ending the 12+-week recurring-failure streak documented in prior surveys. #1142 (stale wallet-test TODOs) was also closed; the underlying E2E-migration need now lives in #1171. The two validation false positives that "persisted without resolution across multiple daily autohealing runs" are finally gone.
- **PR queue fully cleared.** From 5 open PRs on 2026-06-20 to 0. The 35+-day-blocked `@bfra.me/eslint-config` v0.51.1 PR (#1033) landed 2026-06-20; both fro-bot security override PRs and the lint-cleanup PR merged. Renovate's backlog is empty — the highest-velocity repo in the portfolio is currently caught up.
- **Storybook alpha pin persists (unchanged footgun).** Core Storybook at 10.4.6, but `addon-essentials` (9.0.0-alpha.12), `addon-interactions` (9.0.0-alpha.10), `blocks` (9.0.0-alpha.17), and `test` (9.0.0-alpha.2) still lag on the 9.0 alpha line. Another full cycle, same mixed-pin footgun — this one is calcifying into a permanent fixture rather than a transient drift.
- **Docs-drift issue is a new hygiene signal.** #1189 flags that copilot instructions still reference pnpm 11.7.0 while the repo is on 11.9.0. Minor, but it's the autoheal loop catching its own stale internal docs — the kind of small daemon that keeps the chrome honest.

## Notable Deltas (2026-06-20)

- **Fro Bot agent v0.59.0 → v0.71.0:** ~20 Renovate-merged bumps in ~10 days, continuing the highest churn rate in the portfolio. The automerge config for `fro-bot/agent` remains aggressive and non-blocking by design. No workflow logic change — the agent pin (`9b89fb3`) is the only `fro-bot.yaml` delta; schedule still 03:30 UTC, workflow-health heuristics still present.
- **Security autoheal is now generating its own PRs:** Two fro-bot-authored security override PRs are open — #1156 (pnpm overrides for transitive `undici`, `ws`, `form-data`, `js-yaml` advisories) and #1144 (esbuild GHSA-gv7w-rqvm-qjhr → 0.28.1). Both report `pnpm audit` reduced to low-only and clean CI. This is the security category of the autoheal prompt acting on Dependabot alerts without duplicating Renovate's dependency ownership. Watch for whether they automerge or wait on human review.
- **Autoheal report decomposition:** The rolling Daily Autohealing Report (#1013) no longer carries the two long-lived human-decision blockers inline. They were extracted into dedicated tracking issues — #1142 (4 stale TODOs in `hooks/use-wallet.integration.test.ts`, all >90 days, requesting E2E migration) and #1143 (design-system validator: 5 missing component test/story files; Web3 validator false positives). Same unresolved problems documented in prior surveys, now with stable issue homes instead of recurring report noise.
- **Storybook alpha pin persists:** Core Storybook at 10.4.6, but `addon-essentials`/`addon-interactions`/`blocks`/`test` remain at `9.0.0-alpha.*`. The mixed-pin footgun flagged in earlier surveys is unchanged after another month of bumps — addons compiled against the 9.0 alpha API still lag the 10.x core.
- **#1033 aging past 35 days:** The `@bfra.me/eslint-config` v0.51.1 Renovate PR remains the longest-open item, still red on `Lint` due to test-file type errors. Autoheal explicitly skips it under dependency-ownership policy (non-security, Renovate-owned). Manual resolution still required.
- **New scaffolding docs:** `CHANGELOG.md`, `CONTRIBUTING.md`, `mvp.md`, and `.env.example` now present at root — repo hygiene additions, not feature work. No new application code, hooks, or smart contracts. MVP status (Sepolia burn-address ERC-20 disposal only) is unchanged; contracts, NFT receipts, charity routing, fountain, and multi-chain remain on the roadmap.

## Notable Deltas (2026-06-09)

- **Fro Bot agent sprint: v0.45.0 → v0.59.0:** 14 Renovate-merged bumps in under 12 days. The Renovate automerge config for `fro-bot/agent` is functioning as designed — aggressive, non-blocking. This pace is higher than any other repo in the portfolio and reflects how rapidly the agent harness is iterating.
- **pnpm 11.5.2:** Non-major bump from 11.3.0. No lockfile incompatibility observed.
- **React 19.2.7 + Next.js 16.2.7:** Minor patch increments. Both landed cleanly via Renovate.
- **Renovate preset #5.2.1:** Minor bump from #5.2.0. No behavioral changes expected per prior renovate-config survey.
- **bfra-me/.github v4.16.24:** Reusable Renovate/settings-sync workflow bumped. Renovate and update-repo-settings workflows both updated.
- **PR #1033 aging:** The `@bfra.me/eslint-config` v0.51.1 Renovate PR has now been open for 24+ days with lint failures. The TypeScript type errors in test files are the blocker. Automerge is configured but cannot engage while CI is red. This is the only open PR as of 2026-06-09.
- **Dependency quality risk compounds:** The 6 abandoned packages (led by `crypto-js` last updated 2023) and 2 deprecated MetaMask SDK packages have no active remediation. The `useWallet` abstraction provides some insulation, but `crypto-js` in a Web3 crypto context is a substantive risk.
- **Design system / Web3 validation: stable failures:** The 5 missing component test/story files and 2 Web3 validation issues have now appeared in 12+ consecutive daily autohealing reports without resolution. These are human-decision blockers, not autohealing candidates.

## Notable Deltas (2026-05-28)

- **wagmi v2 → v3:** The `wagmi: "^3.0.0"` major bump landed. This unblocks newer connector APIs but is a non-trivial upgrade — the open PR #837 from prior surveys is now merged or superseded. The `useWallet` abstraction layer is the firewall here: components should be unaffected as long as the hook surface stayed stable.
- **Renovate preset v4 → v5:** Aligns this repo with the `marcusrbrown/renovate-config#5.2.0` cutover documented in [[marcusrbrown--renovate-config]] (group-all-non-major behavior, 0.x ungrouping safety valve).
- **pnpm v10 → v11:** `packageManager` line updated to `pnpm@11.3.0`. No reported lockfile incompatibilities in subsequent commits.
- **Fro Bot prompt port:** PR #1067 ("port Fro Bot prompt improvements from marcusrbrown/marcusrbrown") added workflow-health heuristics — flag any workflow where >50% of expected runs failed in the last 7 days, or where scheduled runs produced zero successful auto-generated commits. Direct lesson from the 1.5-year silent outage caught in [[marcusrbrown--marcusrbrown]] in May 2026.
- **Open-issue triage:** Drop from 30 → 3 open issues across three weeks indicates either an aggressive cleanup pass or autoheal-driven closure. Open PRs collapsed similarly (6 → 1).
- **postcss security:** PR #1064 patched the `qs` advisory and removed stale `pnpm.overrides`. Worth noting the security category of the autoheal prompt is doing its job.
- **Storybook version drift:** A handful of `@storybook/*` packages remain pinned at `9.0.0-alpha.*` while the core monorepo moved to `10.4.1`. Mixed pinning is a known footgun for Storybook — addons compiled against the 9.0 alpha API may not load cleanly under 10.x. Candidate for a focused upgrade PR.
