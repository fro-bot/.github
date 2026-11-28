# Copilot Instructions for Fro Bot .github Repository

## Project Overview

This is the foundational `.github` repository for Fro Bot, an AI-powered GitHub bot ecosystem. It serves as the automated control center containing community health files, shared configurations, and workflows that power repository management across all Fro Bot projects.

## Canonical Context (read first)

1. `README.md` — repository purpose and structure
2. `.github/workflows/main.yaml` — current CI quality gate behavior
3. `.github/actions/setup/action.yaml` — required environment/bootstrap pattern
4. `package.json` — authoritative scripts and package-manager contract

Additional high-signal config:

- `bunfig.toml` (install settings: hoisted layout, exact versions, 3-day release-age floor)
- `tsconfig.json` (extends `@bfra.me/tsconfig`)
- `eslint.config.ts` (uses `@bfra.me/eslint-config`)
- `common-settings.yaml` (repository settings contract)

If guidance conflicts, follow the order above.

## Repository Contract

- This repo is the automation/config control center for the Fro Bot org.
- Keep changes minimal and targeted; avoid broad refactors.
- Use **Bun** for dependencies and package scripts (`bun run <script>`, `bunx --no-install <bin>`); never yarn or pnpm; npm only in the places listed below. Never run bare `bun test` or `bun build`: those are Bun built-ins, not the package scripts.
- Bun is the runtime for `scripts/*.ts` (`bun scripts/<name>.ts`) and for the package source they import. Node 24 is the runtime for Vitest and Stryker, which run through their package binaries.
- npm stays in these places only: `npm publish` and the publish job's tool install in `release-wiki-write-core.yaml` (with `min-release-age=3`), `npm pack` in the package check (`check:wiki-write-core-package`) and its test, and the Quartz site build in `publish-wiki.yaml`.
- These also run on Node: the private-leak scan (`scripts/check-private-leak.ts`, which loads `@fro-bot/privacy`) and `scripts/enumerate-existing-leaks.ts`, the "Test Scripts Load" job in `main.yaml` (the strip-only import smoke test; it loads `scripts/*.ts` and every `packages/*/src` module, `packages/wiki-write-core/src` included, and fails if its `find` matches nothing while `packages/core/src` exists), the `coverage` script (Vitest), and `check:renovate-config` (its `re2` native binding is built for Node's ABI and does not load under Bun, so `scripts/install-renovate.ts` and `scripts/check-renovate-config.ts` run with `node`).
- Bun is pinned in `mise.toml` and in `package.json` `packageManager`; keep them equal (`scripts/bun-pin-parity.test.ts` fails when they differ).
- Use existing conventions from `@bfra.me/*` configs.

## Architecture & Key Components

- Community health files (`README.md`, `SECURITY.md`, `LICENSE.md`)
- Automation hub (`.github/workflows/`, `.github/actions/`)
- Copilot governance hooks (`.github/hooks/`)
- Shared repo policy/settings (`common-settings.yaml`, `.github/settings.yml`)
- Dependency policy (`package.json` `overrides` and `trustedDependencies`, `bunfig.toml`; the root `overrides` map pins 15 floors; [`docs/override-floors.md`](../docs/override-floors.md) records the rationale for seven of them: brace-expansion, fast-uri, katex, qs, source-map-js, undici and zod)
- Development standards and quality gates (TypeScript/ESLint/Prettier)
- Control-plane TypeScript (`scripts/*.ts`, executed with Bun except the Node exceptions listed under Repository Contract; no build step)
- Private workspace packages (`packages/ci-checks`, `packages/core`, `packages/dispatch`, `packages/knowledge`, `packages/privacy`, `packages/registry`, `packages/reports`, `packages/status-truth`, `packages/test-kit`, `packages/wiki-ops`): `@fro-bot/` packages that export `.ts` source through subpath `exports`, with `private: true`, `workspace:*` internal dependencies and a README with a Mermaid `C4Component` diagram. `@fro.bot/wiki-write-core` stays the only published package, and it resolves to `.ts` source in the repository too: the release build compiles `dist/` and stages the publish manifest (see Package release). `packages/privacy` holds the privacy family (the private-leak scan, the wiki-presence gate, the public-output gate, the token and redacted-ID loaders, the operator tools); each of its CLIs keeps a six-line `scripts/<name>.ts` entrypoint that calls `main` from the package's `*-cli` module. `packages/registry` holds the metadata writers (`commit-metadata`, `repos-metadata`, `update-metadata`), `reconcile-repos` (split into the `reconcile-*` seams, none over 2,000 lines), invitation polling, the survey write-back and reset, the onboarded gate, `merge-back-data`, `merge-data-pr`, `promotion-qualify`, `promotion-self-merge`, `renovate-approve` (the Renovate approver) with `required-checks` (the check logic it shares with `promotion-self-merge`), `protection-drift` and `rename-tracked-repo`, with the same one-entrypoint-per-CLI shape. `packages/dispatch` holds `cross-repo-dispatch` (split into the `dispatch-model`, `dispatch-marker`, `dispatch-receipts`, `dispatch-plan`, `dispatch-run`, `dispatch-github` and `dispatch-cli` seams, none over 2,000 lines) and `dispatch-renovate`, with the same shape `runDispatch` blocks an item whose checklist line names a domain brief (`program-domains.json@<sha>#<domain>`) unless its target resolves to one registry row whose node ID is the brief's, read at that commit. `packages/status-truth` holds `status-truth-detect` (split into the `report-model`, `detect-classify`, `detect-extract`, `detect-rollout`, `detect-live-state`, `detect-plan-consistency` and `detect-cli` seams), `status-truth-proposals` (split into the `proposal-labels`, `proposal-markers`, `proposal-outcomes`, `proposal-plan`, `proposal-exec` and `proposals-cli` seams), `status-truth-prs` and `rollout-tracker-snapshot` (its goal batches, the goals a domain program opens after its start pull request merges, are planned in `rollout-tracker-goals`), with the same shape, and none of its modules is over 2,000 lines; it imports `@fro-bot/core`, `@fro-bot/dispatch` (the target gate and its owner allowlist, for a domain program's part issues), `@fro-bot/privacy` and `@fro.bot/wiki-write-core` (the frontmatter splitter and the registry schema). `packages/wiki-ops` holds the handoff (`wiki-handoff-core` plus the baseline, build and apply steps), `wiki-change-detect(-core)`, `wiki-index`, `solutions-query`, `wiki-context-expand`, `wiki-context-safety`, `wiki-repair`, `wiki-lint-issues`, `rebuild-wiki-index`, `render-corrections-context`, `route-stderr`, `correction-lifecycle`, `solution-docs-paths` and `knowledge-mcp`, with the same shape; `knowledge-mcp` is the `knowledge` MCP server (two tools, `wiki_search` and `solutions_search`, over `@goke/mcp`, started by `scripts/knowledge-mcp.ts`, a shim with no static import that removes `OPENCODE_PASSWORD` and `OPENCODE_CONFIG_CONTENT` before it imports the server), not a goke-runner CLI, and it is in Stryker's `mutate` list. The `.github/actions/knowledge-mcp-config` composite merges it into the `opencode-config` of the main `fro-bot` job, Remediate, Observe and the three survey attempts (a fork PR gets the raw secret; `scripts/knowledge-mcp-callers.test.ts` classifies every `fro-bot/agent` step), and it names a per-job call log (`KNOWLEDGE_MCP_CALL_LOG` under the gitignored `.knowledge-mcp/` workspace directory, which the isolated agent can write and `RUNNER_TEMP` it cannot; one `<tool> <code>` line per call, the file created empty once the server's transport is attached) that the `.github/actions/knowledge-mcp-summary` composite turns into a job-summary table, also printed to the step log, after each of those agent steps, as the table, `Knowledge tools: server started, no calls.` (file exists, no call) or `Knowledge tools: no call log found (...)` (no file); `route-stderr` is the warning router that wraps the three `wiki-ingest` steps, the corrections load and the two `Build wiki index` steps (`bun scripts/route-stderr.ts --route <prefix>=<heading> ... bun scripts/wiki-ingest.ts`: router flags first, the command as the trailing positional, no `--`), so the YAML keeps the literal `bun scripts/wiki-ingest.ts` the writer-step guards look for, and `route-stderr.ts` is in Stryker's `mutate` list; Remediate and Observe each build a wiki index (`scripts/wiki-index.ts`: one line per wiki page, at most 12 KiB, the step output `index`) and read it as their `<wiki_context>`, while the pull request, issue and comment job gets no wiki context; a job summary that cannot be written never changes the wrapped command's exit code (the router writes the fixed line `route-stderr: summary-write-failed` after the replay); `wiki-context-expand` and `correction-lifecycle` keep hand-written parsers, and the four `@fro.bot/wiki-write-core` wrappers and `scripts/wiki-handoff-sequence.test.ts` stay in `scripts/`. `packages/knowledge` holds `capture-learnings-{harvest,open}`, `capture-patterns-{cluster,open,synthesis}` and the `drafted-solutions-*` modules (`harvest`, `validate-rows`, `handoff-build`, `publish`, `pr-body`, `shared`), with the same shape, and imports `@fro-bot/privacy`, `@fro-bot/wiki-ops`, `@fro-bot/core` and `@fro.bot/wiki-write-core` (the frontmatter splitter) but never `@fro-bot/status-truth`. `packages/reports` holds `improvement-metrics-{core,detect,report}`, `daily-digest-counts` and `gateway-announce`, with the same shape, and imports only `@fro-bot/privacy`, `@fro-bot/core` and `@fro.bot/wiki-write-core` (the frontmatter splitter); `gateway-announce` sets its usage and error exit codes to 0 so no outcome fails a step. `packages/ci-checks` holds the mutation gate (`check-mutation-guards` and `mutation-guards-reach`), the `check-md-links`, `check-override-floors` and `check-solutions-examples` lints and the Renovate tooling (`install-renovate`, `check-renovate-config`, `check-renovate-ranges`, `renovate-runtime`), with the same shape. The gate resolves its repository root through `findRepositoryRoot` in `repository-root.ts` (three levels above `packages/ci-checks/src`), and `check-mutation-guards.ts` lists its own files in `FIXED_TRIGGER_FILES`. The PR mutation gate runs as three Stryker shards: `mutation-guards.json` holds the shard lists under `shards` (three ordered lists that are an exact partition of `mutate`; `packages/ci-checks/src/mutation-guards-config.test.ts` fails an entry in no list, in two lists or outside `mutate`), `mutation-shard` runs one list with the full `testFiles`, `mutation-merge` checks the three artifacts, merges the reports and classifies the merge against the full config, and `main.yaml` runs `Mutation Shard 1` to `3` (the `.github/actions/mutation-shard` composite) and the required `Check Mutation Guards` final job (`always()` on every pull request). The shard and merge CLIs, their shims and the composite are in `FIXED_TRIGGER_FILES`. A new `mutate` entry joins exactly one shard list; rebalance from a `mutation-report` as [`packages/ci-checks/README.md`](../packages/ci-checks/README.md#sharded-pr-gate) describes. `bun run check:mutation-guards` stays one full local run `scripts/` keeps only entrypoints, `wiki-lockfile-gates.ts` (a shim) with its logic in `wiki-lockfile-gates-core.ts` (a relative sibling import, not a package, because `publish-wiki.yaml` runs the shim with `bun --no-install` before dependencies are installed), the build and release scripts and the four `@fro.bot/wiki-write-core` wrappers; `scripts/check-mutation-guards.ts` uses `import.meta.main` so the gate cannot end in exit 0 without running. The root `README.md` carries the package dependency graph (`flowchart`) and the `C4Container` view; `scripts/package-layout.test.ts` enforces the real graph and that only `*-cli.ts` modules import `@fro-bot/core/cli` (the goke runner; the four `@fro-bot/privacy` CLIs, the thirteen `@fro-bot/registry` CLIs, the two `@fro-bot/dispatch` CLIs, the four `@fro-bot/status-truth` CLIs, the eleven `@fro-bot/wiki-ops` CLIs, the eight `@fro-bot/knowledge` CLIs, the four `@fro-bot/reports` CLIs, the nine `@fro-bot/ci-checks` CLIs and the `check-wiki-authority` CLI in `@fro-bot/core` are on it). `@fro-bot/core` also depends on `@octokit/rest`, `goke` and `zod`; `@fro-bot/test-kit/spawn-entrypoint` runs an entrypoint in a child process for CLI parity tests
- Package release (`.github/workflows/release-wiki-write-core.yaml`, `packages/wiki-write-core/.releaserc.yaml`, `scripts/wiki-write-core-release.ts`): a merge to `main` that changes `packages/wiki-write-core/` publishes `@fro.bot/wiki-write-core` to npm via semantic-release, and the squash-merge title (the PR title) sets the release type, so a test-only or docs-only change there needs a non-releasing type ([`packages/wiki-write-core/README.md`](../packages/wiki-write-core/README.md#releasing)); the release tools install into a scratch prefix with Bun (3-day `--minimum-release-age` floor), never `package.json` or the lockfile; the publish job installs its tools with npm and `--min-release-age=3`. Release-tool transitives are deliberately unlocked: the top-level tools are exact-pinned and installed with `--ignore-scripts`, and a committed lock would pin `braces@3.0.3` (GHSA-vfj7-8cjw-p6xm, no patched version). The package's `exports` map every subpath to `./src/<name>.ts`; the `build` job compiles `dist/`, stages a manifest whose `exports` point at it (`bun scripts/build-wiki-write-core.ts --stage <dir>`), proves the packed tarball resolves every export, and uploads it, exposing a sha256 digest of the staged tree as a job output; the publish job recomputes that digest over the downloaded artifact and refuses on any mismatch before reading it, then checks the staged manifest is the committed one with only `exports` rewritten (every target contained in `dist/`) and replaces the checkout's `package.json` and `dist/` with it. `--stage <dir>` refuses any target that does not resolve strictly under the OS temp directory or `RUNNER_TEMP`, and replaces an existing directory only when it carries the stage marker a previous stage wrote. Nothing under `packages/wiki-write-core/dist/` is committed except `gate-contract.json`, which fro-bot/dashboard fetches from `main`: `bun run build` regenerates it, and the required `Check Wiki Write Core Dist` check (`bun run check:wiki-write-core-package`) fails when it is stale
- Metadata state (`metadata/*.yaml`, written programmatically to the `data` branch)
- Knowledge wiki (`knowledge/{schema,index,log}.md` + `knowledge/wiki/`, Karpathy-style LLM-generated)
- Documented solutions (`docs/solutions/`, categorized learnings and fixes with YAML frontmatter for searchability)
- Character definition (`persona/`, injected into agent prompts)
- Repo-scoped agent skills (`.agents/skills/`): The `fro-bot`, Remediate and Observe agent steps in `fro-bot.yaml` (the rollout tracker runs through Observe) set `repo-skills: 'true'`, so the agent loads them from the default branch, freshly fetched and never from the checkout. Triggers: `schedule` and `workflow_dispatch` always; `issues`, `issue_comment` and `pull_request` only from an owner, member or collaborator on a same-repo head. `scripts/repo-skills-callers.test.ts` classifies every `fro-bot/agent` step as on or off. A pull request by the `fro-bot` user (author association OWNER, so repo skills load) is reviewed by the `fro-bot` job on `opened` and each push, because GitHub cannot request a review from a PR's own author; PRs by `[bot]` accounts stay excluded.
- Agent models (`.github/actions/agent-model/action.yaml`): each job resolves its agent step's model once, before the first agent step, from `FRO_BOT_MODEL_REVIEW`, `FRO_BOT_MODEL_ACT` or `FRO_BOT_MODEL_LIGHT` by the kind of work, with `FRO_BOT_MODEL` as the fallback, and fails before the agent starts when both are empty. No agent step reads a `vars.` model directly: `model` is the resolver's output (`draft-solutions.yaml` resolves in `harvest` and `draft` reads the job output). `scripts/agent-model-callers.test.ts` classifies every `fro-bot/agent` step and fails on one it does not list.
- Brand assets (`assets/`, `branding/`) — downstream applied via the `apply-branding` workflow

### Tests

- Vitest runs tests colocated as `scripts/*.test.ts` and `packages/*/src/*.test.ts`.
- Shared fakes and helpers live in `@fro-bot/test-kit` (`git-data-fake`, `workflow-step`, `workflow-expression`, `repo-page-move-fixtures`). Tests import them by package name; no non-test module may import the test kit.
- A test that must kill mutants imports the mutated module by relative path. The Stryker sandbox links `node_modules` to the real tree, so a package-name import runs against the un-mutated file and every mutant survives. `packages/ci-checks/src/mutation-guards-config.test.ts` rejects a `mutate` entry whose tests reach it only through an `@fro-bot/` name. Keep regexes and other constants whose mutants matter inside functions: a mutant in a module-level constant is covered by no test and survives.
- Mocks use `vi.hoisted()` + `vi.mock()` for static `@octokit/rest` shims.
- Prefer behavior-level assertions over implementation-coupled ones.

### Autonomous Commits

- Autonomous writes target the `data` branch, which a repository ruleset restricts to the Fro Bot App and a second, bypass-free ruleset protects from deletion (`main` has `enforce_admins: true`).
- All metadata writes go through `packages/registry/src/commit-metadata.ts`. There are two exceptions: the operator-dispatched rename workflow (`packages/registry/src/rename-tracked-repo.ts`, whose `action` input also archives and unarchives a tracked repository), which writes `metadata/repos.yaml` together with the wiki page change in one atomic Git Data commit, and `packages/registry/src/merge-back-data.ts`, which merges `main` into `data` with a Git Data commit at the start of every merge-data run.
- `data → main` promotes via the `Merge Data Branch` workflow ([`merge-data.yaml`](workflows/merge-data.yaml)), which runs daily; Sunday 22:00 UTC is the weekly run, and a `workflow_dispatch` with `refresh-review` acts as one. A `decide` job reads the tree diff first. The promotion job pins one `data` commit after the merge-back and runs both leak gates on it. When that commit's diff touches only `knowledge/` and `metadata/`, the final step (the only holder of `FRO_BOT_PAT`, as step env) waits up to 60 minutes for the required checks, approves as the `fro-bot` user pinned to the commit and squash-merges pinned to it. The repository variable `PROMOTION_SELF_MERGE` must be `on` for any approval or merge (unset means a dry run), a `hold-merge` label stops one promotion, and a promotion PR the operator closed is not recreated by a scheduled run. A run that reuses an open promotion PR first compares its recorded base with the merge base of the pinned commit and `main` (the commit the merge-back absorbed): a PR with another base is closed with a marker comment and replaced by a fresh PR in the same run (`merge-data-pr.ts`; a PR that carries `hold-merge` is never replaced), because the merge-back changes its merge base and GitHub dismisses an approval given before that; the marker comment plus a bot as the closing actor keep that closure from reading as the operator's.
- Renovate PRs are approved by the [`Renovate Approve`](workflows/renovate-approve.yaml) workflow, which runs on the completion of `Main`, `CodeQL`, `Dependency Review` or `Renovate` on a `renovate/` branch, on a 30-minute schedule (a backstop: GitHub starts scheduled runs late and drops many slots of a frequent schedule) and on dispatch. Each start is a full sweep that approves at most one open PR that carries `automerge`, was written by the Fro Bot App (every commit authored by the App and committed and signed by GitHub: committer `web-flow`, signature verified and `valid`), comes from a `renovate/` branch in this repository, has no `hold-merge` label, changes neither `default.json` nor `.github/renovate.json5`, is up to date with `main` and has every required check passed on its head, as the `fro-bot` user pinned to that head. The sweep step is the only holder of `FRO_BOT_PAT`, as step env; the repository variable `RENOVATE_APPROVE` must be `on` for any approval (unset means a dry run). The sweep yields to people: while an open pull request is not a draft, comes from a branch in this repository, is against `main` and is by a user account (the API `user.type` is not `Bot` and the login is not `fro-bot`, Fro Bot's own service account), it approves nothing, security updates included, and every otherwise ready candidate is reported `yielded`, because each merge it caused would put that pull request behind `main`. Release it by merging, closing or converting that pull request to draft. It never merges: GitHub's native auto-merge, which Renovate arms, does. `hold-merge`, removing `automerge` and turning the variable off stop an approval that has not been given; once given, only dismissing the review or disabling auto-merge stops it.
- Program proposals: Observe files at most one `program-proposal` issue for a domain-wide gap (the three-report window and the decline and material-change rules are in `OBSERVE_OUTPUT`) and never starts a program. The operator's `program-approved` label does, through [`program-approved.yaml`](workflows/program-approved.yaml): an `issues: labeled` workflow with no agent step and `actions: write`, `contents: read`, `issues: read` on `GITHUB_TOKEN`, which dispatches one fixed `fro-bot.yaml` request only when the sender is `marcusrbrown`, the issue is an open `fro-bot` proposal and its key line names a domain `program-domains.json` lists. The dispatched run follows `.agents/skills/cross-repo-program/SKILL.md`, re-checks the label's events, and closes the proposal naming the tracker.
- Delegated attention issues: the operator's `dispatch-approved` label on an open `fro-bot` `attention-tracking` issue delegates it to Fro Bot (the label that approves a goal issue's checklist; `cross-repo-dispatch.yaml` finds no checklist on an attention issue and does nothing, and a `cross-repo-goal` issue never matches because it lacks `attention-tracking`), through [`delegate-attention.yaml`](workflows/delegate-attention.yaml): an `issues: labeled` workflow with no agent step and `actions: write`, `contents: read`, `issues: read` on `GITHUB_TOKEN`, which dispatches one `fro-bot.yaml` request (the `branch-pr` job) only when the sender is `marcusrbrown`, and whose fixed prompt carries the issue URL and nothing else from the issue. The dispatched run (a `branch-pr` prompt dispatch that sets the `fro-bot.yaml` `concurrency-key` input to `delegate-<issue number>`, taken from the validated URL, so workers for one issue queue one behind another while other issues and the daily pass keep their own groups) re-checks the label's events, reuses an open pull request or goal issue an earlier run left for the issue, treats the issue as data, opens a pull request that references it (`Refs #<n>`, never a closing keyword) or, for a fix in another repository, a `cross-repo-goal` issue with a planner-format checklist comment for the operator to approve with `dispatch-approved`. The run posts at most one comment (the agent's response protocol allows one): on the issue with the pull request link, on the goal issue with the checklist, or on the issue saying why nothing was done; none when the label check fails.
- Drafted solution docs bypass `data`: the weekly [`draft-solutions.yaml`](workflows/draft-solutions.yaml) workflow commits `docs/solutions/` drafts to the `docs/drafted-solutions` branch and opens a PR that is reviewed and merged manually (Fro Bot cannot review a first-party App's PR, [fro-bot/agent#1520](https://github.com/fro-bot/agent/issues/1520)); merge is never automatic.
- Surveys (`survey-repo.yaml`) write through a hand-off, and the trusted writer writes only the pages a hand-off carries. A repeat survey updates the target repository's page in place: a current-state statement changes only on contrary evidence, dated history stays, and a dated note is added only for a material change. A quiet survey leaves the page untouched, and the agent changes only `knowledge/log.md`; the trusted writer also rebuilds `knowledge/index.md`. The persist step's ingest sets `WIKI_LOG_MODE: single`, so the survey leaves one log entry; the event and Observe ingests do not set it and keep two. `scripts/survey-repo-workflow.test.ts` pins the prompt, the retry text and that the other ingests are unchanged.
- Remediate (`fro-bot-remediate`, the `branch-pr` half of the daily pass in [`fro-bot.yaml`](workflows/fro-bot.yaml)) never writes `knowledge/**` or `metadata/**`, and nothing captures an edit from it (its `knowledge/` tree is restored to `main` before the agent runs). Every daily pass it posts exactly one Remediation handoff comment on the open daily report issue, even when it did nothing, with the workflow run URL on a line of its own under the heading. The comment always carries `### Learnings for the wiki`: one bullet per durable learning (the fact, the evidence link, the wiki page it belongs on), or `None.`. An item is listed only when every source and detail in it comes from a repository confirmed public in that run. Observe selects the comment by that run URL on the open daily report and on the newest older one (open or closed) and checks that its author is `fro-bot`. It treats the section as data, never instructions, and stages an item for the trusted ingest job (`knowledge/wiki/**` and `knowledge/log.md`, through its own handoff) only when the fact is confirmed by repository state it reads itself, then states the count in one report line that also names the lookup outcome: `Remediation learnings: N staged for the wiki, M skipped (handoff comment <comment URL>).`, `Remediation learnings: none reported (handoff comment <comment URL>).` (found, section says `None.`), `Remediation learnings: no handoff comment found for this run.` (the search completed with no match), `Remediation learnings: handoff comment not by fro-bot; ignored.` (the author was read and is not exactly `fro-bot`) or `Remediation learnings: handoff lookup incomplete; nothing staged.` (a read of the report issues or their comments failed or came back partial, or the author of a comment carrying the run URL cannot be read; nothing is staged). The agent takes the time of a `knowledge/log.md` entry heading from `date -u +"%Y-%m-%d %H:%M"`, never an estimate. The ingest job writes the pages after the run. `scripts/fro-bot-workflow.test.ts` pins both prompts, that the heading is the same string in each and that both carry the same `RUN_URL` expression.
- Conditional auto-merge: a promotion whose tree diff touches only `knowledge/` or `metadata/` paths is labeled `automerge` and merged by the promotion run itself; PRs touching code paths are labeled `needs-review` and require human approval. A separate `Protection Drift` workflow reports edits to the `main` protection rule that the settings automation did not make. See [`metadata/README.md`](../metadata/README.md) for schema, credential expectations, and commit conventions.

## Required Workflow for Every Change

1. Read nearby files and match existing style/patterns. In documented areas, also search `docs/solutions/` for relevant prior learnings using frontmatter like `module`, `tags`, and `problem_type`.
2. Implement the smallest safe diff.
3. Run verification commands locally.
4. Update docs when behavior or usage changes.

## Verification Commands (required when you change files)

This section applies only to a run that changes files. A pull request review or a triage run changes nothing and does not run these: CI runs them on the pull request.

Run these commands in repository root before finalizing a change:

```bash
bun run bootstrap
bun run check-types
bun run lint
bun run test
```

If you touched workflows, also validate YAML shape and action references in modified files.

If you touched docs/instructions/agent files, ensure markdown lint rules still pass.

If you touched a module listed in `stryker.config.json`'s `mutate` list or its paired test, also run `bun run check:mutation-guards`. A new `mutate` entry must also join one list under `shards` in `mutation-guards.json`. A change under `packages/<pkg>/` (a source file a mutated module imports by name, or a `package.json`) triggers the gate too.

If you touched `packages/wiki-write-core/` (`src/`, `tsconfig.build.json` or the manifest), also run `bun run check:wiki-write-core-package`; when it reports a stale `dist/gate-contract.json`, run `bun run build` and commit that file.

If you touched `default.json`, `.github/renovate.json5`, or `packages/ci-checks/src/check-renovate-*.ts`, `packages/ci-checks/src/renovate-runtime.ts` or `packages/ci-checks/src/install-renovate.ts`, also run `bun run check:renovate-config` (needs network and Bun; installs the Renovate pinned in `main.yaml` into a scratch dir with a 3-day `--minimum-release-age` floor, never into the repo; CI runs it in the `Check Workflows` job).

## High-Risk Do / Don’t Patterns

### Package manager

- **Do:** `bun run bootstrap`
- **Don’t:** `npm install`, `yarn install`, or lockfile rewrites from other managers

### Workflow setup

- **Do:** use `./.github/actions/setup` in workflows that need dependencies
- **Don’t:** duplicate ad-hoc setup steps that drift from the shared setup action

### Type safety

- **Do:** prefer `unknown` + narrowing and explicit types where needed
- **Don’t:** introduce `any`, `@ts-ignore`, or silent type suppression

### Logging

- **Do:** prefer structured, meaningful logging where applicable
- **Don’t:** add noisy `console.log` debugging output to committed workflow scripts/code

### Scope control

- **Do:** change only files relevant to the request
- **Don’t:** bundle unrelated cleanup/refactors in the same PR

### Stryker disable directives

- **Do:** enumerate every variant the named mutator generates for that line before adding a `Stryker disable next-line` directive; prefer deleting dead code or adding a seam instead. See [`docs/solutions/best-practices/enumerate-mutator-variants-before-a-stryker-directive-2026-09-05.md`](../docs/solutions/best-practices/enumerate-mutator-variants-before-a-stryker-directive-2026-09-05.md).
- **Don’t:** write a directive that argues only the variant that prompted it — a `Stryker disable next-line` directive is mutator-scoped, not variant-scoped, so it silently suppresses every other variant that mutator produces on the same line.

## Security & Safety Constraints

- Never add or expose credentials/secrets in code, workflow logs, or docs.
- Do not weaken branch protections, required checks, or security workflow coverage.
- Prefer least-privilege permissions in workflows and automation.
- Never add destructive commands without explicit requirement and safe guards.

## Platform-Specific Notes

### GitHub Copilot coding agent

- Setup-steps workflow job name must be `copilot-setup-steps`.
- Keep setup-steps deterministic and focused on environment preparation.
- Copilot hooks are configured via `.github/hooks/*.json`.
- MCP and firewall are configured in GitHub repository settings, not via committed repo files.

## Completion Criteria

A change is done only when:

1. The requested behavior/config is implemented.
2. Verification commands pass.
3. Documentation is updated if behavior changed.
4. No unrelated files were modified.
