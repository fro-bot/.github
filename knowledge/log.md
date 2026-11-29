# Wiki Log

Chronological record of all wiki operations.

---

_Entries are appended by ingest, query, lint, and manual-edit operations. This file is append-only._

## [2025-06-18 00:00] ingest | marcusrbrown/ha-config

Initial survey of `marcusrbrown/ha-config` (SHA `83784bc`). Created repo page `marcusrbrown--ha-config.md` and topic page `home-assistant.md`. Updated `index.md` to catalog both pages.

Key findings:

- Home Assistant config repo, public, package-based architecture with 11 domain packages
- 10 custom components (bermuda, bhyve, ble_monitor, browser_mod, hacs, mail_and_packages, remote_homeassistant, sengledng, solaredge_modbus_multi, toyota_na)
- ESPHome configs linked via git submodule to `marcusrbrown/esphome.life`
- CI pipeline: YAML lint, Remark lint, Prettier, HA config validation (frenck/action-home-assistant)
- Renovate extends `marcusrbrown/renovate-config`, pre-commit managed via mise/aqua
- Probot settings extend `fro-bot/.github:common-settings.yaml`
- **No Fro Bot agent workflow detected** — follow-up PR recommended
- HA version pinned at 2025.6.3, Python deps: esphome 2025.12.7, yamllint 1.38.0

Sources: https://github.com/marcusrbrown/ha-config (SHA 83784bc3a212c10cd358be4da9425e46aa6e90f0)

## [2025-06-18 01:00] ingest | marcusrbrown/.github

Survey of `marcusrbrown/.github` (SHA `be01029`). Created repo page `marcusrbrown--github.md` and topic page `probot-settings.md`. Updated `index.md` to catalog both pages.

Key findings:

- Personal `.github` repo providing GitHub defaults and community health files for `marcusrbrown` repositories
- Contains canonical `common-settings.yaml` — the Probot Settings template extended by other Marcus repos
- Settings divergence documented: personal template (no PR reviews, Marcus admin) vs. fro-bot org template (1 reviewer required, fro-bot admin)
- CI pipeline: Prettier-only — appropriate for a YAML/Markdown repo with no application code
- Renovate extends `marcusrbrown/renovate-config#4.5.1`, post-upgrade runs Prettier 3.8.1
- Shared workflows from `bfra-me/.github@v4.4.0` for Renovate and settings sync
- Community health files: Contributor Covenant v1.4, MIT license, GitHub Sponsors
- `fro-bot` listed as collaborator (push) confirming Fro Bot write access
- **No Fro Bot agent workflow detected** — follow-up PR recommended
- Updated `marcusrbrown--ha-config` cross-reference context: ha-config extends `fro-bot/.github` settings, not `marcusrbrown/.github`

Sources: https://github.com/marcusrbrown/.github (SHA be01029971bc8b50fbd2b660fadc7341da26e03c)

## [2026-04-18 00:00] ingest | marcusrbrown/containers

Survey of `marcusrbrown/containers` (SHA `e582f85`). Created repo page `marcusrbrown--containers.md`. Created topic pages `docker-containers.md` and `github-actions-ci.md`. Updated `index.md` to catalog all three new pages.

Key findings:

- Container collection repo, public, oldest in Marcus's portfolio (created 2016-12-19), actively maintained
- Two active Node.js container variants: Alpine (~70 MB) and Bookworm-slim (~160 MB), both Node 24, multi-arch (amd64+arm64)
- Archived Ethereum Parity containers excluded from all CI pipelines
- Python automation layer (Poetry, Python 3.13): Dockerfile generation, metrics collection, image tagging, AI-powered template intelligence (OpenAI + Anthropic)
- Template system covering Alpine base, Express.js, FastAPI, PostgreSQL, Nginx, Go microservices
- Comprehensive CI: multi-arch builds via Buildx+QEMU, Trivy security scanning, Hadolint, Black/isort/pylint, pre-commit, Prettier
- Publishes to GHCR and Docker Hub (legacy `igetgames` alias in settings homepage)
- All GitHub Actions and base images SHA/digest-pinned; OCI label convention with clear CI-injected vs static split
- **Fro Bot workflow present** (`fro-bot.yaml`, `fro-bot/agent@v0.40.0`) — PR review with container-specific prompts, daily autohealing schedule at 14:30 UTC
- Renovate extends `marcusrbrown/renovate-config#4.5.0`, Probot settings extend `fro-bot/.github:common-settings.yaml`
- Shared `@bfra.me/*` config heritage with `ha-config` repo — new `github-actions-ci` topic page cross-references both

Sources: https://github.com/marcusrbrown/containers (SHA e582f856844ac1dd52fc8739f1a9aa8398248e6e)

## [2026-04-18 00:00] ingest | marcusrbrown/gpt

Initial survey of `marcusrbrown/gpt` (SHA `60bd62e`). Created repo page `marcusrbrown--gpt.md`. Updated `index.md` to catalog the new page. No new topic/entity/comparison pages created — cross-cutting topics (LangChain, MCP, local-first) are candidates for standalone pages once a second repo references them.

Key findings:

- Local-first GPT creation platform deployed to gpt.mrbro.dev (GitHub Pages)
- React 19 + TypeScript 5.9 + Vite 8 + HeroUI + TailwindCSS 4
- IndexedDB (Dexie 4.4.2) for client-side storage, Web Crypto (AES-GCM/PBKDF2) for API key encryption
- Multi-provider LLM abstraction via `BaseLLMProvider`: OpenAI, Anthropic, Azure, Ollama
- LangChain 1.3.3 + LangGraph 1.2.8 for AI orchestration, MCP SDK 1.29.0 for tool integration
- 13 RFCs documenting architectural decisions (storage through Tauri desktop app)
- 5 test dimensions: unit (Vitest), E2E (Playwright, currently disabled workflow), accessibility (axe-core), visual regression, performance (Lighthouse)
- **Full Fro Bot integration:** `fro-bot.yaml` (PR review, triage, daily maintenance at 15:30 UTC) and `fro-bot-autoheal.yaml` (daily autohealing at 03:30 UTC), both using `fro-bot/agent@v0.40.2`
- Renovate extends `marcusrbrown/renovate-config#4.5.8` with LangChain monorepo grouping
- Probot settings extend `fro-bot/.github:common-settings.yaml`
- AGENTS.md hierarchy with directory-level guides for AI-assisted development
- Copilot coding agent support via `copilot-setup-steps.yaml`
- Uses `@bfra.me/*` shared configs (tsconfig, eslint, prettier)
- `@typescript/native-preview` (tsgo) for fast type-checking in build step
- Node.js 24.15.0, pnpm 10.33.0

Sources: https://github.com/marcusrbrown/gpt (SHA 60bd62e86caa1a07610c2162d9ffbb917d172dc3)

## [2026-04-18 00:00] ingest | marcusrbrown/extend-vscode

Initial survey of `marcusrbrown/extend-vscode` (SHA `a4dcbbb`). Created repo page `marcusrbrown--extend-vscode.md` and topic page `vscode-extensions.md`. Updated `index.md` to catalog both pages.

Key findings:

- VS Code extension toolkit, modular architecture with central `ExtensionController`
- TypeScript, MIT, pnpm 10.33.0, tsup build, dual Node/Web extension targets
- Feature modules: commands, webviews, tree views, status bar, tasks, telemetry, logging, configuration
- Generated types from package.json via `vscode-ext-gen`
- Vitest unit + web tests, `@vscode/test-electron` integration, Playwright visual regression
- Semantic-release publishing to VS Code Marketplace, OpenVSIX, and npm
- Emergency rollback workflow with per-platform support
- Extends `@bfra.me/eslint-config` and `@bfra.me/tsconfig`
- Renovate extends `marcusrbrown/renovate-config#4.5.0` + `sanity-io/renovate-config`
- Probot settings extend `fro-bot/.github:common-settings.yaml`
- AI context: `llms.txt`, `.github/copilot-instructions.md`, `.ai/`, `.cursor/` directories
- **No Fro Bot agent workflow detected** — follow-up PR recommended
- Version 0.1.0 (pre-release), created 2020-11-16, last push 2026-04-17

Sources: https://github.com/marcusrbrown/extend-vscode (SHA a4dcbbb175828a60855053d778fd21903a3d73d6)

## [2026-04-18 00:00] ingest | marcusrbrown/mrbro.dev

Initial survey of `marcusrbrown/mrbro.dev` (SHA `51f5cab`). Created repo page `marcusrbrown--mrbro-dev.md` and topic page `github-pages.md`. Updated `index.md` to catalog both pages.

Key findings:

- Developer portfolio site: React 19, TypeScript (strict), Vite 7 (SWC), deployed to GitHub Pages at mrbro.dev
- Advanced theme system with 10+ presets, custom theme creator, JSON schema validation (Ajv), import/export
- GitHub API integration for dynamic blog and project showcase (no CMS)
- Comprehensive test infrastructure: Vitest (unit), Playwright (E2E, visual regression, accessibility), Lighthouse CI (performance)
- **Fro Bot workflow present and active** — `fro-bot.yaml` (PR review, daily maintenance) and `fro-bot-autoheal.yaml` (daily CI repair, security, code quality, production site review via agent-browser)
- Shares `@bfra.me/*` config ecosystem and `marcusrbrown/renovate-config` with [[marcusrbrown--ha-config]]
- Notable conventions: PascalCase hook files, no barrel exports, pure ESM, SWC over Babel, Shiki externalized in build
- Coverage below enforced 80% thresholds on statements (70.81%), functions (60.4%), lines (70.81%)
- Copilot coding agent configured with setup steps and pre-tool-use hooks

Sources: https://github.com/marcusrbrown/mrbro.dev (SHA 51f5cab5c77768b761d9f0a688ac7436cc5a06f4)

## [2026-04-18 00:00] ingest | marcusrbrown/marcusrbrown

Survey of `marcusrbrown/marcusrbrown` (SHA `af78e68`). Created repo page `marcusrbrown--marcusrbrown.md` and topic page `github-actions-ci.md`. Updated `index.md` to catalog both pages.

Key findings:

- GitHub profile README repo, public, TypeScript-powered with template-driven content generation
- Automated profile updates every 6 hours via `muesli/readme-scribe` and custom TypeScript scripts
- Sponsor tracking pipeline: GitHub GraphQL API fetch, template rendering, auto-PR via `peter-evans/create-pull-request`
- Badge automation: `@bfra.me/badge-config`, technology detection, shields.io client, caching layer
- A/B testing framework for sponsor conversion content (`templates/variants/`)
- Content analytics and mobile responsiveness testing scripts
- CI: markdownlint + tsc + eslint via `main.yaml`; profile generation via `update-profile.yaml`
- Dev tooling: pnpm 10.31.0, Node 24.14.0 (mise), Vitest 4.0.18, `@bfra.me/*` shared configs
- Renovate extends `marcusrbrown/renovate-config#4.5.1`, post-upgrade runs bootstrap + fix
- Probot settings extend `fro-bot/.github:common-settings.yaml`
- Automated commits by `mrbro-bot[bot]` (app 137683033), not Fro Bot
- **No Fro Bot agent workflow detected** — follow-up PR recommended
- Cross-cutting GitHub Actions patterns extracted to new topic page `github-actions-ci.md`

Sources: https://github.com/marcusrbrown/marcusrbrown (SHA af78e68d510b24152531f7fdafe9bff35a58f071)

## [2026-04-18 02:32] ingest | marcusrbrown/vbs

Survey of `marcusrbrown/vbs` (SHA `a552e73`). Created repo page `marcusrbrown--vbs.md`. Updated `index.md` to catalog the new page.

Key findings:

- Star Trek chronological viewing guide — local-first TypeScript + Vite + D3.js web app deployed to GitHub Pages
- Functional factory architecture: no classes, no `this`, closure-based state, generic EventEmitters
- Comprehensive module set: progress tracking, search/filter, timeline visualization, metadata from 4 external sources (TMDB, Memory Alpha, TrekCore, STAPI), streaming service integration, theme management
- ~43 test files via Vitest 4.x with coverage (Codecov), type-level tests
- Automated Star Trek data pipeline: weekly generation from multi-source aggregation with quality scoring, validation, and PR creation
- **Fro Bot integration: fully active** — three workflows: PR review (`fro-bot.yaml`), daily maintenance reporting, nightly autoheal (`fro-bot-autoheal.yaml`) with 5-category healing (errored PRs, security, code quality, DX, data quality)
- Shared config ecosystem: `@bfra.me/eslint-config`, `@bfra.me/prettier-config`, `@bfra.me/tsconfig`, `marcusrbrown/renovate-config#4.5.8`
- Probot settings extend `fro-bot/.github:common-settings.yaml` (same pattern as `ha-config`)
- CI: lint + type-check + test with coverage + build; branch protection requires Build, Test, Fro Bot, Renovate
- Copilot coding agent setup workflow present
- pnpm 10.33.0, Node.js 22.x, TypeScript 5.9.x strict mode

Sources: https://github.com/marcusrbrown/vbs (SHA a552e7335af70122f68380440c78a415a785749f)

## [2026-04-18 03:30] ingest | marcusrbrown/tokentoilet

Survey of `marcusrbrown/tokentoilet` (SHA `0ed90a6`). Created repo page `marcusrbrown--tokentoilet.md` and topic page `web3-defi.md`. Updated `index.md` to catalog both pages.

Key findings:

- Web3 DeFi token disposal app — "chump and dump" unwanted tokens to charity
- Next.js 16.2.3, React 19.2.5, TypeScript 6.0.2, Wagmi v2, Reown AppKit, Tailwind CSS v4, Vitest 4, Storybook 10 alpha
- Deployed to Vercel (preview on PRs, prod on main push)
- Extensive custom hooks layer: 12 hooks covering wallet, token operations, transaction queue, error handling — all with co-located tests
- Violet-branded glass morphism design system with 14+ UI components, WCAG 2.1 AA accessible
- **Fro Bot workflow present** (`fro-bot.yaml`, agent v0.40.2) — PR review with Web3 security focus, daily autohealing schedule at 03:30 UTC
- CI pipeline: lint, type-check, test, Next.js build, Storybook build, dependency review
- Dev tooling: `@bfra.me/eslint-config`, `@bfra.me/prettier-config/120-proof`, simple-git-hooks + lint-staged, `@t3-oss/env-nextjs` + Zod for typed env
- Renovate via reusable workflow, Probot settings via `bfra-me/.github`
- Early stage: smart contracts and core disposal mechanism not yet implemented per roadmap
- No license file specified (unusual for public repo)
- Copilot setup steps workflow present

Sources: https://github.com/marcusrbrown/tokentoilet (SHA 0ed90a61784b5b85dcf925bb1255e794c4f5d6a3)

## [2026-04-18 04:00] ingest | marcusrbrown/ha-config

Re-survey of `marcusrbrown/ha-config` (SHA `54a6727`). Updated repo page `marcusrbrown--ha-config.md` and topic page `home-assistant.md`. Index unchanged (already cataloged).

Delta from prior survey (SHA `83784bc`, 2025-06-18):

- Prettier bumped 3.8.2 → 3.8.3 (CI env and Renovate post-upgrade)
- Renovate config preset bumped `marcusrbrown/renovate-config#4.5.7` → `#4.5.8`
- actions/checkout pinned at v6.0.2, bfra-me/.github at v4.16.6
- pre-commit-hooks pinned at v6.0.0
- Repository structure, packages, custom components, HA version (2025.6.3), Python deps all unchanged
- **Still no Fro Bot agent workflow** — recommendation for follow-up PR carried forward
- Recent commit activity is exclusively Renovate dependency bumps (PRs #753–#762)

Sources: https://github.com/marcusrbrown/ha-config (SHA 54a67275e00ed01a52f30399065d4fe6eaa4ee54)

## [2026-04-18 05:00] ingest | marcusrbrown/tokentoilet

Follow-up survey of `marcusrbrown/tokentoilet` (SHA `0ed90a6`, same as prior ingest). Additive update to existing repo page `marcusrbrown--tokentoilet.md`.

Changes:

- Added `related` cross-references to `marcusrbrown--ha-config` and `marcusrbrown--vbs` in frontmatter
- Added "Shared Ecosystem Patterns" section with cross-repo comparison table (Probot, Renovate, ESLint, Prettier, pnpm, Fro Bot, Copilot, AGENTS.md)
- Specified Renovate preset version (`#4.5.8`), post-upgrade tasks, and `lucide-react` monthly automerge rule
- Documented branch protection details from `settings.yml` (required checks, linear history, admin enforcement)
- No contradictions with prior ingest — all findings confirmed at same commit SHA

Sources: https://github.com/marcusrbrown/tokentoilet (SHA 0ed90a61784b5b85dcf925bb1255e794c4f5d6a3)

## [2026-04-18 05:31] ingest | marcusrbrown/infra

Survey of `marcusrbrown/infra` (SHA `20de047`). Created repo page `marcusrbrown--infra.md` and topic page `github-actions-ci.md`. Updated `index.md` to catalog both pages.

Key findings:

- Bun workspace monorepo (`apps/*` + `packages/*`) for personal infrastructure management
- Two apps: KeeWeb v1.18.7 static site deploy at `kw.igg.ms` (SSH/rsync to `box.heatvision.co`), CLIProxyAPI Docker Compose stack at `cliproxy.fro.bot` (shared Claude proxy for Fro Bot agents)
- Published CLI package `@marcusrbrown/infra` v0.4.3 on npm — deploy triggers, health checks, MCP bridge (`infra mcp`)
- CLI framework: goke + Zod Standard Schemas + @goke/mcp for MCP tool exposure
- CI: ESLint + TypeScript + Bun tests in parallel; Node 24 pinned for ES2024 API compat (ESLint shebang pitfall)
- Deploy: path-filtered via `dorny/paths-filter`, environment-gated (keeweb + cliproxy environments), post-deploy health checks
- Release: Changesets + npm publish with provenance
- **Fro Bot workflow present** (`fro-bot/agent@v0.40.2`) — PR review with structured verdict, 7-category daily autohealing, cross-project intelligence, live site review via browser automation
- Shared ecosystem with ha-config: both extend `fro-bot/.github:common-settings.yaml`, `marcusrbrown/renovate-config`, and `@bfra.me/*` shared configs
- Compound learning pattern: `docs/solutions/` with YAML frontmatter
- 9 workflows total, all using `.yaml` extension and SHA-pinned actions with version comments

Sources: https://github.com/marcusrbrown/infra (SHA 20de04713bf01294217dee4d3b64d5d7cfb2426e)

## [2026-04-18 06:00] ingest | marcusrbrown/.dotfiles

Survey of `marcusrbrown/.dotfiles` (SHA `2f2d1e6`). Created repo page `marcusrbrown--dotfiles.md`, topic page `dotfiles.md`, and entity page `mise.md`. Updated `index.md` to catalog all three pages.

Key findings:

- Bare git repo pattern (`GIT_DIR=~/.dotfiles`, `GIT_WORK_TREE=$HOME`) with allowlist .gitignore
- Supports Bash and Zsh, fully XDG-compliant configuration under `~/.config/`
- Sheldon zsh plugin manager with deferred loading and znap eval caching for fast startup
- Starship prompt with Catppuccin Mocha palette
- mise manages 20+ tools: Node 24.15.0, Python 3.14.4, Rust 1.95.0, Go 1.26.2, Bun, Deno, Zig, TypeScript 6.0.2, plus CLI tools (Claude Code, OpenCode, ast-grep, Biome, Playwright)
- Published devcontainer image at `ghcr.io/marcusrbrown/dotfiles-devcontainer:latest` with 4 custom features (dotfiles-dev, mise, sheldon, keychain)
- **Fro Bot workflow present** (`fro-bot.yaml`, agent v0.40.2) — PR review, daily maintenance (6-category schedule prompt), and cross-project health monitoring
- Multi-agent AI setup: Claude Code (`.claude/`), OpenCode (`.config/opencode/`), root AGENTS.md
- Probot settings extend `fro-bot/.github:common-settings.yaml`
- Renovate extends `marcusrbrown/renovate-config#4.5.8` with custom mise version manager
- Privacy-focused: telemetry disabled for Homebrew, PlatformIO, vibe-tools
- GPG signing on commits, fast-forward only merges, auto-prune on fetch
- Comprehensive Brewfile: 40+ brew packages, 15+ casks, 13 Mac App Store apps, 90+ VS Code extensions

Cross-references established: dotfiles shares mise tooling, Renovate config patterns, and Probot settings with ha-config. Entity page for mise created to track cross-repo usage.

Sources: https://github.com/marcusrbrown/.dotfiles (SHA 2f2d1e6ac04999c5e61ee054fc585d9542cd3a74)

## [2026-04-18 12:00] ingest | marcusrbrown/vbs

Initial survey of `marcusrbrown/vbs` (SHA `a552e73`). Created repo page `marcusrbrown--vbs.md` and topic page `github-actions-ci.md`. Updated `index.md` to catalog both pages.

Key findings:

- Star Trek chronological viewing guide, TypeScript + Vite + D3.js, deployed to GitHub Pages
- Functional factory architecture: no classes, closure-based state, generic EventEmitters, strict TS
- Comprehensive metadata subsystem: 6 modules + 6 UI components sourcing from TMDB, Memory Alpha, TrekCore, STAPI
- Automated data generation pipeline with quality scoring, weekly via `update-star-trek-data.yaml`
- Functional composition utilities embedded: `pipe()`, `compose()`, `curry()`, `tap()`, async variants
- Generic storage adapters with `StorageAdapter<T>` interface; IndexedDB migration planned
- **Fro Bot agent workflow present and active** (`fro-bot.yaml` + `fro-bot-autoheal.yaml`)
  - PR review with VBS-specific convention checks (no `any`, no classes, `.js` extensions, `destroy()` methods)
  - Daily maintenance report (rolling issue, 14-day window)
  - Daily autoheal (5-category sweep: errored PRs, security, code quality, DX, data quality)
- CI: ESLint, type-check, Vitest coverage (Codecov), Vite build
- Renovate extends `marcusrbrown/renovate-config#4.5.8`, post-upgrade runs `pnpm install` + `pnpm fix`
- Probot settings extend `fro-bot/.github:common-settings.yaml`
- Created `github-actions-ci.md` topic page to capture cross-repo CI patterns (pin-by-SHA, shared setup actions, GitHub App tokens, Pages deployment)

Sources: https://github.com/marcusrbrown/vbs (SHA a552e7335af70122f68380440c78a415a785749f)

## [2026-04-18 12:00] ingest | marcusrbrown/copiloting

Survey of `marcusrbrown/copiloting` (SHA `cfc8bb6`). Created repo page `marcusrbrown--copiloting.md` and topic pages `langchain.md`, `polyglot-monorepo.md`. Updated `index.md` to catalog all three new pages.

Key findings:

- Polyglot Python 3.14 (Poetry) + TypeScript (pnpm 10) AI/LLM experimentation monorepo
- Flask + SvelteKit PDF chat app in `course/pdf-dist/`, Python LangChain course sections, TS tutorials
- Stack: LangChain ^1.2 (Python) / 0.0.212 (JS — very old), OpenAI ^2.0, Pydantic ^2.10, Vitest, pytest
- **Fro Bot workflow present** (`fro-bot.yaml`) — PR review, issue triage, daily maintenance, @fro-bot mentions
- **Fro Bot Autoheal workflow present** (`fro-bot-autoheal.yaml`) — daily auto-healing with progressive stale import migration
- CI uses path filtering (dorny/paths-filter) to run Node.js and Python jobs independently
- Renovate extends `marcusrbrown/renovate-config#v4`, settings extend `fro-bot/.github:common-settings.yaml`
- Copilot Setup Steps workflow present for GitHub Copilot agent bootstrap
- Known issue: Python application code uses stale pre-0.2 LangChain import paths despite deps being upgraded
- JS langchain version (0.0.212) significantly behind Python side (^1.2)
- Comprehensive AGENTS.md and .github/copilot-instructions.md for AI agent conventions

Sources: https://github.com/marcusrbrown/copiloting (SHA cfc8bb6d5e814c9918a6e55f4b6747c3a36e4fb1)

## [2026-04-19 13:58] ingest | repo:fro-bot/.github

Persisted durable knowledge from the workflow_dispatch interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@f1cecf6f7b43ad815f4d8446d0b75992293d2004

## [2026-04-21 00:00] ingest | marcusrbrown/copiloting

Incremental survey of `marcusrbrown/copiloting` (latest SHA `904352923eff555699384071c1c9db87557adb44`, 2026-04-20). Updated repo page `marcusrbrown--copiloting.md` with changes since 2026-04-18 survey.

Changes recorded:

- `fro-bot/agent` bumped through four patch/minor releases: v0.40.2 → v0.41.0 → v0.41.1 → v0.41.2 → v0.41.3 (SHA `36c9850c2ac6e6d4d532662fca2ca89bd2bc559d`)
- `bfra-me/.github` reusable workflows updated v4.16.6 → v4.16.7 (SHA `a518e036563790803ccbd2d90d6a1eb2e08d2fa1`) — affects `renovate.yaml` and `update-repo-settings.yaml`
- `eslint` dev dependency now at 10.2.1 (PR #771)
- `axios` security patch merged (PR #727, 2026-04-18)
- `prettier` at 3.8.3, `mise` tool (jdx/mise) bumped multiple times via Renovate
- Majority of commits were lockfile maintenance (Renovate), no structural changes to repo layout, workflows logic, or Python/TS application code

No new topic or entity pages warranted — existing `langchain.md` and `polyglot-monorepo.md` remain accurate. No new anti-patterns or stale-import resolution observed.

Sources: https://github.com/marcusrbrown/copiloting (SHA 904352923eff555699384071c1c9db87557adb44)

## [2026-04-21 07:13] ingest | repo:marcusrbrown/copiloting

Surveyed marcusrbrown/copiloting and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/copiloting

## [2026-04-21 00:00] ingest | marcusrbrown/extend-vscode

Incremental re-survey of `marcusrbrown/extend-vscode` (SHA `342872f8`, 2026-04-20). Updated repo page `marcusrbrown--extend-vscode.md` and bumped `updated` date on topic page `vscode-extensions.md`. Index unchanged (both pages already cataloged from 2026-04-18 ingest).

Delta from prior survey (SHA `a4dcbbb`, 2026-04-18):

- Three Renovate dependency bumps merged: `type-fest` v5.6.0 (#480), `actions/setup-node` v6.4.0 (#479), `@vscode/vsce` v3.9.0 (#478)
- `bfra-me/.github` renovate reusable workflow now at SHA `65caa6a021ae4a6597bd915f276e1ab9d75dc071` (v4.16.0) — down from v4.16.6 in log entry for copiloting; likely a different reusable workflow pin
- Repository structure, architecture, dual-target build, publishing pipeline, and CI workflows all unchanged
- **Still no Fro Bot agent workflow** — follow-up PR recommendation carried forward from prior ingest
- Current dependency versions confirmed: TypeScript 5.9.3, Vitest 4.1.0, tsup ^8.0.2, eslint 9.39.0, pnpm 10.33.0, VS Code engine `^1.102.0`

Sources: https://github.com/marcusrbrown/extend-vscode (SHA 342872f8de739c03a0263e188395be7ab70457b6)

## [2026-04-22 13:40] ingest | marcusrbrown/.dotfiles

Incremental re-survey of `marcusrbrown/.dotfiles` (latest SHA `ae026c1`, 2026-04-22). Updated repo page `marcusrbrown--dotfiles.md`, topic page `dotfiles.md`, and entity page `mise.md`. Index unchanged (all pages already cataloged).

Delta from prior survey (SHA `dbab7ad`, 2026-04-21):

- **OpenCode model routing overhaul:** All Anthropic direct provider endpoints migrated to GitHub Copilot hosted equivalents. Opus upgraded 4.6 → 4.7. `prometheus` agent removed. `atlas` and `hephaestus` disabled. `librarian` migrated from `opencode-go/minimax-m2.7` to `github-copilot/claude-haiku-4.5`. Category model assignments added for first time: visual-engineering (gemini-3.1-pro), ultrabrain (gpt-5.4 xhigh), deep (gpt-5.4 medium), artistry (gemini-3.1-pro), quick (gpt-5.4-mini), unspecified-low (claude-sonnet-4.6), unspecified-high (claude-opus-4.7 medium), writing (gemini-3-flash)
- **Magic-context v0.13.0:** Historian model migrated to `github-copilot/gpt-5.4`. Added token thresholds for Copilot models (Opus 4.7 at 88K, Sonnet 4.6 at 95K, GPT-5.4 at 140K, Codex at 210K). Reduced history budget to 10%. Added temporal awareness, compaction markers, auto-drop tool age (15), historian timeout (420s)
- **New copilot-cli skill** added (`.agents/skills/copilot-cli/`): Covers non-interactive Copilot CLI delegation, auth, permissions, model selection, JSONL output, bash-subprocess delegation pattern
- **Renovate config:** `opencode-ai` updates now disabled alongside `@anthropic-ai/claude-code`. `opencode-anthropic-oauth` added to unstable automerge list
- **Mise tool changes:** `@biomejs/biome` re-added at 2.4.12, `vibe-tools` added at 0.63.3, `pipx:poetry` added at 2.3.4, language servers added (`pyright`, `remark-language-server`, `typescript-language-server`), `tsx`, `rimraf`, `lolcrab` (github:mazznoer) added. `deno` bumped to 2.7.13
- **Fro Bot workflow:** Unchanged — `fro-bot/agent@v0.41.3` (SHA `36c9850c2ac6e6d4d532662fca2ca89bd2bc559d`)
- **Repository structure, devcontainer, Probot settings, branch protection all unchanged**

Sources: https://github.com/marcusrbrown/.dotfiles (SHA ae026c179cd91cb637443fe7d92bed75df3d6dba)

## [2026-04-21 07:17] ingest | repo:marcusrbrown/extend-vscode

Surveyed marcusrbrown/extend-vscode and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/extend-vscode

## [2026-04-22 18:48] ingest | repo:marcusrbrown/.dotfiles

Surveyed marcusrbrown/.dotfiles and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/.dotfiles

## [2026-04-22 19:00] ingest | marcusrbrown/.github

Re-survey of `marcusrbrown/.github` (SHA `be01029`). No change detected — repo content identical to 2026-04-21 survey. Updated repo page `marcusrbrown--github.md` with new source entry and survey history row. No new topic/entity/comparison pages warranted.

Key findings:

- SHA unchanged (`be01029`): latest commit is `chore(deps): update marcusrbrown/renovate-config preset to v4.5.1 (#354)` from 2026-03-12
- Repository structure, workflows, settings, and community health files all identical to prior survey
- 3 open issues, 0 open PRs, 3 stars, 2 watchers
- **Still no Fro Bot agent workflow** — follow-up PR recommendation carried forward

Sources: https://github.com/marcusrbrown/.github (SHA be01029971bc8b50fbd2b660fadc7341da26e03c)

## [2026-04-22 21:56] ingest | repo:marcusrbrown/.github

Surveyed marcusrbrown/.github and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/.github

## [2026-04-22 22:30] ingest | marcusrbrown/containers

Incremental re-survey of `marcusrbrown/containers` (SHA `1b782ff8`, 2026-04-22). Updated repo page `marcusrbrown--containers.md`. Index unchanged (page already cataloged). No new topic/entity/comparison pages warranted — delta is digest rotations and a minor CI fix.

Delta from prior survey (SHA `fa17128f`, 2026-04-21):

- Multiple base image digest rotations via Renovate: Node.js Alpine (#588, #589, #590) and Debian bullseye-slim (#587)
- Cache cleanup workflow fix: gracefully handle missing cache keys (#585, 2026-04-19)
- Repository structure, Python automation, AI subsystem, template system, Fro Bot workflow all unchanged
- Fro Bot agent still at `v0.41.0` (SHA `fc1387ec...`)
- Renovate preset still `marcusrbrown/renovate-config#4.5.0`

Sources: https://github.com/marcusrbrown/containers (SHA 1b782ff8b0a94615492de36f7f9b1d57e4663113)

## [2026-04-22 22:00] ingest | repo:marcusrbrown/containers

Surveyed marcusrbrown/containers and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/containers

## [2026-04-23 00:00] ingest | marcusrbrown/copiloting

Incremental re-survey of `marcusrbrown/copiloting` (SHA `dcd661f`, 2026-04-22). Updated repo page `marcusrbrown--copiloting.md`. Index unchanged (page already cataloged). No new topic/entity/comparison pages warranted — delta is dependency patches.

Delta from prior survey (SHA `9043529`, 2026-04-21):

- `fro-bot/agent` bumped v0.41.3 → v0.41.4 (PR #776)
- `bfra-me/.github` reusable workflows updated v4.16.7 → v4.16.8 (PR #775)
- `uuid` security update to v14 (PR #777)
- `click` updated to v8.3.3 (PR #774)
- Repository structure, application code, CI workflows, and conventions all unchanged
- Fro Bot integration remains fully active (PR review, triage, daily maintenance, autoheal)

Sources: https://github.com/marcusrbrown/copiloting (SHA dcd661f3a403edc7ffe338a742680847aca38b19)

## [2026-04-23 00:50] ingest | repo:marcusrbrown/copiloting

Surveyed marcusrbrown/copiloting and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/copiloting

## [2026-04-23 12:00] ingest | marcusrbrown/esphome.life

Re-survey of `marcusrbrown/esphome.life` (SHA `e398c2e`, unchanged from 2026-04-21). Updated repo page `marcusrbrown--esphome-life.md` with survey history table. Created entity page `esphome.md` for the ESPHome framework. Updated topic page `home-assistant.md` to wikilink `[[esphome]]`. Updated `index.md` to catalog the new entity page.

No content changes detected in the repository — latest commit (`e398c2e`) is the Renovate dependency bump from 2026-03-12. All device configs, CI workflows, devcontainer settings, Probot settings, and Renovate configuration are identical to the prior survey.

Key findings:

- Repository unchanged since 2026-03-12 (SHA `e398c2e1e3ef8c68717df26fd67a99b5c91410d7`)
- All prior survey observations remain accurate: Olimex ESP32-PoE-ISO Bluetooth Proxies, package-based configs, partial CI coverage (1349f4 only), ESPHome 2025.12.7 pinned across CI and devcontainer
- Renovate preset still `marcusrbrown/renovate-config#4.5.1`, Probot settings extend `fro-bot/.github:common-settings.yaml`
- **Still no Fro Bot agent workflow** — follow-up PR recommendation carried forward
- Created `[[esphome]]` entity page to support cross-referencing from `[[marcusrbrown--esphome-life]]` and `[[home-assistant]]`

Sources: https://github.com/marcusrbrown/esphome.life (SHA e398c2e1e3ef8c68717df26fd67a99b5c91410d7)

## [2026-04-23 01:13] ingest | repo:marcusrbrown/esphome.life

Surveyed marcusrbrown/esphome.life and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/esphome.life

## [2026-04-23 12:00] ingest | marcusrbrown/extend-vscode

Incremental re-survey of `marcusrbrown/extend-vscode` (SHA `342872f8`, unchanged from 2026-04-21). Updated repo page `marcusrbrown--extend-vscode.md` with new source entry and delta log. No changes to topic or entity pages — `vscode-extensions.md` remains accurate. Index unchanged (page already cataloged).

Delta: no repository content changes detected since prior survey. Latest commit still `342872f8` (type-fest v5.6.0 bump, #480). Open issues: 9. **Still no Fro Bot agent workflow** — follow-up PR recommendation carried forward.

Sources: https://github.com/marcusrbrown/extend-vscode (SHA 342872f8de739c03a0263e188395be7ab70457b6)

## [2026-04-23 01:38] ingest | repo:marcusrbrown/extend-vscode

Surveyed marcusrbrown/extend-vscode and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/extend-vscode

## [2026-04-23 14:00] ingest | marcusrbrown/opencode-copilot-delegate

Initial survey of `marcusrbrown/opencode-copilot-delegate` (SHA `bea3f57`). Created repo page `marcusrbrown--opencode-copilot-delegate.md` and topic page `opencode-plugins.md`. Updated `index.md` to catalog both pages.

Key findings:

- Brand-new OpenCode plugin repo (created 2026-04-23), v0.1.0 scaffold — all source files are TODO stubs with implementation plan
- Plugin registers three tools: `copilot_delegate`, `copilot_output`, `copilot_cancel` — delegates tasks to GitHub Copilot CLI as background subprocesses with async `<system-reminder>` completion notifications
- TypeScript (strict, ESM), Bun runtime/build, Biome linting, Changesets for versioning — diverges from other Marcus repos (Biome vs ESLint+Prettier, Bun vs pnpm, `bun test` vs Vitest)
- Comprehensive implementation plan at `docs/plans/2026-04-21-copilot-delegate-plugin.md` covering 11 ordered tasks with QA scenarios, risk mitigation, and documented design decisions
- Peer dependencies on `@opencode-ai/plugin >=1.14.0` and `@opencode-ai/sdk >=1.14.0`
- Auth precedence: `COPILOT_GITHUB_TOKEN > GH_TOKEN > GITHUB_TOKEN > ~/.copilot/auth`
- Privacy posture: zero telemetry, token values never logged
- **No CI/Fro Bot/Renovate on main yet** — two open PRs pending: #2 (Fro Bot workflow), #3 (Renovate onboarding)
- Cross-references: [[marcusrbrown--dotfiles]] (copilot-cli skill update planned), [[opencode-plugins]] (first Marcus OpenCode plugin)

Sources: https://github.com/marcusrbrown/opencode-copilot-delegate (SHA bea3f576d7218900b9216a8a2c2947003660809b)

## [2026-04-23 06:26] ingest | repo:marcusrbrown/opencode-copilot-delegate

Surveyed marcusrbrown/opencode-copilot-delegate and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/opencode-copilot-delegate

## [2026-04-23 14:30] ingest | marcusrbrown/.github

Re-survey of `marcusrbrown/.github` (SHA `4e4fd28`). Updated repo page `marcusrbrown--github.md`, topic page `probot-settings.md`, and topic page `github-actions-ci.md`. Index unchanged (all pages already cataloged).

Delta from prior survey (SHA `be01029`, 2026-04-22):

- **Prettier upgraded:** 3.8.1 → 3.8.3 (both in CI workflow and renovate postUpgradeTasks)
- **Renovate config preset bumped:** `marcusrbrown/renovate-config#4.5.1` → `#4.5.8`
- **bfra-me/.github reusable workflows updated:** v4.4.0 → v4.16.8 (both renovate.yaml and update-repo-settings.yaml)
- **renovate.yaml restructured:** Added PR trigger (opened/reopened/synchronize/edited), issue edit trigger (non-bot), workflow_call/workflow_dispatch/workflow_run triggers, conditional logic for bot filtering; hourly schedule cron commented out
- **renovate.json5:** `prCreation` set to `'immediate'`
- **.prettierrc.yaml:** Added `.devcontainer/**/devcontainer*.json` to tab-width-4 override
- **Label count:** 48 labels (re-verified)
- **Open issues:** 2 (was 3)
- **Still no Fro Bot agent workflow** — follow-up PR recommendation carried forward

No contradictions with prior ingest. Repository structure unchanged (same 15 files, no new paths).

Sources: https://github.com/marcusrbrown/.github (SHA 4e4fd28e9cc19f22324cd3037bbd53a9e2c0cf14)

## [2026-04-23 07:16] ingest | repo:marcusrbrown/.github

Surveyed marcusrbrown/.github and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/.github

## [2026-04-23 15:30] ingest | marcusrbrown/extend-vscode

Re-survey of `marcusrbrown/extend-vscode` (SHA `342872f8`, unchanged from 2026-04-21). Updated repo page `marcusrbrown--extend-vscode.md` with new source entry and delta log. Bumped `updated` date on topic page `vscode-extensions.md`. Index unchanged (both pages already cataloged).

No merged changes since prior survey. Four open Renovate PRs pending: #466 (TypeScript v6), #467 (ESLint v10), #468 (eslint-plugin-node-dependencies v2), #469 (jsdom v29). Repository content, architecture, workflows, and Probot settings all identical to prior survey. **Still no Fro Bot agent workflow** — follow-up PR recommendation carried forward.

Sources: https://github.com/marcusrbrown/extend-vscode (SHA 342872f8de739c03a0263e188395be7ab70457b6)

## [2026-04-23 07:24] ingest | repo:marcusrbrown/extend-vscode

Surveyed marcusrbrown/extend-vscode and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/extend-vscode

## [2026-04-24 00:00] ingest | marcusrbrown/systematic

Initial survey of `marcusrbrown/systematic` (SHA `ef02119`). Created repo page `marcusrbrown--systematic.md`. Updated topic pages `opencode-plugins.md` and `github-actions-ci.md`. Updated `index.md` to catalog the new page.

Key findings:

- OpenCode plugin published as `@fro.bot/systematic` on npm, latest release v2.5.1 (2026-04-21)
- Adapted from CEP (Compound Engineering Plugin for Claude Code), now evolving independently
- 45 bundled skills (core CE workflows, dev tools, specialized, autonomous) and 50 bundled agents across 6 categories (design, docs, document-review, research, review, workflow)
- TypeScript (strict, ESM), Bun runtime, Biome linter — diverges from `@bfra.me/*` shared config ecosystem used by other Marcus repos
- Three plugin hooks: config (asset merging), tool (`systematic_skill`), system.transform (bootstrap injection)
- CLI for listing/converting assets, OCX registry for component-level distribution
- Starlight/Astro documentation site at fro.bot/systematic
- Semantic-release publishing with provenance; skill/agent content changes trigger patch releases
- 9 GitHub Actions workflows, all SHA-pinned
- **Fro Bot workflow present and active** (`fro-bot/agent@v0.41.4`): PR review with TypeScript/Bun/Biome-specific prompt (zero-class convention, plugin API security), weekly maintenance (Mon 09:00 UTC), daily autohealing (03:30 UTC, 4 categories)
- Renovate extends `marcusrbrown/renovate-config` + `sanity-io/renovate-config:semantic-commit-type`
- Probot settings extend `fro-bot/.github:common-settings.yaml`
- Copilot setup steps workflow present
- CodeQL + OpenSSF Scorecard workflows
- Cross-references established: `opencode-copilot-delegate` (sibling plugin), `dotfiles` (consumes systematic), `copiloting` (historical CEP experimentation)
- Added systematic CI patterns to `github-actions-ci.md` (Bun build + Node verify, Biome, semantic-release)
- Added plugin architecture patterns to `opencode-plugins.md` (config merging, system prompt injection, skill tool, OCX registry)

Sources: https://github.com/marcusrbrown/systematic (SHA ef02119abd801487dc0e53a43ac2d6b6433873ab)

## [2026-04-24 07:19] ingest | repo:marcusrbrown/systematic

Surveyed marcusrbrown/systematic and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/systematic

## [2026-04-24 12:00] ingest | marcusrbrown/.github

Re-survey of `marcusrbrown/.github` (SHA `4e4fd28`, unchanged from 2026-04-23). Updated repo page `marcusrbrown--github.md` with new source entry and survey history row. No new topic/entity/comparison pages warranted — all existing pages remain accurate.

Key findings:

- SHA unchanged (`4e4fd28`): latest commit is `ci(renovate): expand PR trigger (#360)` from 2026-04-23
- All 15 files, 3 workflows, settings, and community health files identical to prior survey
- 2 open issues (#37 — move to another settings action, #214 — Dependency Dashboard), 0 open PRs
- 3 stars, 2 watchers
- Probot settings, Renovate config, Prettier config, branch protection all unchanged
- **Still no Fro Bot agent workflow** — follow-up PR recommendation carried forward

Sources: https://github.com/marcusrbrown/.github (SHA 4e4fd28e9cc19f22324cd3037bbd53a9e2c0cf14)

## [2026-04-24 07:23] ingest | repo:marcusrbrown/.github

Surveyed marcusrbrown/.github and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/.github

## [2026-04-24 12:00] ingest | marcusrbrown/extend-vscode

Re-survey of `marcusrbrown/extend-vscode` (SHA `342872f8`, unchanged from 2026-04-21). Updated repo page `marcusrbrown--extend-vscode.md` with new source entry and delta log. Bumped `updated` date on topic page `vscode-extensions.md`. Index unchanged (both pages already cataloged).

No repository content changes detected since prior survey. HEAD still at `342872f8` (type-fest v5.6.0 bump, #480). Last push 2026-04-20. Same 4 open Renovate PRs (#466–#469) pending merge. Open issues: 5 (#142, #162, #317–#319). 1 star, 1 watcher. Six workflows present; **still no Fro Bot agent workflow** — follow-up PR recommendation carried forward.

Sources: https://github.com/marcusrbrown/extend-vscode (SHA 342872f8de739c03a0263e188395be7ab70457b6)

## [2026-04-24 07:28] ingest | repo:marcusrbrown/extend-vscode

Surveyed marcusrbrown/extend-vscode and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/extend-vscode

## [2026-04-24 18:00] ingest | marcusrbrown/infra

Incremental re-survey of `marcusrbrown/infra` (SHA `9306b9b`, 2026-04-24). Updated repo page `marcusrbrown--infra.md` and topic page `github-actions-ci.md`. Index unchanged (both pages already cataloged).

Delta from prior survey (SHA `20de047`, 2026-04-18):

- **Deploy pipeline split** (#165, 2026-04-20): Monolithic `deploy.yaml` split into dedicated `deploy-keeweb.yaml` and `deploy-cliproxy.yaml` workflows, each with independent path filtering, environment gating, and secret validation. `deploy.yaml` retained as thin `workflow_call` orchestrator (dispatch-only). Total workflows: 9 → 11.
- **Convention enforcement** (#161, #167, 2026-04-21): New `packages/cli/src/conventions.test.ts` mechanically gates root AGENTS.md rules pre-merge via Bun tests. `(enforced)` marker drift detection ensures test assertions and AGENTS.md markers stay in sync. Per-app invariants also verified.
- **Fro Bot agent bumped:** v0.40.2 → v0.41.4 (SHA `28bcadbf`). Autohealing expanded to include CLIProxy health monitoring (#155): reachability, environment secrets, host keys, indirect OAuth token health inference.
- **CLI version:** 0.4.3 → 0.4.5. Rate limit retry fix in cliproxy setup (#176). Workflow name references updated for split deploy pipeline (#166).
- **CLIProxyAPI Docker image:** v6.9.30 → v6.9.35 (multiple digest rotations via Renovate). Caddy updated to 2.11.2-alpine.
- **Renovate config:** Added rule to disable `bfra-me/.github` digest updates (#157).
- **Dependencies:** `actions/setup-node` → v6.4.0, `bfra-me/.github` reusable workflows updated, `lint-staged` → 16.1.2, `eslint-config-prettier` → 10.1.8.
- **Open issues:** 4 (2 autohealing reports, 1 rate limit investigation #144, 1 Dependency Dashboard). 0 open PRs.
- **No contradictions** with prior survey — all prior findings confirmed and extended.

Sources: https://github.com/marcusrbrown/infra (SHA 9306b9bef8e6d3c6f821ee0c4df99e24acb750ac)

## [2026-04-24 07:37] ingest | repo:marcusrbrown/infra

Surveyed marcusrbrown/infra and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/infra

## [2026-04-25 00:00] ingest | marcusrbrown/tokentoilet

Re-survey of `marcusrbrown/tokentoilet` (SHA `97e96c1`, unchanged from 2026-04-24). Updated repo page `marcusrbrown--tokentoilet.md` with new source entry and survey history row. Bumped `updated` date on topic page `web3-defi.md`. Index unchanged (both pages already cataloged).

Delta from prior survey (SHA `97e96c1`, 2026-04-24):

- SHA unchanged (`97e96c1`): latest commit is `chore(deps): update fro-bot/agent to v0.41.4 (#934)` from 2026-04-22
- Recent commits since last survey are exclusively Renovate dependency bumps: `bfra-me/.github` v4.16.8 (#933), `pnpm/action-setup` v6.0.3 (#931), `actions/setup-node` v6.4.0 (#927), TypeScript v6.0.3 (#926) — all already captured in prior survey
- Open issues: 25 → 26
- Open PRs: 5 (all Renovate) — same major-version PRs pending: wagmi v3 (#837), lucide-react v1 (#835), `@eslint-react/eslint-plugin` v4 (#909), `@bfra.me/eslint-config` ^0.51.0 (#897). New: lockfile maintenance (#929)
- Repository structure, application code, CI workflows, Fro Bot integration, Vercel deployment, and conventions all identical to prior survey
- **Fro Bot workflow present** — `fro-bot/agent@v0.41.4`, no change
- No contradictions with prior ingest

Sources: https://github.com/marcusrbrown/tokentoilet (SHA 97e96c1425a9232e5b783c680cade8505e1c8de1)

## [2026-04-25 06:50] ingest | repo:marcusrbrown/tokentoilet

Surveyed marcusrbrown/tokentoilet and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/tokentoilet

## [2026-04-25 12:00] ingest | marcusrbrown/.github

Re-survey of `marcusrbrown/.github` (SHA `4e4fd28`, unchanged from 2026-04-24). Updated repo page `marcusrbrown--github.md` with new source entry and survey history row. No new topic/entity/comparison pages warranted — all existing pages remain accurate.

Key findings:

- SHA unchanged (`4e4fd28`): latest commit is `ci(renovate): expand PR trigger (#360)` from 2026-04-23
- All 15 files, 3 workflows, settings, and community health files identical to prior survey
- 2 open issues (#37 — move to another settings action, #214 — Dependency Dashboard), 0 open PRs
- 3 stars, 2 watchers
- Probot settings, Renovate config, Prettier config, branch protection all unchanged
- **Still no Fro Bot agent workflow** — follow-up PR recommendation carried forward

Sources: https://github.com/marcusrbrown/.github (SHA 4e4fd28e9cc19f22324cd3037bbd53a9e2c0cf14)

## [2026-04-25 06:54] ingest | repo:marcusrbrown/.github

Surveyed marcusrbrown/.github and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/.github

## [2026-04-25 06:57] ingest | marcusrbrown/extend-vscode

Re-survey of `marcusrbrown/extend-vscode` (SHA `342872f8`, unchanged from 2026-04-20). Updated repo page `marcusrbrown--extend-vscode.md` with new source entry and delta log. Bumped `updated` date on topic page `vscode-extensions.md`. Index unchanged (both pages already cataloged).

No repository changes detected — HEAD unchanged at `342872f8` for 5 days. Same 4 open Renovate PRs (#466–#469) pending merge. Open issues: 5 (#142, #162, #317–#319). Full dependency snapshot confirmed. **Still no Fro Bot agent workflow** — follow-up PR recommendation carried forward.

Sources: https://github.com/marcusrbrown/extend-vscode (SHA 342872f8de739c03a0263e188395be7ab70457b6)

## [2026-04-25 06:59] ingest | repo:marcusrbrown/extend-vscode

Surveyed marcusrbrown/extend-vscode and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/extend-vscode

## [2026-04-25 12:00] ingest | marcusrbrown/infra

Re-survey of `marcusrbrown/infra` (SHA `9306b9b`, unchanged from 2026-04-24). Updated repo page `marcusrbrown--infra.md` with new source entry and survey history row. No new topic/entity/comparison pages warranted — all existing pages remain accurate.

Delta from prior survey (SHA `9306b9b`, 2026-04-24):

- SHA unchanged (`9306b9b`): latest commit is `chore(🦋📦): version packages (#170)` from 2026-04-24
- Open issues: 4 → 5 (new autohealing report #178 from 2026-04-25, clean report: no errored PRs)
- Open PRs: 0 (unchanged)
- All 11 workflows, Fro Bot v0.41.4, CLI v0.4.5, deploy pipeline, conventions tests, infrastructure components all identical to prior survey
- **Fro Bot workflow present** — no change
- No contradictions with prior ingest

Sources: https://github.com/marcusrbrown/infra (SHA 9306b9bef8e6d3c6f821ee0c4df99e24acb750ac)

## [2026-04-25 07:03] ingest | repo:marcusrbrown/infra

Surveyed marcusrbrown/infra and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/infra

## [2026-04-25 12:00] ingest | marcusrbrown/marcusrbrown.github.io

Initial survey of `marcusrbrown/marcusrbrown.github.io` (SHA `ec4b785`). Created repo page `marcusrbrown--marcusrbrown-github-io.md`. Updated topic pages `github-pages.md` and `github-actions-ci.md`. Updated `index.md` to catalog the new page.

Key findings:

- Personal brand site deployed to GitHub Pages at marcusrbrown.com (custom domain via CNAME in `public/`)
- React 19 + TypeScript 6.0 (strict) + Vite 7 + pnpm 10.33.0 + Node 22+, pure ESM
- Single-page portfolio with anchor-linked sections: About, Experience, Skills, Contact — no routing
- PascalCase hook convention (`UseScrollReveal.ts`), consistent with [[marcusrbrown--mrbro-dev]]
- Comprehensive CI pipeline: 6 parallel quality gate jobs (lint, build, test, type-check, dependency audit)
- **Fro Bot workflow present** (`fro-bot/agent@v0.41.4`): PR review with structured verdict, daily maintenance at 15:30 UTC, @fro-bot mention support
- **No Fro Bot autoheal workflow** — present in sibling repos (mrbro.dev, vbs, containers, etc.)
- **No Probot `settings.yml`** — branch protection not managed via Probot (unusual for Marcus repos)
- Renovate extends `marcusrbrown/renovate-config#4.5.8`, reusable workflow via `bfra-me/.github` v4.16.8
- Copilot setup steps workflow present; AGENTS.md and copilot-instructions.md comprehensive
- Accessibility testing via vitest-axe + axe-core
- Related to [[marcusrbrown--mrbro-dev]] (both React+Vite GitHub Pages sites, different scope)
- Recent activity is exclusively Renovate dependency bumps

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io (SHA ec4b7854bee556aadd301950392268f70817d800)

## [2026-04-25 07:08] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-04-26 12:00] ingest | marcusrbrown/.github

Re-survey of `marcusrbrown/.github` (SHA `99906ef`, up from `4e4fd28`). Updated repo page `marcusrbrown--github.md`. No new topic/entity/comparison pages warranted.

Delta from prior survey (SHA `4e4fd28`, 2026-04-25):

- **Renovate schedule re-enabled:** Two commits (#361, #362) re-enabled the cron schedule trigger and set it to `15 */4 * * *` (every 4 hours at :15). Previously the schedule was commented out in favor of pure event-driven execution.
- Only file changed: `.github/workflows/renovate.yaml` (+2 / -2 lines)
- 2 open issues (#37, #214), 0 open PRs (unchanged)
- 3 stars, 2 watchers (unchanged)
- **Still no Fro Bot agent workflow** — follow-up PR recommendation carried forward

Sources: https://github.com/marcusrbrown/.github (SHA 99906ef)

## [2026-04-26 12:00] ingest | repo:marcusrbrown/.github

Surveyed marcusrbrown/.github and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/.github

## [2026-04-26 07:11] ingest | repo:marcusrbrown/.github

Surveyed marcusrbrown/.github and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/.github

## [2026-04-26 07:14] ingest | marcusrbrown/extend-vscode

Incremental re-survey of `marcusrbrown/extend-vscode` (SHA `b457a34f`, up from `342872f8`). Updated repo page `marcusrbrown--extend-vscode.md` with new source entry and delta log. Bumped `updated` date on topic page `vscode-extensions.md`. Index unchanged (both pages already cataloged).

Delta from prior survey (SHA `342872f8`, 2026-04-25):

- One Renovate dependency bump merged, breaking a 5-day dormant streak: `typescript-eslint` → v8.59.0 (#481, 2026-04-25)
- All other dependencies, repository structure, architecture, workflows, publishing pipeline, and Probot settings unchanged
- Same 4 open Renovate PRs (#466–#469) pending merge
- Open issues: 5 (#142, #162, #317–#319)
- **Still no Fro Bot agent workflow** — follow-up PR recommendation carried forward

Sources: https://github.com/marcusrbrown/extend-vscode (SHA b457a34f032149b03dddaca99eacca14eac91367)

## [2026-04-26 07:16] ingest | repo:marcusrbrown/extend-vscode

Surveyed marcusrbrown/extend-vscode and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/extend-vscode

## [2026-04-26 12:00] ingest | marcusrbrown/infra

Incremental re-survey of `marcusrbrown/infra` (SHA `cd3bb16`, up from `9306b9b`). Updated repo page `marcusrbrown--infra.md` and topic page `github-actions-ci.md`. Index unchanged (both pages already cataloged).

Delta from prior survey (SHA `9306b9b`, 2026-04-25):

- **Fro Bot agent bumped:** v0.41.4 → v0.42.1 (SHA `6c45d8ce66b0b69f1b80b23f283ed455deb59517`, #183)
- **New autohealing category 8: Upstream Modernization Watch** (#182, 2026-04-25) — Sunday-only scan of pinned upstreams (CLIProxyAPI, Caddy, fro-bot/agent, bfra-me/.github) for config/feature adoption opportunities. Claude-only filter for CLIProxyAPI. Action policy: low-risk mechanical changes get draft PR, workflow/config changes documented in tracking issue only. Renovate still owns version bumps.
- **CLIProxy container healthcheck switched to `/healthz`** (#181, 2026-04-25) — Docker healthcheck now uses `wget --spider http://localhost:8317/healthz` with 30s interval, 5s timeout, 3 retries, 10s start period
- **CLI version:** 0.4.5 → 0.4.6 (Changesets release #180)
- **CLIProxyAPI Docker tag:** v6.9.35 → v6.9.38 (#179, Renovate digest rotation)
- **Open issues:** 5 → 4 (autohealing report #184 added, prior reports closed)
- **Open PRs:** 0 (unchanged)
- Repository structure, apps, deploy pipeline, conventions, branch protection all unchanged
- No contradictions with prior ingest

Sources: https://github.com/marcusrbrown/infra (SHA cd3bb1631e67563c58df099feda5c53ea2e78d18)

## [2026-04-26 12:00] ingest | repo:marcusrbrown/infra

Surveyed marcusrbrown/infra and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/infra

## [2026-04-26 07:21] ingest | repo:marcusrbrown/infra

Surveyed marcusrbrown/infra and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/infra

## [2026-04-26 12:00] ingest | marcusrbrown/mrbro.dev

Incremental re-survey of `marcusrbrown/mrbro.dev` (SHA `d8c0e43`, up from `51f5cab`). Updated repo page `marcusrbrown--mrbro-dev.md`. No new topic/entity/comparison pages warranted — existing `github-pages.md` and `github-actions-ci.md` remain accurate. Index unchanged (page already cataloged).

Delta from prior survey (SHA `51f5cab`, 2026-04-18):

- **Fro Bot agent bumped:** v0.38.0 → v0.41.3 (SHA `36c9850c2ac6e6d4d532662fca2ca89bd2bc559d`), across both `fro-bot.yaml` and `fro-bot-autoheal.yaml`
- **`opencode-config` secret added** to both fro-bot workflows (#135, 2026-04-19)
- **Renovate config preset bumped:** `marcusrbrown/renovate-config#4.5.7` → `#4.5.8`
- **bfra-me/.github reusable workflows:** updated to v4.16.7 (SHA `a518e036563790803ccbd2d90d6a1eb2e08d2fa1`)
- **Security remediations via pnpm overrides:** `basic-ftp` 5.3.0 (#136), `lodash`/`lodash-es` >=4.18.0 (#109), `brace-expansion` >=5.0.5, `path-to-regexp` >=0.1.13, `picomatch` >=4.0.4. Vite upgraded to v7.3.2 for security fix (#121)
- **actions/setup-node** updated to v6.4.0 (#137)
- **No `.github/settings.yml`** — Probot Settings not configured, unusual for Marcus repos. Branch protection managed via scripts instead
- **Open issues:** 39 (majority are Daily Autohealing Reports — multiple separate daily issues open rather than rolling single issue, possible autoheal behavioral drift)
- **Open PRs:** 4 (#85/#87 stale security fixes from fro-bot/Copilot, #142 non-major deps from Renovate, #145 fro-bot hook rename)
- **TypeScript** still at ^5.6.3 (sibling repos have moved to v6)
- **package.json `repository.url`** incorrectly points to `marcusrbrown.github.io.git` — copy artifact from sibling repo
- Added `marcusrbrown--marcusrbrown-github-io` as related repo in frontmatter (sibling React+Vite GitHub Pages site)
- No contradictions with prior survey — all findings confirmed and extended
- Recent commits are exclusively Renovate dependency bumps and security fixes; no structural changes

Sources: https://github.com/marcusrbrown/mrbro.dev (SHA d8c0e43a471aa41b030890122d75450b5626b981)

## [2026-04-26 12:00] ingest | repo:marcusrbrown/mrbro.dev

Surveyed marcusrbrown/mrbro.dev and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/mrbro.dev

## [2026-04-26 07:26] ingest | repo:marcusrbrown/mrbro.dev

Surveyed marcusrbrown/mrbro.dev and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/mrbro.dev

## [2026-04-27 12:00] ingest | marcusrbrown/.github

Incremental re-survey of `marcusrbrown/.github` (SHA `3fb30a4`, up from `99906ef`). Updated repo page `marcusrbrown--github.md` and topic page `probot-settings.md`. Index unchanged (all pages already cataloged).

Delta from prior survey (SHA `99906ef`, 2026-04-26):

- **bfra-me/.github reusable workflows bumped:** v4.16.8 → v4.16.9 (SHA `4b85695b1ef6f57b52e29c92c027efeec65de2be`) in both `renovate.yaml` and `update-repo-settings.yaml` (PR #363, 2026-04-27)
- Only files changed: `.github/workflows/renovate.yaml` and `.github/workflows/update-repo-settings.yaml`
- 2 open issues (#37 — move to another settings action, #214 — Dependency Dashboard), 0 open PRs (unchanged)
- 3 stars, 2 watchers (unchanged)
- Repository structure, CI pipeline, Prettier config, Renovate config, settings, and community health files all unchanged
- **Still no Fro Bot agent workflow** — follow-up PR recommendation carried forward

Sources: https://github.com/marcusrbrown/.github (SHA 3fb30a4)

## [2026-04-27 07:47] ingest | repo:marcusrbrown/.github

Surveyed marcusrbrown/.github and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/.github

## [2026-04-27 12:00] ingest | marcusrbrown/extend-vscode

Re-survey of `marcusrbrown/extend-vscode` (SHA `b457a34f`, unchanged from 2026-04-26). Updated repo page `marcusrbrown--extend-vscode.md` with new source entry and delta log. Bumped `updated` date on topic page `vscode-extensions.md`. Index unchanged (both pages already cataloged).

No repository content changes detected since prior survey. HEAD still at `b457a34f` (`typescript-eslint` v8.59.0 bump, #481). Last push: 2026-04-25T15:12:46Z. Same 4 open Renovate PRs (#466–#469) pending merge. Open issues: 5 (#142, #162, #317–#319). Repo metadata: 1 star, 1 watcher, not archived.

Full dependency snapshot captured with expanded coverage (added `eslint-config-prettier`, `@vitest/ui`, `@vitest/coverage-v8`, `tsx`, `semantic-release-vsce`, `jiti`, `ovsx`, `type-fest`). All prior findings confirmed — no contradictions.

**Still no Fro Bot agent workflow** — follow-up PR recommendation carried forward.

Sources: https://github.com/marcusrbrown/extend-vscode (SHA b457a34f032149b03dddaca99eacca14eac91367)

## [2026-04-27 07:52] ingest | repo:marcusrbrown/extend-vscode

Surveyed marcusrbrown/extend-vscode and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/extend-vscode

## [2026-04-27 12:00] ingest | marcusrbrown/infra

Incremental re-survey of `marcusrbrown/infra` (SHA `938fa7c`, up from `cd3bb16`). Updated repo page `marcusrbrown--infra.md`. Index unchanged (page already cataloged). No new topic/entity/comparison pages warranted — delta is dependency bumps only.

Delta from prior survey (SHA `cd3bb16`, 2026-04-26):

- **Fro Bot agent bumped:** v0.42.1 → v0.42.2 (SHA `94d8a156570d68d2461ab496b589e63bdcd6ba84`, #185)
- **CLIProxyAPI Docker tag:** v6.9.38 → v6.9.39 (#186, Renovate digest rotation)
- **bfra-me/.github reusable workflows:** v4.16.8 → v4.16.9 (SHA `4b85695b1ef6f57b52e29c92c027efeec65de2be`, #188) — affects `renovate.yaml` and `update-repo-settings.yaml`
- **Open issues:** 4 → 5 (new autohealing report #189 from 2026-04-27)
- **Open PRs:** 0 → 1 (#187 — Changesets version packages, by mrbro-bot)
- CLI version unchanged at v0.4.6; Caddy unchanged at 2.11.2-alpine
- Repository structure, apps, deploy pipeline, conventions, branch protection all unchanged
- No contradictions with prior ingest

Sources: https://github.com/marcusrbrown/infra (SHA 938fa7c5fb1d10e844a214048e7928afe3095b79)

## [2026-04-27 07:57] ingest | repo:marcusrbrown/infra

Surveyed marcusrbrown/infra and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/infra

## [2026-04-27 12:00] ingest | marcusrbrown/opencode-copilot-delegate

Incremental re-survey of `marcusrbrown/opencode-copilot-delegate` (SHA `02cac9c`, up from `bea3f57`). Updated repo page `marcusrbrown--opencode-copilot-delegate.md` and topic page `opencode-plugins.md`. Index unchanged (both pages already cataloged).

Delta from prior survey (SHA `bea3f57`, 2026-04-23):

- **Implementation complete:** All `src/` files are now working code, not TODO stubs. The 11-task implementation plan has been executed.
- **CI active on main:** `ci.yaml` runs lint (Biome), typecheck, build, and unit tests. Required status check for branch protection.
- **Fro Bot merged and active:** `fro-bot.yaml` with `fro-bot/agent@v0.42.2` (SHA `94d8a156570d68d2461ab496b589e63bdcd6ba84`). PR review (structured verdict) + daily autohealing (16:00 UTC, 4-category sweep, perpetual single-issue strategy). Required status check.
- **Renovate active:** Extends `marcusrbrown/renovate-config#4.5.8`, post-upgrade runs bun install + fix + build.
- **Release pipeline:** Changesets via `changesets/action@v1.7.0`, GitHub App token auth, npm provenance.
- **Update Repo Settings workflow added:** Probot settings sync extending `fro-bot/.github:common-settings.yaml`
- **Copilot Setup Steps workflow added**
- **Biome upgraded:** 1.9.4 → 2.4.13 (major version bump)
- **TypeScript:** Now at ^6.0.3 (was unspecified version in scaffold)
- **Runtime dependency added:** `fkill` 10.0.3 for cross-platform process tree kill
- **Mise tooling added:** Bun 1.3.13, opencode-ai 1.14.27, @github/copilot 1.0.36
- **Branch protection configured:** Required checks (Fro Bot, CI, Renovate), enforce admins, linear history
- **3 open issues:** #38 (integration tests not in CI), #26 (Daily Autohealing Report), #25 (Dependency Dashboard)
- **0 open PRs** (all onboarding PRs merged)
- **`docs/solutions/` directory added** for documented solutions with YAML frontmatter
- Added `fkill` process tree management pattern to `opencode-plugins.md` topic page

Sources: https://github.com/marcusrbrown/opencode-copilot-delegate (SHA 02cac9c024744a290c9257d5c740d2a83e2c8e42)

## [2026-04-27 08:04] ingest | repo:marcusrbrown/opencode-copilot-delegate

Surveyed marcusrbrown/opencode-copilot-delegate and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/opencode-copilot-delegate

## [2026-04-28 00:00] ingest | marcusrbrown/renovate-config

Initial survey of `marcusrbrown/renovate-config` (SHA `bf13a82`). Created repo page `marcusrbrown--renovate-config.md`. Updated topic page `github-actions-ci.md` (added to repos list, Renovate config section, and Fro Bot agent table). Updated `index.md` to catalog the new page. No new topic/entity/comparison pages created — existing pages cover all cross-cutting concerns.

Key findings:

- Canonical dependency-update policy repo consumed by every `marcusrbrown/*` and `fro-bot/*` repository (16 known downstream consumers documented)
- Three preset files: `default.json` (primary, extends `bfra-me/renovate-config#5.2.1`), `onboarding.json` (new repo bootstrap), `archived-repository.json` (archived repo minimal policy)
- Self-referential Renovate config in `.github/renovate.json5` — uses `local>marcusrbrown/renovate-config` with custom regex manager tracking `bfra-me/renovate-config` preset pin
- `default.json` key policies: no rate limiting, semver range preservation, npm unpublish safety, GitHub Action digest pinning, immediate PR creation for own-org packages with zero minimum release age
- semantic-release pipeline with bare semver tags and major version branch updates (`v4`, `v5`, etc.) enabling downstream `#v4` floating pins
- Latest release: `4.5.8` (2026-04-17), Node.js 24.15.0, pnpm 10.33.2
- ESLint via `@bfra.me/eslint-config` (single re-export, no local overrides), Prettier via `@bfra.me/prettier-config/120-proof`
- **Fro Bot workflow present and active** (`fro-bot/agent@v0.42.2`): Renovate-domain-specific PR review (schema compliance, backward compat, downstream PR storm risk), daily maintenance at 15:30 UTC
- **Fro Bot Autoheal present** (daily 03:30 UTC): 5-category sweep — errored PRs, security, config validation & preset quality, developer experience, bfra-me ecosystem health
- Probot settings extend `fro-bot/.github:common-settings.yaml`, branch protection requires Analyze, CodeQL, Fro Bot, Lint, Release, Renovate checks
- Comprehensive AGENTS.md with Renovate preset authoring patterns and testing strategies
- 7 workflows total: main.yaml (lint + release), fro-bot.yaml, fro-bot-autoheal.yaml, renovate.yaml (reusable from bfra-me), codeql-analysis.yaml, scorecard.yaml, update-repo-settings.yaml
- Consumer version pins vary: most on `#4.5.8`, `copiloting` on floating `#v4`, `containers`/`extend-vscode` on older `#4.5.0`
- 46 open issues, 0 stars — issue count likely reflects dependency dashboard + autohealing reports

Sources: https://github.com/marcusrbrown/renovate-config (SHA bf13a82fca143cd0cdcc9c5f12ef56c2b5196c20)

## [2026-04-28 00:00] ingest | repo:marcusrbrown/renovate-config

Surveyed marcusrbrown/renovate-config and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/renovate-config

## [2026-04-28 07:48] ingest | repo:marcusrbrown/renovate-config

Surveyed marcusrbrown/renovate-config and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/renovate-config

## [2026-04-30 21:00] ingest | marcusrbrown/sparkle

Re-survey of `marcusrbrown/sparkle` (SHA `712ab1b`, up from `770356b`). Updated repo page `marcusrbrown--sparkle.md`. Updated topic page `github-actions-ci.md` to include sparkle in repos list, Renovate config section, and Fro Bot agent table. Added sparkle to `index.md` (was missing from catalog despite existing page). No new topic/entity/comparison pages created.

Delta from prior survey (SHA `770356b`, 2026-04-28):

- **Renovate config preset bumped:** `marcusrbrown/renovate-config#4.5.8` → `#4.5.9` (#1614, 2026-04-30)
- **bfra-me/.github reusable workflows bumped:** v4.16.9 → v4.16.11 (#1612, #1613, 2026-04-30) — affects `renovate.yaml` and `update-repo-settings.yaml`
- **Lockfile maintenance:** #1611 (2026-04-27)
- Repository structure, architecture, workspace packages, CI pipeline, documentation pipeline, Probot settings, conventions all unchanged
- **Still no Fro Bot agent workflow** — follow-up PR recommended
- Open issues: 5 (#57 Uplift sparkle, #212 Dependency Dashboard, #876 Astro Phase 6, #1507 Storybook test-runner, #1604 Astro v6 security update)
- Recent commits are exclusively Renovate dependency bumps — no structural changes since prior survey

Sources: https://github.com/marcusrbrown/sparkle (SHA 712ab1bc2fdcd59ec9b8a2d71ad6d9ca88a023c5)

## [2026-05-01 03:55] ingest | repo:marcusrbrown/sparkle

Surveyed marcusrbrown/sparkle and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/sparkle

## [2026-05-01 12:00] ingest | marcusrbrown/sparkle

Re-survey of `marcusrbrown/sparkle` (SHA `712ab1b`, unchanged from 2026-04-30). Updated repo page `marcusrbrown--sparkle.md` with new source entry, survey history row, and open PRs/issues section. Index unchanged (page already cataloged). No new topic/entity/comparison pages warranted.

Delta from prior survey (SHA `712ab1b`, 2026-04-30):

- SHA unchanged (`712ab1b`): latest commit is `chore(deps): update marcusrbrown/renovate-config preset to v4.5.9 (#1614)` from 2026-04-30
- Open PRs: 2 — #1604 (Astro v6 security update, Renovate) and #1507 (Storybook test-runner bump, Renovate)
- Open issues: 5 — #57 (Uplift sparkle), #212 (Dependency Dashboard), #876 (Astro Phase 6), plus 2 Renovate PRs reflected as issues
- All prior survey observations confirmed: workspace layout, build graph, tech stack, CI pipeline, documentation pipeline, Probot settings, developer tooling, conventions
- Renovate preset at `#4.5.9`, `bfra-me/.github` at v4.16.11, pnpm 10.33.2, Node 24.15.0, TypeScript 5.9.3
- **Still no Fro Bot agent workflow** — follow-up PR recommendation carried forward
- No contradictions with prior ingest

Sources: https://github.com/marcusrbrown/sparkle (SHA 712ab1bc2fdcd59ec9b8a2d71ad6d9ca88a023c5)

## [2026-05-01 07:43] ingest | repo:marcusrbrown/sparkle

Surveyed marcusrbrown/sparkle and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/sparkle

## [2026-05-06 12:00] ingest | marcusrbrown/tokentoilet

Incremental re-survey of `marcusrbrown/tokentoilet` (SHA `0aa1d9a`, up from `97e96c1`). Updated repo page `marcusrbrown--tokentoilet.md` and topic page `web3-defi.md`. Index unchanged (both pages already cataloged).

Delta from prior survey (SHA `97e96c1`, 2026-04-25):

- **Fro Bot agent bumped:** v0.41.4 → v0.42.6 (SHA `80b2c18bb1c70df96b3f150c7827c13ca0e35655`) — four intermediate releases (v0.42.1, v0.42.2, v0.42.5, v0.42.6)
- **pnpm bumped:** 10.33.0 → 10.33.2 (#937, #943)
- **Tailwind CSS bumped:** 4.2.2 → 4.2.4 (#938)
- **postcss bumped:** 8.5.10 → 8.5.12 (#951, #952)
- **pnpm/action-setup updated:** v6.0.3 → v6.0.5 (#966)
- **Open issues:** 26 → 30 (net gain from autohealing reports)
- **Open PRs:** 6 (wagmi v3 #837, lucide-react v1 #835, eslint-config #897, lockfile maintenance #929, Copilot security fix #941, postcss #974). `@eslint-react/eslint-plugin` v4 (#909) no longer in open PRs
- **Copilot coding agent active:** PR #941 authored by GitHub Copilot (security overrides for postcss/axios + setState-in-effect lint fix). Three Copilot branches observed: `copilot/fix-lint-issues`, `copilot/address-review-concerns`, `copilot/resolve-daily-autohealing-report-2026-04-26`
- All commits since prior survey are exclusively Renovate dependency bumps — no structural changes, no application code changes
- Repository structure, MVP disposal flow, CI pipeline, Vercel deployment, conventions all unchanged
- No contradictions with prior ingest

Sources: https://github.com/marcusrbrown/tokentoilet (SHA 0aa1d9a02f1a8ba5cbd95818fb6157318cf9f20b)

## [2026-05-06 07:52] ingest | repo:marcusrbrown/tokentoilet

Surveyed marcusrbrown/tokentoilet and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/tokentoilet

## [2026-05-07 06:00] ingest | marcusrbrown/vbs

Incremental re-survey of `marcusrbrown/vbs` (SHA `b3c415b`, up from `dd10e05`). Updated repo page `marcusrbrown--vbs.md`. Index unchanged (page already cataloged). No new topic/entity/comparison pages warranted — delta is exclusively Renovate dependency bumps.

Delta from prior survey (SHA `dd10e05`, 2026-04-25):

- **`fro-bot/agent` bumped:** v0.41.4 → v0.42.8 (through v0.42.1, v0.42.4, v0.42.5, v0.42.6, v0.42.7; SHA `fee26493b0f82a9a00241fe24fb0aede8174d1d2`)
- **Renovate config preset bumped:** `marcusrbrown/renovate-config#4.5.8` → `#4.5.9` (PR #537)
- **`bfra-me/.github` reusable workflows:** v4.16.8 → v4.16.12 (PRs #528, #536, #543)
- **pnpm bumped:** 10.33.0 → 10.33.2
- **Non-major dependency batches:** eslint, vitest, prettier, lint-staged, codecov-action, and others via PRs #527, #533, #549
- **Open PRs:** 7 (6 stacking Star Trek data updates #454–#546, 1 Copilot feature PR #458)
- **Open issues:** 30 (net growth from ~23, majority autohealing reports)
- **Accumulating data-update PRs:** 6 unmerged weekly data PRs (data-29 through data-34) — possible review bottleneck
- All 15 commits since prior survey are Renovate-authored; no structural or application code changes
- Repository structure, architecture, CI pipeline, conventions, Fro Bot integration all unchanged
- No contradictions with prior ingest

Sources: https://github.com/marcusrbrown/vbs (SHA b3c415bc4e0e25dd4e5ca8ccdc5ae7aaac9cbdec)

## [2026-05-07 04:05] ingest | repo:marcusrbrown/vbs

Surveyed marcusrbrown/vbs and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/vbs

## [2026-05-08 12:00] ingest | fro-bot/agent

Re-survey of `fro-bot/agent` (SHA `ef6b952`, unchanged from 2026-05-07). Updated repo page `fro-bot--agent.md` with additive detail. Updated `index.md` entry description. No new topic/entity/comparison pages warranted.

Delta from prior survey (SHA `ef6b952`, 2026-05-07):

- SHA unchanged (`ef6b952`): latest commit is `fix(deps): update dependency @aws-sdk/client-s3 to v3.1040.0 (#595)` from 2026-05-04
- **Structural discrepancy found:** `src/services/` contains `artifact/` (upload.ts, upload.test.ts, index.ts) — not `object-store/` as documented in AGENTS.md and prior survey's architecture table. S3 object-store code may have been refactored or consolidated elsewhere. Noted as contradiction in page.
- **Workspace package detail added:** `@fro-bot/action` (apps/action) depends on `@fro-bot/runtime` (packages/runtime) via workspace protocol. Runtime exports `@bfra.me/es` and `@opencode-ai/sdk` as direct deps.
- **Documentation artifacts cataloged:** `docs/` contains 7 subdirectories (audits, brainstorms, examples, ideation, plans, solutions, wiki). `FEATURES.md` documents v1.4 MVP with 73 features across 12 categories. `PRD.md` and `RFCS.md` also present at repo root.
- **pnpm-workspace.yaml security overrides documented:** 11 package overrides for supply-chain hardening.
- 7 open issues, 0 stars, 0 forks, latest release v0.42.8 (2026-05-06)
- All 15 recent commits are Renovate dependency bumps — no structural changes since initial survey
- No contradictions with prior ingest beyond the `artifact/` vs `object-store/` discrepancy
- **Fro Bot workflow present and self-hosted** — unchanged

Sources: https://github.com/fro-bot/agent (SHA ef6b9525583d13f9443b80e6ceffff8af978410a)

## [2026-05-08 15:02] ingest | repo:fro-bot/agent

Surveyed fro-bot/agent and updated the control-plane wiki.

Sources: https://github.com/fro-bot/agent

## [2026-05-17 04:30] ingest | marcusrbrown/ha-config

Re-survey of `marcusrbrown/ha-config` (SHA `f80fbc1`, up from `f7ec803` on 2026-04-24). Updated `marcusrbrown--ha-config.md` additively with a fourth survey row; appended a pin-drift note to topic page `home-assistant.md`. No structural changes to packages (still 11) or custom_components (still 10).

Deltas since prior survey:

- Renovate preset crossed a major boundary: `marcusrbrown/renovate-config#4.5.8 → #5.2.0` (PR #776, merged 2026-05-16)
- Reusable workflows from `bfra-me/.github` advanced v4.16.8 → v4.16.17 (pinned SHA `5cb8bc230d36f005cd2de807fe408b428a44c4d5`) for both `renovate.yaml` and `update-repo-settings.yaml`
- Open issue count 1 → 3: Renovate has queued #777 (esphome v2026 major) and #766 (asyncio-mqtt v0.16.2) in addition to the dashboard
- `.HA_VERSION` still pinned at `2025.6.3` across three surveys spanning ~11 months — flagged as a CI pin-drift footgun on the [[home-assistant]] topic page
- Fro Bot agent workflow still absent — follow-up draft PR remains warranted

Sources: https://github.com/marcusrbrown/ha-config (SHA f80fbc124c0765b8685c3cd98fe3d8eff832e872)

## [2026-05-17 21:19] ingest | repo:marcusrbrown/ha-config

Surveyed marcusrbrown/ha-config and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/ha-config

## [2026-05-18 08:56] ingest | marcusrbrown/marcusrbrown.github.io

Incremental re-survey of `marcusrbrown/marcusrbrown.github.io` (SHA `4cd8198`, up from `ec4b785` on 2026-04-25). Additive update to repo page `marcusrbrown--marcusrbrown-github-io.md`. Index unchanged (page already cataloged with accurate description). No new topic/entity/comparison pages warranted — `github-pages.md` and `github-actions-ci.md` already cover the cross-cutting concerns observed here.

Deltas since prior survey:

- **Fro Bot agent bumped seven times in three weeks:** v0.41.4 → v0.42.6 → v0.42.7 → v0.43.0 → v0.43.1 → v0.43.2 → v0.43.3 → **v0.44.0** (current, pinned via SHA `b030b53b1b47b1bed77a581222706c900cc63b0e`)
- **Autoheal integrated into `fro-bot.yaml` itself (PR #407, 2026-05-14)** — added as a second cron (`30 3 * * *`) and a `workflow_dispatch` `mode` input (review/maintenance/autoheal). Architecturally distinct from the sibling-repo pattern that uses a separate `fro-bot-autoheal.yaml`.
- **Autoheal prompt has 8 categories** (Errored PRs, Security, Code Quality, DX, Production Site Review, Quality Gates Verification, Cross-Project Intelligence Inbound, Upstream Modernization Watch Sundays-only) vs 5 in [[marcusrbrown--vbs]] / [[marcusrbrown--mrbro-dev]]
- **Renovate preset major-version jump:** `marcusrbrown/renovate-config#4.5.8 → #5.2.0` (PR #406, 2026-05-16). Same upgrade dropped the `fast-uri` security override mid-PR and had to be restored to clear `pnpm audit` failures from GHSA-q3j6-qgpj-74h6 / GHSA-v39h-62p7-jpjc.
- **New files:** `lhci.config.js` at repo root (Lighthouse CI config, no dedicated workflow yet) and `TESTING.md` (15KB testing doc)
- **New script:** `analyze-build` (`tsx scripts/analyze-build.ts`) for bundle analysis (PR #410)
- **`bfra-me/.github` reusable workflows:** v4.16.8 → v4.16.17
- **pnpm:** 10.33.0 → 10.33.4 (#404)
- **Open issues:** 2 → 4 (added autoheal report #409 and coverage flag #411)
- Two earlier "missing" gaps are now closed: autoheal (integrated as mode) and performance (lhci config present). Two remain: no Probot `settings.yml`, no CodeQL/Scorecard.
- First observed instance of `fro-bot` co-authoring a direct commit in this repo (PR #406 security fix)

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io (SHA 4cd8198991618f216b940b6a6c13e1a09fd7979d)

## [2026-05-18 08:58] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-05-19 00:00] ingest | marcusrbrown/marcusrbrown.github.io

No-op re-survey of `marcusrbrown/marcusrbrown.github.io` (SHA `4cd8198`, unchanged since 2026-05-18). Additive update to repo page only — appended a survey-history row and a third source entry. Index unchanged (page already cataloged). No topic/entity/comparison pages touched.

Findings:

- HEAD unchanged at `4cd8198` (`chore(deps): update all non-major dependencies (#416)`, 2026-05-18). Last push 2026-05-18T09:41:00Z.
- Open issues: 4 (#411 test branch coverage <80%, #409 Daily Autohealing Report, #260 Daily Maintenance Report, #6 Dependency Dashboard) — identical to 2026-05-18.
- Open PRs: 0. Recent activity window since prior survey is empty (no new Renovate batches landed).
- Fro Bot workflow file inspected directly: agent still pinned at `fro-bot/agent@b030b53b1b47b1bed77a581222706c900cc63b0e # v0.44.0`. `AUTOHEAL_CRON='30 3 * * *'` and `MAINTENANCE_CRON='30 15 * * *'` env vars confirm the single-file three-mode design described in the prior survey is intact.
- No contradictions with prior ingest. Two known gaps remain: no Probot `settings.yml`, no CodeQL/Scorecard workflows.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io (SHA 4cd8198991618f216b940b6a6c13e1a09fd7979d)

## [2026-05-19 08:43] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-05-20 08:39] ingest | marcusrbrown/marcusrbrown.github.io

No-op re-survey at SHA `4cd8198` — still HEAD, unchanged since 2026-05-18. Additive update to the repo page: appended a 2026-05-20 row to the Survey History table, added an in-flight note for fro-bot/agent v0.44.1 (PR #417) to the agent-cadence bullet, refreshed frontmatter `updated:` and appended a fourth source entry. Index entry updated for freshness; no topic, entity, or comparison pages required edits.

Findings:

- HEAD: `4cd8198` (`chore(deps): update all non-major dependencies (#416)`, 2026-05-18). Last push 2026-05-19T09:37:26Z (no commits since 05-18; the push timestamp moved without a HEAD change — likely a tag or branch update).
- Open issues: 4 (#411, #409, #260, #6) — unchanged.
- Open PRs: 1 — **#417** `chore(deps): update fro-bot/agent to v0.44.1` on `renovate/all-minor-patch`, labeled `automerge` / `dependencies` / `github-actions` / `renovate` / `patch` / `action`. Will land under the existing automerge policy without human review.
- `package.json` re-verified: `packageManager: pnpm@10.33.4`, `engines.node >=22.0.0`, `engines.pnpm ^10.28.2`, React `^19.0.0`, TypeScript `^6.0.0`, Vite `^7.0.6`, Vitest `^4.0.0`, `@types/node ^24.0.0`. No drift from prior survey.
- Fro Bot workflow head re-read: `inputs.mode` choice list `[review, maintenance, autoheal]` default `autoheal`, autoheal cron `30 3 * * *`, maintenance cron `30 15 * * *`. Single-file three-mode design intact.
- No structural drift. Two known gaps still open: no Probot `settings.yml`, no CodeQL/Scorecard workflows.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io (SHA 4cd8198991618f216b940b6a6c13e1a09fd7979d)

## [2026-05-20 08:40] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-05-20 09:55] ingest | bfra-me/ha-addon-repository

Initial survey of `bfra-me/ha-addon-repository` (SHA `0a163c3f`). Created repo page `bfra-me--ha-addon-repository.md`. Updated topic page `home-assistant.md` to wikilink the new repo and document multi-arch add-on builds + `frenck/action-addon-linter` sibling-tool relationship. Updated `index.md` to catalog the new page.

Key findings:

- GitHub template repo (`is_template: true`) under bfra-me org — blueprint for HA add-on collections. Apache-2.0. Created 2022-10-08.
- Single example add-on (`example/`, slug `example`, v1.2.2): four arches (`armhf`/`armv7`/`aarch64`/`amd64`), s6-overlay (`init: false`), AppArmor profile, OCI labels, tempio binary install from `home-assistant/tempio` releases.
- HA base images split: Alpine 3.23 for 64-bit, 3.22 for 32-bit ARM (upstream lag). Dockerfile uses `ARG BUILD_FROM=...@sha256:...` so Renovate rotates the digest via custom Dockerfile manager; `build.yaml` deliberately uses tag-only with `pinDigests: false`.
- Four workflows, all SHA-pinned actions: `main.yaml` (prepare→lint-addon (frenck/action-addon-linter v2.21.0) + Prettier 3.8.3 → build-addon matrix with `home-assistant/builder@2026.03.2`, `--cosign`, `id-token: write` to GHCR), `fro-bot.yaml`, `renovate.yaml` (reusable `bfra-me/.github` v4.16.16), `update-repo-settings.yaml` (v4.16.16, daily 14:15 UTC).
- **Fro Bot agent present and active:** `fro-bot/agent@v0.43.1`. Add-on-aware PR review prompt (Dockerfile pinning, config/build.yaml validity, bashio/shellcheck, AppArmor integrity, breaking interface changes, translation completeness) with structured `PASS|CONDITIONAL|REJECT` verdict. Daily 15:30 UTC autoheal sweep across four categories (errored PRs, security, health & maintenance, DX).
- **Distinctive Fro Bot pattern:** maintains a single perpetual issue titled exactly `Daily Autohealing Report` with prepended dated update sections — diverges from sibling repos that create new issues per cycle.
- Renovate extends `bfra-me/renovate-config#5.2.1` + `:enablePreCommit` — **different preset family** from the rest of the surveyed ecosystem (which uses `marcusrbrown/renovate-config#4.5.x`). Custom managers for `build.yaml` arch keys, `Dockerfile` `ARG BUILD_FROM=...@sha256:...`, and Alpine packages via repology (`alpine_3_20/{pkg}`). Python capped at `<=3.13`.
- Probot settings extend `.github:common-settings.yaml` (resolves to bfra-me org `.github`, not Marcus's). Branch protection requires `Prepare`, `Lint`, `Build`, `Renovate / Renovate`, `Fro Bot`; strict + linear history + enforce-admins + 1 reviewer with stale-review dismissal.
- Tooling: Node 22.11.0, Python 3.13.13 via `.tool-versions`. Devcontainer, pre-commit, markdownlint-cli2, Prettier, Cursor rules all configured.
- 5 open issues, 0 open PRs at survey time.
- No CodeQL/Scorecard/Trivy — security delegated to Renovate + autoheal sweep. Reasonable for a template.

Cross-ecosystem relationship: this is the add-on build/publish counterpart to [[marcusrbrown--ha-config]] (which consumes add-ons & integrations). The two `frenck/action-*` tools are siblings: `action-addon-linter` validates the add-on contract here; `action-home-assistant` validates running configs there.

Sources: https://github.com/bfra-me/ha-addon-repository (SHA 0a163c3fa8846704103658142fa742f40d165743)

## [2026-05-20 16:13] ingest | repo:bfra-me/ha-addon-repository

Surveyed bfra-me/ha-addon-repository and updated the control-plane wiki.

Sources: https://github.com/bfra-me/ha-addon-repository

## [2026-05-20 18:00] ingest | bfra-me/.github

Initial survey of `bfra-me/.github` (SHA `a81be4c5d5c93824fdcc426418c9433d5e5bd9be`). Created repo page `bfra-me--github.md`. Updated topic pages `probot-settings.md` (added bfra-me org template as third common-settings source) and `github-actions-ci.md` (added bfra-me/.github to repo list). Updated `index.md` to catalog the new page.

Key findings:

- Org control center for `@bfra-me`. Public, MIT, template (`is_template: true`), created 2022-03-17. Marketed as a `.github` template but runs as a full TypeScript pnpm monorepo (`@bfra.me/.github` v4.16.18, private root).
- Workspace: 4 packages — root + 3 custom actions under `.github/actions/*` (`renovate-changesets`, `update-metadata`, `update-repository-settings`). Root is itself a workspace member (`packages: ['.', '.github/actions/*']`) with `ignoreWorkspaceRootCheck: true`. `shamefullyHoist: true`, `savePrefix: ''`. All actions use Node.js 24 runtime and ship pre-built `dist/`.
- Toolchain: Node 24.15.0 (`.node-version`), pnpm 10.33.4, TypeScript 6.0.3 strict, Vitest 4.1.6, ESLint 10.4.0, Prettier 3.8.3, husky 9.1.7, lint-staged 16.4.0, Changesets 2.31.0.
- **17 workflows.** Notable: `main.yaml` (Quality Check), `fro-bot.yaml` (per-repo persona with three modes via `workflow_dispatch` choice), `fro-bot-autoheal-org.yaml` (org-wide weekday sweep at `0 5 * * 1-5` over all non-archived bfra-me repos, serial processing, dedup against existing bot items, defers dep bumps to Renovate, scope-capped to minimal/reversible fixes), `renovate.yaml` + `trigger-org-renovate.yaml` (self-hosted Renovate fan-out via `@bfra-me/renovate-action`), `update-repo-settings.yaml` (consumes local `update-repository-settings` action), plus CodeQL, Scorecard, Container Scan, Secret Scan, License Compliance, Dependency Review, Copilot setup, PR Triage, Auto-Release.
- **Fro Bot agent: `v0.44.2`** (SHA `b97877b2`) — ahead of most ecosystem repos (typically `v0.41.x`–`v0.43.x`). PR review prompt is security-focused for an org control center: enforces SHA-pinned actions with version comments, blocks workflow injection via untrusted input in `run:` blocks, requires `dist/` rebuild for action source changes, manually-authored changesets only (`pnpm changeset` CLI explicitly banned), strict TypeScript (no `any`, no `@ts-ignore`, ESM only).
- **Third common-settings source surfaced.** This repo ships `common-settings.yaml` as the org-wide template for `@bfra-me` repos, parallel to `marcusrbrown/.github:common-settings.yaml` (personal) and `fro-bot/.github:common-settings.yaml` (Fro Bot org). Repo's own `settings.yml` self-extends; branch protection requires 12 status checks (Advanced Security Analysis, CodeQL, Container Scan, Create Renovate Changeset, Fro Bot, GitGuardian Scan, License Scan, Quality Check, Release, Renovate, Review Dependencies, Triage) with `required_approving_review_count: 0` — governance leans on checks, not reviewers. Linear history, admin enforcement enabled.
- Renovate: `.github/renovate.json5` extends `local>bfra-me/.github:internal.json5`, `automergeType: pr`. Trivy versioned via `github-releases`. `elstudio/actions-settings` disabled (consumed via local action). Mise manager disabled (workaround). Post-upgrade runs `pnpm run bootstrap && pnpm run build && pnpm run fix`. `metadata/renovate.yaml` is the org-wide config inherited by other `bfra-me/*` repos.
- AGENTS.md documents conventions and anti-patterns: changesets manually authored, scoped to closest package; ESM only; shared `@bfra.me/*` configs; `bfra-me[bot]` app auth; Vitest coverage 80/80/80/75; reusable workflows resolve cross-repo checkout via `GITHUB_WORKFLOW_REF` (not `github.workflow_sha`, which resolves to the caller in `workflow_call`).
- 5 open issues, 1 open PR at survey time. Latest commit (`a81be4c`, 2026-05-20T09:42:00Z): Renovate bump of `fro-bot/agent` to v0.44.2 (PR #2200) with auto-generated changeset.
- Follow-up flagged on the repo page: the Probot settings landscape now has three common-settings sources (`marcusrbrown/.github`, `fro-bot/.github`, `bfra-me/.github`). Mapping which repos extend which — and reconciling whether `bfra-me` and `fro-bot` org templates should converge — is a candidate for a future survey/comparison page.

Sources: https://github.com/bfra-me/.github (SHA a81be4c5d5c93824fdcc426418c9433d5e5bd9be)

## [2026-05-20 16:28] ingest | repo:bfra-me/.github

Surveyed bfra-me/.github and updated the control-plane wiki.

Sources: https://github.com/bfra-me/.github

## [2026-05-20 17:14] ingest | bfra-me/works

Initial survey of `bfra-me/works` (SHA `ef14b26085dab318fffad1b6c3062292f8ae60b8`). Created repo page `bfra-me--works.md`. Updated topic pages `github-actions-ci.md` (added repo to list and Fro Bot table) and `probot-settings.md` (added bfra-me/works as a representative consumer of the `bfra-me/.github:common-settings.yaml` template). Updated `index.md` to catalog the new page.

Key findings:

- The `@bfra-me` **tooling monorepo** — the shared-library counterpart to [[bfra-me--github]] (which is the org control plane). Public, MIT, created 2020-10-27. Private root `@bfra.me/works` v0.0.0-development.
- Workspace: 11 entries (root + `docs` + `scripts` + 8 `packages/*`). pnpm 10.33.4, Node 24.15.0, TypeScript 6.0.3 strict (`noUncheckedIndexedAccess`), Vitest 4.1.6, ESLint 10.4.0, Prettier 3.8.3, Changesets 2.31.0, husky 9.1.7, manypkg 0.25.1 with `workspaceProtocol: require`. `autoInstallPeers`, `shamefullyHoist`, `strictPeerDependencies`, `shellEmulator`, `savePrefix: ''`.
- **8 published packages**: `@bfra.me/eslint-config@0.51.1`, `@bfra.me/prettier-config@0.16.9` (variants: 80/100/120-proof, semi, default, define-config), `@bfra.me/tsconfig@0.13.1`, `@bfra.me/es@0.1.0` (subpath exports for async/env/error/functional/module/result/types/validation/watcher), `@bfra.me/create@0.7.14` (CLI, optional OpenAI/Anthropic AI enhance), `@bfra.me/badge-config@0.2.0`, `@bfra.me/doc-sync@0.1.9` (CLI), `@bfra.me/semantic-release@0.3.7`, `@bfra.me/workspace-analyzer@0.2.8` (latest release 2026-05-16, CLI + JSON output). All build to `lib/` via tsup, except `@bfra.me/create` which builds to `dist/`. Docs site is Astro Starlight with MDX/content-validation tests and automated version-badge sync.
- **11 workflows + 1 Markdown doc file** under `.github/workflows/`. Every workflow consumes the local composite action `.github/actions/pnpm-install`. Notable: `main.yaml` (Prepare → parallel Lint+type-coverage / Test / Build / Workspace Analysis → CI), `release.yaml` (Changesets, triggered by `workflow_run` after Main on main + Sunday `0 18 * * 0` + dispatch with `force-release` toggle, uses `bfra-me[bot]` app token for schedule/`workflow_run`), `docs.yaml` (Astro Starlight build + GH Pages deploy), `docs-sync.yaml` (path-filtered doc-sync automation with dry-run dispatch input), `renovate.yaml` (calls reusable `bfra-me/.github` v4.16.18), `renovate-changeset.yaml` (auto-changesets for bfra-me/renovate bot PRs), `update-repo-settings.yaml` (calls reusable v4.16.0), `cache-cleanup.yaml`, plus CodeQL/Scorecard/Dependency Review.
- **Fro Bot agent v0.44.2** (SHA `b97877b2`) — parity with [[bfra-me--github]]. Single-file three-mode workflow (PR review / Daily Maintenance Report / Daily Autohealing Report) with `workflow_dispatch` mode choice and `workflow_call` reusable input. Schedule: maintenance `0 16 * * *`, autoheal `30 3 * * *`. Maintains exactly one rolling open issue per mode (`Daily Maintenance Report` and `Daily Autohealing Report`) with consolidation logic for duplicates and 14-day historical-summary collapse. Autoheal is a 5-category sweep with strict guardrails: trusted-author whitelist (`renovate[bot]`, `dependabot[bot]`, `fro-bot`, write-access humans), Renovate owns routine bumps (Fro Bot only touches versions for confirmed security advisories), no workflow/lockfile/prompt mods while repairing PRs, never push to default branch, never weaken guardrails to make checks pass. PR review prompt is TypeScript-monorepo-specific (Result<T,E> usage, explicit named exports, no `export *`, subpath export breaking-change awareness, monorepo build-order impact). Formatting/lint nits explicitly out of scope.
- **Probot settings**: `.github/settings.yml` extends `.github:common-settings.yaml` (resolves to bfra-me org, same as [[bfra-me--ha-addon-repository]]). Branch protection requires 12 status checks: Analyze, Build, CI, CodeQL, Create Renovate Changeset, Fro Bot, Lint, Prepare, Renovate / Renovate, Review Dependencies, Test, Workspace Analysis. `enforce_admins: true`, `required_linear_history: true`, `required_pull_request_reviews: null` (governance leans on checks, not reviewers — matches [[bfra-me--github]] posture).
- **Renovate**: `.github/renovate.json5` extends `github>bfra-me/.github:internal.json5#v4.16.18` + `sanity-io/renovate-config:semantic-commit-type` + `security:minimumReleaseAgeNpm`. `addLabels: ['{{{parentDir}}}']` for monorepo directory labeling. ignorePaths include `packages/create/**/templates/**` (template fixtures aren't real deps). Notable rules: `@anthropic-ai/sdk` 0.x minor automerge, `bfra-me/renovate-config` SemVer pinning, `fetch-mock <12.0.0`, `@swc/**` every 2 weeks Sunday, Mise manager disabled. `patch.automerge: true`, `platformAutomerge: false`. Post-upgrade: `pnpm bootstrap && pnpm build && pnpm fix`.
- AGENTS.md conventions: TypeScript strict mode (no `any`/`@ts-ignore`/`@ts-expect-error`), pure ESM (no `require()`), explicit named exports, `Result<T,E>` from `@bfra.me/es/result` never throw, lib/ output (dist/ only for create), tests in `packages/*/test/**/*.test.ts`, manypkg-enforced `workspace:` protocol, build order `tsconfig → prettier-config → eslint-config → others` handled by streaming, lint-staged on commit via husky, `.yaml` not `.yml`.
- 38 open issues, 1 open PR at survey time. Latest release: `@bfra.me/workspace-analyzer@0.2.8` (2026-05-16).
- **Cross-ecosystem relationship**: `bfra-me/works` is the **source** of the `@bfra.me/*` configs and utilities consumed by name across the wider Fro Bot ecosystem (eslint-config, prettier-config, tsconfig, es, semantic-release, workspace-analyzer all show up as devDependencies elsewhere). Pairs with [[bfra-me--github]] (control plane) as the org's two-repo nucleus, and shares the single-issue rolling-update Fro Bot pattern with [[bfra-me--ha-addon-repository]].
- No follow-up Fro Bot draft PR needed — the workflow is present, current, and at the leading edge (v0.44.2).

Sources: https://github.com/bfra-me/works (SHA ef14b26085dab318fffad1b6c3062292f8ae60b8)

## [2026-05-20 17:15] ingest | repo:bfra-me/works

Surveyed bfra-me/works and updated the control-plane wiki.

Sources: https://github.com/bfra-me/works

## [2026-05-21 04:30] ingest | marcusrbrown/opencode-copilot-delegate

Incremental re-survey of `marcusrbrown/opencode-copilot-delegate` (SHA `2744ce7`, v0.12.0 on npm, up from `02cac9c` / v0.1.0 on 2026-04-27). Additively rewrote repo page `marcusrbrown--opencode-copilot-delegate.md` to absorb 11 minor releases. Updated topic page `opencode-plugins.md` with hard-won loader/runtime gotchas surfaced across those releases. Updated `index.md` description. Index unchanged in structure (page already cataloged).

Key deltas since prior survey (v0.1.0 → v0.12.0):

- **Fourth tool added (v0.12.0):** `copilot_resume` wraps `copilot --resume=<target>` with UUID validation against the local session store, automatic workspace-path reuse from prior plugin tasks whose session ID matches, CLI no-match-error normalization, and path-injection rejection. `TaskState`/`OutputEnvelope` gain `origin: spawn|resume|connect` discriminator and surface the upstream Copilot session UUID as `copilot_session_id` on the envelope.
- **Two-half plugin architecture (v0.10.0+):** Server plugin remains the default; opt-in `./tui` export adds `/copilot-status` via `@opentui/solid`. `package.json` declares `oc-plugin: [server, tui]`. Build target split — server `target: node` (Node-loadable, CI-gated), TUI `target: bun`.
- **Public-surface hardening (v0.12.0):** Plugin entry now exports only `default`; helper moved to `src/lib/rpc-cleanup.ts`. CI gate between Build and Unit tests asserts the export shape using `node --input-type=module -e "import(...)"`. Tests/package-exports.test.ts mirrors locally. References the Systematic v2.5.0/v2.12.1 regression class.
- **Orphan subprocess reaper (v0.2.0+):** PID-file identity-gated reaper for foreign-instance subprocesses, hardened across v0.3.0 (streaming worker pool, combined `ps` query), v0.4.0 (configurable timeouts + cooperative `AbortSignal` cancellation, `timedOut: boolean` in `ReapResult`), v0.8.0 (race-safe truncate/unlink helpers), v0.9.0 (`O_NOFOLLOW` + symlinked-parent-dir rejection against same-user attacks). All runtime warnings now share `[copilot-delegate]` prefix.
- **Per-process plugin singleton (v0.8.0 → v0.11.0):** `globalThis` Symbol guard; **duplicate invocations now return empty hooks `{}`** to prevent double-registration when both user-level and project-level `opencode.json` list the plugin. Diverges from Systematic PR #352 (per-load registration) because this plugin's `doInit` binds a TCP port + writes a PID file — re-running would race on exclusive resources.
- **TUI slash command (v0.12.0):** Feature-detects `api.keymap.registerLayer` (OpenCode 1.14.44+) vs `api.command.register` (1.14.41 fallback) vs neither (defensive warn). Mirrors Magic Context dual-path pattern from commit 5fe1c4f.
- **Per-parameter tool description survival (v0.5.0–v0.7.0):** Agent discovery rewritten — `BUILTIN_AGENTS` constant removed since standalone `@github/copilot` CLI ships zero of those legacy names. Tool schemas patched via `_zod.toJSONSchema` override in `src/lib/normalize-tool-arg-schemas.ts` so descriptions survive the host-zod ≠ plugin-zod module boundary. `zod` pinned `^4.3.0` direct + `overrides` to dodge dual-zod TS2883.
- **TUI re-entrancy fix (v0.10.1):** Pressing Escape on `/copilot-status` previously froze the TUI via re-entrant dialog close handling.
- **Observability (v0.9.0):** `killProcessTree` classifies fkill failures by probing the process *group* (`process.kill(-pid, 0)`); ESRCH suppressed, others preserve original throw. `notifyCompletion` fallback `client.app.log` wrapped in try/catch with structured SDK shape so synchronous SDK throws can't escape the documented "never throws" contract.
- **`setStatus` lifecycle tightening (v0.8.0):** Terminal → non-terminal transitions explicitly forbidden; closes an unintended resurrection path no caller exercised but the prior contract permitted.
- **Toolchain:** Bun 1.3.13 → 1.3.14, Biome 2.4.13 → 2.4.15, mise pins `opencode-ai` 1.14.27 → 1.15.4 and `@github/copilot` 1.0.36 → 1.0.48. `@opencode-ai/plugin` peer narrowed `>=1.14.0` → `>=1.14.41` (v0.12.0). `@opencode-ai/sdk` peer dep removed (v0.6.0) — was never imported.
- **CI/automation:** Fro Bot agent `v0.42.2` → `v0.44.3` (SHA `b928e797`). Renovate preset `marcusrbrown/renovate-config#4.5.8` → `#5.2.0` (major bump). 6 workflows unchanged. Branch protection unchanged. Probot settings still extend `.github:common-settings.yaml`.
- **Tests:** Grew from ~6 to 21 unit files plus integration. New coverage: pid-file, orphan-reaper, continuity-checks, continuity-validation, plugin-singleton, rpc-server, rpc-contract, rpc-cleanup, normalize-tool-arg-schemas, package-exports, resume, task-status, task-registry, cancel-helper. Integration suite still gated out of CI per #38.
- **Open issues unchanged:** 3 (#38 integration tests, #26 daily autoheal report, #25 dep dashboard). 4 open PRs (3 Renovate, 1 Fro Bot self-correction #134 tightening `@types/node` LTS rule).

No contradictions with prior ingest. The 2026-04-23 "TODO stubs" claim was already resolved by the 2026-04-27 survey; the page now reflects the full 11-release hardening arc on top of that foundation.

Sources: https://github.com/marcusrbrown/opencode-copilot-delegate (SHA 2744ce7fc07660baa4f17bfff3656141888261cf)

## [2026-05-21 08:54] ingest | repo:marcusrbrown/opencode-copilot-delegate

Surveyed marcusrbrown/opencode-copilot-delegate and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/opencode-copilot-delegate

## [2026-05-22 08:36] ingest | fro-bot/systematic

Re-surveyed `fro-bot/systematic` (gh-pages SHA `12cae87`, source SHA `dae829a` of [[marcusrbrown--systematic]]). Additively updated [[fro-bot--systematic]] to reflect changes since the 2026-05-07 initial survey:

- **Registry advanced v2.7.3 → v2.20.6.** `index.json` now lists 103 components vs ~96 at prior survey: 51 agents (+ unknown delta), 47 skills, **2 bundles** and **2 profiles** (new V2 component types now materialized in the deployed artifact), and 1 plugin entry. The bundle/profile component types are net-new in this survey window.
- **Hosted JSON Schema is now a public contract.** `schemas/latest/` and `schemas/v2/systematic-config.schema.json` are served. `$id` on the v2 file is `https://fro.bot/systematic/schemas/v2/systematic-config.schema.json`, which makes that URL the canonical pinned reference for IDE autocomplete on `systematic.json` / `systematic.jsonc`. Draft-07. Top-level keys: `agents`, `categories`, `disabled_skills`, `disabled_agents`, `disabled_commands`, `bootstrap`. Loader does not fetch or validate against it — it exists purely to flip on editor support. Renaming or restructuring these URLs silently breaks every consumer that pinned them, so the deploy target has effectively grown a third consumer contract on top of the rendered docs and the OCX registry.
- **New static files** — `404.html` (Starlight not-found page) and `og-image.png` (Open Graph share image).
- **Deploy cadence intensified.** Multiple deploys per day during active source-repo windows (e.g., five on 2026-05-21 between 18:27 and 23:12 UTC), suggesting CI fans out per merged commit rather than per release tag. Captured the last 10 deploys with both `gh-pages` and source SHAs to make rollback diagnostics easier.
- **Branches, issues, PRs unchanged in structure.** `gh-pages` (default) + `renovate/configure`. Issue #1 (CodeQL/Scorecard parity) still open; PR #2 (Renovate onboarding) still open and unmerged — Renovate has minimal applicability to a static-HTML repo, so the noise concern from the prior survey still stands.
- **No Fro Bot workflow** in this repo. Same conclusion as 2026-05-07: not warranted; the source repo [[marcusrbrown--systematic]] holds the agent integration. Recorded explicitly in the repo page so the constraint check passes without a follow-up draft PR.

Cross-page updates:
- Added a "Hosted JSON Schema is now a public contract" note to [[opencode-plugins]] under "Documentation Deployment" so the schema-URL stability constraint is discoverable from the topic side, not just the repo page.
- Refreshed the [[fro-bot--systematic]] entry in `index.md` from the placeholder one-liner to a substantive descriptor matching schema convention.

No contradictions with the 2026-05-07 ingest. All prior content preserved; survey-history table extended with the new row.

Sources: https://github.com/fro-bot/systematic (SHA 12cae87)

## [2026-05-22 08:39] ingest | repo:fro-bot/systematic

Surveyed fro-bot/systematic and updated the control-plane wiki.

Sources: https://github.com/fro-bot/systematic

## [2026-05-23 00:00] ingest | marcusrbrown/renovate-config

Incremental re-survey of `marcusrbrown/renovate-config` (SHA `3478c88`, up from `bf13a82` on 2026-04-28). Additively updated repo page `marcusrbrown--renovate-config.md` and topic page `github-actions-ci.md`. Refreshed `index.md` entry description. No new topic/entity/comparison pages warranted — the v5 jump and autoheal architecture shift slot into existing pages.

Deltas since prior survey:

- **Major-version boundary crossed:** v4.5.8 → v5.2.0 (seven releases: 4.5.9, 5.0.1, 5.0.2, 5.1.0, 5.1.1, 5.2.0, plus 5.0.1 intermediate). Breaking change: minimum allowed version floor raised `>=4.0.0` → `>=5.0.0`.
- **`default.json` policy changes:** Added `group:allNonMajor` to extends; dropped `:disableRateLimiting` (now defers to bfra-me base preset defaults); added a new packageRule that ungroups 0.x packages (`matchCurrentVersion: /^0\./` → `groupName: null`) as the safety valve against PR storms from unstable libs.
- **Autoheal consolidated into `fro-bot.yaml`:** The separate `fro-bot-autoheal.yaml` is gone. Single-file design with one daily schedule (15:30 UTC) covers PR review + maintenance + autoheal. Mirrors the architecture observed in [[marcusrbrown--marcusrbrown-github-io]] (which uses a `mode` enum dispatch input) and the rolling-perpetual-issue pattern in [[bfra-me--ha-addon-repository]] / [[bfra-me--works]].
- **Autoheal categories went from 5 → 6.** Removed: "bfra-me Ecosystem Health" (folded into category 5 Cross-Project Intelligence Inbound, which now surveys `marcusrbrown/.github`, `bfra-me/renovate-config`, `fro-bot/agent`). Added: category 6 **Upstream Modernization Watch (Sundays only)**, gated by `IS_SUNDAY_UTC` env var via a preflight `date -u +%u` step. At-most-one-draft-PR-per-scan policy; never bumps pinned versions (Renovate-owned).
- **Fro Bot agent:** v0.42.2 → v0.44.3 (SHA `b928e79729f01b563feabee26a0525a3b48501a6`).
- **Toolchain:** pnpm 10.33.2 → 11.1.3 (major), lint-staged 16.4.0 → 17.0.5 (major), eslint 10.2.1 → 10.4.0, `@bfra.me/eslint-config` 0.51.0 → 0.51.1, `@bfra.me/prettier-config` → 0.16.9.
- **pnpm overrides added** for supply-chain hardening: `fast-uri >=3.1.2`, `flatted >=3.4.2`, `handlebars >=4.7.9`, `lodash-es >=4.18.0`, `picomatch@2 ^2.3.2`, `picomatch@4 ^4.0.4`. None existed at prior survey.
- **Open issues:** 46 → 6. The single-perpetual-issue strategy in the autoheal prompt consolidates and auto-closes dated daily reports — explains the cleanup.
- **Open PRs:** 0 → 1 (#1311 picomatch@2 v4 by mrbro-bot, awaiting v5 floor consumer migrations).
- **Downstream v4→v5 migration wave:** [[marcusrbrown--ha-config]], [[marcusrbrown--marcusrbrown-github-io]], and [[marcusrbrown--opencode-copilot-delegate]] all bumped to `#5.2.0` (per their respective wiki pages); no consumer required manual config overrides for the breaking change. Holdouts on v4.x: `containers`, `extend-vscode`, `marcusrbrown`, `esphome-life`, `copiloting` (floating `#v4`), `gpt`, `dotfiles`, `vbs`, `mrbro-dev`, `tokentoilet`, `infra`, `github`, `marcusrbrown`, `sparkle`.
- Probot settings, branch protection, CodeQL/Scorecard, semantic-release pipeline (bare semver tags, major-branch updates), self-referential Renovate config all unchanged.
- No contradictions with prior ingest. The 2026-04-28 page already correctly described v4.5.8 state; the new survey row extends survey history without overwriting.

Sources: https://github.com/marcusrbrown/renovate-config (SHA 3478c88753d113b21c7cf10d9e58fd2f9be7e96a)

## [2026-05-23 07:51] ingest | repo:marcusrbrown/renovate-config

Surveyed marcusrbrown/renovate-config and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/renovate-config

## [2026-05-24 12:00] ingest | marcusrbrown/.dotfiles

Incremental re-survey of `marcusrbrown/.dotfiles` (SHA `0bb24f0`, 2026-05-24). Updated repo page `marcusrbrown--dotfiles.md`, topic page `dotfiles.md`, and entity page `mise.md`. Updated `index.md` entry with current state summary. No new pages created — existing topic/entity coverage remains accurate.

Delta from prior survey (SHA `ae026c1`, 2026-04-22):

- **Fro Bot agent v0.41.3 → v0.44.3** (SHA `b928e79`). Workflow gains a dedicated `Close stale daily reports` step on `schedule` triggers — auto-closes `fro-bot`-authored daily reports older than 3 days with cross-platform `date -u -d` / `-v-3d` fallback. Schedule prompt re-shaped: Developer Experience category is now report-only ("Formatting is handled manually by the repo owner"). Hard guard against querying Dependabot/vulnerability-alert APIs added (PAT 404 by design on user-owned repos).
- **Renovate preset 4.5.8 → 5.2.0** — crossed the v4→v5 boundary documented in [[marcusrbrown--renovate-config]] (2026-05-13). Joins the migration wave noted in the renovate-config wiki entry.
- **New Renovate custom manager** for pinned npm plugin versions inside `.config/opencode/opencode.json` and `tui.json` — matches `"name@x.y.z"` patterns so OpenCode plugins now flow through Renovate. Automerge list expanded to include `fro-bot/agent`, `ast-grep`, and `opencode-copilot-delegate`.
- **OpenCode plugin stack overhaul:**
  - `oh-my-openagent@3.17.4` → `oh-my-opencode-slim@1.1.1` (replacement, new config file `oh-my-opencode-slim.jsonc`)
  - `@ex-machina/opencode-anthropic-auth@1.7.4` → `@cortexkit/opencode-anthropic-auth@1.2.2` (vendor switch)
  - `@cortexkit/opencode-magic-context` 0.13.0 → 0.21.8
  - `@cortexkit/aft-opencode` 0.14.0 → 0.29.1
  - `@franlol/opencode-md-table-formatter` removed
  - **New**: `opencode-copilot-delegate@0.12.0` (consumes [[marcusrbrown--opencode-copilot-delegate]] sibling repo — first dotfiles release pulling it out of v0.1.0 scaffold)
  - `@fro.bot/systematic` pinned at 2.23.4 (was floating `latest`)
- **Custom OpenAI provider models** (`openai/gpt-5.5`, `openai/gpt-5.5-fast`) declared in `opencode.json` for the first time — 272K context, 32K output.
- **Magic-context reshape:** historian migrated to custom `openai/gpt-5.5-fast` (with Copilot/Anthropic now fallbacks only). Dreamer reverted to direct `anthropic/claude-sonnet-4-6` with `inject_docs: true`, pinned key files, user memories. Sidekick disabled. Token thresholds dropped from 4 entries to 2. Percentage thresholds tightened for Anthropic Sonnet/Opus (40% → 55%); new `openai/gpt-5.5` entry at 80%. Experimental block now centers on `auto_search` and `git_commit_indexing`.
- **mise tool deltas:** Node 24.15.0 → 24.16.0, Python 3.14.4 → 3.14.5, Go 1.26.2 → 1.26.3, Bun 1.3.13 → 1.3.14, Deno 2.7.13 → 2.8.0, pnpm 10.33.0 → 11.2.1 (major), npm 11.12.1 → 11.15.0, ZLS 0.15.0 → 0.16.0, ast-grep 0.40.5 → 0.42.3, Playwright 1.59.1 → 1.60.0, Puppeteer 24.41.0 → 25.0.4, agent-browser 0.26.0 → 0.27.0, ocx 2.0.7 → 2.0.11, opencode-ai 1.14.18 → 1.15.5, tsx 4.21.0 → 4.22.3, biome 2.4.12 → 2.4.15, cargo-binstall 1.15.5 → 1.19.1, typescript-language-server 5.1.3 → 5.2.0, poetry 2.3.4 → 2.4.1. **New:** `@github/copilot@1.0.51` (GitHub Copilot CLI), `aqua:gitleaks/gitleaks@8.30.1` (secret scanner). **Removed from `[tools]`:** `@cortexkit/opencode-magic-context`, `@cortexkit/aft-opencode` (moved to OpenCode plugin slot), `remark-language-server`, `lolcrab`.
- **New repo-scoped skill:** `.agents/skills/agent-browser/` — joins copilot-cli, test-driven-development, and writing-skills.
- **Repo metadata:** primary language is now TypeScript (212K) over Shell (55K) — driven by growth in `.config/opencode/`, agent skills, and devcontainer features. Open issues 19 → 4. Stars 18 (new field).
- Probot settings, devcontainer architecture, bare-repo pattern, branch protection, GPG signing, XDG layout, and Brewfile all unchanged.

Sources: https://github.com/marcusrbrown/.dotfiles (SHA 0bb24f05e29fbd4c70eb9dca9611055e7bef7c5f)

## [2026-05-24 08:08] ingest | repo:marcusrbrown/.dotfiles

Surveyed marcusrbrown/.dotfiles and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/.dotfiles

## [2026-05-25 09:11] ingest | repo:marcusrbrown/.github

Incremental re-survey of `marcusrbrown/.github` (SHA `0b780fd`, 2026-05-25). Updated repo page `marcusrbrown--github.md`, topic page `probot-settings.md`, and `index.md` summary. No new pages — existing wikilinks remain valid.

Delta from prior survey (SHA `3fb30a4`, 2026-04-27):

- **Pure dependency churn.** Twelve commits since 2026-04-27, all Renovate-authored `chore(deps)` updates merged by `mrbro-bot[bot]`. No structural changes to workflows, settings, or community health files.
- **`bfra-me/.github` reusable workflows:** v4.16.9 → v4.16.20 (11 sequential patch bumps via PRs #363, #364, #365, #367, #368, #369, #370, #371, #372, #373, #374, #375). Both `renovate.yaml` and `update-repo-settings.yaml` now pinned at SHA `dc366698`.
- **`marcusrbrown/renovate-config` preset:** v4.5.8 → v4.5.9 (PR #366, 2026-04-30). Repo remains on v4.x — explicitly listed among the v4 holdouts in [[marcusrbrown--renovate-config]] (2026-05-13 v4→v5 boundary not yet crossed for this config-only repo).
- **No new files, no removed files.** `common-settings.yaml` unchanged at 18115 bytes (label set, branch protection, merge strategy, collaborator model all identical). `.github/settings.yml` unchanged. Renovate cadence still `15 */4 * * *`.
- **Fro Bot integration status:** still no `fro-bot.yaml` workflow. `fro-bot` retains `push` collaborator permission via inherited settings but is not in the active CI/merge loop. Recommendation from prior survey carries forward — a follow-up draft PR adding the single-file three-mode workflow (per [[marcusrbrown--marcusrbrown-github-io]]) remains open.
- **Repo metadata:** size 552K, 3 stars, description "GitHub defaults", topics unchanged (`github`, `repository`, `settings`).
- No contradictions with prior wiki content. All updates are additive — version refresh in source list, new survey-history row, and a refreshed Fro Bot Integration note that acknowledges Renovate-only authorship of recent PRs.

Sources: https://github.com/marcusrbrown/.github (SHA 0b780fdba1b5b0ae6280aaaf28f625e3db142278)

## [2026-05-25 09:34] ingest | repo:marcusrbrown/.github

Surveyed marcusrbrown/.github and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/.github

## [2026-05-26 08:49] ingest | marcusrbrown/extend-vscode

Re-survey of `marcusrbrown/extend-vscode` (SHA `516a9eb4`, up from `b457a34f`). Updated repo page `marcusrbrown--extend-vscode.md`, bumped `updated` date on topic page `vscode-extensions.md`, refreshed `index.md` summary line. Added `marcusrbrown--renovate-config` to the repo page's `related` frontmatter.

Delta from prior survey (SHA `b457a34f`, 2026-04-27):

- **Renovate preset crossed v4 → v5 boundary** (PR #487, 2026-05-14): `marcusrbrown/renovate-config#4.5.0` → `#5.2.0`. extend-vscode is now on the v5 line documented in [[marcusrbrown--renovate-config]] (`group:allNonMajor` + 0.x ungrouping policy). This is the headline structural shift since the prior survey.
- **Three major-version PRs that had been pending since 2026-04-23 closed end of April:** `eslint` v10 (#467, 2026-04-30), `eslint-plugin-node-dependencies` v2 (#468, 2026-04-30), `jsdom` v29 (#469, 2026-04-29). Only `typescript` v6 (#466) remains outstanding as the sole pending major.
- **`tsup` pinning drift corrected** (#488, 2026-05-14): bumped from `^8.0.2` range to pinned `8.5.1`. The repo's devDependency block now uses exact pins uniformly — a useful invariant for future contributors.
- **Other patches merged 2026-04-29 → 2026-05-21:** Node.js → v24.16.0 (`.node-version`, #493), `eslint` → 10.4.0 (#492), `tsx` → 4.22.0 (#491), `@types/vscode` → 1.118.0 (#490, prior #483 → 1.116.0), `@playwright/test` → 1.60.0 (#489), `jiti` → 2.7.0 (#486), `eslint-plugin-no-only-tests` → 3.4.0 (#484), `jsdom` → 29.1.0 (#482).
- **Repository structure, build (tsup dual-target), CI workflows (six unchanged), publishing pipeline (Marketplace + OpenVSIX + npm via semantic-release), Probot settings (`fro-bot/.github:common-settings.yaml`), and branch protection (`Renovate / Renovate`, `Run Checks`, linear history, admin enforcement) all unchanged.**
- **Open issues:** 5 (#142, #162, #317–#319) — unchanged. **Open PRs:** 1 (#466, `typescript` v6).
- **Still no Fro Bot agent workflow.** Follow-up PR recommendation carried forward across now five+ surveys — extend-vscode and `marcusrbrown/.github` remain the two main holdouts in Marcus's portfolio without `fro-bot.yaml`.
- No contradictions with prior wiki content. All updates additive.

Sources: https://github.com/marcusrbrown/extend-vscode (SHA 516a9eb442f97212f45d890e65fb7d7642566206)

## [2026-05-26 08:49] ingest | repo:marcusrbrown/extend-vscode

Surveyed marcusrbrown/extend-vscode and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/extend-vscode

## [2026-05-27 08:58] ingest | marcusrbrown/infra

Incremental survey of `marcusrbrown/infra` at SHA `2f9bafd6cdb03d9ed28ee336d99d5f7bf09a3dfb` (push 2026-05-26). Updated repo page `marcusrbrown--infra.md` and topic page `github-actions-ci.md`. Updated `index.md` catalog entry. No new pages created — existing `github-actions-ci.md` already captures the split-deploy pattern and conventions-test pattern this repo pioneered.

Delta from prior survey (SHA `938fa7c`, 2026-04-27):

- **Major new app: `apps/gateway/`** (Fro Bot Discord client + workspace runner + mitmproxy stack at `gateway.fro.bot`, added #264 on 2026-05-18). Upstream `fro-bot/agent` pinned via `apps/gateway/upstream.json` at `v0.44.2`. Three-service Docker Compose deployment. Secrets materialized via SSH stdin only (never argv); checksum-after-success invariant in `/opt/gateway/.secrets-checksum` prevents silent stale-credential states. Discord registration poll has ~90s budget with 429-aware backoff and token-sanitized error surfaces.
- **New `packages/shared/`** (#290, 2026-05-23): shared DigitalOcean droplet helpers (`ssh`, `scp`, `validateDoctl`, `dropletExists`, `pinHostKeys`, etc.) consumed by `apps/cliproxy` and `apps/gateway` provision scripts. Private (`@marcusrbrown/infra-shared`, never published).
- **New workflow** `deploy-gateway.yaml` — third per-app deploy workflow in the split pipeline pattern (12 workflows total, up from 11). The thin `deploy.yaml` orchestrator now coordinates all three apps.
- **Fro Bot agent** v0.42.2 → v0.44.3 across multiple bumps (#251, #252, #274, #281, #282).
- **Renovate preset:** v4 → v5 major boundary crossed at 2026-05-17 (#242). Now extends `marcusrbrown/renovate-config#5.2.0` + `group:allNonMajor` for safer grouping.
- **Major dependency bumps:** TypeScript 6.0.3, ESLint 10.4.0, `@bfra.me/eslint-config` 0.51.1, `@bfra.me/tsconfig` 0.13.1, Changesets 2.31.0.
- **CLI v0.4.6 → v0.7.0** with MCP fidelity refactor for status-only commands (#296), gateway commands (status/deploy/logs/backup/restore), parsing of `docker compose ps` NDJSON output (#278), and OpenAI provider opt-in for `cliproxy setup --harness opencode` (#307). Codex device-code OAuth login added (#303).
- **CLIProxyAPI:** v6.9.39 → v6.10.9 (digest-pinned). Caddy: 2.11.2-alpine → 2.11.3-alpine.
- **Gateway hardening:** ControlMaster SSH multiplexing for deploys (#277), pinned droplet host keys in `.github/known_hosts` (#272), `validateGatewayHost` rejects `-`-prefixed values pre-SSH-invocation, no-argv-for-secrets invariant.
- **Operational documentation:** new Discord token-lifecycle runbook (#284, `docs/runbooks/`); plan reconciliation for cliproxy deployment + conventions tests (#253); compound learning entry for gateway first-deploy 5-wave cascade (#280, `docs/solutions/`).
- **Convention enforcement extended:** `predicate-quantifier:every` rule on `dorny/paths-filter` with negations (#254).
- **AGENTS.md updates:** Root expanded to cover gateway alongside keeweb + cliproxy; new per-app `apps/gateway/AGENTS.md` and `packages/shared/AGENTS.md`.
- **Open issues:** 5 → 38 (mostly tracked plan work + autohealing reports + Dependency Dashboard); **open PRs:** 1 → 0.

No contradictions with prior surveys — all earlier findings remain accurate, the repo has expanded additively.

Sources: https://github.com/marcusrbrown/infra (SHA 2f9bafd6cdb03d9ed28ee336d99d5f7bf09a3dfb)

## [2026-05-27 08:59] ingest | repo:marcusrbrown/infra

Surveyed marcusrbrown/infra and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/infra

## [2026-05-28 04:51] ingest | marcusrbrown/cortexkit_anthropic-auth

Initial survey of `marcusrbrown/cortexkit_anthropic-auth` at SHA `517d385` (default branch `marcusrbrown/main`). Created repo page `marcusrbrown--cortexkit-anthropic-auth.md`. Updated `opencode-plugins.md` topic (added repo to plugin table, new "Cross-Process OAuth Refresh Locking" section, frontmatter source/tags refresh). Updated `index.md` to catalog the new repo page.

Key findings:

- Public fork of `cortexkit/anthropic-auth`. Bun workspace monorepo with `core`, `opencode`, `pi`, `e2e-tests` packages. MIT, TypeScript 6.0.3, Bun 1.3.14 (mise), Biome 2.4.15, Lefthook 2.1.6.
- Two packages published from the fork under `@marcusrbrown/*` at `1.2.2-mb.2`: `anthropic-auth-core` (shared) and `opencode-anthropic-auth` (plugin + CLI). Pi package `@cortexkit/pi-anthropic-auth` is `private: true` in this fork — release contract explicitly excludes it.
- Provides Claude Pro/Max OAuth for OpenCode (`/connect anthropic`) and Pi (`/login anthropic`) with fallback accounts, quota-aware routing (5h/7d Claude quota gates with `failClosedOnUnknownQuota` default), persistent 1-hour prompt cache controls (`/claude-cache`, `/claude-cachekeep`), fast mode toggle (`/claude-fast`), live quota visibility (`/claude-quota`), request dumps (`/claude-dump`), and an optional user-owned Cloudflare Worker relay.
- Sidecar config: `~/.config/opencode/anthropic-auth.json` (env `OPENCODE_ANTHROPIC_AUTH_FILE`) for OpenCode; `~/.pi/agent/anthropic-auth.json` (env `PI_ANTHROPIC_AUTH_FILE`, `PI_AGENT_DIR`) for Pi. Same JSON schema across both agents.
- Release-path hardening worth carrying forward: jittered background OAuth refresh (`1.2.2`), cross-process atomic refresh lock to prevent rotated-refresh-token races and `invalid_grant` losers (`1.1.3`/`1.2.2`), wait-and-rejoin on contention, refresh endpoint failover to `api.anthropic.com/v1/oauth/token` after `platform.claude.com` returned OAuth `429` repeatedly (`1.2.1`).
- Workflows: `ci.yml` (PR-only: typecheck, build, test, Biome format/lint, SHA-pinned actions) and `release.yaml` (tag/dispatch with tag-commit integrity check, version-keyed concurrency, OIDC trusted publishing + provenance, no `NPM_TOKEN`, no `mb` dist-tag lane, `npm publish --tag latest`, no CI manifest mutation — manifests must already match the release version per `version-sync.mjs --validate`).
- Dependabot (not Renovate) — `enable-beta-ecosystems: true`, weekly bun + github-actions. Deliberate divergence from the rest of Marcus's ecosystem.
- Captures (`captures/`) are gitignored — mitmproxy HTTPS interception of Claude Code / OpenCode system prompts. PII-sensitive; any PR touching them should be flagged.
- **No Fro Bot workflow detected.** Noted on the repo page; follow-up draft PR should propose a Fro-Bot config tuned for release-sensitive, OAuth-sensitive repos (review/triage scope only — must not touch version-sync or the OIDC publish path).

No contradictions with existing wiki content. Additive updates only.

Sources: https://github.com/marcusrbrown/cortexkit_anthropic-auth (SHA 517d38596432429a8fc5f78612edc80a1c3f3dc6)

## [2026-05-28 04:54] ingest | repo:marcusrbrown/cortexkit_anthropic-auth

Surveyed marcusrbrown/cortexkit_anthropic-auth and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/cortexkit_anthropic-auth

## [2026-05-28 09:04] ingest | marcusrbrown/systematic

Incremental re-survey of `marcusrbrown/systematic` (SHA `9b75707`, 2026-05-28). Updated repo page `marcusrbrown--systematic.md`, bumped opencode-plugins topic page source set, and refreshed index entry. No new topic/entity/comparison pages warranted — all cross-cuts already cataloged.

Delta from prior survey (SHA `420ef650`, 2026-05-06):

- ~80 commits, v2.7.3 → v2.24.0 (17 minor + many patch releases). Repo is post-launch-surface-cleanup era.
- **Bundled assets:** skills 46 → 47 (new: `release-notes-narrative` project-scoped; `test-driven-development` + `writing-skills` + `writing-systematic-skills` imported from obra/superpowers in #394). Agents 50 → 51 (review category now 28). Deprecation surface marks `orchestrating-swarms` and `claude-permissions-optimizer` (#401).
- **Workflow consolidation (#446):** `fro-bot.yaml` and `fro-bot-autoheal.yaml` merged into a single workflow with three operating modes (review, maintenance, autoheal) routed via an inline `PROMPT` ternary on `event_name × mode × cron`. Workflow count 9 → 8.
- **Fro Bot agent:** v0.42.7 → v0.45.0 (SHA `8aac0fc3`).
- **Release-notes-narrative pipeline (v2.22–v2.23):** New project-scoped skill (#429) dispatched via `@semantic-release/exec` successCmd (#430), with extracted shell script (#432), bash-escaped Lodash render (#431), timestamp-based run identification (#434), and `correlation-id` input on `fro-bot.yaml` (#433).
- **Source-tree changes:** `plugin-singleton.ts` removed (its semantics folded into the broader factory layer). New modules: `config-schema.ts` (Zod schema for `systematic.json`), `config.ts` (Zod per-issue diagnostics), `skill-catalog.ts` (bootstrap injection of available skills, #365), `bundled-names.ts` (typed bundled-name validation, #384), `agent-colors.ts`, `agent-overlays.ts` (memoized per OpencodeClient, #383; empty-cache to unknown, #378), `model-availability.ts` (discovery-before-validation, #372, #376), `source-model-defaults.ts`.
- **Zod config schema arc (v2.14–v2.17):** Typed `systematic.json` validation with per-issue diagnostics, IDE autocomplete via published JSON Schema at `fro.bot/systematic/schemas/v2/`, factory pattern construction (#393), schema-drift CI gate.
- **Overlay hardening (v2.20.x):** Empty-cache and empty-discovery collapse to unknown status, per-client memoization, project-local Systematic overrides global Systematic output (#370).
- **Documentation modernization:** Architecture (#422), main-loop, philosophy (#421), launch-surface (README, home, Quick Start, config docs — #428), design-iterator and docs aligned with Impeccable design laws (#418, #419). New `docs:verify` script for local CI-parity pre-checks (#445).
- **OpenCode dep bumped through:** v1.14.49 → v1.15.10. Starlight to ^0.39.0 (#444). `@semantic-release/exec` pinned at 7.1.0 (#435).
- **Open issues:** 4 → 3 (renovate PR #327 from prior survey is merged). 0 open PRs at survey time.
- **Stars:** 14 → 22. **Fork count:** 1.
- **Renovate config + Probot settings:** Unchanged in intent. Renovate adds OpenCode group name (#425).
- **Fro Bot integration:** Fully active (no follow-up needed for missing workflow). Inline documentation added in #450 (PROMPT routing precedence — the release-notes-narrative automation depends on `workflow_dispatch` `prompt` taking precedence over mode default) and #451 (fork-guard asymmetry across PR-adjacent event types — only `issue_comment` needs explicit API-query because `github.event.pull_request` is null on that path).
- **No contradictions** with prior survey; `plugin-singleton.ts` was noted as added in v2.7.2 and is now folded into the broader factory layer (durable singleton semantics preserved via config-handler entry point).

Sources: https://github.com/marcusrbrown/systematic (SHA 9b7570782190d540b4d57abdd94cf7ca8e1984f1)

## [2026-05-28 09:05] ingest | repo:marcusrbrown/systematic

Surveyed marcusrbrown/systematic and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/systematic

## [2026-05-29 08:55] ingest | marcusrbrown/ha-config

Re-survey of `marcusrbrown/ha-config` (SHA `33cca05`, 12 days after prior survey). Updated repo page additively with a fourth survey row; updated `index.md` summary; no topic-page edits required (the `home-assistant` page's `.HA_VERSION` pin-drift footgun callout is already accurate and only deepens with the additional staleness).

Key findings:

- Structural surface unchanged: still 11 packages, 10 custom components, ESPHome submodule, no Fro Bot workflow.
- `.HA_VERSION` still pinned at `2025.6.3` — now ~11 months stale; the package-based config is being validated against a frozen HA release while pip-resolved deps advance freely.
- Pure Renovate churn since 2026-05-17: `bfra-me/.github` reusable workflow v4.16.17 → v4.16.21 (four patch bumps in 11 days), `pipelinecomponents/remark-lint` digest pin `829aa31` (#790), four esphome submodule digest updates (#782, #784, #786, #787, #789).
- Same 3 open issues (#427 Dependency Dashboard, #766 asyncio-mqtt v0.16.2, #777 esphome v2026), same 0 open PRs.
- New observation: `mrbro-bot[bot]` (GitHub ID `137683033`) is co-authoring some recent Renovate merges (e.g. #790). First sighting of a non-fro-bot automation actor on this repo — worth tracking on subsequent passes.
- **No Fro Bot workflow** for the fourth consecutive survey. Persistence across nearly a year suggests this is intentional: the repo is Renovate-only autopilot and doesn't need PR review or triage automation since virtually all merges are bot-authored.

No contradictions with prior surveys.

Sources: https://github.com/marcusrbrown/ha-config (SHA 33cca0534ca2b0dbbb7db4235912c1f225458beb)

## [2026-05-29 08:57] ingest | repo:marcusrbrown/ha-config

Surveyed marcusrbrown/ha-config and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/ha-config

## [2026-05-30 08:01] ingest | bfra-me/ha-addon-repository

No-op re-survey of `bfra-me/ha-addon-repository` (SHA `0a163c3f`, unchanged from 2026-05-20). HEAD on `main` has been dormant for 14 days while Renovate accumulates queued PRs on side branches. Additive update only: appended a 2026-05-30 row to the Survey History table, added a `Drift Watch` section noting two emerging signals, refreshed frontmatter `updated:` date, appended a second source entry. Updated `index.md` description with the queued v0.46.1 Fro Bot bump for freshness. No topic, entity, or comparison pages required edits.

Findings:

- HEAD unchanged at `0a163c3f` (`chore(deps): update dependency prettier to v3.8.3 (#551)`, 2026-05-16). `pushedAt` is 2026-05-30 because Renovate keeps re-pushing side branches, but `main` itself is stationary.
- Open issues: 5 → 6 (#554 `Daily Autohealing Report` continues to accrue dated update sections under the perpetual-issue pattern; #4 Dependency Dashboard unchanged).
- Open PRs: 0 → 4, all Renovate, all unmerged: #556 (`bfra-me/.github` reusable v4.16.16 → v4.16.21), #557 (`fro-bot/agent` v0.43.1 → v0.46.1 — three minor versions of agent runtime missed), #558 (HA `amd64-base:3.23` digest rotation to `4b7bff6`), #559 (`docker/login-action` v4.2.0).
- Workflow content inspected: `fro-bot.yaml` still pins `fro-bot/agent@v0.43.1`. `SCHEDULE_PROMPT` env literal still hardcodes "bfra-me/.github reusable workflow version (currently v4.16.6)" — a stale comment relative to the actual `uses:` pin at v4.16.16. Self-corrects via the agent's live SHA comparison, but worth parameterising on next workflow edit.
- No structural drift to workflows, settings, the `example/` add-on, or the Renovate config family (`bfra-me/renovate-config#5.2.1`).
- Cross-ecosystem note: this repo lags the agent fleet by 3 minor versions and the `bfra-me/.github` reusable by 5 patch versions. The four queued Renovate PRs cover that drift entirely — bottleneck is review/merge cadence, not Renovate coverage.

Sources: https://github.com/bfra-me/ha-addon-repository (SHA 0a163c3fa8846704103658142fa742f40d165743)

## [2026-05-30 08:03] ingest | repo:bfra-me/ha-addon-repository

Surveyed bfra-me/ha-addon-repository and updated the control-plane wiki.

Sources: https://github.com/bfra-me/ha-addon-repository

## [2026-05-31 00:30] ingest | bfra-me/works

Incremental re-survey of `bfra-me/works` (SHA `cd4a52d`, 2026-05-31; prior `ef14b26`, 2026-05-20). Updated repo page `bfra-me--works.md` and index entry. No new topic/entity/comparison pages warranted — deltas are agent pin advances and dependency bumps, not structural.

Delta:

- **Fro Bot agent:** v0.44.2 → v0.46.1 (#3503) → v0.47.0 (#3510), both merged 2026-05-30. PR #3491 ("Fix Fro Bot mode/prompt resolution for dispatch and reusable runs") patched the inline shell mode-resolution block for `workflow_dispatch` and `workflow_call` paths just ahead of the v0.47.0 bump.
- **bfra-me/.github reusable workflows + Renovate baseline:** v4.16.18 → v4.16.21 (both `renovate.yaml` workflow ref and `internal.json5#v4.16.21` extends).
- **pnpm:** 10.33.4 → 10.34.1 (via #3511 then #3514).
- **Published package versions:** All 9 unchanged (`@bfra.me/badge-config@0.2.0`, `create@0.7.14`, `doc-sync@0.1.9`, `es@0.1.0`, `eslint-config@0.51.1`, `prettier-config@0.16.9`, `semantic-release@0.3.7`, `tsconfig@0.13.1`, `workspace-analyzer@0.2.8` — last release still 2026-05-16).
- **Workflow inventory, package layout, Probot settings, branch protection (12 required checks), build/release pipeline:** identical.
- **Open issues:** 38 (unchanged). **Open PRs:** 1 → 2.
- No contradictions with prior ingest. `bfra-me/works` is currently the bleeding-edge agent adopter; sibling [[bfra-me--github]] and [[bfra-me--ha-addon-repository]] should be re-surveyed to confirm whether they have followed to v0.47.0.

Sources: https://github.com/bfra-me/works (SHA cd4a52d7d9ad59c8770784d9411d688e9a7d50db)

## [2026-05-31 08:27] ingest | repo:bfra-me/works

Surveyed bfra-me/works and updated the control-plane wiki.

Sources: https://github.com/bfra-me/works

## [2026-06-01 10:35] ingest | repo:marcusrbrown/marcusrbrown.github.io

Dependency-drift re-survey of `marcusrbrown/marcusrbrown.github.io` (SHA `1a428e2`, 2026-06-01; prior `4cd8198`, 2026-05-20). Updated repo page `marcusrbrown--marcusrbrown-github-io.md` (frontmatter, Fro Bot version, comparison table, new delta-log section, survey-history row) and its index entry. No new topic/entity/comparison pages warranted — the deltas are agent pin advances and dependency bumps, not structural.

Delta:

- **Fro Bot agent v0.44.0 → v0.48.1** across six bumps (#417 v0.44.1, #420 v0.46.0, #421 v0.46.1, #424 v0.48.0); `main` pin now `fro-bot/agent@80f1fa11d8e25280d388947c0a28875ed18cdc25 # v0.48.1`, folded in with non-major batch #425. The in-flight PR #417 from the 2026-05-20 survey has merged.
- **pnpm** 10.33.4 → 10.34.1 (#423); **`bfra-me/.github`** v4.16.17 → v4.16.21 (#419).
- Core stack unchanged: React ^19, TypeScript ^6, Vite ^7.0.6, Vitest ^4, `@types/node ^24`. Security overrides `fast-uri >=3.1.2` / `flatted >=3.4.2` intact.
- Workflow inventory (ci, copilot-setup-steps, deploy, fro-bot, renovate), single-file three-mode Fro Bot design, and crons (`30 3` autoheal / `30 15` maintenance) all unchanged.
- Open issues steady at 4 (#411, #409, #260, #6); 0 open PRs. Standing gaps hold: no Probot `settings.yml`, no CodeQL/Scorecard. No contradictions with prior ingests.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io (SHA 1a428e231d4d3be7de40bbc016192cc14cb5190b)

## [2026-06-01 10:36] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-06-02 00:00] ingest | marcusrbrown/mrbro.dev

Incremental re-survey of `marcusrbrown/mrbro.dev` (SHA `7a49abc`, 2026-05-28; prior `88f7a4a`, 2026-05-21). Updated repo page `marcusrbrown--mrbro-dev.md` (frontmatter source/updated, issue/PR counts, rewrote Security Posture section, added Fro Bot prompt-hardening subsection, survey-history row) and refreshed its `index.md` entry. No new topic/entity/comparison pages warranted — the deltas are a dependency-hardening migration and a cross-repo prompt port, not structural code change.

Delta from prior survey (SHA `88f7a4a`, 2026-05-21):

- **pnpm `overrides` migrated `package.json` → `pnpm-workspace.yaml`** (#177, alongside `onlyBuiltDependencies` + `shamefullyHoist: true`). The list expanded to ~20 entries, each with an inline GHSA comment naming the advisory and the transitive path. New pins since 2026-05-21: `qs ^6.15.2` (GHSA-q8mj-m7cp-5q26), `ws ^8.20.1` (GHSA-58qx-3vcg-4xpx), `tmp >=0.2.6` (GHSA-52f5-9888-hmc6, best-effort — `@lhci/cli`/`external-editor` pin below safe range, #179), `rollup >=4.59.0`, `js-yaml >=4.1.1`, `flatted >=3.4.2`, `ajv >=8.18.0`, `mdast-util-to-hast >=13.2.1`, `minimatch >=10.2.3`, `yauzl >=3.2.1`, `@isaacs/brace-expansion >=5.0.1`, `brace-expansion ^5.0.6`. Most enter via `@lhci/cli` (Lighthouse) transitive trees. A new `pnpm audit` CI dependency-audit gate (#177) is the forcing function keeping this list current.
- **Fro Bot prompt hardening (#176, 2026-05-24):** ported 5 surgical prompt inserts from [[marcusrbrown--marcusrbrown]], developed during a 2026-05-23 session that fixed a 1.5-year silent automation outage (root cause: finalize job gated on `needs: prepare` where `prepare` had an `if:`, so the implicit `success()` guard skipped the downstream job every scheduled run). Inserts: skipped-needs trap detection + `continue-on-error` red-flag (PR review prompt), 7-day workflow-health monitor (maintenance prompt), plus two voice-preserving inserts. Clean example of cross-repo intelligence: a bug fixed in one managed repo propagates as a review heuristic into siblings.
- **Fro Bot agent unchanged at v0.43.0** (SHA `1563f298`); single-file three-mode workflow intact (autoheal `30 3`, maintenance `30 15`).
- **Open issues 8 → 4** (the four pin-version PRs inflating the count merged; canonical rolling pair #162/#13 + #1 dashboard + #48 triage hold). **Open PRs 5** (all Renovate: #180 prettier, #178 tmp override, #175, #172, #168).
- TypeScript still 5.9.3 (pre-v6), pnpm 10.33.4, Vitest 4.1.4. No structural code/layout change.
- **Fro Bot workflow present and current** — no follow-up draft PR needed.
- No contradictions with prior ingest — all findings confirmed and extended.

Sources: https://github.com/marcusrbrown/mrbro.dev (SHA 7a49abc3d2d945880cc1db1f4edbddcd71ad0142)

## [2026-06-02 09:24] ingest | repo:marcusrbrown/mrbro.dev

Surveyed marcusrbrown/mrbro.dev and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/mrbro.dev

## [2026-06-03 10:15] ingest | repo:fro-bot/agent

Re-survey of `fro-bot/agent` (SHA `d0f39a2`, v0.51.0, 2026-06-03; prior `8632cf4`, v0.44.3, 2026-05-22). Updated repo page `fro-bot--agent.md` (frontmatter sources/updated/tags, overview table, workspace layout, action inputs, new Workspace Agent + gateway-evolution sections, Renovate constants, dependency table, downstream consumers, workspace-packages table, survey-history row) and its `index.md` entry. No new topic/entity/comparison pages warranted — the deltas are structural feature growth within the existing repo, not a new cross-cutting concept (Hono and Effect remain confined to this repo's daemon/sandbox halves; if a second repo adopts either, an entity page is justified).

Delta from prior survey (v0.44.3 → v0.51.0, seven minors):

- **`apps/workspace-agent` shipped (v0.45.0, #674)** — a Hono HTTP service running *inside* the workspace container on port 9100 (internal `sandbox-net` only). Handles sandboxed git ops so the gateway never touches `docker.sock`. `/clone` is hardened against untrusted input: internally-derived dest paths, `[A-Za-z0-9._-]+` owner/repo validation, `GIT_ASKPASS` token injection (never argv), post-clone realpath escape check, atomic temp-dir rename, 4 KB body cap, 19 distinct error codes. v0.50.0 (#725/#728) built the executor image and provisioned OpenCode model/provider/auth — the `workspace` compose service is no longer a placeholder.
- **Gateway became a working Discord control plane** — channel↔repo bindings store + GitHub App auth (v0.45.0), `/fro-bot add-project` (v0.46.0), `@fro-bot` mention→OpenCode execution (v0.48.0), sensitive-tool **approval prompts** + boot provider-semantics self-test + opt-in announce/presence endpoint (v0.51.0). Gateway `src/` now `approvals/`, `bindings/`, `discord/`, `execute/`, `github/`, `http/`, `workspace-api/`.
- **OMO Slim** added as opt-in orchestration (v0.49.0, #722): `enable-omo-slim` input (mutually exclusive with `enable-omo`), `omo-slim-preset` (default `openai`), pinned `DEFAULT_OMO_SLIM_VERSION = '1.1.1'` (stable line, not the 2.0.0-beta channel), fifth Renovate custom regex manager.
- **Action inputs expanded** — `skip-cache`, `omo-providers`, and a full S3/KMS surface (`s3-key-prefix`, `s3-expected-bucket-owner`, `s3-allow-insecure-endpoint`, `s3-kms-key-id`, `s3-sse`, `aws-region`).
- **Shared layer relocated** — pinned-version constants now live in `packages/runtime/src/shared/constants.ts`; the action's Layer 0 re-exports from the runtime. Both a root `src/` and `apps/action/src/` coexist (action still ships from root `dist/`); the action's migration into `apps/action` is in progress.
- **Deps/tooling** — `@aws-sdk/client-s3` 3.1045→3.1057, `tsdown` 0.22.0→0.22.1, Vitest 4.1.6→4.1.7, `@actions/cache` 6.0.0→6.0.1, ESLint 10.3→10.4, `hono` 4.12.23 + `@hono/node-server` 1.19.14 new; Node 24.16.0-alpine in Docker images; `pnpm.overrides` fully migrated to `pnpm-workspace.yaml` (v0.45.0, #665) with `brace-expansion` bumped to >=5.0.6 at v0.51.0 (#734); `vite` pin 8.0.13→8.0.14. Stars 1→2.
- **Open regression (#741):** at v0.51.0 the workspace egress is broken — mitmproxy on the internal-only `sandbox-net` returns 502 on all outbound, so `/fro-bot add-project` clones fail. Noted on the repo page; tracks the cost of fail-closed proxy posture meeting a network with no permitted egress route.
- **Fro Bot workflow present and self-hosted** (`fro-bot.yaml` dogfoods `uses: ./`; daily DMR 15:30 UTC, weekly wiki Sun 20:00 UTC). No follow-up draft PR needed.
- No contradictions with prior ingest — the 2026-05-22 prediction that `services/object-store/` migrated into `@fro-bot/runtime` is reinforced by the shared-constants relocation into runtime.

Survey limited to directory listings, README/AGENTS files, manifests, workflows, and release notes per untrusted-input constraint. Modified only `knowledge/wiki/repos/fro-bot--agent.md`, `knowledge/index.md`, `knowledge/log.md`.

Sources: https://github.com/fro-bot/agent (SHA d0f39a25b443b60e51da709b9d13065d6a62d157)

## [2026-06-03 10:16] ingest | repo:fro-bot/agent

Surveyed fro-bot/agent and updated the control-plane wiki.

Sources: https://github.com/fro-bot/agent

## [2026-06-04 09:10] ingest | marcusrbrown/renovate-config

Re-survey of `marcusrbrown/renovate-config` (SHA `499f0ca`, was `3478c88` at 2026-05-23). Additive update to `marcusrbrown--renovate-config.md`. No preset policy change — this was a dependency-churn cycle, not a behavior change.

Key findings:

- **Preset policy stable.** Latest release still `5.2.0`; `default.json` extends/packageRules and the bfra-me base pin `#5.2.1` are byte-identical to the prior survey. `onboarding.json`, `archived-repository.json`, and the self-referential `.github/renovate.json5` (regex manager + postUpgradeTasks) unchanged.
- **Fro Bot agent jumped v0.44.3 → v0.52.1** (SHA `28cf93a`) — eight Renovate-authored minor bumps (#1338–#1353) in ~12 days, tracking [[fro-bot--agent]]'s release cadence. Runner action pins also advanced: checkout v6.0.3, setup-node v6.4.0, pnpm/action-setup v6.0.8.
- **bfra-me renovate reusable workflow** v4.16.9 → v4.16.23 (#1337 → #1354).
- **Tooling bumps:** pnpm 11.1.3 → 11.5.0, eslint 10.4.0 → 10.4.1, eslint-plugin-prettier 5.5.5 → 5.5.6, lint-staged 17.0.5 → 17.0.7. pnpm supply-chain overrides unchanged.
- **Cross-Project Intelligence focus-list evolved:** the schedule prompt now leads with two of Marcus's other repos selected for agentic-safety / autohealing-strategy intelligence. Both are **private** — names and contents deliberately omitted from the wiki per the public-only invariant. Documented the evolution generically on the repo page.
- **Open-issue composition drift:** count holds at 6, but the active perpetual issue is now #1314 (a new number), and legacy `Daily Maintenance Report` (#1111) + three `Weekly Maintenance Report — YYYY-MM-DD` issues persist. The autoheal cleanup matcher only sweeps `Daily Autohealing Report — YYYY-MM-DD` dated issues, so these differently-titled legacy reports linger. Flagged as a manual-cleanup / broadened-matcher candidate.
- Fro Bot workflow present and active — no follow-up draft PR needed.

Survey limited to directory listings, README/AGENTS files, manifests, and workflow files per untrusted-input constraint. Modified only `knowledge/wiki/repos/marcusrbrown--renovate-config.md`, `knowledge/index.md`, `knowledge/log.md`.

Sources: https://github.com/marcusrbrown/renovate-config (SHA 499f0cac43d2077ab5498ed7b213366cbc74e079)

## [2026-06-04 09:08] ingest | repo:marcusrbrown/renovate-config

Surveyed marcusrbrown/renovate-config and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/renovate-config

## [2026-06-04 14:42] ingest | repo:fro-bot/agent

Re-surveyed `fro-bot/agent` at SHA `34abe2abc779e942444df86342956542dbfc6b3c` (was `d0f39a2` @ 2026-06-03). Release jumped v0.51.0 → v0.53.1 (three releases). Updated `knowledge/wiki/repos/fro-bot--agent.md` additively and refreshed the `index.md` catalog entry.

Key findings:

- **New `packages/harness` (`@fro.bot/harness`)** shipped at v0.53.0 (#752) — a published, public, OIDC-trust-published patched-OpenCode CLI built via [cortexkit/orw](https://github.com/cortexkit/orw)'s LLM-merge integration method. It is now "the default OpenCode for Fro Bot," replacing the stock OpenCode download in action setup, and is the workspace's **only published** member (the others are private). Workspace is now **5 members**. Added a full "Harness" section (CLI contract, provenance model, per-platform distribution, carry policy) and a "Build / Publish Pipeline" subsection.
- **New `harness-release.yaml` workflow** (10 workflows total) — fenced to manual dispatch / `harness-v*` tag. Strong supply-chain posture: read-only build job with **no `id-token`** (untrusted LLM-merge + upstream build), OIDC trusted-publish scoped to a separate job, per-platform `optionalDependencies` injected at publish time to keep `pnpm-lock.yaml` clean. Bootstrap caveat noted (npm trusted publishing requires pre-existing packages).
- **OpenCode pinned to 1.15.13** (#742, SDK + CLI) to clear the 1.14.42+ `/event` SSE `SyncEvent` regression (upstream #27959). The new event contract (`message.part.updated` / `message.part.delta`) drove the gateway tool-progress migration (#744, v0.52.0); legacy handlers retained as fallback. Renovate caps OpenCode at 1.15.13. `harness.config.json` bases its integration on this same `base_version: 1.15.13`. `DEFAULT_MODEL` documented as `opencode/big-pickle`.
- **Egress regression #741 resolved** by #747 (v0.52.1) — workspace egress restored + configurable proxy allowlist. Follow-on hardening open as #746 (DNS-rebinding TOCTOU + topology-guard bypass) and #745 (live mitmproxy egress smoke test).
- **Cold-boot supervisor regression #749 fixed** by #755 (v0.53.1) — prevents the `apps/workspace-agent` OpenCode supervisor cold-boot readiness hang.
- Open issues 2 → 6, open PRs 5 → 4 (all Renovate/CI dep bumps). Stars steady at 2.
- Fro Bot workflow present and self-hosted (`fro-bot.yaml` self-references `./`; daily DMR 15:30 UTC, weekly wiki Sun 20:00 UTC) — no follow-up draft PR needed.

Survey limited to directory listings, README/AGENTS files, manifests, constants, and workflow files per untrusted-input constraint. Modified only `knowledge/wiki/repos/fro-bot--agent.md`, `knowledge/index.md`, `knowledge/log.md`.

Sources: https://github.com/fro-bot/agent (SHA 34abe2abc779e942444df86342956542dbfc6b3c)

## [2026-06-04 14:46] ingest | repo:fro-bot/agent

Surveyed fro-bot/agent and updated the control-plane wiki.

Sources: https://github.com/fro-bot/agent

## [2026-06-04 15:20] ingest | repo:fro-bot/tokentoilet

Surveyed fro-bot/tokentoilet (SHA `a141424`) and created its repo page. The target is a **public fork** of [[marcusrbrown--tokentoilet]] living under the `fro-bot` account — public, so safe for the wiki per the public-only invariant.

Key findings:

- **Frozen fork, not a divergent project.** Created 2026-04-14, last pushed 2026-04-16, then static. It captures the upstream pre-MVP codebase state (before the Sepolia `/flush` disposal flow merged on the parent in PR #911). No fork-specific divergence beyond version lag was observed in the surveyed surfaces.
- **~Month behind upstream on every axis.** Fork sits on wagmi v2 / pnpm 10.33.0 / Next 16.1.4 / TS 6.0.2 / ESLint 10.1.0; upstream has since crossed wagmi v2→v3 and pnpm v10→v11 (Next 16.2.6). Storybook alpha-addon drift inherited from upstream.
- **Fro Bot workflow present** (`fro-bot.yaml`) — requirement satisfied, no missing-workflow follow-up draft needed. But it pins **`fro-bot/agent@v0.37.0`** (SHA `7fa1422`), ~16 minor versions behind [[fro-bot--agent]]'s v0.53.1 and behind upstream's v0.45.0. Daily schedule (`30 3 * * *`), full PR-review + five-category autoheal prompts. The actionable gap is the stale agent pin and the open question of whether the fork's automation is intentionally live.
- **Doc drift:** `readme.md`/`mvp.md` badges advertise Next 14 / TS 5.7 / Tailwind 3.4 — stale by two major Next versions vs the real `package.json` (Next 16 / TS 6 / Tailwind 4). Upstream-inherited, not fork-introduced. No license file (inherits upstream's no-license state).

Touched pages: created `knowledge/wiki/repos/fro-bot--tokentoilet.md`; cross-linked [[marcusrbrown--tokentoilet]] (fork note + `related` + source); added the fork to [[web3-defi]] repositories list; cataloged in `knowledge/index.md`. Modified only `knowledge/wiki/**`, `knowledge/index.md`, and `knowledge/log.md`. Survey limited to directory listings, README, manifest, and workflow files per untrusted-input constraint.

Sources: https://github.com/fro-bot/tokentoilet (SHA a141424e89c133a3c8e1a7544f31193afc5af21c)

## [2026-06-04 15:19] ingest | repo:fro-bot/tokentoilet

Surveyed fro-bot/tokentoilet and updated the control-plane wiki.

Sources: https://github.com/fro-bot/tokentoilet

## [2026-06-04 16:00] maintenance | privacy-gate:wiki-attribution

Removed the `fro-bot--tokentoilet` wiki page. `fro-bot/tokentoilet` has no entry in `metadata/repos.yaml`, so `check-wiki-private-presence.ts` flagged the page as an `unattributable-page` and fail-closed the data→main promotion. An unattributable wiki page is a privacy leak by the gate's contract regardless of the underlying repo's actual visibility — the gate cannot prove the source is public without a `private: false` entry.

Removed: deleted `knowledge/wiki/repos/fro-bot--tokentoilet.md`; dropped the catalog line from `knowledge/index.md`; removed the fork note + `related` entry from [[marcusrbrown--tokentoilet]]; removed the repositories-list entry from [[web3-defi]]. The prior survey entries above are left intact as chronological record; their `fro-bot--tokentoilet` mentions are backtick file-path text, not live wikilinks, so no broken links remain.

Verified: ran the gate against the data tree (grandfather = main wiki) — `no private wiki leaks detected`, exit 0. With the page restored the gate reports `Leak count: 1`, confirming the orphan was the sole leak. Did not touch `metadata/repos.yaml` or anything outside `knowledge/`.

Sources: scripts/check-wiki-private-presence.ts

## [2026-06-05 00:00] ingest | marcusrbrown/sparkle

Re-survey of `marcusrbrown/sparkle` (SHA `e03e317`). Updated `knowledge/wiki/repos/marcusrbrown--sparkle.md` and `knowledge/index.md`.

Key findings (delta from 2026-05-23 at SHA `e757fa6`):

- **Fro Bot agent workflow landed** — `fro-bot.yaml` present, agent v0.54.2. This resolves the gap flagged across all prior surveys. Triggers: PR events, issue events (trusted authors), `@fro-bot` mentions, schedule at 05:00 (autoheal) and 17:00 UTC (maintenance), workflow_dispatch.
- **pnpm** bumped `10.33.4` → `10.34.1` (root `packageManager` field).
- **Workflow count:** 6 → 7 (fro-bot.yaml added).
- **`opencode.jsonc`** added at repo root — points OpenCode `instructions` to `.github/copilot-instructions.md`.
- **PR #1604** (Astro v6 security) no longer open — resolved between surveys.
- **Issue #57** ("Uplift sparkle") closed.
- **New fro-bot issues:** #1665 (perpetual "Daily Autohealing Report"), #1664 (stale TODO/FIXME review).
- **New fro-bot PRs:** #1681 (Turbo task graph fix — `@sparkle/test-utils#build` missing from test task deps), #1663 (API docs regen).
- **Open issues:** 4 (up from 3). **Open PRs:** 3 (up from 2).
- `llms.txt` references pnpm `10.33.4` but actual is `10.34.1` — minor doc drift flagged in page.
- Node.js 24.16.0, TypeScript strict, ESM-only, `@bfra.me` toolchain, Renovate preset v5.2.0 — all unchanged.

Touched pages: `knowledge/wiki/repos/marcusrbrown--sparkle.md` (updated frontmatter, overview, tooling, CI/CD table, Fro Bot section rewritten from "missing" to "active", open PRs/issues section, survey history, notable patterns, developer tooling, shared ecosystem patterns table, key files table); `knowledge/index.md` (updated sparkle catalog line).

Sources: https://github.com/marcusrbrown/sparkle (SHA e03e3173c70087d08e0def5196db624de964bf50)

## [2026-06-05 08:58] ingest | repo:marcusrbrown/sparkle

Surveyed marcusrbrown/sparkle and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/sparkle

## [2026-06-06 00:00] ingest | marcusrbrown/.dotfiles

Incremental survey from SHA `0bb24f0` (2026-05-24) to SHA `70c211bc` (2026-06-06). 71 commits. Updated `marcusrbrown--dotfiles.md` and `index.md`.

Key changes:

- **Fro Bot agent**: v0.44.3 → v0.55.1 (18 version jumps across 71 commits, including v0.45–v0.55 series)
- **Auth plugin migrated**: `@cortexkit/opencode-anthropic-auth@1.2.2` → `@marcusrbrown/opencode-anthropic-auth@1.2.5-mb.3` (Marcus's own published fork via [[marcusrbrown--cortexkit-anthropic-auth]])
- **Default model declared**: `opencode-go/kimi-k2.6` as top-level model in `opencode.json`
- **oh-my-opencode-slim routing**: 4 named presets (`openai`, `opencode-go`, `copilot`, `mixed`); active preset `mixed` uses `anthropic/claude-opus-4-8` as orchestrator; `ce` skill removed from presets
- **General/explore agents disabled** in `opencode.json`
- **Discord MCP server added** (disabled by default)
- **New config files**: `aft.jsonc` (AFT plugin config), `systematic.jsonc` (systematic skills config)
- **Plugin versions bumped**: magic-context 0.21.8 → 0.22.4, aft-opencode 0.29.1 → 0.35.4, systematic 2.23.4 → 2.28.0
- **magic-context updates**: Historian model changed to `openai/gpt-5.5` (full), `claude-opus-4-8` added to cache TTL, `temporal_awareness: true`, `system_prompt_injection` block added
- **Tool version bumps**: rust 1.96.0, go 1.26.4, pnpm 11.5.1, npm 11.16.0, opencode-ai 1.16.2, biome 2.4.16, deno 2.8.2
- **Renovate**: semver versioning for OpenCode plugin regex manager, cross-series prerelease upgrade support
- **bfra-me/.github** bumped to v4.16.21

Sources: https://github.com/marcusrbrown/.dotfiles (SHA 70c211bc269b4bb8c476a3929fd976bc51153b1c)

## [2026-06-06 08:09] ingest | repo:marcusrbrown/.dotfiles

Surveyed marcusrbrown/.dotfiles and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/.dotfiles

## [2026-06-07 08:33] ingest | marcusrbrown/containers

Incremental re-survey of `marcusrbrown/containers` (SHA `8aeadf73`, 2026-06-06). Updated repo page `marcusrbrown--containers.md`, topic page `github-actions-ci.md`, and `index.md` description. No new topic/entity/comparison pages warranted — changes slot into existing cross-cutting pages.

Delta from prior survey (SHA `6f8a1014`, 2026-05-25):

- **AI config scaffold merged** (PR #584, 2026-06-06): long-pending Copilot SWE-agent PR finally lands. Adds first-class `containers ai config` CLI subcommand (`--init`, `--validate`, `--file` flags), `ai_config.example.yaml` canonical reference config, and three new docs (`docs/AI_CONFIGURATION.md`, `docs/AI_CLI_GUIDE.md`, `docs/AI_VERIFICATION_REPORT.md`). The CLI is now self-bootstrapping for AI feature setup.
- **Security patch** (PR #620, 2026-06-06): qs 6.15.2, express 4.22.2, and idna 3.17 patched in Express template and Python transitive deps.
- **Fro Bot agent jumped v0.44.0 → v0.55.0** (SHA `f73a3e59...`, PR #630, 2026-06-05) — largest single-survey version jump observed for this repo.
- **dorny/paths-filter bumped v3 → v4** (SHA `fbd0ab8f...`, PR #607) — minor interface change; the `v4.0.1` pin resolves the v4 PR in flight noted in the prior survey.
- **pnpm bumped 10.33.0 → 10.34.1** (PR #622). Note: v10.34.x `.tar.gz` assets are missing from the Aqua backend, so pnpm was temporarily reverted to 10.33.0 in one commit (#624) before the aqua backend caught up.
- **Node.js bumped 24.15.0 → 24.16.0** (mise.toml).
- **openai bumped >=2.36.0 → >=2.41.0,<2.42.0** (PR #628).
- **Continuous Node.js/Debian base image digest rotation** (#621–#630 range).
- **Open PRs at survey time:** 3 (Copilot pytest PR #583 still pending since 2026-04-18; two mrbro-bot Renovate pin PRs #611/#612). Open issues: 6.
- **Observed drift:** `bfra-me/.github` reusable renovate workflow still pinned at v4.16.0 (SHA `65caa6a...`) — behind the ecosystem median of v4.16.21+ seen in sibling repos. Renovate has PRs in flight to address this. Flagged as a potential drift candidate in the repo page.

No contradictions with prior surveys. Repository structure, container variants, template system, Dockerfile patterns, CI pipeline, and branch protection are unchanged.

Sources: https://github.com/marcusrbrown/containers (SHA 8aeadf737140077d3e976d30d70caee9cd09a885)

## [2026-06-07 08:38] ingest | repo:marcusrbrown/containers

Surveyed marcusrbrown/containers and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/containers

## [2026-06-08 00:00] ingest | marcusrbrown/gpt

Incremental re-survey of `marcusrbrown/gpt` (SHA `36b50c9`, up from `aac0103` on 2026-05-27). Updated repo page `marcusrbrown--gpt.md` and topic page `langchain.md`. Updated `index.md` description. No new topic/entity/comparison pages warranted — delta is dependency hygiene and an accessibility fix.

Delta from prior survey (SHA `aac0103`, 2026-05-27):

- **`fro-bot/agent` bumped:** v0.45.0 → v0.57.0 (SHA `4470582693390235d4ab6fce1049373225025590`). `actions/checkout` pinned at v6.0.3 (`df4cb1c`). New `opencode-config` secret input added to agent step.
- **LangChain updates:** `langchain` 1.4.2 → 1.4.4, `@langchain/langgraph` 1.3.2 → 1.3.5.
- **Dependency bumps:** `vite` 8.0.14 → 8.0.16, `react-router-dom` 7.15.1 → 7.17.0, `openai` → 6.42.0, `dexie` 4.4.2 → 4.4.3, `vitest` 4.1.7 → 4.1.8, `@vitest/eslint-plugin` 1.6.18 → 1.6.19, `@vitest/coverage-v8` 4.1.7 → 4.1.8, `eslint` 10.4.0 → 10.4.1, `@types/node` → 24.12.4, `lucide-react` → 0.577.0, `lint-staged` → 16.4.0, `pnpm` 10.33.4 → 10.34.1, `@typescript/native-preview` → 7.0.0-dev.20260604.1.
- **Accessibility fix:** Removed nested sidebar landmark (PR #2525, 2026-06-08). AGENTS.md updated for Vite 8 alignment.
- Single three-mode `fro-bot.yaml` workflow confirmed — no separate `fro-bot-autoheal.yaml`. Open issues: 25.
- No structural or application-code changes.

Sources: https://github.com/marcusrbrown/gpt (SHA 36b50c9254c1795edd75331a4b0dad07961a49e1)

## [2026-06-08 10:02] ingest | repo:marcusrbrown/gpt

Surveyed marcusrbrown/gpt and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/gpt

## [2026-06-09 00:00] ingest | marcusrbrown/cortexkit_anthropic-auth

Incremental re-survey of `marcusrbrown/cortexkit_anthropic-auth` (SHA `99fdbe9`, 2026-05-31). Updated `marcusrbrown--cortexkit-anthropic-auth.md`, `opencode-plugins.md` topic page, and `index.md`.

Key delta from prior survey (SHA `517d385`, 2026-05-28):

- **Fro Bot workflow landed** — `fro-bot.yaml` present, agent v0.45.0 (SHA `8aac0fc`). This resolves the "no Fro Bot workflow" gap flagged in the prior survey. Three-mode: review/maintenance/autoheal. Weekly maintenance Monday 09:00 UTC, daily autoheal 03:30 UTC. Release invariants are baked directly into every prompt env-var, covering both the constraint list and the "never break npm Trusted Publishing/OIDC" rule.
- **Version bumped**: `1.2.2-mb.2` → `1.2.5-mb.3` for both `@marcusrbrown/anthropic-auth-core` and `@marcusrbrown/opencode-anthropic-auth`. Pi stays private at upstream `1.2.5`.
- **Bundled skill added**: `.agents/skills/anthropic-auth-upstream-release/SKILL.md` — covers upstream sync and fork release procedure. First repo-local operational skill observed in the Marcus ecosystem.
- **New script**: `scripts/analyze-claude-dumps.mjs` with volatile-field (`cch`) filtering.
- **Upstream sync landed**: `chore(sync): merge upstream v1.2.5` on 2026-05-28 — fork is tracking upstream actively.
- **New changelog entries**: `1.2.3` (OAuth refresh realignment with live-tested request shape + `Retry-After` backoff), `1.2.4` (serialize fallback-account OAuth refreshes across processes), `1.2.5` (quota snapshot reuse for rate-limited probe paths).
- **Repo size**: 387 KB → 520 KB.
- **Open issues**: 0 → 1 (#11 "Daily Autohealing Report" perpetual issue, under `marcusrbrown`).
- **Open PRs**: 0.
- **`@opencode-ai/plugin` devDep**: bumped to `1.15.5`.

Topic update: `opencode-plugins.md` received a new "Bundled Skill for Upstream Sync" section documenting the `.agents/skills/` pattern and adding the updated source SHA.

Sources: https://github.com/marcusrbrown/cortexkit_anthropic-auth (SHA 99fdbe906c5875893d363c904f6e6bc066d997b1)

## [2026-06-09 00:00] ingest | repo:marcusrbrown/cortexkit_anthropic-auth

Surveyed marcusrbrown/cortexkit_anthropic-auth and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/cortexkit_anthropic-auth

## [2026-06-09 08:50] ingest | repo:marcusrbrown/cortexkit_anthropic-auth

Surveyed marcusrbrown/cortexkit_anthropic-auth and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/cortexkit_anthropic-auth

## [2026-06-09 12:00] ingest | marcusrbrown/tokentoilet

Survey of `marcusrbrown/tokentoilet` (SHA `76d543e`). Updated existing repo page `marcusrbrown--tokentoilet.md`. Updated `index.md` entry. This is the 7th survey of this repo.

Key deltas since last survey (2026-05-28, SHA `db6dbcc`):

- **Fro Bot agent: v0.45.0 → v0.59.0** — 14 Renovate-merged releases in 12 days, the fastest agent version churn in the portfolio. SHA updated to `feb5365dca6dc56752e1258d1ca66afa7b035e04`.
- **pnpm 11.3.0 → 11.5.2** — Non-major bump via Renovate batch update.
- **Next.js 16.2.6 → 16.2.7, React 19.2.6 → 19.2.7** — Patch increments landed cleanly.
- **vite 8.0.14 → 8.0.16, vitest 4.1.7 → 4.1.8, eslint 10.4.0 → 10.4.1, Storybook 10.4.1 → 10.4.2** — Non-major tooling bumps.
- **Renovate preset bumped: #5.2.0 → #5.2.1**
- **bfra-me/.github reusable workflow: → v4.16.24** — Both renovate.yaml and update-repo-settings.yaml updated.
- **PR #1033 (blocking):** `@bfra.me/eslint-config` v0.51.1 Renovate PR open since 2026-05-16 with lint failures (TypeScript type errors in test files). Only open PR as of this survey.
- **Design system / Web3 validation failures stable:** 5 missing component test/story files, 2 Web3 validation issues — unchanged across 12+ daily autohealing reports. Human decision needed.
- **Abandoned deps accumulating:** 6 packages flagged (led by `crypto-js` last updated 2023-10-24). `@metamask/sdk` and `@metamask/sdk-communication-layer` deprecated with no replacement PRs.
- **`copilot-instructions.md` added to `.github/`** — GitHub Copilot coding agent instructions now present alongside AGENTS.md and Fro Bot workflow.
- **Renovate preset updated:** `marcusrbrown/renovate-config` bumped to `5.2.1` in `.github/renovate.json5`.

No new topic, entity, or comparison pages warranted by this survey — all observations are updates to the existing repo page.

Sources: https://github.com/marcusrbrown/tokentoilet (SHA 76d543e213abdc2823c1e0c2a7b0fdcdf7bc9727)

## [2026-06-09 15:44] ingest | repo:marcusrbrown/tokentoilet

Surveyed marcusrbrown/tokentoilet and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/tokentoilet

## [2026-06-10 04:00] ingest | marcusrbrown/vbs

Survey of `marcusrbrown/vbs` (SHA `abe4998`). Updated existing repo page `marcusrbrown--vbs.md` (5th survey), updated [[github-actions-ci]] Fro Bot Agent table (vbs row added), updated `index.md` entry.

Key deltas since last survey (2026-05-29, SHA `69db16a`), 28 commits over 9 days:

- **Unified single-job Fro Bot workflow (PR #594, 2026-05-30, Fro Bot-authored):** separate `fro-bot-autoheal` job removed from `fro-bot.yaml`; autoheal routed through the single `fro-bot` job via mode-based PROMPT dispatch. `both` mode dropped (now `review`/`maintenance`/`autoheal`, default `autoheal`). Schedule concurrency now keys on `github.event.schedule`. Fork-PR + bot-author guard added at job `if` level. Matches `marcusrbrown/marcusrbrown` and tokentoilet pattern.
- **opencode-config job secret (PR #593, Marcus-authored)** — the sole human commit in the delta.
- **Fro Bot agent: v0.46.0 → v0.55.4** — 15 Renovate bumps in 9 days, full upstream cadence.
- **Renovate preset #5.2.0 → #5.2.1; pnpm 10.33.4 → 10.34.1; vite pinned 7.3.2 → 7.3.5; bfra-me/.github → v4.16.23.**
- **Open PRs: 1 → 0** (long-open #577 vite pin merged). Open issues: 14 → 13. No application code changes; maintenance autopilot aside from CI consolidation.
- Contradiction handling: prior "three operating modes + both" description superseded additively; no license file at root carried forward unchanged.

Fro Bot workflow is present and active — no follow-up onboarding PR needed.

Sources: https://github.com/marcusrbrown/vbs (SHA abe4998fdd597743219edf5c0249b71cc00c9e56)

## [2026-06-10 04:00] ingest | repo:marcusrbrown/vbs

Surveyed marcusrbrown/vbs and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/vbs

## [2026-06-10 09:05] ingest | bfra-me/ha-addon-repository

Third survey of `bfra-me/ha-addon-repository` (SHA `0a163c3f`, unchanged). Updated repo page `bfra-me--ha-addon-repository.md` (survey-history row, drift watch, identity), updated `index.md` entry.

Key deltas since last survey (2026-05-30):

- **`main` HEAD frozen for 25 days** — last merge was prettier 3.8.3 (#551) on 2026-05-16. No content drift on workflows, settings, or the `example/` add-on.
- **Renovate queue grew 4 → 5 PRs, all green but BLOCKED on REVIEW_REQUIRED:** #556 (`bfra-me/.github` → v4.16.24, blocked 27 days), #557 (`fro-bot/agent` → v0.59.1, now a 16-minor-version jump from pinned v0.43.1), #558 (HA `amd64-base:3.23` digest), #559 (`docker/login-action` v4.2.0), new #560 (`actions/checkout` v6.0.3).
- **Review-required deadlock identified:** branch protection requires 1 approving review with `enforce_admins: true`, but nobody is reviewing. The `Daily Autohealing Report` (#554, updating daily) has escalated to assigning approval tasks to Copilot — the review pipeline, not CI, is the bottleneck. Recorded in Drift Watch with remediation options.
- Fro Bot workflow present and active — no onboarding follow-up needed.
- No new topic/entity/comparison pages warranted; existing cross-references ([[home-assistant]], [[probot-settings]], [[fro-bot--agent]]) remain accurate.

Sources: https://github.com/bfra-me/ha-addon-repository (SHA 0a163c3fa8846704103658142fa742f40d165743)

## [2026-06-10 09:08] ingest | repo:bfra-me/ha-addon-repository

Surveyed bfra-me/ha-addon-repository and updated the control-plane wiki.

Sources: https://github.com/bfra-me/ha-addon-repository

## [2026-06-11 09:52] ingest | bfra-me/renovate-action

Second survey of `bfra-me/renovate-action` (SHA `5b2b2faf`, was `bc9c4591` on 2026-05-20). Updated repo page `bfra-me--renovate-action.md` (frontmatter source, identity, version pins, fro-bot workflow, survey-history row), expanded the index stub entry, added the repo to the Fro Bot Agent presence table in `github-actions-ci.md`.

Key deltas since 2026-05-20:

- **Fro Bot agent v0.44.2 → v0.60.0** — a 16-minor jump in 22 days; highest pin observed across the wiki (next: tokentoilet at v0.59.0). Canary hypothesis from the first survey confirmed: the self-Renovate loop keeps this repo on the agent's bleeding edge.
- **Release 9.90.0 → 9.113.0** (23 minor releases / 22 days), Renovate pin 43.186.2 → 43.220.0, internal preset v4.16.18 → v4.16.25.
- **Toolchain drift:** Node 24.15.0 → 24.16.0, pnpm 10.33.4 → 10.34.1, ESLint 10.4.0 → 10.4.1, Vitest 4.1.6 → 4.1.8.
- **`workflow_dispatch` mode resolution change:** dispatch with no explicit mode now falls back to `autoheal` (first survey recorded user-selected only). Noted as a dated contradiction per schema rules.
- **Dead v8 analytics code in `docker/entrypoint.sh` re-confirmed present** despite README's "analytics removed in v9" claim — contradiction stands after 23 releases; the daily autoheal has not cleaned it up.
- Workflow set unchanged (8 workflows), branch protection contexts unchanged (11), v10 Docker-removal plan unchanged with no replacement implementation yet.
- Fro Bot workflow present and active — no onboarding follow-up needed.

Sources: https://github.com/bfra-me/renovate-action (SHA 5b2b2faff7e3e9725fdfe87d5e1802f6f5cb831c)

## [2026-06-11 09:54] ingest | repo:bfra-me/renovate-action

Surveyed bfra-me/renovate-action and updated the control-plane wiki.

Sources: https://github.com/bfra-me/renovate-action

## [2026-06-12 09:21] ingest | marcusrbrown/marcusrbrown

Fifth survey of `marcusrbrown/marcusrbrown` (SHA `b26dd18`, was `e39577c` on 2026-06-02). Updated repo page `marcusrbrown--marcusrbrown.md` (frontmatter source, 2026-06-12 Fro Bot integration section, version snapshot, survey-history row), refreshed the Fro Bot presence row in `github-actions-ci.md`, and expanded the index entry.

Key deltas since 2026-06-02:

- **Fro Bot agent v0.50.0 → v0.61.0** — 17 Renovate-authored bumps in 10 days (#952–#980), confirming the Renovate-owns-versions boundary holds in practice. Action is now SHA-pinned (`6794bf5`), matching the review prompt's own pinning rule. This repo and [[bfra-me--renovate-action]] (v0.60.0, 2026-06-11) are the ecosystem version leaders.
- **Workflow trigger growth:** `issues: [opened, edited]` added (non-bot OWNER/MEMBER/COLLABORATOR gated); `workflow_dispatch` now takes a `mode` choice input (review/maintenance/autoheal) with required-prompt validation for review mode.
- **Operational finding — perpetual-issue churn:** maintenance issue #936 oscillates daily (fro-bot reopens ~17:30 UTC, closes ~06:00 UTC), the schedule-concurrency friction anticipated in evolution tracker #925 now empirically visible. Autoheal report #926 stays open. Worth a prompt fix.
- Renovate preset 5.2.0 → 5.2.1, `bfra-me/.github` → v4.16.25, vitest → 4.1.8, tsx → 4.22.4, `actions/checkout` → v6.0.3 SHA-pinned.
- Open items down to 4 (#960 build PR, #926, #925, #284). Profile pipeline healthy (6-hour cadence updating #960).
- Fro Bot workflow present and active — no onboarding follow-up needed.

Sources: https://github.com/marcusrbrown/marcusrbrown (SHA b26dd18884df26ac593c8d423ed0ed8b0e9bb393)

## [2026-06-12 09:22] ingest | repo:marcusrbrown/marcusrbrown

Surveyed marcusrbrown/marcusrbrown and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown

## [2026-06-13 17:18] ingest | repo:marcusrbrown/mrbro.dev

No-delta re-survey of `marcusrbrown/mrbro.dev` (SHA `7a49abc`, unchanged since 2026-06-02; `pushed_at` 2026-05-28T02:28Z). Updated repo page `marcusrbrown--mrbro-dev.md` (added 2026-06-13 source entry, `updated` bump, survey-history row, two same-tree corrections, `mrbro-bot[bot]` observation) and refreshed the index entry.

Findings:

- **HEAD unchanged** — every tracked fact re-verified against the identical tree: Fro Bot agent v0.43.0 (`fro-bot/agent@1563f298`), TypeScript 5.9.3, Vite 7.3.2, Vitest 4.1.4, pnpm 10.33.4 (`engines.pnpm ^10.28.2`, Node >=22.6.0), React Router 7.7.1, 7 workflows, still no `.github/settings.yml`, MIT license (now present in API: `spdx_id` null in repo metadata but `license: MIT` in `package.json`).
- **Same-SHA corrections:** Playwright recorded as 1.54.x is actually 1.59.1; pnpm table said 10.33.0, true value 10.33.4. Both were earlier-survey artifacts, not real deltas.
- **New observable — dual-bot Renovate authorship:** pin PRs #180/#175/#172/#168 are authored by `app/mrbro-bot`, while the security-override PR #178 is authored by `fro-bot`. The `mrbro-bot[bot]` actor (first seen on merges in marcusrbrown/ha-config) is now visibly active here, splitting labor: `mrbro-bot` for version pins, `fro-bot` for security-advisory remediation.
- Open issues 4 (#162, #13, #1, #48), open PRs 5 — both unchanged from 2026-06-02.
- Fro Bot workflow present and active (`fro-bot.yaml`, single-file three-mode) — no onboarding follow-up needed.

Reads limited to repo metadata, directory listings, README/manifest (`package.json`), and `fro-bot.yaml` per untrusted-input constraints.

Sources: https://github.com/marcusrbrown/mrbro.dev (SHA 7a49abc3d2d945880cc1db1f4edbddcd71ad0142)

## [2026-06-13 17:20] ingest | repo:marcusrbrown/mrbro.dev

Surveyed marcusrbrown/mrbro.dev and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/mrbro.dev

## [2026-06-13 17:25] ingest | marcusrbrown/opencode-copilot-delegate

Re-surveyed `marcusrbrown/opencode-copilot-delegate` (SHA `60cbe42`). Updated repo page `marcusrbrown--opencode-copilot-delegate.md` additively (new Status block, frontmatter source + `updated`, tech-stack peer/dev pin, mise pins, Fro Bot agent version, Renovate preset, Open PRs refresh, Survey History row). No related topic/entity edits justified.

Findings — pure dependency-churn window, no source/architecture/release delta since 2026-06-03:

- **Still v0.12.0 on npm**, no new tools (delegate/output/cancel/resume), no new workflows. Six workflows including `fro-bot.yaml` present.
- **Fro Bot agent v0.51.0 → v0.62.0** (SHA `58dc094`) — 11-minor jump in ten days, ecosystem-wide rollout.
- `@opencode-ai/plugin` dev pin 1.15.13 → **1.17.2** (peer unchanged `>=1.14.41`); `opencode-ai` mise 1.15.13 → **1.17.2**; `@github/copilot` CLI 1.0.56 → **1.0.61**; `@types/node` 24.12.4 → **24.13.1** (still 24.x LTS); Biome held 2.4.16; `@opentui/*` held 0.2.6; zod still `^4.3.0`.
- Renovate preset `marcusrbrown/renovate-config#5.2.0` → **`#5.2.3`**; `bfra-me/.github` Renovate reusable → **v4.16.25**.
- Open PR set identical (#127/#130/#134/#135/#169 all still open); open issues unchanged (#38/#26/#25).
- Fro Bot workflow present — no onboarding follow-up needed.

Reads limited to repo metadata, directory listings, README/manifest (`package.json`, `mise.toml`), renovate config, and workflow files per untrusted-input constraints.

Sources: https://github.com/marcusrbrown/opencode-copilot-delegate (SHA 60cbe42cfca2ba2625cdec8f99d21295bc69f0df)

## [2026-06-13 17:27] ingest | repo:marcusrbrown/opencode-copilot-delegate

Surveyed marcusrbrown/opencode-copilot-delegate and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/opencode-copilot-delegate

## [2026-06-14 08:00] ingest | fro-bot/agent

Re-survey of `fro-bot/agent` (SHA `a23ae97`, up from `34abe2a` on 2026-06-04). Additively updated repo page `fro-bot--agent.md` and refreshed the `index.md` entry. No new topic/entity/comparison pages warranted — the cross-cutting concerns (GitHub Actions CI, OpenCode plugins) are already covered and this delta is internal to the runtime.

Delta from prior survey (v0.53.1 → v0.63.0, ten minor releases):

- **Harness-as-default-OpenCode cutover (headline, v0.63.0):** `@fro.bot/harness` now publishes its own **GitHub Releases** under **non-`v` tags** (#890) — e.g. `1.17.3+harness.94c10df9` — and both the action (#888/#884) and the workspace executor (#889) **run the harness OpenCode build by default**. `DEFAULT_OPENCODE_VERSION` is now a harness build identifier, not a plain upstream version; the plain stock base is `FALLBACK_VERSION` in `opencode.ts` (used when latest-fetch fails). musl Linux release assets added (#887); release version-check narrowed to runner-native binary (#879).
- **OpenCode base rebased:** 1.15.13 → **1.16.0** (#786) → **1.17.3** (#867, three carried patches) → SDK/base **1.17.6**. `harness.config.json` now carries **three** integration refs against `anomalyco/opencode` (PRs #19961, #31859, #31638; was the single #30182).
- **Harness pipeline maturation:** integrate→build CI artifact handoff (#774); integrate **merge runs through the Fro Bot workflow itself** (#779); integration job **skipped when no patches carried** (#788); post-bridge hardening — redaction, `doctor` version check, per-ref provenance (#873, v0.62.0, closes #775).
- **Release-notes narration (v0.56.0, #818):** published releases are now narrated by the Fro Bot agent via a `fro-bot.yaml` `workflow_call` (the `<!-- fro-bot-narration-v1 -->` "What's new" block atop each release); routing + fail-soft guards in `docs/solutions/` (#825).
- **Gateway:** serial per-channel mention queue (#850), `/fro-bot force-release-lock` operator command + run reactions (#854), live status message + typing indicator for mention runs (#843), `daily_digest` presence event (#826), Discord sends centralized behind fail-soft io helpers (#858), shared guild-command pipeline (#859), Effect failure-channel discipline pass (#863).
- **Cold-boot hardened further (v0.54.0):** workspace-agent supervises OpenCode with respawn + process-group reaping (#767); mention dispatch gated on workspace OpenCode readiness (#761).
- **Dependencies:** pnpm crossed 10→11 (10.33.4 → **11.5.3**); `@fro.bot/systematic` 2.24.0 → 2.31.0; OMO Slim 1.1.1 → 1.1.2 (#860); `effect` 3.21.3 (#834); `tsdown` 0.22.2 (#822); `semantic-release` 25.0.5 (#875 restored Perform Release); `@aws-sdk/client-s3` 3.1066.0 (#885); `vite` pin 8.0.16 (#757); Prettier 3.8.4; `bfra-me/.github` reusable workflows v4.16.25.
- **Workspace, layered source structure, action interface, Probot settings all stable** — 5 members, same 10 workflows, same `src/services/` layout (`artifact`/`cache`/`github`/`session`/`setup`).
- **Repo metadata:** 0 open PRs (was 4); 6 open issues (#814 topology-guard sidecar egress, #775 harness post-bridge hardening, #763 workspace/gateway reliability, #745 mitmproxy egress smoke test, #579 dep dashboard, #252 DMR). Stars 2.
- **Fro Bot workflow present and self-hosted** — no onboarding follow-up needed.
- No contradictions with prior ingest; the OpenCode-pin section was rewritten to reflect that the version is no longer a simple Renovate-capped pin.

Reads limited to repo metadata, directory listings, release notes, README/manifest files (`package.json`, `harness.config.json`, runtime `constants.ts`), and workflow files per untrusted-input constraints.

Sources: https://github.com/fro-bot/agent (SHA a23ae97c433d815974cfd009bec64748c0a63ad6)

## [2026-06-14 07:31] ingest | repo:fro-bot/agent

Surveyed fro-bot/agent and updated the control-plane wiki.

Sources: https://github.com/fro-bot/agent

## [2026-06-14 08:55] ingest | marcusrbrown/renovate-config

Re-survey of `marcusrbrown/renovate-config` (SHA `42ee3cd`, was `499f0ca` at 2026-06-04). Additive update to `marcusrbrown--renovate-config.md`. Dependency-churn cycle — no preset policy change.

Delta from prior survey:

- Preset surface stable: `default.json` `extends`, packageRules, `group:allNonMajor` + 0.x ungrouping safety valve, automerge fast-tracks, `>=5.0.0` floor, and schedule all unchanged in shape. Only the bfra-me base pin moved `github>bfra-me/renovate-config#5.2.1` → `#5.2.3` (both `default.json` extends entries; Renovate-bumped via the self-referential custom regex manager).
- Latest release 5.2.0 → **5.2.3** (three patch releases: 5.2.1/5.2.2/5.2.3).
- Fro Bot agent `fro-bot/agent` v0.52.1 → **v0.63.0** (SHA `817d4ada`, latest bump #1385) — continues the fast [[fro-bot--agent]] cadence.
- Runner action pins **unchanged**: checkout v6.0.3 (`df4cb1c`), setup-node v6.4.0 (`48b55a0`), pnpm-action-setup v6.0.8 (`0e279bb`).
- `bfra-me/.github` renovate reusable workflow v4.16.23 → **v4.16.25** (SHA `11b3f16`).
- Toolchain: node 24.15.0 → 24.16.0, pnpm 11.5.0 → 11.5.3, prettier 3.8.3 → 3.8.4, semantic-release 25.0.3 → 25.0.5. ESLint 10.4.1, eslint-plugin-prettier 5.5.6, lint-staged 17.0.7, `@bfra.me/eslint-config` 0.51.1 unchanged.
- Daily autoheal six-category schedule prompt unchanged. Category-5 Cross-Project Intelligence focus-list still leads with two **private** Marcus repos (visibility re-verified `PRIVATE`); their names and contents are deliberately withheld here per the wiki public-only invariant.
- Open-issue set stable at 6 (no churn): perpetual `Daily Autohealing Report` #1314, plus `Daily Maintenance Report` #1111 and three legacy `Weekly Maintenance Report` issues (#1096/#1079/#1068) still lingering outside the dated-format autoheal cleanup matcher, and `Dependency Dashboard` #556. Sole open PR still #1311 (picomatch@2 v4, mrbro-bot).
- Fro Bot workflow present and active — no follow-up draft PR needed.

Survey limited to directory listings, README/AGENTS files, manifests, and workflow files per untrusted-input constraint. Modified only `knowledge/wiki/repos/marcusrbrown--renovate-config.md`, `knowledge/index.md`, `knowledge/log.md`.

Sources: https://github.com/marcusrbrown/renovate-config (SHA 42ee3cd0ad4b26b3976fb4b325a28a292ae6824c)

## [2026-06-14 08:57] ingest | repo:marcusrbrown/renovate-config

Surveyed marcusrbrown/renovate-config and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/renovate-config

## [2026-06-15 11:26] ingest | repo:fro-bot/fro-bot.github.io

Re-survey of `fro-bot/fro-bot.github.io` (HEAD `3e44653`, unchanged). Additive update to `fro-bot--fro-bot-github-io.md`.

Delta from prior survey (2026-06-05):

- **HEAD unchanged** — still the single `Create CNAME` commit from 2026-02-09 (126 days frozen). Tree is one blob (`CNAME` → `fro.bot`). No README, no `.github`, no workflows.
- **TLS cert renewed** — Pages cert expiry moved 2026-07-09 → **2026-09-07** (covers `fro.bot`/`www.fro.bot`). GitHub auto-renewed ahead of the window the 2026-06-05 survey flagged as approaching; no longer time-sensitive. Recorded as a dated contradiction-resolution rather than overwriting prior expiry note.
- **Domain unverified** — Pages API reports `protected_domain_state: unverified`; surfaced as a durable hardening note (org-level domain verification recommended).
- Pages config otherwise stable: `legacy` build, source `main:/`, `custom_404: false`, `https_enforced: false`.
- Issue #1 (CodeQL/Scorecard parity) still open and unchanged; no other open issues.
- **No Fro Bot workflow** present — all four follow-up recommendations (HTTPS enforcement, Probot Settings, Fro Bot workflow, README) carried forward. Follow-up draft PR remains warranted.

Reads limited to repo metadata, root tree listing, Pages config, and open-issue list per untrusted-input constraint. Modified only `knowledge/wiki/repos/fro-bot--fro-bot-github-io.md`, `knowledge/index.md`, `knowledge/log.md`.

Sources: https://github.com/fro-bot/fro-bot.github.io (SHA 3e44653c4d185b239b44b3af12255d18c86463ab)

## [2026-06-15 11:27] ingest | repo:fro-bot/fro-bot.github.io

Surveyed fro-bot/fro-bot.github.io and updated the control-plane wiki.

Sources: https://github.com/fro-bot/fro-bot.github.io

## [2026-06-16 10:25] ingest | marcusrbrown/.dotfiles

Incremental re-survey of `marcusrbrown/.dotfiles` (HEAD `4df0c2d`, 2026-06-16, up from `70c211bc` 2026-06-06). Reads limited to directory listings, manifests, and workflow files per the untrusted-input constraint. Updated repo page `marcusrbrown--dotfiles.md` and `index.md`. No new topic/entity/comparison pages warranted — existing [[dotfiles]], [[mise]], and [[fro-bot--agent]] coverage absorbs the deltas.

Material deltas (additive; contradictions flagged in-page):

- **Contradiction — Anthropic auth plugin reverted:** `opencode.json` is back on upstream `@cortexkit/opencode-anthropic-auth@1.9.2`. The 2026-06-06 survey recorded a switch to Marcus's own fork `@marcusrbrown/opencode-anthropic-auth@1.2.5-mb.3`. The fork is no longer referenced. Likely upstream caught up (1.2.x fork line → 1.9.2 upstream). Both states retained per the additive-update rule; [[marcusrbrown--cortexkit-anthropic-auth]] cross-ref updated.
- **Contradiction — license undetectable:** GitHub License API returns 404 and no `LICENSE`/`UNLICENSE` file exists in the tree. Prior surveys recorded The Unlicense. Marked status as unspecified until reconfirmed.
- **Harness cutover mirror:** `@fro.bot/harness@1.17.6-harness.13169873` added to mise `[tools]` alongside stock `opencode-ai@1.17.4` — local-machine reflection of the [[fro-bot--agent]] harness-as-default-OpenCode cutover.
- **Fro Bot agent** v0.55.1 → v0.65.0 (SHA `b7efdd6`), model now read from `FRO_BOT_MODEL` repo var.
- **OpenCode plugin bumps:** magic-context 0.22.4 → 0.24.1 (`claude-fable-5` added to 59m cache TTL), aft 0.35.4 → 0.39.2 (new `bridge.hang_threshold: 5`), systematic 2.28.0 → 2.32.0, oh-my-opencode-slim 1.1.1 → 1.1.2.
- **Removed from `opencode.json`:** Discord MCP (`saseq/discord-mcp`) and the inline custom `openai/gpt-5.5`/`gpt-5.5-fast` provider model declarations. MCP set now context7/grep_app/tavily/websearch only.
- **slim `mixed` preset routing:** librarian `anthropic/claude-haiku-4-5` → `github-copilot/gpt-5.4-mini`; explorer `github-copilot/gpt-5.4-mini` → `openai/gpt-5.4-mini`. `opencode-go` preset now uses `minimax-m3` for librarian/explorer and `deepseek-v4-flash` for fixer.
- **`.agents/skills/` pruned** to `copilot-cli` only — `agent-browser`, `test-driven-development`, `writing-skills` removed (now provided by upstream `@fro.bot/systematic` / `skills` packages).
- **Tool bumps:** pnpm 11.5.1 → 11.6.0, npm 11.16.0 → 11.17.0, python 3.14.5 → 3.14.6, deno 2.8.2 → 2.8.3, biome 2.4.16 → 2.5.0, ast-grep 0.42.3 → 0.43.0, cargo-binstall 1.19.1 → 1.20.0, opencode-ai 1.16.2 → 1.17.4, @github/copilot 1.0.59 → 1.0.61, skills 1.5.10 → 1.5.11, prettier 3.8.3 → 3.8.4, agent-browser 0.27.1 → 0.27.3. mise-action 2026.4.16 → 2026.6.10.

Fro Bot workflow present (`fro-bot.yaml`) — no follow-up draft PR needed. Bare-git pattern, devcontainer, Probot settings, branch protection, Renovate preset (v5.2.0) all unchanged.

Sources: https://github.com/marcusrbrown/.dotfiles (SHA 4df0c2d66dfa697c4de345afcd4075dd8f8109ac)

## [2026-06-16 10:30] ingest | repo:marcusrbrown/.dotfiles

Surveyed marcusrbrown/.dotfiles and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/.dotfiles

## [2026-06-17 10:10] ingest | marcusrbrown/containers

Incremental re-survey of `marcusrbrown/containers` (HEAD `569a6c8c`, last push 2026-06-17, up from `8aeadf73` 2026-06-06). Reads limited to repo metadata, directory listings (root, `.github/workflows`, `scripts`, `node/release`), manifests (`pyproject.toml`, `mise.toml`, `.github/renovate.json5`, `node/release/package.json`), the `fro-bot.yaml` workflow, and the open PR/issue lists per the untrusted-input constraint. Updated repo page `marcusrbrown--containers.md` and `index.md`. No new topic/entity/comparison pages warranted — existing [[docker-containers]], [[mise]], [[probot-settings]], and [[fro-bot--agent]] coverage absorbs the deltas; the only structural change (a coverage gate) is repo-specific, not a cross-cutting pattern.

Material deltas (additive; no contradictions with prior surveys):

- **First enforced test-coverage floor (PR #583, merged 2026-06-14):** the Copilot SWE-agent pytest PR pending since 2026-04-18 finally merged. `pyproject.toml` now sets `--cov-fail-under=35` with branch coverage scoped to `scripts.ai_core`, `scripts.template_engine`, `scripts.containers_cli`, `scripts.predictive_maintenance`. Tech-debt issue #555 closed as a result.
- **Security fix merged (PR #643, 2026-06-14):** express → 4.22.2 in `node/release` (Dependabot #35); confirmed in live tree.
- **Open Fro-Bot-authored security PR #646:** python-multipart 0.0.22 → 0.0.32 in the FastAPI template, closing six Dependabot alerts (two High DoS #30/#39, one Medium #29, three Low #36/#37/#38).
- **Fro Bot agent v0.55.0 → v0.65.0** (SHA `b7efdd6d...`) across the daily Renovate cadence (#632–#644); `OPENCODE_PROMPT_ARTIFACT: 'true'` and a local `./.github/actions/setup` composite step in `fro-bot.yaml`. Schedule, review prompt, autoheal categories, and the single perpetual "Daily Autohealing Report" issue (#533) all unchanged.
- **Unchanged:** Python deps (openai >=2.41.0), Poetry's 10 entry points, toolchain (Node 24.16.0 / pnpm 10.34.1 / Python 3.13), Renovate preset `#5.2.0`, 11 workflows, repo/template/scripts structure, AI subsystem, Dockerfile patterns, branch protection.
- **Open PRs:** 3 (#647, #646, #611). **Open issues:** 2 (#533, #415).

Fro Bot workflow present (`fro-bot.yaml`, agent v0.65.0) — no follow-up draft PR needed.

Sources: https://github.com/marcusrbrown/containers (SHA 569a6c8c526a694e28be541a4ad11ca0b406d685)

## [2026-06-17 10:09] ingest | repo:marcusrbrown/containers

Surveyed marcusrbrown/containers and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/containers

## [2026-06-18 10:00] ingest | repo:marcusrbrown/extend-vscode

Incremental re-survey of `marcusrbrown/extend-vscode` (HEAD `5724bd8b`, last push 2026-06-18, up from `73790dd8` 2026-06-03). Reads limited to repo metadata, root + `.github/workflows` directory listings, `package.json`, and the open issue/PR lists per the untrusted-input constraint. Updated repo page `marcusrbrown--extend-vscode.md` and `index.md`. No new topic/entity/comparison pages warranted — existing [[vscode-extensions]] and [[marcusrbrown--renovate-config]] coverage absorbs the deltas; the changes are pure dependency maintenance with no new cross-cutting pattern.

Material deltas (additive; no contradictions with prior surveys):

- **Five dependency bumps merged 2026-06-11 → 2026-06-18:** #503 (all non-major → v24.17.0 grouped), #502 (`form-data` → v4.0.6 [SECURITY]), #501 (`eslint` → v10.5.0), #500 (`@types` devDeps → v24.13.2), #499 (`typescript-eslint` → v8.61.0).
- **Second consecutive CVE-triggered bump:** `form-data` #502 carries `[SECURITY]`, following `tmp` #494 three weeks prior. Two transitive-dep CVEs in three weeks; both patched promptly via Renovate's vulnerability path.
- **Confirmed snapshot at HEAD:** pnpm 10.34.0, Node 24.16.0, VS Code engine `^1.102.0`, `typescript` 5.9.3, `tsup` 8.5.1 (pinned), `vitest` 4.1.0, `eslint` 10.5.0, `typescript-eslint` 8.61.0, `@types/vscode` 1.120.0, `@types/node` 24.13.2, `type-fest` 5.7.0. Pin-exact devDependency policy holds across the whole manifest.
- **Unchanged:** controller/feature-module architecture, dual-target tsup build, three-target semantic-release publishing, six workflows (`main`, `publish`, `rollback`, `renovate`, `cache-cleanup`, `update-repo-settings`), AI context files (`llms.txt`, `.github/copilot-instructions.md`, `.ai/`, `.cursor/`), Probot settings extending `fro-bot/.github:common-settings.yaml`.
- **Open issues:** 5 (#142, #162, #317–#319). **Open PRs:** 1 (#466, `typescript` v6 — sole outstanding major, ~7 weeks pending).

**Still no Fro Bot agent workflow** (~8+ weeks across surveys) — follow-up draft PR recommendation carried forward per task constraint.

Sources: https://github.com/marcusrbrown/extend-vscode (SHA 5724bd8b1d7567a81c282bac2779184b419385a2)

## [2026-06-18 09:52] ingest | repo:marcusrbrown/extend-vscode

Surveyed marcusrbrown/extend-vscode and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/extend-vscode

## [2026-06-19 03:35] ingest | repo:marcusrbrown/gpt

Incremental re-survey of `marcusrbrown/gpt` (HEAD `182e23d`, last push 2026-06-19, up from `36b50c9` 2026-06-08). Reads limited to repo metadata, `.github/workflows` directory listing, `package.json`, `.tool-versions`, `fro-bot.yaml`, and `renovate.json5` per the untrusted-input constraint. The 50-commit delta touched only `.github/renovate.json5`, four `.github/workflows/*.yaml` files, `.tool-versions`, `package.json`, and `pnpm-lock.yaml` — pure dependency/workflow hygiene, no structural or application-code changes. Updated repo page `marcusrbrown--gpt.md` and `index.md`. No new topic/entity/comparison pages warranted; existing [[langchain]] and [[github-actions-ci]] coverage absorbs the deltas.

Material deltas (additive; contradiction resolved, see below):

- **Fro Bot agent v0.57.0 → v0.70.0** (SHA `60e600f39316758524f4fefe4c8a44f5bb25b089`); `actions/checkout` still pinned v6.0.3 (`df4cb1c`).
- **Renovate preset** `marcusrbrown/renovate-config` 5.2.0 → 5.2.3; `bfra-me/renovate-config:automerge.json5` 5.2.1 → 5.2.3.
- **Toolchain:** Node 24.16.0 → 24.17.0; pnpm 10.34.1 → 10.34.3; `@typescript/native-preview` → 7.0.0-dev.20260615.1.
- **Dep bumps:** `@langchain/langgraph` 1.3.5 → 1.4.2, `langchain` 1.4.4 → 1.4.5, `@langchain/core` → 1.1.49, `@langchain/anthropic` → 1.4.1, `tailwindcss`/`@tailwindcss/vite` → 4.3.1, `@playwright/test` → 1.61.0, `vitest`/`@vitest/coverage-v8` → 4.1.9, `@vitest/eslint-plugin` → 1.6.20, `eslint` → 10.5.0, `prettier` → 3.8.4.
- **Open issues:** 25 → 22. PR #2165 (HeroUI v2→v3) status still unconfirmed; HeroUI pinned 2.8.10.

**Contradiction resolved:** The Fro Bot Integration section still carried a stale "Two dedicated workflows" header listing `fro-bot-autoheal.yaml` alongside an inline note that the split had consolidated. Confirmed at this HEAD that the workflow directory contains a single `fro-bot.yaml` carrying review/maintenance/autoheal as `mode`-gated paths (dual cron 03:30/15:30 UTC); rewrote the section to the confirmed single-file reality and corrected the "Dual Fro Bot workflows" line in Notable Patterns.

**Fro Bot workflow present** — full integration; no follow-up draft PR needed.

Sources: https://github.com/marcusrbrown/gpt (SHA 182e23d701acef6615ae3194343c2bda2e0cfa5b)

## [2026-06-19 03:38] ingest | repo:marcusrbrown/gpt

Surveyed marcusrbrown/gpt and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/gpt

## [2026-06-19 09:59] ingest | marcusrbrown/systematic

Re-survey of `marcusrbrown/systematic` (HEAD `11b12bf`, was `4d2c123`). Modest delta — 32 commits since last survey, the bulk Renovate dependency churn. Updated repo page additively and touched [[opencode-plugins]], `index.md`.

Key findings:

- **Release:** v2.31.0 → v2.32.0 (2026-06-15). The substantive feature is a removed-names lifecycle for `disabled_skills`/`disabled_agents` (#534): schema-enum acceptance + validation acceptance + load-time silent drop with per-load `[systematic]` warning, plus a content-integrity gate enforcing removed ∩ bundled = ∅. Fixes the footgun where a later upstream skill/agent cleanup would brick configs that had disabled the now-removed name.
- **Agent:** `fro-bot/agent` v0.59.0 → v0.71.0 (SHA `9b89fb3`) — 12 Renovate minor bumps over the interval. Ecosystem version laggard relative to renovate-action's v0.60.0-era canary cadence.
- **Runtime/deps:** OpenCode `@opencode-ai/{plugin,sdk}` v1.16.2 → v1.17.7; semantic-release v25.0.3 → v25.0.5; `biome.json` `$schema` synced to 2.4.16 to match the pinned CLI (#533, fixed a deserialize-driven lint failure). Manifest now surfaces `js-yaml` (^4.1.1) and `jsonc-parser` (^3.3.0) as direct runtime deps; `js-yaml` is externalized in the `bun build` command. `ajv`/`ajv-formats` present as schema-tooling dev deps.
- **Skills/agents:** Bundled skill directory count is 48 at this SHA; prior surveys recorded 49. Recorded as methodology drift (live dir scan vs. earlier counts that folded in the project-scoped `release-notes-narrative` skill shipping outside `skills/`), not a removal — noted both readings on the page per the additive/contradiction rule. 51 agents and 8 workflows unchanged.
- **`orchestrating-subagents`** corrected for OpenCode 1.17.6 and now recommends background subagents (#530).
- **Fro Bot integration:** fully active, single three-mode `fro-bot.yaml` unchanged in structure. No follow-up draft PR needed.
- HEAD fully drained (0 open PRs); recent merges co-authored by `mrbro-bot[bot]`.

Sources: https://github.com/marcusrbrown/systematic (SHA 11b12bfae2433577db84821b5788a99f339243c9)

## [2026-06-19 10:00] ingest | repo:marcusrbrown/systematic

Surveyed marcusrbrown/systematic and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/systematic

## [2026-06-20 06:30] ingest | marcusrbrown/tokentoilet

Incremental re-survey of `marcusrbrown/tokentoilet` (SHA `3be6b76`, up from `76d543e` on 2026-06-09). Public repo, untrusted-input handling; reads limited to listings, README, manifests, and workflow files. Updated repo page `marcusrbrown--tokentoilet.md` (frontmatter source/`updated`, Overview, Tech Stack, Fro Bot pin, Renovate preset, Shared Ecosystem table, new Notable Deltas (2026-06-20) section, survey-history row). Bumped `updated` + added source on topic page `web3-defi.md`. Refreshed `index.md` entry. No contradictions — steady-state churn, all prior structural findings re-confirmed.

Deltas since prior survey (`76d543e`):

- **~40 commits, all Renovate/Fro Bot bumps — zero structural or application-code change.** MVP status unchanged (Sepolia burn-address ERC-20 disposal only; contracts, NFT receipts, charity routing, fountain, multi-chain still roadmap).
- **Fro Bot agent v0.59.0 → v0.71.0** (SHA `9b89fb3acadec6f26fdfe49412b9c5cbd5a039d1`), ~20 releases merged in ~10 days — still the portfolio's highest churn rate. `fro-bot.yaml` logic unchanged; schedule still 03:30 UTC.
- **Dependency bumps:** pnpm 11.5.2 → 11.7.0, Next.js 16.2.7 → 16.2.9, Storybook → 10.4.6, vitest → 4.1.9, eslint → 10.5.0, tailwindcss → 4.3.1, prettier → 3.8.4. TypeScript holds at 6.0.3, React 19.2.7. Storybook addon mixed-pin (`9.0.0-alpha.*` vs 10.x core) persists.
- **Renovate preset #5.2.1 → #5.2.3**; `bfra-me/.github` reusable workflow → v4.16.27.
- **Open PRs 1 → 5:** two new fro-bot-authored security override PRs — #1156 (pnpm overrides for transitive `undici`/`ws`/`form-data`/`js-yaml` advisories) and #1144 (esbuild GHSA-gv7w-rqvm-qjhr → 0.28.1), both reporting `pnpm audit` reduced to low-only + clean CI — plus lint cleanup #1157 and Renovate #1153. `@bfra.me/eslint-config` v0.51.1 PR #1033 still blocked on test-file type errors (35+ days), autoheal skips it under dependency-ownership policy.
- **Autoheal report decomposition:** the two long-lived human-decision blockers were extracted from the rolling Daily Autohealing Report (#1013) into standalone tracking issues — #1142 (4 stale wallet-test TODOs, all >90 days) and #1143 (design-system validator missing 5 component test/story files; Web3 validator false positives). Same unresolved problems, now with stable issue homes.
- **New scaffolding docs at root:** `CHANGELOG.md`, `CONTRIBUTING.md`, `mvp.md`, `.env.example` — hygiene additions, not feature work.

Fro Bot workflow present and current — no follow-up draft PR needed.

Sources: https://github.com/marcusrbrown/tokentoilet (SHA 3be6b7675bab3d7f207c3ea6e1dc439c541cb0c8)

## [2026-06-20 08:34] ingest | repo:marcusrbrown/tokentoilet

Surveyed marcusrbrown/tokentoilet and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/tokentoilet

## [2026-06-20 08:34] ingest | bfra-me/.github

Re-survey of `bfra-me/.github` (HEAD `af0e41e`, was `a27ccfa` on 2026-06-10). Low-structure-delta interval — 10 days of almost-pure Renovate churn plus one notable Fro Bot-authored security PR. Updated repo page additively; touched `index.md`. No topic/entity page changes warranted (structure, conventions, Probot landscape, and the [[probot-settings]] three-source follow-up all unchanged).

Key findings:

- **Version drift:** `@bfra.me/.github` v4.16.24 → v4.16.27; pnpm 10.34.1 → 10.34.3; Node 24.16.0 → 24.17.0; TypeScript steady at 6.0.3. Dev toolchain at HEAD: eslint 10.5.0, prettier 3.8.4, vitest/coverage-v8 4.1.9, vite 8.0.16, @bfra.me/eslint-config 0.51.1.
- **Agent pin:** `fro-bot/agent` v0.59.1 → v0.71.0 (SHA `9b89fb3`, PR #2319) — 12 more sequential automerged minor bumps, ~29 in a single month. Remains the ecosystem's freshest agent pin.
- **renovate-action:** v9.110 → v9.123.0 over the interval.
- **Live autoheal:** PR #2292 (`fix(security)`, authored by `fro-bot`, opened 2026-06-13) forces `esbuild >=0.28.1` via `pnpm-workspace.yaml` overrides to close Dependabot HIGH alert #52 (binary-integrity RCE) and LOW #51. Textbook autoheal behavior — transitive-only override scoped to a confirmed high/critical advisory, with `pnpm audit` + `quality-check` verification. Still open at HEAD, so the override is not yet on `main`.
- **Structure:** unchanged — 17 workflows (API-confirmed), 3 custom actions, same root layout, same overrides on main (`flatted`, `undici`, `vite`).
- **Open defect:** Issue #2213 (`update-repo-settings` Filter Changed Files git exit 128 on push) still open, now 4 weeks. Survived ~29 agent bumps and the autoheal sweeps — consistent with the autoheal scope cap (workflow logic bug is not a minimal reversible fix; lands under "Needs Human Attention").
- **Fro Bot workflow:** present and active (`fro-bot.yaml` + `fro-bot-autoheal-org.yaml`). No follow-up draft PR needed.

Sources: https://github.com/bfra-me/.github (SHA af0e41ef899e4083f3fc3c5a472c98093387c181)

## [2026-06-20 16:58] ingest | repo:bfra-me/.github

Surveyed bfra-me/.github and updated the control-plane wiki.

Sources: https://github.com/bfra-me/.github

## [2026-06-20 19:23] ingest | marcusrbrown/ha-config

Sixth survey of `marcusrbrown/ha-config` (HEAD `6b04de1`, last push 2026-06-18). Pure Renovate churn since the prior survey (`906126b`, 2026-06-10) — no structural drift, no package or custom-component changes. Updated `marcusrbrown--ha-config.md` (frontmatter source + new survey-history row), refreshed its stale `index.md` catalog line.

Version drift captured:

- bfra-me/.github reusable workflows v4.16.24 → **v4.16.27** (SHA `3f97c92`; #800, #806, #808)
- Renovate preset `marcusrbrown/renovate-config#5.2.1` → **#5.2.3** (#804)
- Prettier 3.8.3 → **3.8.4** (#802) — propagated to both the `ci.yaml` env var and the renovate post-upgrade task
- esphome submodule digest advanced ~six times (#799 → #809)
- New `groupName: pre-commit` rule added to `renovate.json5`

Static / unchanged: `.HA_VERSION` 2025.6.3 (~12 months stale), `requirements.txt` esphome==2025.12.7 + yamllint==1.38.0, mise pre-commit 4.6.0, 11 packages, 10 custom components, three workflows (`ci.yaml`, `renovate.yaml`, `update-repo-settings.yaml`). Open items unchanged: #427 Dependency Dashboard (confirmed open), parked Renovate PRs #766 (asyncio-mqtt v0.16.2) and #777 (esphome v2026, while requirements stays on 2025.12.7).

Authorship: `mrbro-bot[bot]` authors every merge in the window (through #809) — durably displaced prior pattern, no fro-bot-authored commits. **Still no Fro Bot workflow** (sixth consecutive survey) — a follow-up draft PR to add `fro-bot.yaml` remains the standing recommendation; the year-long persistence reads as intentional (Renovate-only autopilot repo). Working-dir delivery mode: no GitHub issue notice opened; this log entry is the canonical summary.

Sources: https://github.com/marcusrbrown/ha-config (SHA 6b04de1e1b4dc15936ccce169953914b1b5bcbce)

## [2026-06-20 19:24] ingest | repo:marcusrbrown/ha-config

Surveyed marcusrbrown/ha-config and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/ha-config

## [2026-06-21 09:06] ingest | bfra-me/renovate-action

Third survey of `bfra-me/renovate-action` (SHA `5cacb673`, was `5b2b2faf` on 2026-06-11, `bc9c4591` on 2026-05-20). Updated repo page `bfra-me--renovate-action.md` (frontmatter source + `updated`, identity block, version pins, Renovate preset, tooling table, observations, survey-history row), refreshed the index stub, and bumped the Fro Bot presence row in `github-actions-ci.md`. Reads limited to directory listings, README/manifest/workflow files, action.yaml, renovate.json5, and docker/entrypoint.sh per the untrusted-input policy.

Delta from prior survey (SHA `5b2b2faf`, 2026-06-11):

- **Fro Bot agent v0.60.0 → v0.73.0** (SHA `df121025`) — 13-minor jump in 10 days. Still the ecosystem version leader; canary hypothesis confirmed a third consecutive time (self-Renovate loop merges agent bumps continuously).
- **Renovate pin 43.220.0 → 43.233.3** (`RENOVATE_VERSION` in `action.yaml`, self-bumped via the inline `# renovate:` comment).
- **Latest release 9.113.0 → 9.123.0** (2026-06-20; 10 minors in 9 days — same semantic-release cadence).
- **Internal Renovate preset v4.16.25 → v4.16.27** (`bfra-me/.github:internal.json5`).
- **Tooling bumps:** Node 24.16.0 → 24.17.0, pnpm 10.34.1 → 10.34.3, ESLint 10.4.1 → 10.5.0, Prettier 3.8.3 → 3.8.4, Vitest 4.1.8 → 4.1.9, semantic-release 25.0.3 → 25.0.5, js-yaml 4.1.1 → 4.2.0, `@bfra.me/eslint-config@0.51.1`.
- **Repo metadata:** stars 2 → 3, open issues 62 → 61. Last push 2026-06-21.
- **Unchanged:** 8 workflows; `renovatebot/github-action@v46.1.4`, `create-github-app-token@v3.2.0`, `actions/cache/restore@v5.0.5`; fro-bot.yaml single-workflow three-mode structure (crons 03:30 + 15:30 UTC, `workflow_dispatch` default `autoheal`); branch protection contexts; v10 Docker-removal plan (no replacement implementation yet).
- **Standing contradiction re-confirmed:** dead v8 analytics plumbing (`/tmp/renovate-analytics`, `record_docker_metric`, `record_failure`) still present in `docker/entrypoint.sh` — third consecutive survey across ~33 releases. Now durable enough to read as intentional-but-unaddressed; the autoheal sweep keeps it report-only.
- **Fro Bot workflow present and active** — no onboarding follow-up needed.

No contradictions overturned; all prior findings confirmed and extended additively.

Sources: https://github.com/bfra-me/renovate-action (SHA 5cacb673ba19c31b04df2b58913b87285842b193)

## [2026-06-21 09:10] ingest | repo:bfra-me/renovate-action

Surveyed bfra-me/renovate-action and updated the control-plane wiki.

Sources: https://github.com/bfra-me/renovate-action

## [2026-06-22 10:52] ingest | bfra-me/works

Fourth survey of `bfra-me/works` (HEAD `fb5c298`, was `499b215` on 2026-06-11). Reads limited to directory listings, README/manifest/workflow files, root + package `package.json`, `.node-version`, `pnpm-workspace.yaml`, `.github/renovate.json5`, and `.github/workflows/*` per the untrusted-input policy. Updated repo page `bfra-me--works.md` (frontmatter source + `updated`, identity, layout, workspace overrides, Fro Bot Integration, Renovate, cross-repo refs, open-questions, survey-history row), the index stub, and the Fro Bot presence row in `github-actions-ci.md`.

Delta from prior survey (SHA `499b215`, 2026-06-11):

- **Fro Bot agent v0.60.0 → v0.75.0** (SHA `a12463fa`) — another 15-minor automerge jump in 11 days. Still the fleet pin leader.
- **Pending v0 → v1:** Renovate PR **#3691** (`chore(deps): update fro-bot/agent to v1`, `v0.62.0 → v1.18.0`, opened 2026-06-14 by `app/bfra-me`) is open and un-automerged. Major updates require dashboard approval; the minor automerge stream keeps the live pin climbing through v0.7x while the v1 cutover waits for deliberate review.
- **`bfra-me/.github` reusable renovate workflow + `internal.json5` baseline v4.16.25 → v4.16.28** (`update-repo-settings` still v4.16.0).
- **Node 24.16.0 → 24.17.0; pnpm 10.34.1 → 10.34.4.**
- **Override surface split:** `fast-uri >=3.1.2` migrated to the **root `package.json`** `pnpm.overrides`; the rest stays in `pnpm-workspace.yaml`. `undici` floor raised a major: `undici@<6.24.0 → ^8.0.0` (was `^6.24.0`).
- **New root files:** `.git-blame-ignore-revs`, `.mailmap`, `.playwright-mcp/`, `json`; `mise.toml` → `.mise.toml`.
- **No npm publish since 2026-05-16** (~5 weeks) — all nine published package versions byte-identical to the prior survey.
- **Repo metadata:** stars 3 → 4; open counts 38 issues / 7 PRs.
- **Contradiction-of-trend, additively noted:** the Fro Bot autoheal backlog grew rather than drained, and is now re-emitting **duplicate** fixes for unresolved problems — #3704 + #3713 (two copies of the esbuild `^0.28.1` security override) and #3620 + #3724 (two copies of `docs: update AGENTS package count`), on top of the long-open #3508/#3619. The `AUTOHEAL_PROMPT` dedup-against-existing-bot-items guard is not catching its own stale PRs across runs. This is the [[bfra-me--ha-addon-repository]] review-pipeline gap mutating into duplicate churn; the same esbuild HIGH advisory was handled cleanly via autoheal in [[bfra-me--github]] (#2292) but cannot land here.
- **Fro Bot workflow present and active** — no onboarding follow-up needed.

Unchanged: 11 workflows + 1 doc, workflow structure (crons 16:00 + 03:30 UTC, three-mode dispatch default `autoheal`, `workflow_call`), branch protection (12 status checks), Probot `_extends: .github:common-settings.yaml`, AGENTS.md conventions, build/release pipeline. No prior findings overturned; all confirmed and extended additively. Working-dir delivery mode: no GitHub issue notice opened — this log entry is the canonical per-survey summary.

Sources: https://github.com/bfra-me/works (SHA fb5c29876d21212793147eccf77d33c9d5888e4e)

## [2026-06-22 10:53] ingest | repo:bfra-me/works

Surveyed bfra-me/works and updated the control-plane wiki.

Sources: https://github.com/bfra-me/works

## [2026-06-22 13:31] ingest | marcusrbrown/marcusrbrown

Sixth survey of `marcusrbrown/marcusrbrown` (HEAD `3ed89ff`, last push 2026-06-22; prior `b26dd18` on 2026-06-12). Reads limited to repo metadata, root + workflow directory listings, `package.json`, `.mise.toml`, `.github/renovate.json5`, the full `fro-bot.yaml` workflow, recent commit list, and the open issue/PR lists per the untrusted-input constraint. Updated repo page `marcusrbrown--marcusrbrown.md` (frontmatter source + updated date, last-push, CI table Fro Bot pin, new 2026-06-22 integration section, 2026-06-22 version snapshot, survey-history row), the `github-actions-ci.md` topic row, and a downstream-consumer note on `fro-bot--agent.md`. Refreshed three `index.md` entries. No new topic/entity/comparison pages warranted — all deltas are version advances and one operational state change, not structural.

Material deltas (additive; no contradictions with prior surveys):

- **Fro Bot agent v0.61.0 → v0.75.0** (SHA `6794bf5` → `a12463f`) — 14 Renovate-authored bumps in 10 days (#982–#1008), continuing the fast [[fro-bot--agent]] cadence. Workflow body otherwise unchanged: same three-mode design, fork-head refusal preflight, `IS_SUNDAY_UTC` category-7 gate, `persist-credentials: false`. This repo sits at the leading edge of consumer pins alongside [[bfra-me--works]] (also v0.75.0).
- **Operational state change — maintenance issue oscillation resolved into a closed state.** The 2026-06-12 daily close/reopen churn on perpetual issue #936 ("Daily Maintenance Report") has settled: #936 is now **closed** (2026-06-22) and absent from the open set. Only #926 ("Daily Autohealing Report") remains open, so there is now *zero* open maintenance issue — the inverse of the prior churn, and still not the "exactly one open" the perpetual-issue contract expects. Worth watching against tracker #925's schedule-concurrency follow-up.
- **Dependency bumps:** renovate-config preset 5.2.1 → 5.2.3 (#983); `bfra-me/.github` v4.16.25 → v4.16.27; pnpm 10.34.1 → 10.34.4; Node 24.16.0 → 24.17.0; vitest/@vitest/ui 4.1.8 → 4.1.9; Prettier 3.8.3 → 3.8.4; `@types/node` 24.12.4 → 24.13.2. tsx, eslint/prettier/tsconfig configs unchanged.
- **Generated-content PR rotated:** the long-lived #960 has cycled; current build PR is #1007 (`build/update-readme`, `mrbro-bot[bot]`, 2026-06-22) — same 6-hour-refresh steady state.
- **Open items: 3** (#926 autoheal, #925 tracker, #284 dependency dashboard). Renovate fully healthy; merge stream dominated by `fro-bot/agent` releases.

Fro Bot workflow present and active (`fro-bot.yaml`, agent v0.75.0) — no onboarding follow-up draft needed. Working-dir delivery mode: no GitHub issue notice opened — this log entry is the canonical per-survey summary.

Sources: https://github.com/marcusrbrown/marcusrbrown (SHA 3ed89ff3878705f43aa1e17c0def2f6f71efa077)

## [2026-06-22 13:31] ingest | repo:marcusrbrown/marcusrbrown

Surveyed marcusrbrown/marcusrbrown and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown

## [2026-06-23 00:00] ingest | repo:marcusrbrown/mrbro.dev

No-delta re-survey of `marcusrbrown/mrbro.dev`. `main` HEAD is still `7a49abc3d2d945880cc1db1f4edbddcd71ad0142` (last main commit 2026-05-28T02:19Z). The repo's `pushed_at` advanced to 2026-06-19, but that reflects PR-branch activity (`renovate/*`, `fix/security-*`, `copilot/*`), not the default branch — every tracked tree-level fact is unchanged. Updated repo page `marcusrbrown--mrbro-dev.md` (added 2026-06-23 source entry, `updated` bump, refreshed issue/PR counts, survey-history row, dual-bot note) and refreshed the index entry.

Findings:

- **`main` tree unchanged** — agent v0.43.0, TypeScript 5.9.3, Vite 7.3.2, Vitest 4.1.4, pnpm 10.33.4, Node >=22.6.0, React Router 7.7.1, 7 workflows (`ci`, `deploy`, `e2e-tests`, `performance`, `fro-bot`, `renovate`, `copilot-setup-steps`), still no `.github/settings.yml`. No new override, dependency, or workflow changes.
- **Only delta is PR-queue movement:** open PRs 5 -> 6. New #181 `vite` 7.3.2 -> 7.3.5 `[SECURITY]` authored by `app/mrbro-bot` (labels `automerge`+`security`, opened 2026-06-15). Standing set unchanged: #180 `prettier` 3.8.3, #178 `tmp` pnpm-override (`fro-bot`), #175 `eslint-plugin-react-refresh` 0.5.2, #172 `@bfra.me/prettier-config` 0.16.8, #168 `@bfra.me/eslint-config` v0.51.0.
- **Bot-split sharpened:** the `mrbro-bot`-drives-version-bumps / `fro-bot`-drives-override-remediation pattern now extends to security-labeled *upgrades* — `mrbro-bot` owns the Renovate `[SECURITY]` vite bump while `fro-bot` keeps the bespoke `tmp` override workaround. `mrbro-bot` = upstream-published security upgrades; `fro-bot` = override workarounds for advisories lacking a clean upstream fix.
- Open issues unchanged at 4 (#162 autoheal, #13 maintenance, #1 Dependency Dashboard, #48 triage).
- Fro Bot workflow present and active (`fro-bot.yaml`, single-file three-mode) — no onboarding follow-up draft needed.

Reads limited to repo metadata, directory/branch listings, and PR/issue listings per untrusted-input constraints. Working-dir delivery mode: no GitHub issue notice opened — this log entry is the canonical per-survey summary.

Sources: https://github.com/marcusrbrown/mrbro.dev (SHA 7a49abc3d2d945880cc1db1f4edbddcd71ad0142)

## [2026-06-23 08:44] ingest | repo:marcusrbrown/mrbro.dev

Surveyed marcusrbrown/mrbro.dev and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/mrbro.dev

## [2026-06-24 08:42] ingest | repo:fro-bot/agent

Seventh survey of `fro-bot/agent` (HEAD `20e9f346f2129f28800029b47489cd14bc6ce847`, last push 2026-06-24; prior surveyed SHA `a23ae97` @ v0.63.0 on 2026-06-14). Reads limited to repo metadata, release notes, root + `apps/` + `packages/` + gateway-`src/` + `.github/workflows` directory listings, `package.json`, `packages/harness/harness.config.json`, `packages/runtime/src/shared/constants.ts`, `.github/renovate.json5`, `fro-bot.yaml`, and the open issue/PR lists per the untrusted-input constraint. Updated repo page `fro-bot--agent.md` (frontmatter source/updated/tags, Overview table, Workspace Layout + Workspace Packages Bun-migration notes, new "Operator Web Surface" gateway section, gateway-evolution table rows v0.65.0–v0.67.0, harness base/refs/carry-squash, Renovate constants table + Bun managers, Build-pipeline hardening, deps table, ecosystem-role resolution note, new top-level surface note, survey-history row), `github-actions-ci.md` (fro-bot--agent CI row: SBOM + Bun-CI cohort), and the `index.md` entry. No new topic/entity/comparison pages warranted — the deltas are structural-within-repo (package manager swap, a new daemon-side control plane) rather than new cross-cutting concepts; the existing `github-actions-ci` topic absorbed the Bun-CI note.

Material deltas since v0.63.0 (additive; one explicit reversal of a prior recorded fact, flagged below):

- **Release cadence: v0.63.0 → v0.76.1** (2026-06-14 → 2026-06-23), 13 minors + patches in 9 days. v0.76.2 pending (#1007, `app/fro-bot`).
- **pnpm → Bun migration (CONTRADICTION with prior surveys, resolved in favor of the live tree).** Prior pages recorded pnpm 11.5.3 with `pnpm-workspace.yaml`-hosted `overrides`. On HEAD `20e9f34`: `package.json` declares `packageManager: bun@1.3.14`, root `bun.lock` + `bunfig.toml` exist, `pnpm-lock.yaml`/`pnpm-workspace.yaml` are gone, scripts run `bun run --filter`, hooks run `bunx`/`bun run`, `trustedDependencies` replaces `onlyBuiltDependencies`, and `overrides` moved back into root `package.json`. The v0.45.0 "overrides migrated to pnpm-workspace.yaml" fact is now reversed. Harness native build is also Bun-based (`HARNESS_BUN_VERSION`, `bun-version` workflow inputs).
- **Gateway operator web surface ("web-command spine", #907)** — the dominant v0.64–v0.76 theme. New gateway `src/` dirs `web/`, `operator-contract/`, `redaction/`. Built on the v0.65.0 transport-agnostic execution seam (#920). Delivers: operator GitHub OAuth + sessions + browser auth gate (#936/#944/#939), repo-authz + session-info routes (#947/#948), frozen+pinned operator API contract (#952/#996), authenticated SSE run status + output streaming (#961/#962/#974), web operator launch surface (#968), web tool-approval flow (#986), and a `metadata/repos.yaml`-driven redaction gate on operator surfaces (#955). Two freshly-landed wiring gaps are open: #1001 (`GET /operator/repos` never mounted → 404) and #1000 (redaction strips keyless bindings, no backfill entrypoint in shipped image).
- **OpenCode harness rebased 1.17.6 → 1.17.9** (#893 → #984, SQLite-reliability carries); `harness.config.json` now carries 5 integration refs (was 3); `DEFAULT_OPENCODE_VERSION = '1.17.9+harness.bd89c818'`. Carries squashed into a single fingerprint commit listed in release notes (#982). SBOM + deterministic-notice build hardening (#978) and dist license/unicode pipeline decoupled from the bundler (#991/#988, v0.76.1). A harness postinstall shim (#992) and a Renovate `pnpm install --force` (#998) were both tried and reverted (#995/#999).
- **Deps:** systematic 2.31.0 → 2.32.0, hono 4.12.26, tsdown 0.22.3, `@aws-sdk/client-s3` 3.1071.0, `@opencode-ai/sdk` 1.17.9, eslint 10.5.0, Node 24.17.0, vitest 4.1.9.
- **Open issues 6 → 9** (#1003 Bun-install hardening in deploy Dockerfiles, #1001/#1000 web-surface wiring, #919 example-workflow fork-PR secret exposure, #907 web-command spine, plus carried #775/#763/#579/#252). 1 open PR (pending release).

Fro Bot workflow present and self-hosted (`fro-bot.yaml`, daily DMR 15:30 UTC, weekly wiki Sun 20:00 UTC, `workflow_call` interface) — no onboarding follow-up draft needed. Working-dir delivery mode: no GitHub issue notice opened — this log entry is the canonical per-survey summary.

Sources: https://github.com/fro-bot/agent (SHA 20e9f346f2129f28800029b47489cd14bc6ce847)

## [2026-06-24 08:44] ingest | repo:fro-bot/agent

Surveyed fro-bot/agent and updated the control-plane wiki.

Sources: https://github.com/fro-bot/agent

## [2026-06-25 08:36] ingest | marcusrbrown/renovate-config

Fifth survey of `marcusrbrown/renovate-config` (HEAD `561289f610aa17406424b945395de9d71c1dc69f`, last push 2026-06-25; prior surveyed SHA `42ee3cd` @ 2026-06-14). Reads limited per the untrusted-input constraint to repo metadata, latest release, `.github/workflows` directory listing, manifests (`package.json`, `.node-version`), the three preset files (`default.json`, `onboarding.json`, `archived-repository.json`), self-referential `.github/renovate.json5`, the `fro-bot.yaml` / `renovate.yaml` workflow sources, and the open issue/PR lists.

Dependency-churn survey — **no preset policy change**. `default.json` extends list, packageRules (semantic-release grouping, own-project + source-URL fast-track, `>=5.0.0` floor, 0.x ungrouping), schedule, and the onboarding/archived presets are all byte-identical in shape; the bfra-me base pin holds at `#5.2.3`. Latest release unchanged at `5.2.3`. `renovate.json5` custom regex manager unchanged.

Deltas (additive):

- **Fro Bot agent v0.63.0 → v0.76.2** (`69aedbc`). Crosses the agent's pnpm→Bun migration and gateway operator-web-surface shifts recorded on `fro-bot--agent` — those are runtime-internal to the agent; this repo's workflow invocation surface is unaffected.
- **Action/tooling bumps:** `pnpm/action-setup` v6.0.8 → v6.0.9 (`0ebf471`); `actions/checkout` v6.0.3 / `actions/setup-node` v6.4.0 unchanged; bfra-me renovate reusable workflow v4.16.25 → v4.16.30 (`a2676c9`); node 24.16.0 → 24.18.0; pnpm 11.5.3 → 11.8.0; eslint 10.4.1 → 10.5.0; lint-staged 17.0.7 → 17.0.8.
- **Public-only-invariant note:** the daily autoheal category-5 ("Cross-Project Intelligence") focus repos are now spelled out in plaintext in the workflow `SCHEDULE_PROMPT` (`[REDACTED]`, `[REDACTED]`). Both re-verified `PRIVATE` at survey time, so their names stay withheld from the wiki — the source leaking the slugs does not relax the invariant. The wiki records that two private repos are surveyed, not which.
- **First star** (0 → 1). **Open PRs 1 → 2:** #1311 (picomatch@2 v4, mrbro-bot) still open + new #1402 (`fro-bot`-authored `undici` → 7.28.0, CVE-2026-9697 / CVE-2026-9678 remediation) — a live example of the category-2 security-override autoheal path; not yet merged. Open-issue set stable at 6, with the same legacy `Daily Maintenance` / `Weekly Maintenance` report issues (#1111/#1096/#1079/#1068) still lingering outside the autoheal cleanup matcher.

Fro Bot workflow present and active (`fro-bot.yaml`, six-category daily autoheal, 15:30 UTC schedule) — no onboarding follow-up draft needed. Updated repo page `marcusrbrown--renovate-config.md` (frontmatter source/updated, Repository Basics, Fro Bot Integration agent + action pins + category-5 note, renovate.yaml pin, Dev Tooling table, pnpm-overrides in-flight note, survey-history row) and the `index.md` entry. No new topic/entity/comparison pages warranted — deltas are version churn plus a source-disclosure nuance already covered by the public-only invariant. Working-dir delivery mode: no GitHub issue notice opened — this log entry is the canonical per-survey summary.

Sources: https://github.com/marcusrbrown/renovate-config (SHA 561289f610aa17406424b945395de9d71c1dc69f)

## [2026-06-25 08:38] ingest | repo:marcusrbrown/renovate-config

Surveyed marcusrbrown/renovate-config and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/renovate-config

## [2026-06-26 08:42] ingest | fro-bot/dashboard

Second survey of `fro-bot/dashboard` (HEAD `5c631a5589b405d3e7d704c08db9e455630dbabf`, last push 2026-06-26; prior surveyed SHA `2504939` @ 2026-06-15). Reads limited per the untrusted-input constraint to repo metadata, directory listings (`src/`, `web/`, `src/github`, `src/gateway`, `src/routes`, `web/src`, `.github/workflows`, `.impeccable`), README, manifests (`package.json`, `pnpm-workspace.yaml`), the three workflows (`main.yaml`, `fro-bot.yaml`, `release.yaml`), and the open issue/PR + release lists.

Material deltas (additive; the page now distinguishes the 2026-06-15 SSR-only description from the 2026-06-26 two-tier reality):

- **Frontend added — React PWA SPA.** New `web/` Vite workspace: React 19.2.7 + Tailwind 4.3.1 + Vite 8.0.16 + `vite-plugin-pwa`/Workbox 7.4.x (`web/src/{sw.ts,pwa/,api/,shell/,views/,styles/}`, `@testing-library/react` + jsdom tests). README tagline shifted "monitoring dashboard" → **"Command center for Fro Bot operations."** Backend Hono `src/` is unchanged in kind but now serves a client SPA baked into the image (`web/dist/`), not just `hono/html` SSR.
- **New `src/gateway/` operator-client layer** (`operator-client`, `operator-config`, `operator-copy`, `operator-fixtures`, `operator-server-fetch`, `operator-sse-reader`, `operator-contract/`) + `src/routes/operator.ts` — consumes [[fro-bot--agent]]'s gateway operator API (mirrors agent's "web-command spine").
- **New `release.yaml` CalVer GHCR pipeline.** Guard (`should-release.ts` over changed-file range + package.json diff) → candidate GHCR build → smoke-test by digest (host-port `/api/healthz` + sibling-container reachability by service name + SPA `/manifest.webmanifest` + CSP `script-src 'self'` header) → digest-verified `imagetools` promote to `<calver>`/`latest`/`sha-<short>` → `fro-bot[bot]`-authored tag + GitHub Release → best-effort, `continue-on-error`, `environment: release` dispatch of [[marcusrbrown--infra]] `deploy-dashboard.yaml` (separate infra-scoped App token; only reaches the operator-approval gate). 30 releases, latest `2026.06.50`. `package.json` version stays `0.0.0` — releases are image-only.
- **CI 4 → 6 jobs** in `main.yaml`: added **Design Check** (`impeccable detect web/src`) + **Check Workflows** (actionlint); Test now `build:web` before `vitest run`; `check-types` covers both root + `web/tsconfig.json`. New top-level `DESIGN.md`/`PRODUCT.md` + `.impeccable/config.json`.
- **Agent pin v0.64.0 → v0.77.0** (`f51adbd`) — newest agent pin in the surveyed ecosystem (ahead of [[fro-bot--agent]]'s last-surveyed v0.76.x). Daily report issue #113 live.
- **Tooling:** pnpm 11.5.0 → 11.8.0; eslint 10.5.0; vitest 4.1.9; `@bfra.me/eslint-config` 0.51.1 / `@bfra.me/tsconfig` 0.13.1; `pnpm-workspace.yaml` `allowBuilds` adds `@swc/core` (React SWC plugin). First star (0 → 1). Open issues #113/#112/#108/#8; no open PRs.

Fro Bot workflow present and self-hosted (`fro-bot.yaml`, daily midnight-UTC three-mode oversight+autohealing) — no onboarding follow-up draft needed.

Updated pages: `wiki/repos/fro-bot--dashboard.md` (frontmatter source/updated/tags, intro, Overview table, Architecture + new SPA subsection, CI Pipeline incl. new `release.yaml`, agent pin, Dependencies, Deployment, Ecosystem deploy note, Fro Bot Workflow Status, survey-history row); `wiki/repos/marcusrbrown--infra.md` (additive dashboard→infra release-dispatch cross-ref under `apps/dashboard`, flagged for re-confirm on next infra survey); `wiki/topics/github-actions-ci.md` (cross-repo build→deploy dispatch bullet, new "CalVer GHCR Release with Digest-Promote + Smoke-Test" pattern, Fro Bot Agent table row for dashboard); `index.md` (expanded dashboard catalog entry). Working-dir delivery mode: no GitHub issue notice opened — this log entry is the canonical per-survey summary.

Sources: https://github.com/fro-bot/dashboard (SHA 5c631a5589b405d3e7d704c08db9e455630dbabf)

## [2026-06-26 08:43] ingest | repo:fro-bot/dashboard

Surveyed fro-bot/dashboard and updated the control-plane wiki.

Sources: https://github.com/fro-bot/dashboard

## [2026-06-27 08:09] ingest | marcusrbrown/.dotfiles

Survey of `marcusrbrown/.dotfiles` (HEAD `debcb8e26da6977fb80d6f531bb9e956e129e0ee`, last push 2026-06-27; prior surveyed SHA `4df0c2d` @ 2026-06-16). Reads limited per the untrusted-input constraint to repo metadata, the `4df0c2d...main` commit list, and manifest/workflow/config files only: `.config/mise/config.toml`, `.config/opencode/{opencode.json,tui.json,magic-context.jsonc,oh-my-opencode-slim.jsonc,aft.jsonc}`, `.github/workflows/{fro-bot.yaml,main.yaml}`, `.dotfiles/docs/opencode-doctor.md`, and the feature-commit patches for `.config/bash/exports`.

Material deltas (additive; contradictions preserved):

- **License still undetectable (2nd consecutive survey).** `licenseInfo: null`, no `LICENSE`/`UNLICENSE` in tree. Confirms — does not overwrite — the 2026-06-16 contradiction vs. the earlier The-Unlicense recording. Page now treats license as unspecified across two surveys.
- **opencode-doctor SQLite maintenance (new, #1923/#1926).** `opencode-doctor.ts` now prunes the OpenCode session DB then VACUUMs (root cause: ~13 GB `opencode.db` bloat, no auto-prune; VACUUM alone reclaims nothing). `--set-incremental-vacuum` converts `auto_vacuum=NONE → INCREMENTAL` for self-reclaiming DB. New repo docs at `.dotfiles/docs/opencode-doctor.md` + `docs/solutions/2026-06-25-opencode-sqlite-db-bloat-prune-vacuum.md`. Local-machine counterpart to the agent harness SQLite-reliability work.
- **magic-context 0.24.1 → 0.26.0 (#1932): historian switched** `openai/gpt-5.5` → `opencode-go/deepseek-v4-flash` (gpt-5.5 demoted to first fallback); gpt-5.5[-fast] gain 10m cache TTL + 80% execute threshold; `embedding.provider: off`.
- **AFT (#1921): `search_index` + `semantic_search` flipped true → false.** Plus OMO-slim `designer`/`fixer` standardized on `["agent-browser","impeccable","systematic:*"]` (impeccable new — same skill as dashboard's CI Design Check; fixer gained agent-browser). Models unchanged.
- **New bash OpenCode env toggles (#1932):** `OPENCODE_DISABLE_FFF=1`, `OPENCODE_EXPERIMENTAL_DISABLE_FILEWATCHER=true` — coherent "turn off background indexing/watching" theme with the AFT shutoff.
- **Plugin/tool bumps:** agent v0.65.0 → v0.79.1 (14 minors; now ecosystem version leader), `@fro.bot/harness` 1.17.6 → 1.17.9-harness.bd89c818 (aligns mise pin with agent base rebase), auth 1.9.2 → 1.10.3, aft 0.39.2 → 0.39.4, magic-context 0.24.1 → 0.26.0, systematic 2.32.0 → 2.32.1; `mise-action@v4.2.0` / `MISE_VERSION 2026.6.14`; node 24.18.0, pnpm 11.9.0, deno 2.9.0, biome 2.5.1, agent-browser 0.29.1, puppeteer 25.2.0, playwright 1.61.1, copilot 1.0.64, skills 1.5.13. Stars 18 → 20, open issues 4 → 6.

**Fro Bot workflow present** (`fro-bot.yaml`, `fro-bot/agent@v0.79.1`) — no onboarding follow-up draft needed.

Updated pages: `wiki/repos/marcusrbrown--dotfiles.md` (frontmatter source/updated/tags; Overview license/stars/issues; mise tool table → `debcb8e` + harness-bump note; OpenCode plugin table + auth-steady note; aft/tui config; magic-context + OMO-slim deltas; new opencode-doctor SQLite + env-toggle subsections; Fro Bot/mise-action workflow refs; cross-refs; survey-history row); `wiki/topics/dotfiles.md` (refreshed stale `oh-my-openagent`/magic-context v0.13.0 prose to current `oh-my-opencode-slim`/0.26.0 stack + pruned-skills note; `updated` date); `index.md` (refreshed dotfiles repo catalog entry). Working-dir delivery mode: no GitHub issue notice opened — this log entry is the canonical per-survey summary.

Sources: https://github.com/marcusrbrown/.dotfiles (SHA debcb8e26da6977fb80d6f531bb9e956e129e0ee)

## [2026-06-27 08:15] ingest | repo:marcusrbrown/.dotfiles

Surveyed marcusrbrown/.dotfiles and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/.dotfiles

## [2026-06-28 08:32] ingest | repo:marcusrbrown/containers

Incremental re-survey of `marcusrbrown/containers` at HEAD `289d8009` (last push 2026-06-27). Reads limited to directory listings, manifests (`pyproject.toml`, `mise.toml`, `renovate.json5`), the `fro-bot.yaml` workflow, and PR/issue listings. Repo is public — public-only invariant satisfied.

Material deltas (additive; no contradictions with prior surveys):

- **pnpm crossed the v10 → v11 major boundary.** `mise.toml` now pins pnpm `11.9.0` (was 10.34.1), driven by two security PRs — #670 (`pnpm` → v11 [SECURITY]) and #671 (`pnpm` → v11.8.0 [SECURITY]) merged 2026-06-27, then rolled to 11.9.0 in the #672 non-major bundle. First major-version bump of the package manager in this repo's survey history.
- **Fro Bot agent v0.65.0 → v0.79.1** (SHA `720b7216...`) across the daily Renovate cadence (#653–#669). Workflow structure unchanged: same 14:30 UTC schedule, same structured PR review prompt, same four autoheal categories, same single perpetual "Daily Autohealing Report" issue (#533), setup via local composite `./.github/actions/setup`.
- **Toolchain:** Node.js 24.16.0 → 24.18.0; pnpm 11.9.0; Python 3.13 (unchanged).
- **Python deps:** `openai` 2.41.0 → 2.44.0; rest unchanged. Coverage gate (`--cov-fail-under=35`) from PR #583 intact.
- **Open PRs:** 4 — #673 (fro-bot: `actions/cache` v5 → v6 in setup action), #655 (fro-bot: GitHub Actions latest majors), #646 (fro-bot: FastAPI-template `python-multipart`/`pydantic-settings` security, still open), #611 (mrbro-bot pin deps). PR #647 from prior survey merged. **Open issues:** 2 (#533, #415).

**Fro Bot workflow present** (`fro-bot.yaml`, `fro-bot/agent@v0.79.1`) — no onboarding follow-up draft needed.

Updated pages: `wiki/repos/marcusrbrown--containers.md` (frontmatter source/updated; agent + mise current-state refs; new survey-history row and 2026-06-28 Delta section); `index.md` (refreshed containers catalog entry). The `docker-containers` topic was reviewed — no edit warranted, as this delta is dependency/toolchain hygiene, not container-pattern knowledge. Working-dir delivery mode: no GitHub issue notice opened — this log entry is the canonical per-survey summary.

Sources: https://github.com/marcusrbrown/containers (SHA 289d80097d358d919d86a94e21c08e992620fdb7)

## [2026-06-28 08:35] ingest | repo:marcusrbrown/containers

Surveyed marcusrbrown/containers and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/containers

## [2026-06-29 00:00] ingest | marcusrbrown/extend-vscode

Incremental re-survey of `marcusrbrown/extend-vscode` (HEAD `347447ca`, last push 2026-06-27, up from `5724bd8b` 2026-06-18). Reads limited to repo metadata, root + `.github/workflows` directory listings, `package.json`, `.node-version`, and the open issue/PR lists per the untrusted-input constraint.

Four dependency bumps merged 2026-06-22→2026-06-25 (#504 playwright v1.61.0, #505 `tmp` v0.2.7 [SECURITY], #506 grouped non-major, #507 typescript-eslint v8.62.0). No structural, architectural, or workflow changes — six workflows unchanged, still no `fro-bot.yaml`. Notable signals: Node bumped to 24.18.0; `tmp` is the third consecutive survey to carry a CVE patch (now patched twice: #494 v0.2.6, #505 v0.2.7); new open PR #508 bumps `pnpm` to v11 (`security`+`automerge` labels) — a major runtime bump to watch since `packageManager: pnpm@10.34.0` must move with it. Stars ticked 1→2. `typescript` v6 (#466) still the sole pending major (~9 weeks). Open issue set unchanged (#142, #162, #317–#319).

Updated repo page `marcusrbrown--extend-vscode.md` (new source entry, frontmatter `updated`, 2026-06-29 delta log), `index.md` summary line, and bumped `updated` on topic page `vscode-extensions.md`. No new topic/entity/comparison pages warranted — existing [[vscode-extensions]] and [[marcusrbrown--renovate-config]] coverage absorbs the deltas (pure dependency maintenance, no new cross-cutting pattern). **Fro Bot workflow still absent** — follow-up draft PR recommendation carried forward (~10 weeks).

Sources: https://github.com/marcusrbrown/extend-vscode (SHA 347447ca73e25364c3917e2169c9b80efc075e98)

## [2026-06-29 10:04] ingest | repo:marcusrbrown/extend-vscode

Surveyed marcusrbrown/extend-vscode and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/extend-vscode

## [2026-06-30 06:00] ingest | marcusrbrown/gpt

Incremental re-survey of `marcusrbrown/gpt` (HEAD `174e517`, last push 2026-06-30, up from `182e23d` 2026-06-19). Reads limited to repo metadata, the `182e23d...174e517` compare file list, `.tool-versions`, `package.json`, `.github/renovate.json5`, `.github/workflows/fro-bot.yaml`, and `.github/actions/setup-pnpm/action.yaml` per the untrusted-input constraint. 41 commits; changed files confined to dependency/workflow hygiene plus one CI structural addition.

One genuine structural change: a **new `.github/actions/setup-pnpm` composite action** (adapted from `bfra-me/works` `pnpm-install`) now centralizes pnpm + Node + optional Playwright bootstrap across all four workflows (`fro-bot`, `main`, `renovate`, `update-repo-settings`), pinning `pnpm/action-setup@v5.0.0`, `actions/setup-node@v6.4.0`, `actions/cache@v5.1.0` and reading Node from `.tool-versions`. DRY consolidation — no behavior change, no application-code change. `fro-bot/agent` v0.70.0 → v0.79.4 (SHA `b3384d37fb3c66e4249c0fb35037c6d244f34314`). Node 24.17.0 → 24.18.0; pnpm 10.34.3 → 10.34.4. Dependency line: LangChain.js advanced to the 1.5.x line (`langchain` 1.5.2, `@langchain/core` 1.2.1, `@langchain/openai` 1.5.3, `@langchain/anthropic` 1.5.1, `@langchain/langgraph` 1.4.7); `vite` 8.1.0, `react-router-dom` 7.18.0, `dexie` 4.4.4, `openai` 6.45.0, `eslint` 10.6.0, `prettier` 3.8.5, `@playwright/test` 1.61.1, `@typescript/native-preview` dev.20260626.1. HeroUI 2.8.10, Monaco 4.7.0, Zod 4.4.3, MCP SDK 1.29.0 unchanged. Renovate presets steady (`#5.2.3`). Open issues 22→23; HeroUI v2→v3 PR #2165 still open; recurring Ollama a11y-contrast autoheal cluster (#2628/#2612/#2557) and undici/hono security pins (#2587/#2586).

Full Fro Bot integration present (consolidated three-mode `fro-bot.yaml`) — no follow-up workflow draft needed.

Updated repo page `marcusrbrown--gpt.md` (new source entry, frontmatter `updated`, tech-stack versions, setup-pnpm note, agent pin, open-work items, 2026-06-30 survey-history row), topic page `langchain.md` (1.5.x version notes + `updated`), and `index.md` summary line. No new entity/comparison pages warranted — the setup-pnpm consolidation echoes the existing [[github-actions-ci]] composite-action pattern and the dependency deltas are absorbed by [[langchain]] and [[marcusrbrown--renovate-config]].

Sources: https://github.com/marcusrbrown/gpt (SHA 174e5179026331ef6cc72549c2519af5acae3dc0)

## [2026-06-30 08:45] ingest | repo:marcusrbrown/gpt

Surveyed marcusrbrown/gpt and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/gpt

## [2026-07-01 08:59] ingest | marcusrbrown/infra

Incremental re-survey of `marcusrbrown/infra` (HEAD `390cb5f`, last push 2026-07-01, up from `ac79468` 2026-06-19). Reads limited to repo metadata, directory listings (`apps/`, `packages/`, `.github/workflows/`), README, per-app README/AGENTS.md + `docker-compose.yaml`, `upstream.json` manifests, `deploy.yaml`/`deploy-broker.yaml`/`fro-bot.yaml` workflows, and `package.json`/`renovate.json5` per the untrusted-input constraint.

Headline change: a **new seventh deployable — `apps/broker/`**, an OIDC-authenticated credential broker at `broker.fro.bot`. It exchanges a GitHub Actions OIDC token for a short-lived, revocable cliproxy `ghact-<run_id>-<random>` key so the durable provider key never lands on a CI runner — the ecosystem moving from static per-repo cliproxy keys toward per-run minted credentials. Two-service Docker Compose (Caddy + `oven/bun:1.3.14-alpine`) on its own `s-1vcpu-1gb`/`nyc1` droplet; `jose` JWKS RS256 verify + `(jti,iss)` replay denylist + code-owned `BROKER_TRUST_POLICY` allowlist; **sweeper-only revocation** (60s TTL + 5-min reconcile, `ghact-`-only, never touches durable keys) with a **startup reconcile gate** blocking `/v1/mint` until stale keys clear; bundle-based deploy (`dist/main.js`, gitignored, mounted read-only — no source/`node_modules` on the droplet); Caddyfile exposes only `/v1/mint` + `/healthz`; audit events as redacted JSON lines. Security property delivered: short-lived + revocable + off-runner (not capability-restricted — a minted key is fungible with the durable key for its TTL; in-run abuse during TTL is a documented non-goal). Consuming half (OIDC token request + `/v1/mint` call + `auth.json` injection) lands in `fro-bot/agent`, tracked in `fro-bot/agent#1060`; `BROKER_TRUST_POLICY` ships with placeholder repo IDs that must be replaced before deploy.

Added `deploy-broker.yaml` + `broker` GitHub Environment (`BROKER_SSH_KEY`/`BROKER_HOST`/`CLIPROXY_MANAGEMENT_KEY` secrets + `BROKER_AUD` variable) + CLI group (`broker status/deploy/logs`). Now **17 workflows** total; `deploy.yaml` orchestrator fans out to **7** per-app deploys. Version deltas: CLI v0.12.2 → v0.13.13; Fro Bot agent v0.71.0 → v0.79.4 (SHA `b3384d3`); gateway upstream pin v0.69.0 → v0.79.1; CLIProxyAPI v7.2.20 → v7.2.48; Umami 3.1.0 → 3.2.0; dashboard `ghcr.io/fro-bot/dashboard:2026.06.16` → `2026.06.57`; Caddy steady `2.11.3-alpine` (shared digest now across cliproxy/umami/dashboard/broker); Renovate preset steady `#5.2.3`.

Full Fro Bot integration present (`fro-bot.yaml`, agent v0.79.4) — no follow-up workflow draft needed.

Updated repo page `marcusrbrown--infra.md` (new source entry, frontmatter `updated`/tags, broker app section + CLI/workflow/secrets/component/anti-pattern rows, 7-way split-deploy, agent/gateway/image version bumps, 2026-07-01 survey-history row) and cross-referenced [[fro-bot--agent]] with a dated, survey-side broker-consumer note (`agent#1060`) without overwriting its own survey frontmatter. Updated `index.md` summary line. No new topic/entity/comparison page warranted — the broker's OIDC/off-runner-credential pattern is repo-specific for now; if a second repo adopts a broker-style mint flow, promote it to a [[github-actions-ci]] sub-topic or a dedicated topic page.

Sources: https://github.com/marcusrbrown/infra (SHA 390cb5fafe9d4d1fceecd4976c3e2abc29c8aa11)

## [2026-07-01 09:04] ingest | repo:marcusrbrown/infra

Surveyed marcusrbrown/infra and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/infra

## [2026-07-02 08:31] ingest | bfra-me/.github

Fourth survey of `bfra-me/.github` (HEAD `d51473c`, last push 2026-07-02, up from `af0e41e` 2026-06-20). Reads limited to repo metadata, directory listings (`.github/workflows`, `.github/actions`), `package.json`, `.node-version`, `AGENTS.md`, `pnpm-workspace.yaml`, and `fro-bot.yaml` per the untrusted-input constraint, plus open issue/PR listings and targeted issue/PR states via `gh`.

Headline: the **first structural change to this repo since the initial 2026-05-20 survey** — a three-into-one consolidation of the Fro Bot control plane. (1) `fro-bot-autoheal-org.yaml` was **deleted**; the org-wide sweep is now a branch of `fro-bot.yaml`'s daily run (17 → 16 workflows). (2) The `maintenance` mode and its `0 5 * * *` cron are **retired**; a single `30 15 * * *` "unified pass" now does both proactive oversight and reactive autohealing for this repo (categories 1–6) and across the org (categories 7–8), with a `target-repo` input narrowing only the org categories (3 modes → 2: review/autoheal). (3) The three standing report issues #2185/#1960/#1959 are **closed** and superseded by a single **#2344 Daily Fro Bot Report** (opened 2026-06-25). Fewer workflows, one prompt, one schedule, one report surface.

Two prior open threads closed the loop: **issue #2213** (settings-sync `Filter Changed Files` git exit 128, open 4+ weeks across three surveys) is **RESOLVED** (closed 2026-06-25 COMPLETED) — confirming the prior read that a workflow logic bug sat outside the autoheal scope cap and needed a deliberate fix; and **PR #2292** (Fro Bot esbuild HIGH-severity remediation, in-flight last survey) **MERGED** 2026-06-25 — the `esbuild@>=0.17.0 <0.28.1: '>=0.28.1'` override is now on `main` (HEAD overrides: esbuild, flatted, undici `<6.27.0→>=6.27.0`, vite).

Version deltas: `@bfra.me/.github` v4.16.27 → v4.16.33; **pnpm 10.34.3 → 11.9.0 (major 10→11 migration**, echoing dotfiles/works); Node 24.17.0 → 24.18.0; fro-bot/agent v0.71.0 → **v0.81.0** (~10 more bumps, ~39 in six weeks; SHA `b13c6c4`); eslint 10.5.0 → 10.6.0; prettier 3.8.4 → 3.9.1; vite 8.0.16 → 8.1.0; @types/node 24.12.4 → 24.13.2. New toolchain: **husky + lint-staged** git hooks (`eslint --fix` on staged files), **manypkg** workspace checks, build-cache manager + incremental-build analyzer + TypeScript project-reference audit scripts. Custom actions unchanged (3). Open issues/PRs now 2/1 (was 4/2): #2344 report + #7 Dependency Dashboard, and release PR #2384.

Full Fro Bot workflow present (agent v0.81.0) — no follow-up draft needed. No new topic/entity/comparison page warranted; the workflow-consolidation pattern is repo-specific. The standing [[probot-settings]] three-source follow-up remains open (unchanged this survey). Updated repo page `bfra-me--github.md` (new source `d51473c`, frontmatter `updated`, Identity/Layout/Workspace/Workflows/Fro Bot Integration/Renovate/Conventions/Operational Notes/Survey History) and `index.md` summary line. Cross-refs to [[fro-bot--agent]], [[bfra-me--works]], [[marcusrbrown--dotfiles]], [[marcusrbrown--infra]] kept valid.

Sources: https://github.com/bfra-me/.github (SHA d51473c932f5e4d801044930196560e6baba8af9)

## [2026-07-02 08:32] ingest | repo:bfra-me/.github

Surveyed bfra-me/.github and updated the control-plane wiki.

Sources: https://github.com/bfra-me/.github

## [2026-07-03 08:32] ingest | repo:marcusrbrown/ha-config

Seventh survey of `marcusrbrown/ha-config` (HEAD `019cbe9`, last push 2026-07-03, up from `6b04de1` 2026-06-20). Reads limited per the untrusted-input constraint: repo metadata, root/`.github/workflows`/`packages`/`custom_components` directory listings, `.HA_VERSION`, `requirements.txt`, `mise.toml`, `.gitmodules`, the three workflow files, and `.github/renovate.json5`, plus open issue/PR listings and the last 20 commits via `gh`.

Headline: still pure Renovate churn, still no structural drift, still no Fro Bot workflow (seventh consecutive). Every merge in the window (#810→#833) is authored by `mrbro-bot[bot]` — now durable across four survey windows, not a transitional handoff. Version deltas: bfra-me/.github reusable workflows v4.16.27 → **v4.16.33** (SHA `9a23d66`, matching the pin on bfra-me/.github itself), Renovate preset `marcusrbrown/renovate-config#5.2.3` → `#5.2.4`, and **Prettier crossed a minor boundary 3.8.4 → 3.9.4** (propagated to both `ci.yaml` env and the post-upgrade `npx prettier` task). ESPHome submodule digest advanced ~ten times; no version-string change in `requirements.txt`.

Everything durable held static: `.HA_VERSION` 2025.6.3 (~13 months stale), `esphome==2025.12.7`, `yamllint==1.38.0`, mise pre-commit 4.6.0, 11 packages, 10 custom components, esphome git submodule → marcusrbrown/esphome.life. Open items unchanged: #427 Dependency Dashboard (confirmed open) and the two long-parked Renovate PRs #766 (asyncio-mqtt) and #777 (esphome v2026). GitHub's `open_issues_count` of 3 = 1 issue + 2 PRs, as noted since 2026-06-10.

Updated repo page `marcusrbrown--ha-config.md` (new source `019cbe9`, frontmatter `updated`, Overview/CI-Prettier/Shared-Workflows/Renovate/Fro-Bot-Integration/mrbro-bot/Survey-History) and made an additive currency pass on topic page [[home-assistant]] (pin-drift note advanced to seven surveys / ~13 months, framed as deliberate autopilot rather than oversight). Updated `index.md` summary line for ha-config. No new topic/entity/comparison page warranted — the survey surfaced only version churn, no new HA pattern. Cross-refs to [[esphome]], [[marcusrbrown--esphome-life]], [[bfra-me--github]], [[home-assistant]] kept valid. The standing follow-up (propose a draft Fro Bot workflow PR separately) remains open.

Sources: https://github.com/marcusrbrown/ha-config (SHA 019cbe93087ac5ca22e5b27ee370ec11fd146586)

## [2026-07-03 08:35] ingest | repo:marcusrbrown/ha-config

Surveyed marcusrbrown/ha-config and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/ha-config

## [2026-07-03 22:30] ingest | repo:bfra-me/renovate-action

Fourth survey of `bfra-me/renovate-action` (HEAD `5ad371e0`, last push 2026-07-03, up from `5cacb673` 2026-06-21). Reads limited per the untrusted-input constraint: repo metadata, root and `.github/workflows` directory listings, `README`/`package.json`/`action.yaml`/`docker/entrypoint.sh`/`.github/renovate.json5`/`.github/settings.yml`, latest commit + release, plus recent commit messages via `gh`.

Headline: continued Renovate self-bump churn, zero structural drift. **Fro Bot agent v0.73.0 → v0.82.0** — ecosystem version leader for a fourth consecutive survey, confirming the canary hypothesis (self-Renovate loop absorbs agent bumps first), though the lead narrowed against `bfra-me/.github` (v0.81.0). **pnpm crossed the 10 → 11 major boundary (10.34.3 → 11.9.0)**, matching the fleet-wide cut. Other deltas: Renovate pin 43.233.3 → 43.251.0; release 9.123.0 → 9.133.0 (10 minors / 12 days); internal preset v4.16.27 → v4.16.33; Node 24.17.0 → 24.18.0; ESLint 10.5.0 → 10.6.0; Prettier 3.8.4 → 3.9.4; js-yaml 4.2.0 → 4.3.0; `actions/cache/restore` v5.0.5 → v5.1.0. `renovatebot/github-action@v46.1.4` and `create-github-app-token@v3.2.0` steady.

Durable observations held: dead v8 analytics plumbing in `docker/entrypoint.sh` (`mkdir -p /tmp/renovate-analytics` line 6, `record_docker_metric` line 9, `record_failure` line 63) re-confirmed present a **fourth** consecutive time across ~10 more releases — now firmly intentional-but-unaddressed, a clean autoheal "stale code" candidate the sweep keeps classifying report-only. v10 Docker-removal deprecation scaffolding unchanged, still no replacement implementation. Single-workflow three-mode `fro-bot.yaml` unchanged (crons 03:30 + 15:30 UTC, `workflow_dispatch` default `autoheal`). 8 workflows, 11 branch-protection contexts unchanged. Open issues 61 → 66 (dependency-dashboard / autoheal noise trending up); watchers 1 → 3. Fro Bot workflow present and active — no onboarding follow-up needed.

Updated repo page `bfra-me--renovate-action.md` (new source `5ad371e0`, frontmatter `updated`, Identity/config-step/Renovate-step/Fro-Bot-agent/Renovate-preset/Tooling/Cross-Ecosystem/Observations/Survey-History), added a pnpm 10→11 observation and cross-refs to [[bfra-me--github]] / [[marcusrbrown--containers]] / [[marcusrbrown--dotfiles]]. Updated `index.md` summary line. No new topic/entity/comparison page warranted — survey surfaced version churn and a fleet-wide pnpm major, both already covered by existing pages. Existing wikilinks kept valid.

Sources: https://github.com/bfra-me/renovate-action (SHA 5ad371e079f747400f6ffdd13d0a20d06319a59f)

## [2026-07-04 08:11] ingest | repo:bfra-me/renovate-action

Surveyed bfra-me/renovate-action and updated the control-plane wiki.

Sources: https://github.com/bfra-me/renovate-action

## [2026-07-05 08:23] ingest | repo:bfra-me/works

Fifth survey of `bfra-me/works` (HEAD `b00229c`, last push 2026-07-05, up from `fb5c298` 2026-06-22). Reads limited per the untrusted-input constraint: repo metadata, root + `.github/workflows` + `packages/` directory listings, `readme`/root `package.json`/all nine package manifests/`.node-version`/`pnpm-workspace.yaml`/`.github/renovate.json5`/`settings.yml`/`fro-bot.yaml`/`renovate.yaml`/`update-repo-settings.yaml`/`main.yaml`/`.mise.toml`/`json`, plus issue+PR counts and PR list via `gh`.

Headline: continued automerge churn, one structural toolchain jump, zero layout drift. **First major pnpm bump 10.34.4 → 11.9.0** (matches the fleet-wide 10 → 11 cut already seen in [[bfra-me--renovate-action]] and [[marcusrbrown--containers]]); `pnpm-workspace.yaml` gained an `allowBuilds` block mirroring `onlyBuiltDependencies`. **Fro Bot agent v0.75.0 → v0.83.0** — still fleet pin leader, steadier 8-minor drift. Node 24.17.0 → 24.18.0; `internal.json5` + reusable renovate workflow v4.16.28 → v4.16.33. Root `LICENSE.md`/`README.md` lowercased to `license.md`/`readme.md`; stray `json` file identified as a Changesets snapshot blob (accidental `changeset status --output json` redirect). Pending v1 PR #3691 (`v0.62.0 → v1.18.0`) now **stale** — untouched since 2026-06-14, drifting from both the v0.83.0 live pin and the current v1.x tag; likely superseded rather than merged. All nine published package versions still byte-identical (no npm publish since 2026-05-16, ~7 weeks) **but** Changesets publish PR #3854 (`chore(🦋📦): publish packages`) now open (2026-07-05) — first staged publish in the survey window. Fro Bot PR backlog 7 → 11: prior duplicates #3620/#3724 (docs) and #3704/#3713 (esbuild) all still open + new security PRs #3762 (undici) / #3803 (lockfile metadata), confirming the `AUTOHEAL_PROMPT` dedup guard still isn't reconciling against its own unmerged cross-run PRs. Branch protection (12 checks), Probot settings (`_extends: .github:common-settings.yaml`), workflow inventory (11 + 1 doc), conventions unchanged. Fro Bot workflow present and active — no onboarding follow-up needed.

Updated repo page `bfra-me--works.md` (new source `b00229c`, frontmatter `updated`, Identity/Layout/Workspace/Fro-Bot-Integration/Workflows/Renovate/Cross-Repo/Open-Questions/Survey-History) and made an additive currency pass on topic page [[github-actions-ci]] (agent pin row v0.75.0 → v0.83.0, backlog/stale-PR note). Updated `index.md` summary line. No new topic/entity/comparison page warranted — survey surfaced a fleet-wide pnpm major and version churn, both covered by existing pages. Cross-refs to [[bfra-me--github]], [[bfra-me--ha-addon-repository]], [[fro-bot--agent]], [[marcusrbrown--renovate-config]], [[probot-settings]] kept valid.

Sources: https://github.com/bfra-me/works (SHA b00229cd6d867af898ecda6b812c443917208373)

## [2026-07-05 08:27] ingest | repo:bfra-me/works

Surveyed bfra-me/works and updated the control-plane wiki.

Sources: https://github.com/bfra-me/works

## [2026-07-06 09:13] ingest | repo:marcusrbrown/marcusrbrown

Seventh survey of `marcusrbrown/marcusrbrown` (HEAD `08bd1ad`, last push 2026-07-06, up from `3ed89ff` 2026-06-22). Reads limited per the untrusted-input constraint: repo metadata, root + `.github/workflows` directory listings, `package.json`, `.mise.toml`, `pnpm-workspace.yaml`, `.github/renovate.json5`, `renovate.yaml`, `fro-bot.yaml`, plus open issue/PR listings and the last 30 commits via `gh`.

Headline breaks the three-survey pure-treadmill run with two structural shifts. **(1) pnpm crossed the 10 → 11 major boundary (10.34.4 → 11.9.0)** via a `[SECURITY]`-labeled Renovate chain (#1021/#1024/#1025, 2026-06-27), matching the fleet-wide cut in [[bfra-me--works]], [[bfra-me--renovate-action]], [[marcusrbrown--containers]]. **(2) A root `pnpm-workspace.yaml` appeared** carrying `allowBuilds`/`onlyBuiltDependencies` (`esbuild`, `simple-git-hooks`, `unrs-resolver`), `shamefullyHoist: true`, `savePrefix: ''`, and a GHSA-annotated security-override ledger — `vite 7.3.6` (five advisories), `postcss >=8.5.10`, `picomatch >=4.0.4 || >=2.3.2 <3`, `fast-uri >=3.1.2`, with the pre-existing `jiti <2.8.0` pin relocated in. This is the same `pnpm-workspace.yaml`-as-override-ledger pattern pioneered by [[marcusrbrown--mrbro-dev]] (2026-06-02), now spreading across the profile-repo cluster. A direct `fix(security)` commit #1038 (vite 7.3.6) accompanies it — a live example of the autoheal dependency-ownership carve-out (Renovate owns routine bumps; confirmed high-severity advisories permit manual/agent version changes), though committed as a labeled `fix` rather than an autoheal PR so authorship isn't graph-confirmable.

Other deltas: `fro-bot/agent` v0.75.0 → **v0.83.1** (`d1786f3`, ~16 bumps #1017–#1050, still SHA-pinned, ecosystem co-leader); **Prettier 3.8.4 → 3.9.4** (minor boundary #1032/#1041/#1043); renovate-config `#5.2.3 → #5.2.4`; `bfra-me/.github` v4.16.27 → v4.16.34; Node 24.17.0 → 24.18.0; tsx 4.22.4 → 4.22.5; `actions/cache` v5.1.0. **First `fro-bot.yaml` body change since the 2026-06-02 onboarding**: #1045 added a bare-`workflow_dispatch`-prompt fallback (a dispatch carrying `inputs.prompt` now resolves regardless of `mode`), and `marcusrbrown/mrbro.dev` joined the cross-project intelligence focus-repo list — the prompt-hardening loop with [[marcusrbrown--mrbro-dev]] now runs bidirectionally. Crons (04:30 / 16:30 UTC), fork-head refusal, `IS_SUNDAY_UTC` gate, `persist-credentials: false` otherwise unchanged.

Operational: maintenance issue #936 **reopened** (both #936 and #926 now open — the "exactly one open maintenance issue" contract is satisfied again), reversing the 2026-06-22 closed state. The three-survey history (churning → closed → reopened) confirms this surface is unstable, exactly the schedule-concurrency TOCTOU tracker #925 flagged. New autoheal-surfaced issue **#1039** (`llms.txt drift: several files missing from project map`, fro-bot-authored 2026-07-02) — a concrete actionable finding. Generated-content PR rotated #1007 → #1048 (`build/update-readme`, `mrbro-bot[bot]`). Fro Bot workflow present and active — no onboarding follow-up needed.

Updated repo page `marcusrbrown--marcusrbrown.md` (new source `08bd1ad`, frontmatter `updated`, Overview/Developer-Tooling/Fro-Bot-Integration/Version-Comparison/Survey-History) and made an additive currency pass on [[marcusrbrown--mrbro-dev]] (override-ledger now a cluster pattern; frontmatter `updated`). Updated `index.md` summary line. No new topic/entity/comparison page warranted — survey surfaced a fleet-wide pnpm major and a spreading override-ledger convention, both covered by existing pages. Cross-refs to [[marcusrbrown--mrbro-dev]], [[marcusrbrown--ha-config]], [[marcusrbrown--github]], [[fro-bot--agent]], [[bfra-me--works]], [[bfra-me--renovate-action]], [[marcusrbrown--containers]], [[github-actions-ci]] kept valid.

Sources: https://github.com/marcusrbrown/marcusrbrown (SHA 08bd1ad6665563867e17d174a098ce9cf1a39ddc)

## [2026-07-06 09:16] ingest | repo:marcusrbrown/marcusrbrown

Surveyed marcusrbrown/marcusrbrown and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown

## [2026-07-06 19:10] ingest | marcusrbrown/mothership

Initial survey of `marcusrbrown/mothership` (SHA `48bd14a`). Created repo page `marcusrbrown--mothership.md`. Updated repo page `fro-bot--space-bus.md` (first-consumer cross-reference + package-status contradiction note). Updated `index.md` to catalog the new page. Reads scoped to directory listings, README, manifests (`package.json`, `src-tauri/Cargo.toml`), and workflow files per the untrusted-input constraint.

Key findings:

- New repo (created 2026-07-05), public, MIT (LICENSE file present), private/unpublished (`"private": true`, `version: 0.1.0`), 1 star, 1 open issue. Early **tracer** stage — shell runs, but read-only/diff code view, Storybook panels, and MCP Apps skill panels not yet built.
- **Multimodal agentic IDE:** Tauri v2 desktop app (React 19 + TypeScript ~5.8.3 webview, Rust core in `src-tauri/`) that renders a workspace of OpenCode agents as a dockview (v7) panel layout. Architecturally a **renderer for the bus** — `opencode serve` owns all agent state, [[fro-bot--space-bus]] is the control plane, the app holds UI state only.
- **Structural dogfooding via `ide_*` MCP tools:** the app exposes its own layout (`ide_open_panel`/`ide_split`/`ide_focus`/`ide_move_panel`/`ide_set_layout`/`ide_close_panel` + read-only `ide_list_panels`/`ide_get_layout`) so any agent can drive the UI. Layout-parity is an AGENTS.md invariant. Sidecar (`sidecar/ide-server/`) binds a random loopback port with a per-launch bearer token in a `0600` rendezvous file; `scripts/ide-mcp-bridge.ts` proxies over stdio for persistent wiring. Read tools never return paths/credentials; no terminal reach through `ide_*`.
- **Invariants (AGENTS.md = review contract):** renderer-for-the-bus (no server-owned state in app), layout parity, no embedded LLM, mechanical detection (no LLM/network), localhost-only, sandboxed skill-panel iframes, design-for-deletion panels, tokens-only styling.
- **Toolchain:** Bun (`bun.lock`) + Biome ^1.9.4 + zod ^4.4.3 + Vite ^7 — Bun/Biome shape aligns with [[marcusrbrown--systematic]] and [[fro-bot--space-bus]], diverges from `@bfra.me/*` ESLint+Prettier ecosystem. Rust deps: tauri 2, `portable-pty` 0.9, serde, uuid. Pins `@fro.bot/space-bus` **0.7.0** and `@modelcontextprotocol/sdk` 1.29.0.
- **CI (`ci.yaml`):** Design Check (`impeccable@3.2.0 detect` hard gate, tokens-only) + verify matrix (typecheck/lint/test via Bun) + Check Workflows (actionlint). All actions SHA-pinned, least-privilege, strict bash.
- **Fro Bot workflow present and active** (`fro-bot/agent@v0.83.1`) — mature repo-specific config despite the repo being one day old. Unified single-run oversight+autoheal at 06:15 UTC (staggered off siblings), 6 categories, one-perpetual-report-issue pattern. Notable repo-specific adaptations: Rust treated as **review-only** (runner lacks Tauri system libs / webkit2gtk, cargo forbidden), pinned `impeccable@3.2.0` design gate, release-preparedness epic (R1–R18) tracked report-only, "fleet" barred from public positioning copy, bare-prompt-dispatch-wins-first routing (same fix as [[marcusrbrown--vbs]] #662 / [[marcusrbrown--marcusrbrown]] #1045, present from the start here). Default-ref checkout closes the `issue_comment` secret-exfiltration vector.
- **Gaps:** no Renovate config, no Probot `settings.yml`, no CodeQL/Scorecard observed — the Fro Bot prompt assumes Renovate ownership of bumps, so onboarding is expected but not yet landed. Unlike [[fro-bot--space-bus]], the Fro Bot workflow itself IS present, so no follow-up-workflow-draft recommendation is needed; a Renovate/Probot onboarding PR is the open item.
- **Contradiction recorded on space-bus page:** space-bus was private/unpublished (`0.0.0`) at its 2026-07-03 survey; mothership pins it at 0.7.0, implying a private→published shift + 7 minor versions. Not re-verified against space-bus's own manifest (out of scope for this target-scoped survey) — flagged for next space-bus survey. No overwrite; both states dated.

Related pages touched: `fro-bot--space-bus.md` (first consumer, contradiction note, `related`/`updated`/survey-history additions). No new topic/entity/comparison pages warranted — Tauri and dockview are single-repo so far; will promote to entity/topic pages if a second repo references them.

Sources: https://github.com/marcusrbrown/mothership (SHA 48bd14a2b8735d35c7737716a512b9b365adcc27)

## [2026-07-06 19:14] ingest | repo:marcusrbrown/mothership

Surveyed marcusrbrown/mothership and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/mothership

## [2026-07-07 08:53] ingest | repo:fro-bot/agent

Re-survey of `fro-bot/agent` at v0.83.1 (HEAD `8ee84bb`), the core Fro Bot runtime. Previous survey was v0.76.1 @ 2026-06-24. Updated `fro-bot--agent.md` additively (frontmatter dates/sources/tags, Overview table, and new/updated sections); refreshed the `index.md` catalog entry. No new topic/entity/comparison pages warranted — the credential broker already has coverage on [[marcusrbrown--infra]] (producer side); this survey confirms the consumer side at source.

Key findings (v0.76.1 → v0.83.1, 7 minors + patches in ~12 days):

- **Credential-broker consumer landed and confirmed at source** (v0.80.0, #1081, closes #1060). New `harness-integrate.yaml` `workflow_call`: a single `integrate` job with `id-token: write` + `contents: read` hardens egress to `broker.fro.bot:443`, mints an OIDC-exchanged short-lived key via `scripts/harness/mint-broker-credential.ts`, and injects it as the action's `auth-json` — the durable provider key never reaches the merge runner. Closes the loop the [[marcusrbrown--infra]] 2026-07-01 survey anticipated. Follow-on hardening: durable secret scrubbed from env (#1080), integrate egress hardened (#1108), `github-token` masked/scrubbed from the agent child env (#1119, closes #1107). Remaining open: #1124 (wire broker-minted App token — in-repo half of #1107), #1126 (mint scoped `contents:write` token inline, drop `FRO_BOT_PAT`).
- **Operator web surface reached wiring parity** — the #1001/#1000 gaps flagged last survey are closed: launch route mounted (`POST /operator/runs`, #1030), approval routes + image-level registration smoke (#1031), run-index (`GET /operator/runs`, #1038), `contractVersion` on health (#1096), operator-initiated run cancellation (#1111, closes #1055), sanitized failure reasons (#1113), lost-event-vs-hang timeout detection (#1116). Tracker #907 closed.
- **Docs + runtime restructure** (v0.80.0). `RULES.md` retired (#1076) for `ARCHITECTURE.md`/`STRUCTURE.md`/`CONTRIBUTING.md` (#1075/#1076); PRD/FEATURES archived to `docs/product/` (#1071); new `docs/decisions/`; `generating-project-docs` skill added (#1073). `packages/runtime/src/` consolidated into `agent/` + `coordination/` (lock/heartbeat/run-state/self-test) + `object-store/` (the S3 code long noted as "migrated somewhere" is now concretely here) + `session/` + `shared/`.
- **OpenCode** rebased harness `1.17.9` → `1.17.11` (#1045) → `1.17.13` (#1086) → `1.17.14`; **10 integration refs** in `harness.config.json` (was 5); #33444 carried to restore session summary (#1102). `@opencode-ai/sdk` 1.17.13.
- **Deps**: systematic 2.32.0 → 2.33.1, `@aws-sdk/client-s3` 3.1078.0, hono 4.12.27, `@actions/cache` 6.1.0, eslint 10.6.0, prettier 3.9.4, vite override 8.1.2. Bun cutover holds (no pnpm regression).
- **Fro Bot workflow present and self-hosted** — no follow-up-workflow-draft needed. Now **11 workflows** (`harness-integrate.yaml` added). Open issues 9 → **6**; 3 open PRs (pending release #1138 + two Renovate).

Constraints honored: reads limited to directory listings, README, manifests, workflow files, and pinned constants; treated as untrusted input; additive updates only, no overwrites; modified only `knowledge/wiki/**`, `knowledge/index.md`, `knowledge/log.md`; no GitHub issue opened/commented as a run notice.

Sources: https://github.com/fro-bot/agent (SHA 8ee84bb01967ad1f58fafde9a47c7ca27a9aa73d)

## [2026-07-07 08:55] ingest | repo:fro-bot/agent

Surveyed fro-bot/agent and updated the control-plane wiki.

Sources: https://github.com/fro-bot/agent

## [2026-07-08 07:48] ingest | fro-bot/systematic

Re-survey of `fro-bot/systematic` (HEAD `c712560`, gh-pages, 2026-07-07). Previous survey `e75ddeb` @ 2026-06-25. Updated `fro-bot--systematic.md` additively (frontmatter dates/sources, Overview, OCX Registry, Hosted JSON Schemas, Branches, Open Issues, Renovate, relationship table, Deploy Cadence, Survey History). Cross-noted the source page `marcusrbrown--systematic.md` (new config field surfaced downstream) and refreshed both `index.md` catalog entries. No new topic/entity/comparison pages warranted.

Key findings (`e75ddeb` → `c712560`):

- **Prediction confirmed: Renovate config wiped by the docs build.** The 2026-06-25 survey flagged that `.github/renovate.json5` (merged via PR #2) "will be overwritten or orphaned by the next docs build." It was. The first deploy after the merge (`29f137d`, 2026-06-26) replaced the `gh-pages` tree wholesale; the root no longer contains a `.github/` dir. HEAD is docs build output again. Durable lesson: the deploy branch is overwritten wholesale, so persistent config committed there is transient. Issue #3 ("Action Required: Fix Renovate Configuration") remains **open but now stale/moot** — no config exists for Renovate to resolve; recommend manual close.
- **Registry advanced v2.32.0 → v2.33.2** (`index.json`), still matching the latest source release (v2.33.2, published 2026-07-07 10:41; deployed 10:43). 104 components unchanged: 51 agents, 48 skills, 2 bundles, 2 profiles, 1 plugin. Namespace/name/author stable.
- **New top-level JSON Schema property `skills_as_commands`** on both `schemas/latest/` and `schemas/v2/` (property set grew 7 → 8, additive/backward-compatible). This **contradicts** the 2026-06-25 "byte-stable" record — the v2 schema mutates in place rather than versioning up. All other schema surface stable (draft-07, `$id` pinned at v2, no top-level `title`, same `description`; latest ≡ v2). Cross-noted on [[marcusrbrown--systematic]] as a downstream signal; source-side semantics of the new key are unconfirmed pending a direct source survey.
- **Deploy cadence re-intensified** around the v2.33.x release train: 3 deploys on 2026-07-07 (v2.33.0/.1/.2, each ~2 min after publish), plus deploys 2026-06-26 and 2026-07-04.
- `.well-known/ocx.json` unchanged (`{"version":1,"registry":"/systematic/index.json"}`). gh-pages content tree otherwise unchanged.
- **Still no Fro Bot workflow** — only GitHub's built-in `pages-build-deployment` + `Dependency Graph` dynamic. Expected for a build-output-only repo; no follow-up workflow-draft PR warranted (source repo already has full Fro Bot integration).

Constraints honored: reads limited to directory listings, README/manifest/registry/schema/workflow surfaces; target treated as untrusted input; additive updates only, no overwrites, contradictions noted with dates; modified only `knowledge/wiki/**`, `knowledge/index.md`, `knowledge/log.md`; no GitHub issue opened/commented as a run notice.

Sources: https://github.com/fro-bot/systematic (SHA c712560)

## [2026-07-08 07:49] ingest | repo:fro-bot/systematic

Surveyed fro-bot/systematic and updated the control-plane wiki.

Sources: https://github.com/fro-bot/systematic

## [2026-07-09 09:00] ingest | fro-bot/dashboard

Third survey of `fro-bot/dashboard` (HEAD `cb5190d`, main, pushed 2026-07-09). Previous surveys `5c631a5` @ 2026-06-26 and `2504939` @ 2026-06-15. Updated `fro-bot--dashboard.md` additively (frontmatter dates/sources/tags, Overview, Overview table, Architecture `src/` + SPA + new Operator Control Surface and Fixture Harness subsections, Node strip-only discipline, CI Pipeline header, `fro-bot.yaml` section, Dependencies, Fro Bot Workflow Status + open issues, Survey History). Cross-noted [[fro-bot--agent]] (downstream operator-contract consumer at v0.78.0 / contract 1.6.0). Refreshed both `index.md` catalog entries. No new topic/entity/comparison pages warranted.

Key findings (`5c631a5` → `cb5190d`):

- **Operator control surface matured.** The 2026-06-26 nascent `operator-contract/` dir is now a fully vendored, versioned barrel — `OPERATOR_CONTRACT_VERSION = '1.6.0'`, vendored from [[fro-bot--agent]] `packages/gateway` operator-contract + web/sse at **tag v0.78.0**, with a `README.md` documenting provenance, import rewrites, and deliberate omissions (`toOperatorDecisionState`/`toOperatorRunStatus`/`DecisionInput`). SSE-streamed agent-run views (`operator-sse-reader` + `sse-frames`), approvals (`approval`/`approval-frame`), and **operator-initiated run cancellation** (open issue #179, contract 1.6.0). The dashboard is now a *view-plane over GitHub data* but a *control-plane proxy* toward the gateway run lifecycle — still no GitHub write path.
- **Client-state layer + views.** New `web/src/operator/` (`runtime`/`state`/`copy`/`validate-dynamic-id`/`fixture-*`, each with colocated tests + a `no-server-imports` guard), `views/Operator.tsx`, `shell/AppShell.tsx`.
- **Fixture harness (new).** Deterministic offline operator backend gated behind `DASHBOARD_FIXTURE_HARNESS_ENABLED` (+ `DASHBOARD_DEV_AUTOLOGIN`); `pnpm dev:fixture` / `build:web:fixture` (`VITE_FIXTURE_MODE`, `web/dist-fixture`). Held to the same redaction bar as live (`operator-fixture-sanitization.test.ts`).
- **API.** New `GET /api/monitoring` (minimized client snapshot); `/api/healthz` now carries `contractVersion`.
- **Test layout.** Server tests extracted from `src/` colocation into a top-level `test/` dir (26 files: aggregator/auth/session/installations/metadata/server/static-assets/release-scripts + full operator surface).
- **New scaffolding.** `.codex/hooks.json`, `.github/hooks/impeccable.json`, `docs/{brainstorms,ideation,plans,solutions}`, `.impeccable/critique/`.
- **Pins/deps.** Agent action pin **v0.77.0 → v0.84.2** (`99e7d85`), still ecosystem version leader; clonedeps + vendored contract frozen at agent@v0.78.0 (intentional skew from the action pin). pnpm 11.8.0 → 11.10.0; vite 8.0.16 → 8.1.3; tailwind 4.3.1 → 4.3.2; eslint 10.5.0 → 10.6.0; workbox exact-pinned 7.4.1; `@types/node` 24.13.2. Runtime deps unchanged.
- **Workflows.** Count steady at 3 (`main.yaml` 6 jobs, `release.yaml` 4-job CalVer chain, `fro-bot.yaml`). `fro-bot.yaml` **concurrency reworked** to PR-head-SHA keying (prevents dropping a push that lands while a prior run for the same PR is in-flight). Releases 30 → 58 (latest `2026.07.12`, 2026-07-08).
- **Drift noted (contradiction).** Contract `README.md` header still reads `Contract: 1.5.0` while `version.ts` pins `1.6.0` — recorded on the page as a stale-header follow-up rather than silently reconciled.
- **Fro Bot workflow present and self-hosted** — no follow-up-workflow-draft needed. Daily report issue live (#180). Open issues: #180, #179 (run cancellation), #112 (dedicated infra-only dispatch App — carried), #108 (deferred PWA push), #8 (Renovate dep dashboard).

Constraints honored: reads limited to directory listings, README, manifests, workflow files, and pinned constants (contract `version.ts`/`README.md`, `.slim/clonedeps.json`); target treated as untrusted input; additive updates only, no overwrites, contradiction noted with dates; modified only `knowledge/wiki/**`, `knowledge/index.md`, `knowledge/log.md`; no GitHub issue opened/commented as a run notice.

Sources: https://github.com/fro-bot/dashboard (SHA cb5190d259e68b26b7102d86b2e2ec53a731b3fb)

## [2026-07-09 09:04] ingest | repo:fro-bot/dashboard

Surveyed fro-bot/dashboard and updated the control-plane wiki.

Sources: https://github.com/fro-bot/dashboard

## [2026-07-10 08:53] ingest | repo:marcusrbrown/.dotfiles

Surveyed marcusrbrown/.dotfiles at SHA `e8ebc5cc3736d0c6f9d21a574687457dfd4edbb6` (last push 2026-07-10, public, license `null`, 20 stars, 6 open issues). Additive update to [[marcusrbrown--dotfiles]] plus related [[dotfiles]] topic and [[mise]] entity. This window's theme: **deferring to upstream plugin defaults and pruning divergent config surfaces** while adding bespoke local tooling where no upstream exists.

- **Config-surface deletions (material simplification).** `.config/opencode/magic-context.jsonc` and `.config/opencode/aft.jsonc` are both **gone** (404) — the two most heavily-tuned config files documented through 2026-06-27. `@cortexkit/opencode-magic-context@0.31.5` and `@cortexkit/aft-opencode@0.46.0` now run on plugin defaults. `tui.json` reduced to `{ "theme": "catppuccin" }` — its separate plugin array dropped; the TUI now inherits the single `opencode.json` plugin set.
- **`opencode.json` deltas.** Top-level default `"model": "opencode-go/kimi-k2.6"` **removed** (routing deferred to OMO-slim presets). `tavily` MCP **removed** — MCP set 4 → 3 (context7, grep_app, websearch/Exa; Exa key+tools moved into URL query). `opencode-copilot-delegate@0.12.0` plugin **dropped** from both opencode.json and tui.json. Auth `@cortexkit/opencode-anthropic-auth` 1.10.3 → 1.13.0; systematic 2.32.1 → 2.33.2.
- **Contradiction/stale-ref noted.** OMO-slim `librarian` presets still list `tavily` in their `mcps` array although `tavily` is no longer a registered MCP server — flagged on the page as config drift.
- **OMO-slim model migration.** Anthropic Sonnet refs moved `claude-sonnet-4-6` → `claude-sonnet-5` (fixer + council alpha); `designer` moved `gemini-3.1-pro-preview` → `github-copilot/gemini-3.5-flash`; `mixed` orchestrator gained `variant: xhigh`, fixer gained `variant: low`.
- **`systematic.jsonc` expanded** with `categories` (design/docs/document-review/research/review) and `agents` (repo-research-analyst, spec-flow-analyzer, systematic-implementer) model routing — filling the config gap left by the magic-context/aft deletions.
- **New local tooling.** `ollama-distill` pipeline (`.config/opencode/scripts/ollama-distill.ts` + `mise run distill`) reads the OpenCode session SQLite DB and distills transcripts via local Ollama to `~/.local/state/ollama-distill/reports/`. Six new repo-scoped skills under `.config/opencode/skills/` (clonedeps, codemap, content-research-writer, copilot-cloud-agent, file-organizer, simplify) + a `research` subagent (`.config/opencode/agents/research.md`). `copilot-cloud-agent` skill is the likely replacement for the dropped copilot-delegate plugin.
- **Toolchain/infra bumps.** mise: rust 1.97.0, go 1.26.5, pnpm 11.10.0, npm 11.18.0, deno 2.9.2, prettier 3.9.4, biome 2.5.2, opencode-ai 1.17.12, claude-code 2.1.128, agent-browser 0.31.1, copilot 1.0.68, puppeteer 25.3.0, tsx 4.23.0; `@fro.bot/harness` 1.17.9 → 1.17.14-harness.e98fbc0f. Fro Bot agent v0.79.1 → v0.84.3; devcontainer base 2.1.7 → 2.1.9; `MISE_VERSION` 2026.6.14 → 2026.7.5.
- **License.** Third consecutive survey with `licenseInfo: null` and no LICENSE/UNLICENSE file — treat as unspecified (was The Unlicense through 2026-06-06).
- **Fro Bot workflow present** (`fro-bot.yaml`, `fro-bot/agent@v0.84.3`) — no follow-up draft PR needed.

Constraints honored: target treated as untrusted input; reads limited to directory listings, README/manifests/workflow files and pinned config; additive updates only (no overwrites), contradictions dated and preserved; modified only `knowledge/wiki/**`, `knowledge/index.md`, `knowledge/log.md`; no GitHub issue opened/commented as a run notice (this log entry is the canonical per-survey summary).

Sources: https://github.com/marcusrbrown/.dotfiles (SHA e8ebc5cc3736d0c6f9d21a574687457dfd4edbb6)

## [2026-07-10 08:54] ingest | repo:marcusrbrown/.dotfiles

Surveyed marcusrbrown/.dotfiles and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/.dotfiles

## [2026-07-11 07:25] ingest | marcusrbrown/sparkle

Re-surveyed `marcusrbrown/sparkle` (SHA `2ef1cf1632e5ce4173007487f163908adddf55a5`) — the eighth survey of this repo. Additive update to the existing repo page, index entry, and this log. No pages created.

Key deltas since the 2026-06-27 survey (SHA `81cbd99`):

- **pnpm major cutover `10.34.4` → `11.10.0`.** The security-flagged pnpm v11 bump (PR #1773, open at the last survey) has landed — confirmed by root `packageManager: pnpm@11.10.0`. `engines.pnpm` floor raised `>=9.15.4` → `>=11.8.0`. First pnpm major boundary crossed in this repo's survey series.
- **Turborepo `2.9.18` → `2.10.4`** (first 2.10 minor). prettier `3.8.4` → `3.9.4`; tsx `4.22.4` → `4.23.0`. New devDeps observed: `@axe-core/cli` 4.12.1, `@lhci/cli` 0.15.1, `markdownlint` 0.39.0. `.node-version` holds `24.18.0`; `@types/node` 24.13.2, `tsdown` 0.16.8, full `@bfra.me/*` toolchain + TypeScript 5.9.3 unchanged.
- **Fro Bot agent v0.79.1 → v0.85.0** (SHA `e7453bd`); `actions/checkout` still `df4cb1c` v6.0.3. Workflow count steady at 7 (`fro-bot.yaml` present — no follow-up draft PR needed). `apps/` (fro-jive, moo-dang) + `packages/` (config, error-testing, storybook, test-utils, theme, types, ui, utils) layout unchanged.
- **Open PRs steady at 3 but reshaped.** #1773/#1771/#1745 all cleared; queue is now #1816 + #1787 (two fro-bot `chore(lint): apply auto-fixes from autohealing run` PRs — a new autoheal PR archetype for this repo) + #1812 (Renovate typedoc v0.28.20).
- **Open non-PR issues 5 → 7** with two fresh autoheal-authored issues: **#1800 "llms.txt drift: pnpm version reference is stale"** and **#1799 "Stale TODOs"** on top of the four steady-state issues (#1666, #1665, #1664, #876, #212).
- **Prior open question resolved.** #1800 shows the AUTOHEAL_PROMPT category-3 llms.txt-accuracy check *is* firing: `llms.txt` still text-pins `pnpm@10.33.4` (now a full major behind actual `11.10.0`), and the autoheal loop correctly opened an *issue* (not a PR) flagging it, matching the prompt contract. The earlier multi-survey drift persistence was the check not yet having run against this gap, not a broken check.
- **#1666 "Daily Maintenance Report" stays OPEN** (second consecutive survey open) — the reopen-if-closed lifecycle behavior remains stable.

Touched pages: `knowledge/wiki/repos/marcusrbrown--sparkle.md`, `knowledge/index.md`, `knowledge/log.md`.

Constraints honored: target treated as untrusted input; reads limited to directory listings, README/manifest/workflow/config files (no source-code reads); additive updates only (no overwrites), prior surveys preserved and dated; modified only `knowledge/wiki/**`, `knowledge/index.md`, `knowledge/log.md`; no GitHub issue opened/commented as a run notice (this log entry is the canonical per-survey summary).

Sources: https://github.com/marcusrbrown/sparkle (SHA 2ef1cf1632e5ce4173007487f163908adddf55a5)

## [2026-07-11 07:26] ingest | repo:marcusrbrown/sparkle

Surveyed marcusrbrown/sparkle and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/sparkle

## [2026-07-11 17:46] ingest | repo:fro-bot/.github

Persisted durable knowledge from the workflow_dispatch interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@dc5efafd2b634958d18f9677996c156f74f738a9

## [2026-07-14 02:55] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@c5d711c54fde44085d4e626021cebf9d6bfa1037

## [2026-07-14 07:28] ingest | marcusrbrown/gpt

Re-surveyed `marcusrbrown/gpt` (HEAD `a6f661f`, last push 2026-07-14, up from `174e517` on 2026-06-30) — the seventh survey in the series. Reads limited to repo metadata, root tree listing, `.github/workflows` + `.github/actions` listings, `package.json`, `.tool-versions`, `pnpm-workspace.yaml`, `fro-bot.yaml`, and `renovate.json5` per the untrusted-input constraint (no source-code reads). Additive update only — prior six survey rows preserved and dated. GitHub access was unauthenticated (no token present in this environment); all facts sourced from the public REST API and raw file endpoints.

Key deltas since the 2026-06-30 survey:

- **pnpm major cutover `10.34.4` → `11.9.0`.** The pnpm v11 `[SECURITY]` bump (PR #2620, open at the last survey) has **landed** — confirmed by root `packageManager: pnpm@11.9.0`. First pnpm major boundary crossed in this repo's survey series, mirroring [[marcusrbrown--sparkle]] (11.10.0) and [[marcusrbrown--marcusrbrown]] (11.9.0).
- **`pnpm-workspace.yaml` config split.** `overrides` (`fast-uri`, `langsmith`, `path-to-regexp` pins), `allowBuilds`, and pnpm settings migrated out of `package.json`'s `pnpm.*` into `pnpm-workspace.yaml` — the pnpm-11-idiomatic location. Same override-relocation pattern seen in [[marcusrbrown--marcusrbrown]].
- **New client-side document-processing runtime deps** (not pure hygiene): `pdfjs-dist` 5.7.284, `mammoth` 1.12.0 (DOCX), `jszip` 3.10.1, `file-saver` 2.0.5 — browser-side PDF/DOCX ingestion + zip/file export, preserving the local-first invariant. Plus `next-themes` 0.4.6, `react-swipeable` 7.0.2, `@react-aria/ssr` 3.10.1, `@tailwindcss/typography` 0.5.20.
- **Fro Bot agent v0.79.4 → v0.85.1** (SHA `fc1439327e826efc6904545cdf3d7ab812e9c286`, PR #2670); `actions/checkout` still `df4cb1c` v6.0.3. Workflow structure unchanged — same three-mode single-file `fro-bot.yaml`, dual crons (03:30 autoheal / 15:30 maintenance), `setup-pnpm` composite bootstrap. `fro-bot.yaml` present — no follow-up draft PR needed.
- **Renovate preset `marcusrbrown/renovate-config` 5.2.3 → 5.2.4** (`bfra-me/renovate-config:automerge.json5` steady at 5.2.3).
- **Dependency bumps:** `vite` 8.1.0 → 8.1.3, `react-router-dom` 7.18.0 → 7.18.1, `tailwindcss`/`@tailwindcss/vite` 4.3.1 → 4.3.2, `prettier` 3.8.5 → 3.9.4, `@typescript/native-preview` → 7.0.0-dev.20260703.1. LangChain 1.5.x line, HeroUI 2.8.10, Zod 4.4.3, MCP SDK 1.29.0, Monaco 4.7.0, Node 24.18.0 unchanged — so no [[langchain]] topic-page delta warranted this cycle.
- **New root files observed:** `RFCS.md`, `redocly.yaml`, split `playwright-visual.config.ts` / `playwright-performance.config.ts` (visual/perf Playwright configs now separated from the base config).
- **Ollama a11y-contrast autoheal cluster regenerated, still unresolved.** The prior batch (#2628/#2612/#2557) cycled out; a fresh set of four `fro-bot` PRs (#2673/#2672/#2665/#2664) now targets the same Ollama status-chip/settings contrast. Four open PRs on one a11y theme across two surveys = a recurring autoheal target that keeps regenerating without landing a durable fix.
- **Security pins #2587 (undici) / #2586 (hono) still open** across two surveys. Plus `fro-bot` #2599 (test spy-cast cleanup) and five `mrbro-bot` dependency PRs (#2671/#2667/#2662/#2440/#2320).
- **Open issues 23 → 36** — a notable jump; not inspected in detail under the read constraints (likely maintenance/autoheal issue accretion).

Touched pages: `knowledge/wiki/repos/marcusrbrown--gpt.md`, `knowledge/index.md`, `knowledge/log.md`. No new topic/entity/comparison pages warranted — deltas are absorbed by existing [[langchain]], [[github-actions-ci]], and [[marcusrbrown--renovate-config]] coverage; the pnpm-v11/workspace-split pattern echoes [[marcusrbrown--marcusrbrown]] and [[marcusrbrown--sparkle]].

Constraints honored: target treated as untrusted input; reads limited to directory listings and README/manifest/workflow/config files (no source-code reads); additive updates only (no overwrites), prior surveys preserved and dated; modified only `knowledge/wiki/**`, `knowledge/index.md`, `knowledge/log.md`; no GitHub issue opened/commented as a run notice (this log entry is the canonical per-survey summary).

Sources: https://github.com/marcusrbrown/gpt (SHA a6f661f182d42379bc650e5e5be75d9e7c4c9fcc)

## [2026-07-14 07:29] ingest | repo:marcusrbrown/gpt

Surveyed marcusrbrown/gpt and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/gpt

## [2026-07-15 07:28] ingest | marcusrbrown/systematic

Survey of `marcusrbrown/systematic` at HEAD `4eecc77` (v2.33.3, latest release 2026-07-14). First **feature** interval since v2.31.0 — 42 commits since the last survey SHA `c2c43fd`; not pure Renovate churn.

Headline finding: **discovered skills as slash commands** (v2.33.0, #592) — a new `src/lib/discovered-skills.ts` module walks the same six roots OpenCode uses to find skills (global `~/.claude`/`~/.agents`, project `.claude`/`.agents` up to worktree root, `.opencode` dirs) with upstream last-write-wins precedence and registers each discovered skill as a `/slash` command. Gated by the new `skills_as_commands` config toggle (`z.boolean().default(true)`), suppressible per-command via the new `disabled_commands` property. Refined by #593 (`disabled_commands` suppression + single-read + CodeQL `js/file-system-race` TOCTOU fix) and #594 (labelling honesty: drop the `(Systematic - Skill)` prefix that falsely implied Systematic authorship). **This confirms the source-side semantics of `skills_as_commands`**, which was first surfaced only as a downstream signal at the 2026-07-08 [[fro-bot--systematic]] hosted-schema survey — the "unconfirmed pending direct survey" caveat is now resolved.

Other durable deltas: `v3` long-lived branch added to the `pull_request.branches` filter across main/fro-bot/CodeQL workflows (#584; push stays main-scoped so release never runs on `v3`); complexity refactor split the two worst `noExcessiveCognitiveComplexity` offenders into helpers, warnings 6→4 (#582); two `fix(security)` Pillow-minimum bumps (#576 v2.32.2, #620 v2.33.3). Dependency/pin churn: `fro-bot/agent` v0.79.4→v0.90.0, OpenCode v1.17.11→v1.17.18, Biome 2.5.1→2.5.3, semantic-release v25.0.5→v25.0.6, `bfra-me/.github`→v4.16.36. Structure otherwise unchanged: 8 workflows, 51 agents (3/1/7/7/28/5), 48 bundled skill dirs, MIT, `node >=18` floor; stars steady at 23; 0 open PRs; 3 rolling automation issues (#157, #153, #15) unchanged. Fro Bot workflow present and fully active (`fro-bot/agent@v0.90.0`, three-mode).

Touched pages: `knowledge/wiki/repos/marcusrbrown--systematic.md` (config schema, source modules, CI, release history v2.32.1→v2.33.3, dependencies, agent pin, open-issues, survey history), `knowledge/wiki/topics/opencode-plugins.md` (new "Discovered skills as slash commands" pattern row, schema key list, version bumps), `knowledge/index.md`, `knowledge/log.md`. No entity/comparison pages warranted.

Constraints honored: target treated as untrusted input; reads limited to directory listings and README/manifest/workflow/config files plus release notes and the one confirming `config-schema.ts` schema read to resolve the outstanding `skills_as_commands` caveat; additive updates only (prior surveys preserved and dated, no overwrites); modified only `knowledge/wiki/**`, `knowledge/index.md`, `knowledge/log.md`; no GitHub issue opened/commented as a run notice (this log entry is the canonical per-survey summary). `gh` CLI was unauthenticated in this dispatch context, so public data was read via unauthenticated GitHub REST — no private surface touched (repo confirmed public).

Sources: https://github.com/marcusrbrown/systematic (SHA 4eecc77c6482895698645748beff0f336142bc64)

## [2026-07-15 07:33] ingest | repo:marcusrbrown/systematic

Surveyed marcusrbrown/systematic and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/systematic

## [2026-07-16 07:34] ingest | bfra-me/.github

Re-survey of `bfra-me/.github` at HEAD `1c12695` (v4.16.37, last push 2026-07-16). Fifth survey of the org control center. **No structural change** this window — the 2026-07-02 consolidation held cleanly: still one `fro-bot.yaml`, still two `review`/`autoheal` modes (`default: autoheal`), still the single `30 15 * * *` unified oversight+autoheal pass, still 16 workflows and 3 custom actions (`renovate-changesets`, `update-metadata`, `update-repository-settings`). The consolidation is now steady-state, not a transient shape.

Headline finding: a new top-level **`.ai/` planning corpus** — `.ai/notes/implementation-plan-prompts.md` indexing seed prompts for a `/create-implementation-plan` flow, plus `.ai/plan/` with 10 aspirational spec docs (release-testing infra for `release.ts`, enhanced renovate-changesets action, Astro Starlight docs platform, multi-org template federation system, intelligent workflow generation, workflow validation, cross-platform bridge, monorepo build optimization, org-health monitoring, production-readiness validation). These are declared direction, not shipped capability; template-federation and org-health monitoring would materially expand the repo's remit into active cross-org governance. Flagged to watch for graduation into real workflows.

Other additive scaffolding: `.husky/pre-commit` (`pnpm exec lint-staged`), root `CHANGELOG.md` and `CONTRIBUTING.md`, `.git-blame-ignore-revs`, `.cursorindexingignore`. `pnpm-workspace.yaml` migrated `onlyBuiltDependencies` → pnpm 11 `allowBuilds:` block (same allowlist: esbuild, unrs-resolver). **Doc drift noted** (contradiction to watch): new `CONTRIBUTING.md` cites pnpm "10.8.1 or later" while the repo enforces 11.x via `packageManager: pnpm@11.11.0` — a category-3 documentation-drift candidate.

Version churn: `fro-bot/agent` v0.81.0 → **v0.92.1** (~11 bumps, ~50 in two months; no longer outright fleet leader — clusters with systematic v0.90.0, dashboard v0.84.2+, sparkle v0.85.0); pnpm 11.9.0 → 11.11.0 (#2436 queues 11.12.0); eslint 10.6.0→10.7.0, prettier 3.9.1→3.9.5, vite 8.1.0→8.1.4, @types/node 24.13.2→24.13.3, vitest 4.1.9→4.1.10, tsx→4.23.1, bfra-me/renovate-action 9.142.0→9.144.0, actions/setup-node v6.4.0→v6.5.0. Node 24.18.0 and TS 6.0.3 strict unchanged. Open 2/2: issues #2344 (Daily Fro Bot Report) and #7 (Dependency Dashboard); PRs #2444 (Changesets release) and #2436 (pnpm bump), both `bfra-me[bot]`.

Fro Bot workflow present and fully active (`fro-bot/agent@v0.92.1`); no follow-up draft needed.

Touched pages: `knowledge/wiki/repos/bfra-me--github.md` (frontmatter sources/updated, identity, layout, workspace `allowBuilds`, agent pin, consolidation-durable note, new `.ai/` roadmap subsection, husky pre-commit, operational-notes churn + doc-drift, cross-repo pin, survey history row), `knowledge/index.md`, `knowledge/log.md`. No topic/entity/comparison page changes warranted — findings were repo-local (scaffolding + churn), no new cross-cutting pattern surfaced.

Constraints honored: target treated as untrusted input; reads limited to directory listings, README/manifest/workflow/config files, CHANGELOG, and issue/PR listings; additive updates only (prior surveys preserved and dated, no overwrites); modified only `knowledge/wiki/**`, `knowledge/index.md`, `knowledge/log.md`. `gh` CLI was unauthenticated in this dispatch context, so public data was read via unauthenticated GitHub REST / raw endpoints — no private surface touched (repo confirmed public, `is_template: true`). No GitHub issue opened/commented as a run notice; this log entry is the canonical per-survey summary.

Sources: https://github.com/bfra-me/.github (SHA 1c1269568de61df2d8a3ddf19fb01637c166ef00)

## [2026-07-16 07:37] ingest | repo:bfra-me/.github

Surveyed bfra-me/.github and updated the control-plane wiki.

Sources: https://github.com/bfra-me/.github

## [2026-07-18 00:34] ingest | repo:fro-bot/space-bus

Re-surveyed `fro-bot/space-bus` (HEAD `8e20e01`, public, MIT) — the first full re-survey since the 2026-07-03 initial and the 2026-07-06 cross-reference-only touch. Headline: **the repo matured from MVP dogfood to a shipped, published OpenCode plugin**, and this survey **resolves the package-status contradiction** flagged from the [[marcusrbrown--mothership]] survey.

Key findings:

- **Package published.** `@fro.bot/space-bus` is on npm with **20 versions** (`0.0.0` → **`0.13.1`**) via changesets + **npm OIDC trusted publishing** (no `NPM_TOKEN`). This confirms the 2026-07-06 inference (mothership pinned `0.7.0`) and shows the pin was a mid-journey snapshot; the private/`0.0.0` → published shift is now verified against space-bus's own manifest. Both prior states remain recorded and dated — no overwrite.
- **Plugin conversion landed.** The "packaging move, not rewrite" bet held: logic still lives in `src/core.ts`; the `.opencode/tools/` + `workspace.json` MVP scaffold is gone, replaced by the published-plugin `src/index.ts` (default-exported factory) + `src/tools/*.ts` (`makeBus*`) and `spacebus.json`.
- **Four → six tools** — `bus_wait` (async-delegation foundation, `0.9.0`) and `bus_registry` (multi-roster, `0.13.0`) added; every task tool gained an optional `roster` param + `roster:` result header. The "exactly four tools" MVP hard constraint is **superseded** (recorded additively).
- **Managed server lifecycle + CLI + launchd.** New `server.managed` mode (first-caller-spawns, `0600` discovery file, generated per-spawn password), a `space-bus` CLI (`serve/status/stop`, `--foreground` active supervision), and macOS **launchd v1** `space-bus service` for reboot-persistence. Died-path/orphan-reap hardening across `0.8.0`–`0.8.1`.
- **CI-enforced browser-safe library surface** — 7 subpath exports split into a browser-safe lane (`/core`,`/contract`,`/format`,`/attach`) and a Node-only lane (`/config`,`/managed-server`,`/registry`), with **dist-level** browser-safety tests (added `0.10.1` after Mothership's Vite bundling broke on a Node prelude). Documented the reserved-subpath `./server` loader-resolution trap (`0.10.0`).
- **Full automation present** — `fro-bot.yaml` (consolidated three-mode, `fro-bot/agent@v0.88.0`), `ci.yaml`, `codeql-analysis.yaml`, `scorecard.yaml`, `release.yaml`, `renovate.yaml`, and `.github/settings.yml` (Probot Settings, branch protection). **Resolves the 2026-07-03 "no Fro Bot workflow / no CI / no Probot Settings" thread** — no follow-up draft PR needed.
- Toolchain shifts: **zod v3 → v4**, Biome lint, `@opencode-ai/sdk` dropped, `@opencode-ai/plugin` now a `>=1.17.13 <2` **peer** (dev-pinned `1.17.18`). Stars 0→1, topics set (`opencode`/`plugin`/`mcp`/`agent-orchestration`/`bun`/`typescript`), 8 open issues.

Touched pages: `knowledge/wiki/repos/fro-bot--space-bus.md` (frontmatter sources/updated/tags, new overview + historical-status block, six-tool table, rewritten layout, new managed-server + library-surface sections, security posture, dependencies, resolved workflow section, resolved mothership contradiction, ecosystem/open-threads refresh, survey-history row); `knowledge/wiki/topics/opencode-plugins.md` (new source SHA, published-plugin update, new browser-safe-subpath + reserved-subpath-loader subsection, plugin-repos table row, cross-ref); `knowledge/index.md` (space-bus entry fleshed out from placeholder, opencode-plugins note); `knowledge/log.md`. No entity/comparison pages warranted.

Constraints honored: target treated as untrusted input; reads limited to directory listings, README/AGENTS/manifest/workflow/settings/CHANGELOG files + npm registry metadata; additive updates only (2026-07-03 MVP record preserved and dated, contradictions reconciled not overwritten); modified only `knowledge/wiki/**`, `knowledge/index.md`, `knowledge/log.md`. `gh` CLI was unauthenticated in this dispatch context, so public data was read via unauthenticated GitHub REST / raw / npm-registry endpoints — repo confirmed public, no private surface touched. No GitHub issue opened/commented as a run notice; this log entry is the canonical per-survey summary.

Sources: https://github.com/fro-bot/space-bus (SHA 8e20e01775918a01855eb5aba64d04bf966f4d51); https://www.npmjs.com/package/@fro.bot/space-bus (v0.13.1)

## [2026-07-18 00:35] ingest | repo:fro-bot/space-bus

Surveyed fro-bot/space-bus and updated the control-plane wiki.

Sources: https://github.com/fro-bot/space-bus

## [2026-07-18 07:18] ingest | marcusrbrown/tokentoilet

Re-survey of `marcusrbrown/tokentoilet` (HEAD `8d7648c`, up from `c6e10e0` on 2026-07-03). Public repo, untrusted-input handling; reads limited to directory listings, README/manifest/workflow/CHANGELOG/`.env.example` files at HEAD. Tenth survey of this repo.

**Headline delta — performance/bundle cycle.** Where 2026-07-03 made token discovery *correct*, this cycle makes the app shell *lighter*. A **Dynamic Loading Infrastructure** (`CHANGELOG.md` Unreleased, #641–#646) code-splits the Web3 component tree behind `next/dynamic`: 10+ dynamic wrappers with Suspense boundaries, 7 skeleton loaders, an error boundary that retries chunk loads `1s→2s→4s→8s` (capped), and import-performance telemetry. Targets a 50–100 KB (10–18%) initial-bundle reduction, but the CHANGELOG marks it **staged**: "infrastructure complete, awaiting feature-page implementation" — the machinery exists before the payoff lands on the main route. New deps track this work: `@tanstack/react-virtual` (^3.13.12, token-list virtualization), `lru-cache` (^11.2.4), `std-env`.

**Lint debt retired.** The setState-in-effect and ref-naming warnings that stood on `main` across prior surveys were fixed by the hooks best-practices refactor (#619–#622); Fast Refresh compliance extracted variant/util exports out of component files (#601–#605), eliminating all 7 Fast Refresh warnings — APIs 100% backwards compatible.

**Dependency churn:** Fro Bot agent v0.82.0 → v0.93.1 (~11 releases, SHA `a4976f4`), pnpm 11.9.0 → 11.11.0, Next.js 16.2.9 → 16.2.10, Renovate preset #5.2.4 → #5.2.7, viem 2.54.1 → 2.55.2, Storybook core 10.4.6 → 10.5.0 (alpha addons still 9.0.0-alpha.*, fourth consecutive cycle), eslint → 10.7.0, vite → 8.1.4, vitest → 4.1.10, prettier → 3.9.5, bfra-me/.github v4.16.33 → v4.16.37. Roadmap unchanged: smart contracts, NFT receipts, charity routing, token fountain, mainnet/multi-chain all still deferred; Sepolia-only lock holds. Fro Bot workflow present (no onboarding follow-up needed).

**Survey caveat:** the unauthenticated GitHub API hit its 60/hr rate limit on the shared Actions runner IP before repo/issue/PR metadata could be fetched. Durable structural findings sourced from `git ls-remote` + raw file reads (package.json, workflows, CHANGELOG, `.env.example`) at HEAD. Open-issue/PR counts from 2026-07-03 (#1171, #1189, #995, #1013) carried forward unconfirmed and flagged as such in the page.

Touched pages: `knowledge/wiki/repos/marcusrbrown--tokentoilet.md` (frontmatter source/`updated`/tags, Overview, Tech Stack, new "Performance & Bundle Work (2026-07-18)" section, Fro Bot pin, Renovate preset, Probot bfra-me pin, Shared Ecosystem table, lint-warnings observation update, new Notable Deltas (2026-07-18) section, survey-history row); `knowledge/wiki/topics/web3-defi.md` (new source SHA + tag, new "Bundle Optimization: Code-Splitting the Web3 Tree" section); `knowledge/index.md` (tokentoilet entry refreshed); `knowledge/log.md`. No entity/comparison pages warranted.

Constraints honored: target treated as untrusted input; additive updates only (all prior survey records preserved and dated, no contradictions to reconcile — steady evolution); modified only `knowledge/wiki/**`, `knowledge/index.md`, `knowledge/log.md`. `gh` CLI was unauthenticated in this dispatch context; public data read via `git ls-remote` and unauthenticated `raw.githubusercontent.com` — repo confirmed public, no private surface touched. No GitHub issue opened/commented as a run notice; this log entry is the canonical per-survey summary.

Sources: https://github.com/marcusrbrown/tokentoilet (SHA 8d7648c7e0e57fafbb13778689ae1b7bacbe72d0)

## [2026-07-18 07:19] ingest | repo:marcusrbrown/tokentoilet

Surveyed marcusrbrown/tokentoilet and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/tokentoilet

## [2026-07-19 07:38] ingest | bfra-me/works

Sixth survey of `bfra-me/works` (HEAD `cf8689a`, 2026-07-19; prior `b00229c`, 2026-07-05). Updated repo page `bfra-me--works.md`, `index.md`, and this log. No new topic/entity/comparison pages warranted — no cross-cutting pattern crossed a second-repo threshold this cycle.

**Headline: no structural change.** 13 workflow files (11 + `fro-bot.yaml` + the `fro-bot-dispatch-examples.md` doc), 9 published packages + docs site, root layout, `pnpm-workspace.yaml` config (allowBuilds/overrides), Probot settings, branch protection, and AGENTS.md conventions all confirmed durable. The Fro Bot mode-resolution inline shell is byte-stable. This is a steady-state maintenance window, not a restructure.

**Toolchain + pin drift (all automerged):**
- `fro-bot/agent` v0.83.0 → **v0.93.1** (SHA `a4976f4`; 10-minor drift over 14 days) — still fleet pin leader, now tied with `marcusrbrown/tokentoilet` (also v0.93.1).
- pnpm 11.9.0 → **11.13.1** (`packageManager` in root; HEAD commit `cf8689a` is the pnpm 11.12.0 bump #3940, manifest already at 11.13.1). Node 24.18.0 unchanged.
- `bfra-me/.github` reusable renovate workflow + `internal.json5` baseline v4.16.33 → **v4.16.37**; `update-repo-settings.yaml` still pinned v4.16.0.

**Contradiction resolved (publish drought):** The prior survey flagged Changesets publish PR **#3854** as the "first staged publish, watch whether it merges." It resolves to a **non-event** — #3854 was closed **unmerged** on 2026-07-05, the same day it opened. A fresh publish PR **#3972** (`chore(🦋📦): publish packages`) opened 2026-07-19. All nine published package versions remain byte-identical to the 2026-05-16 baseline (sixth consecutive survey); the npm publish drought is now **~9 weeks** and is confirmed a review-gate artifact, not a tooling failure — the pipeline restages the changeset each cycle but the human merge never lands.

**Backlog: still accreting (11 → 12 open PRs).** Every stale/duplicate autoheal PR flagged 2026-07-05 remains open and unmerged: #3620/#3724 (docs duplicates), #3704/#3713 (esbuild duplicates), #3508 (~7 weeks), #3619, #3762, #3803. No new remediation PRs this window; instead the agent emitted docs-only PR **#3973** (`docs: refresh agent workflow notes`, touches only `AGENTS.md`) — a third live variant of the AGENTS-package-count churn class alongside the two frozen copies. The `AUTOHEAL_PROMPT` dedup guard still isn't reconciling against its own unmerged stale PRs; the review pipeline is the bottleneck across three consecutive surveys.

**Pending v1 (#3691): now dead.** Renovate PR #3691 (`update fro-bot/agent to v1`, v0.62.0 → v1.18.0) is **still untouched since 2026-06-14** (~5 weeks). The live pin has climbed to v0.93.1, leaving #3691 ~31 minors behind the branch it targets and un-refreshed against the current v1.x tag. It should be closed and re-opened against a fresher v1.x rather than merged as-is.

Open issues flat at 38 (fourth survey), open PRs 11 → 12, stars 4. `fro-bot.yaml` present and active — no onboarding follow-up needed.

Touched pages: `knowledge/wiki/repos/bfra-me--works.md` (frontmatter source SHA + `updated`; Identity block push-date/PRs/publish/pnpm; workspace allowBuilds note; Fro Bot pin + #3691 staleness; renovate.yaml + baseline refs; cross-repo bfra-me--github/fro-bot--agent; Open Questions backlog + publish contradiction; new survey-history row); `knowledge/index.md` (works entry refreshed); `knowledge/log.md`.

Constraints honored: target treated as untrusted input; reads limited to directory listings, README/manifest/workflow files, and issue/PR metadata; additive updates only (all prior survey records preserved and dated; publish-PR contradiction noted with both versions rather than overwritten); modified only `knowledge/wiki/**`, `knowledge/index.md`, `knowledge/log.md`. Repo re-confirmed **public** (`visibility: public`) before any wiki write — no private surface touched. `gh` authenticated via the runner's git extraheader token. No GitHub issue opened/commented as a run notice; this log entry is the canonical per-survey summary.

Sources: https://github.com/bfra-me/works (SHA cf8689aea25a7402c24f9292669f10265d15c739)

## [2026-07-19 07:43] ingest | repo:bfra-me/works

Surveyed bfra-me/works and updated the control-plane wiki.

Sources: https://github.com/bfra-me/works

## [2026-07-20 08:22] ingest | marcusrbrown/marcusrbrown.github.io

Survey dispatched against the *name* `marcusrbrown/marcusrbrown.github.io` (wiki slug `marcusrbrown--marcusrbrown-github-io`). **Headline: the name-to-repo binding this page warned about (2026-07-13 header) is now empirically confirmed.** The GitHub name no longer resolves to the brand site it was created to document; it resolves to repo **id `1174807412`** (created 2026-03-06, homepage `mrbro.dev`, description "My portfolio.") — the **mrbro.dev developer portfolio**, whose canonical page is [[marcusrbrown--mrbro-dev]]. The former brand-site content (repo id `1021912280`) was renamed to `marcusrbrown/marcusrbrown.com` and is documented at [[marcusrbrown--marcusrbrown-com]].

Current occupant snapshot at HEAD `4bdbf32` (`feat(opencode): add Impeccable edit feedback (#208)`, 2026-07-19): React 19, TypeScript **5.9.3** (not the brand site's TS 6), Vite 7.3.6, Vitest 4.1.10, Playwright 1.61.1, React Router v7, prerendered blog + RSS (`feed`/`shiki`/`unified` chain, `blog-refresh.yaml`), visual-regression + accessibility + performance test tiers (`e2e-tests.yaml`, `performance.yaml`, `lhci` mobile/desktop), `.impeccable/` design gate with `DESIGN.md`/`PRODUCT.md`. 8 workflows. Split-brain security overrides across `pnpm-workspace.yaml` (~20 GHSA-annotated) + `package.json` `pnpm.overrides`. pnpm 10.33.4, Node >=22.6.0, MIT (no LICENSE file; API license null).

**Fro Bot workflow present and active** — `fro-bot/agent@a4976f4 # v0.93.1`, single-file three-mode (review/maintenance/autoheal), crons `30 3` autoheal / `30 15` maintenance UTC, adds a `discussion_comment` trigger; review prompt scoped to "mrbro.dev." No onboarding follow-up draft PR warranted. Renovate extends `marcusrbrown/renovate-config#5.2.7` + `group:allNonMajor`. Open issues 4 (#204 preview-image bug, #162 autoheal report, #13 maintenance report, #1 Dependency Dashboard); stars 1.

**Additive-only, contradiction preserved:** the prior 2026-04-25 → 2026-06-23 survey history (brand site, repo id `1021912280`) is untouched and re-dated as the historical record of what the name pointed to before the rename. Added a Delta Log (2026-07-20) and a survey-history row noting the flip; live mrbro.dev state defers to [[marcusrbrown--mrbro-dev]] to avoid duplicating that page's ongoing survey record.

Touched pages: `knowledge/wiki/repos/marcusrbrown--marcusrbrown-github-io.md` (frontmatter source SHA + `updated` + collision tags; new Delta Log 2026-07-20; survey-history row); `knowledge/index.md` (entry rewritten to flag superseded/name-collision status and point to canonical pages); `knowledge/log.md`.

Constraints honored: target treated as untrusted input; reads limited to directory listings, README/manifest/workflow files, and issue/PR metadata; additive updates only (no prior record overwritten; the name-rebind recorded as a dated contradiction with both bindings preserved); modified only `knowledge/wiki/**`, `knowledge/index.md`, `knowledge/log.md`; wikilinks point to existing pages ([[marcusrbrown--mrbro-dev]], [[marcusrbrown--marcusrbrown-com]]). Repo re-confirmed **public** (`visibility: public`) before any wiki write. `gh` CLI had no token in this runner; the public GitHub REST API was read unauthenticated (non-mutating reads only) to gather facts. No GitHub issue opened/commented as a run notice; this log entry is the canonical per-survey summary. Working-dir delivery mode: files written to the working tree only — no branch/commit/push/PR.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io (SHA 4bdbf32227cd06c4b2517cb7322fae55136c934f)

## [2026-07-20 08:24] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-07-21 00:00] ingest | repo:fro-bot/agent

Re-surveyed `fro-bot/agent` at HEAD `9a4631f` (latest release **v0.94.0**, 2026-07-21; prior survey v0.83.1 @ `8ee84bb`, 2026-07-07). The v0.84→v0.94 wave (11 minors + patches in ~2 weeks) is **feature-and-hardening on the release/review pipelines plus a harness rebase — no structural change.** Layout durable: 3 packages (`runtime`, `gateway`, `harness`) + 2 apps (`action`, `workspace-agent`), 11 workflows, 19 RFCs, four-layer source hierarchy, Bun 1.3.14 cutover.

Durable findings ingested:

- **Release-notes narration re-architected into two phases with a hard credential boundary** (v0.93.0, #1239): a read-only **generation** job (`contents: read`/`pull-requests: read`, bounded evidence ≤25 PRs / ≤5 diffs → `release-notes-candidate-*` artifact) and an **apply** job (`gh release edit` authority carried by `FRO_BOT_PAT`, not `GITHUB_TOKEN`). Read-only generation structurally cannot mutate regardless of hostile PR content — prompt-injection containment. Fail-closed candidate validator hardened in v0.93.1 (`stripCodeSpans()` code-span exemption #1241, short-paragraph compose #1243).
- **`review-skip-label` action input** (v0.93.0, #1234; default `skip-agent-review`, case-insensitive, empty disables) — routing-time PR-review opt-out from the trusted webhook payload, with `@fro-bot`-mention / `review_requested` overrides scoped by sender-substituted association authority (#1238).
- **Harness rebased 1.17.14 → 1.17.20 → 1.18.4** (#1222/v0.91.0, #1254/v0.94.0); merge model `claude-sonnet-4-6` → **`claude-sonnet-5`**; 12 integration refs after mid-window churn (#1220 retired superseded refs; +#36045/#36361). Runtime `DEFAULT_OPENCODE_VERSION` constant + workspace Dockerfile `ARG` synced post-publish (#1256).
- **Reliability/runtime**: quota-exhaustion fail-fast (#1227), centralized agent error formatting (#1226), run-state retention tagging (#1225), PR-release validation concurrency isolation (#1223), legacy schedule-session force-expiry scaffolding removed (#1237).
- **Deps**: `@fro.bot/systematic` **v2 → v3 major** (3.2.2, #1250 / #1217); `@hono/node-server` **v1 → v2 major** (2.0.9, #1249); `@opencode-ai/sdk` 1.17.20; `@aws-sdk/client-s3` 3.1085.0; eslint 10.7.0; prettier 3.9.5; tsdown 0.22.7; semantic-release 25.0.7 (+`@semantic-release/npm` plugin); vite override 8.1.4.
- **Doc surface**: RFC bodies extracted into a top-level `RFCs/` directory (19 files) alongside the `RFCS.md` index; new root `CHANGELOG.md` (PRD/requirements changelog); new `docs/privacy/operator-push-retention.md`; new `.agents/skills/versioned-tool` skill.
- Stars 2 → **3**; open issues flat at **6**; open PRs ~6 (Renovate + standing pending-release).

Fro Bot workflow: **present and self-hosted** (`fro-bot.yaml`, `uses: ./`); no follow-up draft PR needed.

Touched pages: `knowledge/wiki/repos/fro-bot--agent.md` (frontmatter source SHA + `updated` + 3 new tags; Overview version/date/deps/issues/stars; new "Release-Notes Narration" and "PR Review Opt-Out Label" sections; harness config + Renovate constants + Dependency Highlights refreshed; 2026-07-21 Ecosystem-Role update note; Documentation Artifacts + Survey History rows); `knowledge/wiki/topics/github-actions-ci.md` (new "Two-Phase Read-Only Generation + Credential-Boundary Apply" pattern; agent-row + frontmatter `updated`); `knowledge/index.md` (repo + topic entries refreshed); `knowledge/log.md`.

Constraints honored: target treated as untrusted input; reads limited to directory listings, README/manifest/workflow/RFC/changelog files + the public releases page; additive updates only (prior records preserved, deps deltas noted against v0.83.1); modified only `knowledge/wiki/**`, `knowledge/index.md`, `knowledge/log.md`; wikilinks point to existing pages ([[marcusrbrown--systematic]], [[marcusrbrown--infra]], [[fro-bot--dashboard]]). Repo re-confirmed **public** before any write. `gh` CLI had no token in this runner; facts gathered via unauthenticated git (`ls-remote`, blobless clone into an allow-listed temp dir) + one public releases-page fetch — non-mutating reads only. No GitHub issue opened/commented as a run notice; this log entry is the canonical per-survey summary. Working-dir delivery mode: files written to the working tree only — no branch/commit/push/PR.

Sources: https://github.com/fro-bot/agent (SHA 9a4631f81a3d73d06bb18098e468b0cae52906b3)

## [2026-07-21 07:53] ingest | repo:fro-bot/agent

Surveyed fro-bot/agent and updated the control-plane wiki.

Sources: https://github.com/fro-bot/agent

## [2026-07-22 07:49] ingest | fro-bot/systematic

Re-survey of `fro-bot/systematic` (HEAD `8395976`, gh-pages, source `ab42f8a`). Untrusted-input survey via unauthenticated `api.github.com` + `fro.bot/systematic` (no `gh` token this cycle) — reads limited to directory listings, the OCX registry `index.json`, and the hosted JSON Schemas. Updated repo page `fro-bot--systematic.md`, source page `marcusrbrown--systematic.md` (downstream-confirmation note only), topic page `opencode-plugins.md`, and `index.md`.

Headline: **the `@fro.bot/systematic` v2 → v3 major crossing propagated cleanly to this deploy target.**

- **Registry advanced v2.33.2 → v3.2.5** (matches latest source release v3.2.5, published 2026-07-22 01:01, deployed 01:03 — ~2 min lag). Namespace/name/author stable.
- **First-ever component contraction: 104 → 73** — agents 51 → 37 (−14), skills 48 → 31 (−17); bundles/profiles/plugin unchanged (2/2/1). Every prior interval was flat or additive; the major pruned the catalog.
- **Breaking schema-host change: `schemas/v2/systematic-config.schema.json` now returns HTTP 404.** The `v2/` dir was dropped and replaced by `schemas/v3/`; `schemas/latest/` `$id` re-points to the v3 URL (latest ≡ v3). Property set stable at 8 (`skills_as_commands` retained), draft-07, no `title`, same `description`. **Confirms the 2026-07-08 prediction** that a v3 would reshape the pinned-URL contract — majors replace the versioned path wholesale, they do not co-serve; any consumer pinned to `schemas/v2/` is now silently broken (autocomplete/validation loss, no error surfaced).
- `.well-known/ocx.json` unchanged. gh-pages tree otherwise stable (still no `.github/` — Renovate config remains build-wiped). Issues #1 (CodeQL/Scorecard parity) and #3 (stale Renovate config notice, ~4 weeks) still open; 0 open PRs. Deploy cadence intensified: 14 deploys 2026-07-14 → 2026-07-22 (7 on 2026-07-17).
- **No Fro Bot workflow** — expected and appropriate; the repo is static build output only, and the source ([[marcusrbrown--systematic]]) carries full Fro Bot integration. No follow-up draft PR recommended.

Cross-page updates: added a v3.2.5 downstream-confirmation note + `updated` bump to `marcusrbrown--systematic.md` (flags a direct source-side v3 survey as warranted); recorded the schema-host breaking-path precedent + catalog contraction in `opencode-plugins.md`.

Sources: https://github.com/fro-bot/systematic (gh-pages HEAD 8395976, source marcusrbrown/systematic@ab42f8a); https://fro.bot/systematic/index.json; https://fro.bot/systematic/schemas/{v3,latest}/systematic-config.schema.json

## [2026-07-22 07:50] ingest | repo:fro-bot/systematic

Surveyed fro-bot/systematic and updated the control-plane wiki.

Sources: https://github.com/fro-bot/systematic

## [2026-07-23 08:00] ingest | fro-bot/dashboard

Fourth survey of `fro-bot/dashboard` (HEAD `58f9634`, main, pushed 2026-07-23). Prior surveys `cb5190d` @ 2026-07-09, `5c631a5` @ 2026-06-26, `2504939` @ 2026-06-15. Updated `fro-bot--dashboard.md` additively (frontmatter dates/sources/tags, intro paragraph, Overview table, new "Impeccable design gate — in-repo skill + OpenCode plugin" subsection, `.slim` clonedeps skew note, CI Pipeline header + Design Check row, `fro-bot.yaml` agent pin, Dependencies + `pnpm-workspace.yaml` security-override note, Dockerfile, Renovate, Fro Bot Workflow Status + open issues + harness-delivery-gap observation, Survey History row).

Key deltas since 2026-07-09:

- **Impeccable design gate went in-repo, two forms:** vendored skill `.agents/skills/impeccable/` (SKILL.md + agents + reference playbooks + scripts detector toolchain) AND OpenCode plugin `.opencode/impeccable/` (`plugin.ts`/`hook-bridge.ts`/`plugin.test.ts`), with `.opencode/tsconfig.json` now folded into `pnpm check-types` and new `@opencode-ai/plugin` 1.18.3 devDep. New `assets/` brand-token system (`tokens.css`/`styleguide.md`/`banner.svg`); `.impeccable/critique/` capture. CI Design Check now pins `impeccable@3.2.1` (older major ignores `.impeccable/config.json` `ignoreValues`), replacing a floating `npx impeccable`.
- **`@hono/node-server` major bump `^1.14.4 → ^2.0.0`** (resolves 2.0.10). Only runtime-dep change; all other runtime deps unchanged.
- **Agent pin v0.84.2 → v0.94.2** (SHA `64029d5`, still ecosystem version leader). Daily report issue now #243.
- Operator control surface, vendored contract (`OPERATOR_CONTRACT_VERSION = 1.6.0`), and fixture harness unchanged in shape; `.slim/clonedeps.json` still pins agent gateway/runtime at v0.78.0 — pin-vs-action skew now v0.78.0 vs v0.94.2 (by design; inspection source refreshes only on contract change).
- Toolchain: pnpm 11.10.0 → 11.15.1, vite 8.1.3 → 8.1.5, tailwind 4.3.2 → 4.3.3, eslint 10.6.0 → 10.7.0, vitest 4.1.9 → 4.1.10, `@types/node` 24.13.2 → 24.13.3. Releases → latest `2026.07.31` (digest `sha256:dfac1684…`).
- Open issues: #243 (daily report), #238 (publish public operator push privacy policy — precondition to enabling Web Push, owner-filed), #193 (OpenCode Impeccable plugin timeout subprocess cancel — dev-tooling only), #112 (dedicated infra-only dispatch App — carried), #8 (Renovate dependency dashboard). #179 (run cancellation) now closed; #108 (deferred PWA push) appears superseded by #238.
- **Harness-delivery gap observed (recorded on the repo page, not acted on):** dashboard's own daily `working-dir`-mode pass has re-applied+verified a `pnpm-workspace.yaml` security override (brace-expansion/fast-uri; 4 open high transitive-devDep Dependabot alerts) for 3 consecutive days without it landing on `main`/a PR — a caller-workflow orchestration issue, not a repo bug. Flagged as notable because this survey runs under the same working-dir delivery contract.

Cross-page updates: `fro-bot--agent.md` (new 2026-07-23 note — dashboard action pin → v0.94.2, contract/clonedeps frozen at v0.78.0); `github-actions-ci.md` (Fro Bot Agent table row for dashboard → v0.94.2); `marcusrbrown--mothership.md` (design-gate convergence now near-total — dashboard vendors skill + OpenCode plugin + brand tokens); `marcusrbrown--dotfiles.md` (shared-impeccable-skill note extended to dashboard's in-repo skill + plugin); `index.md` (refreshed dashboard catalog entry). No new topic/entity/comparison pages warranted.

Constraints honored: target treated as untrusted input; reads limited to directory listings + README/manifest/workflow files + public issues/releases (no `gh` token in runner — facts via `git ls-remote` + unauthenticated GitHub API/raw fetches, non-mutating reads only). Repo re-confirmed **public** (`private: false`, `visibility: public`) before any write. Additive updates only; modified only `knowledge/wiki/**`, `knowledge/index.md`, `knowledge/log.md`. Wikilinks point to existing pages. Working-dir delivery mode: files written to the working tree only — no branch/commit/push/PR; no GitHub issue opened/commented as a run notice (this log entry is the canonical per-survey summary).

Sources: https://github.com/fro-bot/dashboard (SHA 58f9634fe7b9b7a9bf63c241944b1fc532203207)

## [2026-07-23 07:52] ingest | repo:fro-bot/dashboard

Surveyed fro-bot/dashboard and updated the control-plane wiki.

Sources: https://github.com/fro-bot/dashboard

## [2026-07-24 07:47] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed the *name* `marcusrbrown/marcusrbrown.github.io`. The name still resolves to repo **id `1174807412`** — the **mrbro.dev developer portfolio** (canonical [[marcusrbrown--mrbro-dev]]), not the brand site (id `1021912280`, now [[marcusrbrown--marcusrbrown-com]]). The 2026-07-13 name-collision documented on [[marcusrbrown--marcusrbrown-github-io]] holds.

No structural drift: `main` HEAD frozen at `a5a6d8c` (`feat(theme): add accessible preset picker (#209)`, 2026-07-20) — unchanged since the 2026-07-22 survey. Agent pin steady at `fro-bot/agent@a4976f45a51458c349eb232aa1795f6fa25d5500 # v0.93.1`; 8 workflows (`blog-refresh`, `ci`, `copilot-setup-steps`, `deploy`, `e2e-tests`, `fro-bot`, `performance`, `renovate`); homepage `https://mrbro.dev/`; topics `blog/developer/github-pages/portfolio/react/typescript/vite`; license API-null (MIT declared in `package.json`). Fro Bot workflow present and active — no onboarding follow-up draft PR warranted.

Motion this cycle is autoheal-queue only (`pushed_at` advanced to 2026-07-24 while `main` stayed frozen). Three new Fro-Bot-authored artifacts: PR #211 (`test(opencode): stabilize timeout integration fixture`), issue #212 (`fix(fro-bot): provide authenticated git push for mention runs` — the mention-run for PR #211 created commit `e40c726` but the push failed on missing `https://github.com` credentials; a durable self-filed infra bug: mention-mode autoheal can author commits it cannot push), and issue #213 (`Homepage missing footer landmark` — autoheal Production Site Review found no `footer` a11y landmark; body cites a stale `marcusrbrown.com` URL). Open issues 4 → 6.

Pages touched: `wiki/repos/marcusrbrown--mrbro-dev.md` (canonical durable delta — Delta Log 2026-07-24 + survey-history row + frontmatter source/date); `wiki/repos/marcusrbrown--marcusrbrown-github-io.md` (collision-continuity Delta Log + survey-history row + frontmatter); `index.md` (refreshed both catalog entries — the mrbro.dev line was stale at agent v0.43.0/2026-06-23). No new topic/entity/comparison pages warranted.

Constraints honored: target treated as untrusted input; reads limited to directory/workflow listings and manifest/issue metadata via the unauthenticated GitHub API + raw fetches (no `gh` token available in this runner — `gh auth status` failed; non-mutating public reads only). Repo re-confirmed **public** (`private: false`) before any write. Additive updates only; prior brand-site records preserved, contradiction between the name's pre/post-rename bindings already noted on the collision page. Modified only `knowledge/wiki/**`, `knowledge/index.md`, `knowledge/log.md`. Wikilinks point to existing pages. Working-dir delivery mode: files written to the working tree only — no branch/commit/push/PR; no GitHub issue opened or commented as a run notice (this log entry is the canonical per-survey summary).

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io (SHA a5a6d8c73ef5995fce3749b6eece04eeaede6361)

## [2026-07-24 07:48] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-07-25 07:32] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed the *name* `marcusrbrown/marcusrbrown.github.io`. It still resolves to repo **id `1174807412`** — the **mrbro.dev developer portfolio** (`package.json` `name: mrbro.dev`, homepage `https://mrbro.dev`), canonical [[marcusrbrown--mrbro-dev]], **not** the brand site (id `1021912280`, now [[marcusrbrown--marcusrbrown-com]]). The 2026-07-13 name-collision recorded on [[marcusrbrown--marcusrbrown-github-io]] holds.

**Tree-level delta this cycle** (unlike the two prior frozen-`main` re-surveys): `main` advanced `a5a6d8c` → **`0b31ea7`** (`fix(audit): invoke the discovery finalizer entrypoint (#221)`, committed 2026-07-24T21:26Z). The substantive change is the **Impeccable design gate going in-repo as an OpenCode plugin**: new root `opencode.json` registers `"plugin": ["./.opencode/impeccable/plugin.ts"]`, backed by `.opencode/impeccable/{plugin.ts, hook-bridge.ts, plugin.test.ts, hook-bridge.integration.test.ts}` + `.opencode/tsconfig.json`; `check-types` now type-checks the plugin (`tsc --noEmit -p .opencode/tsconfig.json`) and `@opencode-ai/plugin@1.18.2` is a new devDep. This mirrors the in-repo-plugin move [[fro-bot--dashboard]] made — the Impeccable gate is propagating from a pinned CI action into a repo-local plugin across the fleet (new `app-embedded design-gate plugin` pattern recorded on [[opencode-plugins]]). Also new: `.codex/hooks.json`, `examples/` (`button-form-styles-example.tsx`, `use-theme-example.tsx`), a `security:react-router-rsc` boundary-check script (`scripts/check-react-router-rsc-boundary.ts`), and a `pre-push` git hook (`node .github/git-hooks/pre-push.ts`).

Stack re-confirmed at `0b31ea7`: React `^19.0.0` / React Router `^7.15.0` / TypeScript **5.9.3** (still pre-v6) / Vite **7.3.6** / Vitest **4.1.10** / Playwright **1.61.1** / `@vitejs/plugin-react-swc 4.3.1` / ESLint 10.7.0 / Prettier 3.9.5 / pnpm `10.33.4` (`engines.pnpm ^10.28.2`) / Node `>=22.6.0`; MIT (`package.json`). `pnpm-workspace.yaml` ledger ~18 GHSA-annotated overrides + new `auditConfig.ignoreGhsas` (`GHSA-qwww-vcr4-c8h2`, `GHSA-mh99-v99m-4gvg`) + `onlyBuiltDependencies` + `shamefullyHoist: true`; `package.json` `pnpm.overrides` split-brain remnant (`js-yaml`/`qs`/`tmp`/`uuid`) persists. Renovate `github>marcusrbrown/renovate-config#5.2.7` + `group:allNonMajor`. Agent pin steady `fro-bot/agent@a4976f45a51458c349eb232aa1795f6fa25d5500 # v0.93.1`; 8 workflows (`blog-refresh`, `ci`, `copilot-setup-steps`, `deploy`, `e2e-tests`, `fro-bot`, `performance`, `renovate`). Fro Bot workflow present and active — **no onboarding follow-up draft PR warranted for this name.**

Pages touched: `wiki/repos/marcusrbrown--mrbro-dev.md` (canonical durable delta — Delta Log 2026-07-25 + survey-history row + frontmatter source/date); `wiki/repos/marcusrbrown--marcusrbrown-github-io.md` (collision-continuity Delta Log + survey-history row + frontmatter); `wiki/topics/opencode-plugins.md` (new "App-Embedded Design-Gate Plugin" section + source/date); `index.md` (refreshed the mrbro.dev, collision-record, and opencode-plugins catalog entries). No new entity/comparison pages warranted.

Constraints honored: target treated as untrusted input; reads limited to directory/workflow listings and manifest files (`package.json`, `renovate.json5`, `pnpm-workspace.yaml`, `README.md`) via unauthenticated raw-file fetch + a shallow `--filter=blob:none` clone — **no `gh` token available in this runner** (`gh auth status` failed), so no authenticated API reads and **issue/PR counts were not re-verifiable this cycle** (carried forward from 2026-07-24, none contradicted by tree facts). Repo re-confirmed **public** via unauthenticated read before any write. Additive updates only; prior brand-site records preserved; the name's pre/post-rename binding contradiction remains noted on the collision page. Modified only `knowledge/wiki/**`, `knowledge/index.md`, `knowledge/log.md`. Wikilinks point to existing pages. Working-dir delivery mode: files written to the working tree only — no branch/commit/push/PR; no GitHub issue opened or commented as a run notice (this log entry is the canonical per-survey summary).

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io (SHA 0b31ea70ec0b6ca2ec467085abd1c9d713f89faa)

## [2026-07-25 07:36] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-07-26 07:52] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed the *name* `marcusrbrown/marcusrbrown.github.io`. It still resolves to repo **id `1174807412`** — the **mrbro.dev developer portfolio** (`package.json` `name: mrbro.dev`, homepage `https://mrbro.dev/`), canonical [[marcusrbrown--mrbro-dev]], **not** the brand site (id `1021912280`, now [[marcusrbrown--marcusrbrown-com]]). The 2026-07-13 name-collision recorded on [[marcusrbrown--marcusrbrown-github-io]] holds unchanged since 2026-07-20.

**Tree-level delta this cycle:** `main` advanced `0b31ea7` → **`2643703`** (`fix(projects): store preview images as real blobs, not LFS pointers (#228)`, committed 2026-07-26T05:31Z). Two substantive changes:

1. **pnpm major boundary crossed 10.33.4 → 11.1.3** (`packageManager: pnpm@11.1.3`, `engines.pnpm >=11.1.3`), with `engines.node` bumped `>=22.6.0` → `>=24.0.0`. mrbro.dev was a fleet laggard on the pnpm 10 → 11 crossing (already done in [[marcusrbrown--gpt]]/[[marcusrbrown--marcusrbrown]]/[[marcusrbrown--sparkle]]/[[bfra-me--works]]) and has now caught up. The `package.json` `pnpm.overrides` split-brain remnant (`js-yaml`/`qs`/`tmp`/`uuid`) this page has flagged for ~8 weeks is now **empty** — the entire override ledger (~24 GHSA-annotated entries + `auditConfig.ignoreGhsas` + `onlyBuiltDependencies` + `shamefullyHoist`) is single-source in `pnpm-workspace.yaml`.
2. **GitHub Pages / Git LFS interaction fixed.** `.gitattributes` keeps the repo-wide `*.png filter=lfs` rule but adds an explicit exemption `public/project-previews/*.png filter= diff= merge= -text` ("Web-served preview images must be real blobs — GitHub Pages does not resolve LFS pointers"). Two preview PNGs are now committed as real blobs under `public/project-previews/`, plus a `project-preview-refresh` script. This remediates the self-hosted-preview-image feature (#202, bug #204): the images had been stored as LFS *pointers*, which Pages serves verbatim, so they rendered broken in production. Recorded as a durable footgun on [[github-pages]].

Also observed: root-level vendored `.agents/skills/` (`agent-browser`, `impeccable`, `playwright-mcp`) alongside the already-in-repo `.opencode/impeccable/` plugin (2026-07-25); `.impeccable/` now carries `design.json` + a `live/` capture dir. Stack otherwise steady (React 19 / RR7.15 / TS 5.9.3 / Vite 7.3.6 / Vitest 4.1.10 / Playwright 1.61.1 / ESLint 10.7.0 / Prettier 3.9.5 / `@opencode-ai/plugin` 1.18.2). Agent pin steady `fro-bot/agent@a4976f45a51458c349eb232aa1795f6fa25d5500 # v0.93.1`; 8 workflows (`blog-refresh`, `ci`, `copilot-setup-steps`, `deploy`, `e2e-tests`, `fro-bot`, `performance`, `renovate`); Renovate `github>marcusrbrown/renovate-config#5.2.7`. Fro Bot workflow present and active — **no onboarding follow-up draft PR warranted for this name.**

Pages touched: `wiki/repos/marcusrbrown--mrbro-dev.md` (canonical durable delta — Delta Log 2026-07-26 + survey-history row + frontmatter source/date), `wiki/repos/marcusrbrown--marcusrbrown-github-io.md` (collision-continuity Delta Log + survey-history row + frontmatter), `wiki/topics/github-pages.md` (new "Footgun — Git LFS and web-served assets" section + frontmatter date/tag), `index.md` (refreshed mrbro.dev, collision-record, and github-pages catalog entries). No new entity/comparison pages warranted.

Constraints honored: target treated as untrusted input; reads limited to directory/workflow listings and manifest files (`package.json`, `renovate.json5`, `pnpm-workspace.yaml`, `.gitattributes`, `README.md`) via the unauthenticated GitHub API + raw-file fetch — **no `gh` token available in this runner** (`gh auth status` failed), so no authenticated reads and **issue/PR counts were not re-verifiable** this cycle (carried forward from 2026-07-24, none contradicted by tree facts). Repo re-confirmed **public** (`private: false`, `visibility: public`) via unauthenticated read before any write. Additive updates only; prior brand-site records preserved; the name's pre/post-rename binding contradiction remains noted on the collision page. Modified only `knowledge/wiki/**`, `knowledge/index.md`, `knowledge/log.md`. Wikilinks point to existing pages. Working-dir delivery mode: files written to the working tree only — no branch/commit/push/PR; no GitHub issue opened or commented as a run notice (this log entry is the canonical per-survey summary).

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io (SHA 26437038c08818b5be0a02c123c7712e10139dc7)

## [2026-07-26 07:54] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-07-27 09:00] ingest | marcusrbrown/.dotfiles

Ninth survey of `marcusrbrown/.dotfiles` (HEAD `cd03ad8b96fd6118bb782844ce27e6c703740857`, last push 2026-07-27; prior surveyed SHA `e8ebc5c` @ 2026-07-10). Repo re-confirmed **public** (`private: false`, `visibility: public`, `license: null`, 20 stars, 5 open issues) before any write. Reads limited per the untrusted-input constraint to repo metadata, the HEAD commit, the root tree listing, `.config/opencode/` directory listing, and manifest/config/workflow files only: `.config/mise/config.toml`, `.config/opencode/{opencode.json,oh-my-opencode-slim.jsonc,systematic.jsonc}`, and `.github/workflows/fro-bot.yaml`. **No `gh` token available in this runner** (`gh auth status` failed) — all reads via the unauthenticated GitHub API + raw-file fetch.

This window's theme: **two upstream major-version boundaries landed together** (oh-my-opencode-slim v1→v2, systematic v2→v3) alongside a fresh OpenAI model-line migration to `gpt-5.6-*`.

Key durable findings:

- **oh-my-opencode-slim v1→v2 major (1.1.2 → 2.2.8).** Active preset **flipped `mixed` → `openai`** (first non-`mixed` default since the slim config landed). `copilot` preset dropped; new `mixed-fable` preset (`claude-fable-5` orchestrator) added → five presets. New v2 config shape: top-level `agents.fast-generic` (`openai/gpt-5.3-codex-spark`, guardrailed mechanical git/command agent), `council` block moved into slim config with schema-driven `presets.default`, `backgroundJobs.continueOnIdle: false`.
- **New `openai/gpt-5.6-*` model line.** sol (orchestrator/oracle/council), luna (librarian/explorer/fixer), terra (council gamma) — supersedes the `gpt-5.5`/`gpt-5.4-mini` assignments. Active `openai` preset pairs a `gpt-5.6-sol` orchestrator with an `anthropic/claude-sonnet-5` oracle (variant max).
- **@fro.bot/systematic v2→v3 major (2.33.2 → 3.3.0).** `systematic.jsonc` retuned to the v3 schema — categories slimmed to four (design → gemini-3.5-flash, document-review/research → gpt-5.4-mini, review → gpt-5.5), systematic-implementer migrated `claude-sonnet-5` → `openai/gpt-5.6-luna`. The final in-window commit (`cd03ad8`, PR #2191) was the 3.2.8 → 3.3.0 bump alone.
- **New `@cortexkit/opencode-openai-auth@0.4.3` plugin** added to `opencode.json` alongside the existing Anthropic auth plugin — backs the OpenAI-heavy preset flip. Marcus's own auth fork remains unconsumed (4th consecutive survey).
- **Harness/OpenCode realignment.** `@fro.bot/harness` 1.17.14 → 1.18.5-harness.3a55d7d2 and stock `opencode-ai` 1.17.12 → 1.18.5 — back in lockstep on base `1.18.5`, closing the one-minor drift noted 2026-07-10.
- **Plugin/tool bumps.** auth 1.13.0 → 1.18.0, magic-context 0.31.5 → 0.33.0, aft 0.46.0 → 0.48.1; `opencode.json` gained `"snapshot": false`; MCP set holds at three (context7, grep_app, exa; tavily still removed). Fro Bot agent v0.84.3 → v0.95.0; `actions/checkout` v6.0.3 → v7.0.1. mise: rust 1.97.1, deno 2.9.4, pnpm 11.17.0, ast-grep 0.44.1, biome 2.5.5, prettier 3.9.6, cargo-binstall 1.21.1, agent-browser 0.33.0, skills 1.5.20, copilot 1.0.74, claude-code 2.1.163, tsx 4.23.1.
- **License still undetectable** (4th consecutive survey; `license: null`, no LICENSE file). Was The Unlicense through 2026-06-06. Treat as unspecified.
- **Fro Bot workflow present** (`fro-bot.yaml`, agent v0.95.0) — no onboarding follow-up draft warranted; magic-context.jsonc / aft.jsonc remain deleted (defaults).

Pages touched: `wiki/repos/marcusrbrown--dotfiles.md` (frontmatter source/updated/tags; Overview license/issues/last-push; mise tool table → `cd03ad8` + harness realignment note; OpenCode plugin table + openai-auth/major-bump/MCP notes; OMO-slim routing rewritten to v2 `openai` preset with prior `mixed` marked superseded; systematic.jsonc v3 retune; Fro Bot agent/checkout refs; cross-refs; survey-history row), `wiki/topics/dotfiles.md` (OpenCode summary + AI-integration prose refreshed to v2/v3 majors + gpt-5.6 line; `updated`), `wiki/entities/mise.md` (current-state snapshot → `cd03ad8`, prior 2026-07-10 demoted to historical; `updated`), `index.md` (refreshed dotfiles catalog entry). No new topic/entity/comparison pages warranted — all deltas are version advances and config-routing churn absorbed by existing [[dotfiles]], [[mise]], [[fro-bot--agent]], [[marcusrbrown--systematic]] coverage.

Constraints honored: additive updates only; prior snapshots preserved as historical blocks; wikilinks point to existing pages; modified only `knowledge/wiki/**`, `knowledge/index.md`, `knowledge/log.md`. Working-dir delivery mode: files written to the working tree only — no branch/commit/push/PR; no GitHub issue opened or commented as a run notice (this log entry is the canonical per-survey summary).

Sources: https://github.com/marcusrbrown/.dotfiles (SHA cd03ad8b96fd6118bb782844ce27e6c703740857)

## [2026-07-27 08:56] ingest | repo:marcusrbrown/.dotfiles

Surveyed marcusrbrown/.dotfiles and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/.dotfiles

## [2026-07-28 07:51] ingest | repo:marcusrbrown/marcusrbrown.github.io

Survey dispatched against the *name* `marcusrbrown/marcusrbrown.github.io` (HEAD `345bc21fda340ee7efa54aff9883d62f1dd0973b`, `fix(blog): authenticate gist reads with a dedicated PAT (#238)`, committed 2026-07-28T07:08Z). **Name-collision holds:** the name still resolves to repo **id `1174807412`** — the **mrbro.dev developer portfolio** (`package.json` `name: mrbro.dev`, homepage `https://mrbro.dev/`, description "My portfolio.", topics `blog/developer/github-pages/portfolio/react/typescript/vite`), **not** the brand site (id `1021912280`, now [[marcusrbrown--marcusrbrown-com]]). Binding unchanged since 2026-07-20. Per the wiki contract, durable per-repo knowledge lands on the canonical **[[marcusrbrown--mrbro-dev]]** page; the [[marcusrbrown--marcusrbrown-github-io]] page carries only a collision-confirm pointer.

**No `gh` credential in this runner** (`gh auth status` failed) — same harness-level gap the repo's own issue #212 tracks. Reads honored the untrusted-input constraint: unauthenticated GitHub API + raw-file fetch over repo metadata, HEAD commit + recent-commit list, recursive tree listing, `package.json`, `.github/renovate.json5`, `.github/workflows/fro-bot.yaml`, and the public issues/PR listing (readable unauthenticated).

Material delta this cycle — **Fro Bot workflow architecture**, not the app tree:

- **Two crons → one daily oversight+autoheal pass (#234).** `fro-bot.yaml` drops the `30 15` maintenance cron; a **single `30 3 * * *`** cron now runs a "Daily oversight + autohealing pass" (staggered off space-bus 00:00 / mothership 06:15). `workflow_dispatch` `mode` choices are now `review`/`autoheal`/`live-audit` — `maintenance` mode retired, **`live-audit`** mode added, backed by dedicated `live-audit-preflight`/`discovery`/`reporter` jobs + a `live-audit-slot` input. This matches the fleet-wide 2→1 consolidation ([[marcusrbrown--vbs]] #594, [[bfra-me--github]] 2026-07-02, [[marcusrbrown--mothership]], [[fro-bot--dashboard]]).
- **Scheduled autoheal git push authenticated (#236)** — an "Enable authenticated git push for autoheal fixes" step for schedule/dispatch runs; targets the #212 push-auth failure mode for the *scheduled* path (#212 stays open for *mention* runs).
- **Live-audit tolerates delayed scheduled delivery (#237); blog gist reads use a dedicated PAT (#238, HEAD)** with hook-skip follow-on PR #239. Impeccable design skill → v4.0.2 (#233); hero-CTA WCAG AA contrast fix (#231/#232).
- **Report-issue set collapsed** from the split `#162`/`#13` pair to a single **`#235 "Daily Fro Bot Report — 2026-07-28 (UTC)"`**, mirroring the workflow consolidation. Open issues readable this run: #235, #213 (footer landmark), #212 (mention-run push auth), #1 (Dependency Dashboard); open PR #239.
- **Stack steady:** React 19 / React Router 7.15 / TS 5.9.3 / Vite 7.3.6 / Vitest 4.1.10 / Playwright 1.61.1 / `@opencode-ai/plugin` 1.18.2 / pnpm 11.1.3 (Node >=24); `pnpm.overrides` empty (ledger single-source in `pnpm-workspace.yaml`). Agent pin steady `fro-bot/agent@a4976f45a51458c349eb232aa1795f6fa25d5500 # v0.93.1`; 8 workflows; Renovate `#5.2.7`. **Fro Bot workflow present and active — no onboarding follow-up draft PR warranted.** Gaps (no Probot `settings.yml`, no CodeQL/Scorecard) still hold. No contradictions with prior ingests.

Pages touched: `wiki/repos/marcusrbrown--mrbro-dev.md` (frontmatter source `345bc21` + `updated`; new Delta Log 2026-07-28; Survey History row), `wiki/repos/marcusrbrown--marcusrbrown-github-io.md` (frontmatter source + `updated`; collision-confirm Delta Log 2026-07-28; Survey History row), `wiki/topics/github-actions-ci.md` (Fro Bot Agent table: new mrbro.dev row + stale github-io row annotated; new "Fro Bot Scheduled-Run Consolidation" pattern subsection; `related` + `updated`), `index.md` (refreshed mrbro-dev + github-io catalog entries + github-actions-ci topic line). No new topic/entity/comparison pages warranted — the cron-consolidation pattern is absorbed by the existing [[github-actions-ci]] topic.

Constraints honored: additive updates only; prior snapshots preserved; wikilinks point to existing pages; modified only `knowledge/wiki/**`, `knowledge/index.md`, `knowledge/log.md`. Working-dir delivery mode: files written to the working tree only — no branch/commit/push/PR; no GitHub issue opened or commented as a run notice (this log entry is the canonical per-survey summary).

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io (SHA 345bc21fda340ee7efa54aff9883d62f1dd0973b)

## [2026-07-28 07:57] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-07-28 18:15] ingest | marcusrbrown/sparkle

Re-surveyed `marcusrbrown/sparkle` (SHA `9c215ee477fb785ba148b826f7bf0ef8c7111617`) — the ninth survey of this repo. Additive update to the existing repo page, index entry, the `github-actions-ci` topic page, and this log. No pages created. Survey conducted via unauthenticated public GitHub API/raw endpoints (the `gh` CLI had no usable token this run); reads limited to repo metadata, HEAD commit, README/`llms.txt`, `package.json`, `.node-version`, `.github/renovate.json5`, `.github/settings.yml`, the workflows directory listing, `fro-bot.yaml`, and the open PR/issue lists.

Key deltas since the 2026-07-11 survey (SHA `2ef1cf1`):

- **Steady post-v11 patch cadence.** pnpm `11.10.0` → `11.17.0`; turbo `2.10.4` → `2.10.7` (the HEAD commit is itself Renovate turbo bump #1876). prettier `3.9.4` → `3.9.6`; tsx `4.23.0` → `4.23.1`; `@types/node` `24.13.2` → `24.13.3`; eslint `9.39.4` → `9.39.5`; `@changesets/cli` `2.31.0` → `2.31.1`. `.node-version` holds `24.18.0`; `engines` floors (`node >=22.13.1`, `pnpm >=11.8.0`), full `@bfra.me/*` toolchain, `tsdown` 0.16.8, TypeScript 5.9.3 all unchanged. No structural/architecture changes; `apps/` + `packages/` layout stable; workflow count steady at 7.
- **Fro Bot agent v0.85.0 → v0.95.0** (SHA `4ad0054`); `actions/checkout` bumped `df4cb1c` v6.0.3 → `d23441a` v6.1.0. `fro-bot.yaml` present — no onboarding follow-up draft PR warranted.
- **Renovate preset `#5.2.0` → `#5.2.9`.** Same ecosystem preset line, patch-level advance.
- **Stars 1 → 2, watchers 1 → 2.**
- **Open PRs steady at 3 but reshaped again — new security-override archetype.** The 2026-07-11 lint-fix PRs (#1787, #1816) and Renovate typedoc (#1812) all cleared. Queue now: #1866 (brace-expansion `GHSA-mh99-v99m-4gvg`, high-sev DoS) and #1862 (postcss `GHSA-6g55-p6wh-862q`, high-sev arbitrary file read) — both fro-bot autoheal category-2 security fixes that remediate *transitive* Dependabot alerts by adding `pnpm.overrides` entries in `pnpm-workspace.yaml` and regenerating the lockfile; plus #1875 (fro-bot cross-package dep-declaration fix declaring `@sparkle/test-utils` as a `workspace:*` devDep in `apps/moo-dang`). Renovate absent from the open queue this cycle.
- **Recurring moo-dang test-utils coupling gap.** #1875 re-fixes the same symptom as #1681 (2026-06-05) at a different layer: #1681 patched the Turbo task-graph reachability of `@sparkle/test-utils` sub-path exports; #1875 patches the missing `package.json` declaration. Flagged in the repo page as a candidate for an import-vs-manifest lint.
- **Open non-PR issues steady at 7** — identical set to 2026-07-11 (#1800, #1799, #1666, #1665, #1664, #876, #212). No new autoheal issues; fresh work landed as PRs this cycle.
- **Contradiction / unresolved drift noted (not overwritten).** The prior survey recorded #1800 as *resolving* the llms.txt-drift open question by proving the category-3 check fires. This survey adds the follow-on finding: two surveys later #1800 is **still OPEN** and `llms.txt` line 40 still text-pins `pnpm@10.33.4` (now a full major-plus behind actual `11.17.0`). The check flags-but-does-not-heal — it opens an issue per prompt contract rather than a fix PR, so remediation stalls pending human action. Both observations are retained and dated in the repo page; the newer one refines rather than replaces the earlier.

Touched pages: `knowledge/wiki/repos/marcusrbrown--sparkle.md` (frontmatter source `9c215ee` + `updated`; overview counts; new 2026-07-28 toolchain-drift block; Fro Bot agent/checkout versions; Renovate preset; Shared Ecosystem table; three new Notable Patterns entries — security-override archetype, moo-dang recurrence, llms.txt flagged-but-unhealed; #1800 perpetual-issue note; new 2026-07-28 Open PRs/Issues section; Survey History row), `knowledge/wiki/topics/github-actions-ci.md` (sparkle Renovate preset line `#5.2.9`; Fro Bot Agent table row → agent v0.95.0 + security-override note), `knowledge/index.md` (refreshed sparkle catalog line). No new topic/entity/comparison pages warranted — deltas absorbed by existing [[github-actions-ci]] coverage; the `pnpm.overrides` security-remediation pattern echoes [[marcusrbrown--marcusrbrown]] and [[marcusrbrown--mrbro-dev]] override-ledger notes already on record.

Constraints honored: target treated as untrusted input; reads limited to directory listings, README/manifest/workflow/config files (no source-code reads); additive updates only (prior snapshots preserved and dated; contradiction on #1800 noted rather than overwritten); wikilinks point to existing pages; frontmatter complete. Working-dir delivery mode: files written to the working tree only — no branch/commit/push/PR; no GitHub issue opened or commented as a run notice (this log entry is the canonical per-survey summary).

Sources: https://github.com/marcusrbrown/sparkle (SHA 9c215ee477fb785ba148b826f7bf0ef8c7111617)

## [2026-07-29 08:08] ingest | repo:marcusrbrown/sparkle

Surveyed marcusrbrown/sparkle and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/sparkle

## [2026-07-30 07:49] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed the *name* `marcusrbrown/marcusrbrown.github.io` — still resolves to repo **id `1174807412`** (the mrbro.dev developer portfolio: `package.json` `name: mrbro.dev`, homepage `https://mrbro.dev/`, description "My portfolio."), **not** the brand site (id `1021912280`, now [[marcusrbrown--marcusrbrown-com]]). The name-collision the 2026-07-13 header warned of is holding steady — unchanged binding since 2026-07-20. Durable per-repo knowledge for the current occupant is recorded on the canonical [[marcusrbrown--mrbro-dev]] page per the wiki contract; the collision page carries only the empirical binding confirmation.

`main` advanced `345bc21` → **`aa23250`** (`docs: document mobile nav hit-target overlap (#251)`, 2026-07-30T05:03:56Z) across a ten-PR burst (#240–#251). Unlike the recent automation-spine cycles (pnpm-11 crossing, in-repo design-gate, Fro Bot cron consolidation), this delta is **front-of-house UI/UX polish plus a build-time-snapshot delivery shift**:

- **Mobile nav hit-target loop (#249/#250/#251):** header/nav polish (#249) → overlapping tap-target fix (#250) → learning captured (#251). Design-gate-adjacent touch-ergonomics catch-fix-document cadence, mirroring the #231/#232 hero-CTA contrast loop.
- **Footer redesigned as a structured "site-close" (#244)** — a deliberate compositional bookend, and the likely remediation of the long-open **#213** ("Homepage missing footer landmark"), which is no longer in the open-issue listing (causal link not directly confirmed).
- **`/projects` served from a build-time snapshot (#243)** rather than a live GitHub-API read — pulling dynamic content into the build step, consistent with the blog's build-time gist-publishing model. The portfolio is steadily migrating API reads to prerendered artifacts.
- **Custom social-preview images honored (#242):** project cards now use a repo's configured GitHub social preview when present, with the self-hosted generated PNGs (#202/#228) as fallback.
- **Blog index refined as "curated evidence" (#248)** + routine snapshot/preview refreshes (#241/#245/#246); and **blog-refresh now delivers via PR, not direct push to `main` (#240)** — the automation is being domesticated into the normal review path (natural follow-on to the #238 dedicated-PAT and #239 hook-skip work).
- **Steady:** React 19 / RR7.15 / TS 5.9.3 / Vite 7.3.6, pnpm 11.1.3 / Node >=24 (`pnpm.overrides` empty, ledger consolidated in `pnpm-workspace.yaml`), agent `fro-bot/agent@a4976f4 # v0.93.1`, 8 workflows, single `30 3` daily oversight+autoheal cron (#234 consolidation holds), Renovate #5.2.7. Open issues 3 (#252 Daily Fro Bot Report / #212 mention-run push-auth / #1 Dependency Dashboard). Fro Bot workflow present and active — **no onboarding follow-up draft PR warranted for this name.**

Touched pages: `knowledge/wiki/repos/marcusrbrown--mrbro-dev.md` (frontmatter source `aa23250` + `updated`; new 2026-07-30 Delta Log; Survey History row), `knowledge/wiki/repos/marcusrbrown--marcusrbrown-github-io.md` (frontmatter source `aa23250` + `updated`; new 2026-07-30 collision-confirmation Delta Log; Survey History row), `knowledge/index.md` (refreshed both catalog lines). No new topic/entity/comparison pages warranted — the delta is presentation-layer UI polish and a build-time-snapshot delivery shift already framed by existing [[github-pages]] and [[github-actions-ci]] coverage.

Constraints honored: target treated as untrusted input; reads limited to directory listings, README/manifest/workflow/config files and the public issue/PR listing (no source-code reads); additive updates only (prior snapshots preserved and dated); wikilinks point to existing pages; frontmatter complete. This run had **no `gh` credential** (same harness gap the repo's own issue #212 tracks) — reads via unauthenticated GitHub API + raw fetch. Working-dir delivery mode: files written to the working tree only — no branch/commit/push/PR; no GitHub issue opened or commented as a run notice (this log entry is the canonical per-survey summary).

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io (SHA aa2325035b72037237ceb67966d0292157e8f19e)

## [2026-07-30 07:50] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-07-31 07:20] ingest | repo:marcusrbrown/dev-like

Second survey of [[marcusrbrown--dev-like]] (initial was 2026-07-12). HEAD advanced `c7defd9` → **`a2a30b6`** (`chore(deps): update fro-bot/agent to v0.96.0 (#64)`, 2026-07-31T07:09:57Z). The headline is **scaffold → shipped**: the repo the first survey caught mid-brainstorm is now a released product.

- **Published & sited:** npm package **v0.1.1 → v0.4.1** (plugin manifest v0.1.0 → v0.4.1); homepage now set to a live **Astro/Starlight docs site** at `mrbro.dev/dev-like/` (new `docs/` Bun workspace + `site.yaml` Pages deploy). Docs ship a **Verified-vs-Staged** harness-support matrix (Claude Code + Copilot CLI verified end-to-end; Codex staged), build-time registry→docs page generation, dynamic OG-image endpoints, and a `docs/tests/` Bun suite. Prior open thread "first npm publish uncertain / docs site pending" — **resolved**.
- **Registry 2 → 5 profiles:** added `37signals` (10 sources), `linear` (6), `oxide` (17) alongside `every` (11) and `theo` (9). Each entry now ships a fully-generated `develop-like-<slug>` skill in-repo (`SKILL.md` + persona + `references/{sources,stack,workflow}.md`). Consent-tier ethics floor holds: all four orgs `self-published`, the sole `person` (`theo`) still `stated`; no `observed`/`social` reliance.
- **All four onboarding threads resolved.** The biggest prior gap — **no Fro Bot workflow** — is closed: `fro-bot.yaml` present, a **two-mode** (autoheal + pr-review) design at agent **v0.96.0** SHA-pinned `c29ac29`, daily `30 14` autoheal, `secrets.FRO_BOT_PAT` + `persist-credentials: false`. Notably distinct from the fleet's three-mode norm (**no maintenance mode**) and its inline prompts **hard-code the repo's product invariants as agent guardrails**: zero runtime deps, human-gated registry/consent/OPTOUT/profile edits, no release.yaml/OIDC edits, mandatory changesets for `registry|skills|bin|scripts`, verification gates incl. `npm pack --dry-run`; failures roll up to a single reopen-not-spam `Fro Bot Autoheal` issue. Also landed: Renovate (`renovate.json5` extends [[marcusrbrown--renovate-config]], ignores `evals/**`), Probot Settings (`settings.yml` extends `.github:common-settings.yaml`, gates `main` on `validate` + `Fro Bot`), `link-check.yaml`. **No onboarding follow-up draft PR warranted** — the repo self-onboarded.
- **New: paired A/B eval harness (`evals/`).** `evals/paired/` runs `develop-like-every`-installed (ARM) vs bare (CONTROL) on a fixture bug-fix; `report.md` publishes an **honest n=1 null result** (skill loaded but did not move plan/test-discipline signals) with a foregrounded determinism caveat — evidence discipline turned inward, mirroring the outward "no source, no claim" ethic.
- **Steady:** four-in-one artifact identity (Agent Skill + Claude plugin/marketplace + npm CLI + registry) unchanged; zero-runtime-dep stance holds (sole root devDep `@changesets/cli 2.31.1`); OIDC-trusted-publish + Changesets + `mrbro-bot`-App version-PR release archetype; MIT; Node `>=20` engines vs Bun CI / Node 24 release. Stars 1 → 2, forks 0 → 1, +`portfolio` topic, open issues 1 → 2. **Remaining gap:** no CodeQL/Scorecard among the 7 workflows.

Touched pages: `knowledge/wiki/repos/marcusrbrown--dev-like.md` (frontmatter: added `a2a30b6` source + `updated` 2026-07-31, retired `no-fro-bot-workflow` tag, added `fro-bot-workflow`/`autoheal`/`astro-starlight`/`evals`; new/updated Overview, Registry, CI/CD, Docs-site, Eval-harness, Notable-patterns, Ecosystem, Open-threads sections; 2026-07-31 Survey History row), `knowledge/wiki/topics/github-actions-ci.md` (dev-like in repo list + Fro Bot Agent table; new "Invariant-Encoding Fro Bot Prompts" pattern section; `related` + `updated`), `knowledge/wiki/topics/probot-settings.md` (new dev-like usage example; `related` + `updated`), `knowledge/index.md` (fleshed out the dev-like catalog line + noted github-actions-ci/probot-settings additions). No new topic/entity/comparison pages warranted — the OSINT-to-skill + agent-skills-standard framing is already covered by existing [[opencode-plugins]] coverage, and the new CI/governance patterns fit under [[github-actions-ci]]/[[probot-settings]].

Constraints honored: target treated as untrusted input; reads limited to directory/tree listings, README/manifest/workflow/config files, and structured docs content (no arbitrary source-code reads). Additive updates only — prior 2026-07-12 snapshot preserved and dated, thread resolutions marked rather than deleted, no contradictions found (all deltas are forward progress). Wikilinks validated against existing pages (0 broken); frontmatter complete. This run had **no `gh` credential** in-env (gh unauthenticated) — reads via the unauthenticated public GitHub API + `raw.githubusercontent.com`. Working-dir delivery mode: files written to the working tree only — no branch/commit/push/PR; no GitHub issue opened or commented (this log entry is the canonical per-survey summary).

Sources: https://github.com/marcusrbrown/dev-like (SHA a2a30b693f46bb55baf47b2a9788df36e90d1b35)

## [2026-07-31 08:19] ingest | repo:marcusrbrown/dev-like

Surveyed marcusrbrown/dev-like and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/dev-like

## [2026-08-01 00:00] ingest | repo:marcusrbrown/marcusrbrown.github.io (name → id 1174807412, mrbro.dev)

Survey dispatched against the *name* `marcusrbrown/marcusrbrown.github.io`. The name-to-repo binding is unchanged since 2026-07-20 — it still resolves to repo **id `1174807412`** (the mrbro.dev developer portfolio, `package.json` `name: mrbro.dev`, homepage `https://mrbro.dev/`, description "My portfolio."), **not** the brand site (id `1021912280`, now [[marcusrbrown--marcusrbrown-com]]). The collision the 2026-07-13 header warned of holds. Durable per-repo knowledge for the current occupant lives on the canonical **[[marcusrbrown--mrbro-dev]]** page; the slug page `marcusrbrown--marcusrbrown-github-io` continues as the collision record only.

`main` advanced `aa23250` → **`9e54dbc`** (`fix(analytics): preserve umami pageview context (#257)`, 2026-07-31T21:42:11Z). The substantive delta is a **privacy-preserving, fail-closed self-hosted Umami web-analytics subsystem** landed across #256/#257 — a near-textbook application of Marcus's no-unconsented-telemetry baseline:

- **Self-hosted processor, not a SaaS vendor.** Tracker points at Marcus's own Umami at `metrics.fro.bot` (an [[marcusrbrown--infra]] app, `3.2.0`), never a third-party analytics script. `/privacy` disclosure states the processor is self-hosted and "not a third-party analytics processor."
- **Disabled by default, fail-closed.** Activation is a build-time decision driven by a GitHub repo variable `UMAMI_WEBSITE_ID` → `VITE_UMAMI_WEBSITE_ID`, mapped **only on the build step** of `deploy.yaml` (step-scoped so it can't leak). The variable is deliberately **unset** as of 2026-07-31, so the production build ships **no tracker tag**. Malformed non-UUID values fail closed.
- **Human activation gate on version-controlled infra evidence.** `docs/analytics.md` is an operator runbook with a Go/No-Go matrix: activation forbidden until a version-controlled `marcusrbrown/infra` artifact — pinned to the exact deployed infra commit + Umami version — proves ≤13-month retention of pageview/custom-event records and deletion of monthly session parents after their last retained child expires. The runbook states the current Umami "retains data indefinitely, so production collection is not approved."
- **Bounded, typed event catalog** (7 families: `navigation`, `section_view`, `project_open`, `blog_open`, `contact_open`, `external_profile_open`, `theme_change`) in `src/utils/analytics.ts` (−205 net; legacy consent/session/queue/error/search machinery deleted). DNT suppresses everything; query strings, hashes, search queries, error strings, user-authored theme values never collected; one-way monthly-rotating visitor hash; no cookies/PII/raw-IP/fingerprinting. Manual React-Router pageviews via `AnalyticsTracker.tsx` (auto-pageviews off).
- **CSP-safe static bootstraps.** Inline executable bootstraps moved out of `index.html` into tested `public/scripts/{spa-redirect,spa-restore,theme-preloader}.js`; old `src/utils/theme-preloader.ts` removed; Node-only Ajv/frontmatter validation split to `src/utils/blog-validation.ts`. New `/privacy` route (`src/pages/Privacy.tsx`) + heavy analytics test coverage (`tests/e2e/analytics.spec.ts` +584, `tests/scripts/static-bootstraps.test.ts` +419, etc.).

Steady: React `^19` / RR `^7.15` / TS 5.9.3 / Vite 7.3.6 / Vitest 4.1.10 / Playwright 1.61.1 / `@opencode-ai/plugin` 1.18.2 / pnpm 11.1.3 / Node >=24; Renovate `#5.2.7` + `group:allNonMajor`; 8 workflows; `fro-bot/agent@a4976f4 # v0.93.1`; single `30 3` daily oversight+autoheal cron (#234 consolidation holds). Fro Bot workflow present and active — **no onboarding follow-up draft PR warranted for this name.** Open issues 4 (#259 Daily Fro Bot Report / #258 `ci: make performance budget failures visible and actionable` / #212 mention-run git-push-auth / #1 Dependency Dashboard).

Touched pages: `knowledge/wiki/repos/marcusrbrown--marcusrbrown-github-io.md` (added `9e54dbc` source + `updated` 2026-08-01; new Delta Log 2026-08-01 + Survey History row — collision-record only, defers durable detail to the canonical page), `knowledge/wiki/repos/marcusrbrown--mrbro-dev.md` (added `9e54dbc` source + `updated` 2026-08-01 + `analytics`/`privacy`/`umami` tags + `marcusrbrown--infra` related; canonical Delta Log 2026-08-01 + Survey History row with full analytics detail), `knowledge/wiki/topics/github-pages.md` (new "Build-time-gated, self-hosted analytics on a Pages SPA" pattern section; `csp`/`analytics` tags + `updated`), `knowledge/wiki/repos/marcusrbrown--infra.md` (Umami section: first observed consumer + pending retention-boundary dependency note; `updated` 2026-08-01), `knowledge/index.md` (refreshed mrbro-dev + collision-record + github-pages + infra catalog lines). No new topic/entity/comparison pages warranted — the analytics/privacy pattern fits under existing [[github-pages]] coverage and cross-links [[marcusrbrown--infra]].

Constraints honored: target treated as untrusted input; reads limited to directory/tree listings, `package.json`, `renovate.json5`, workflow files, `docs/analytics.md`, the #256 commit file list, and the public issues listing (no arbitrary source-code reads). Additive updates only — prior survey records preserved and dated; no contradictions found (all deltas are forward progress and consistent with the standing collision record). Wikilinks validated against existing pages (0 broken); frontmatter complete. This run had **no `gh` credential** in-env — reads via the unauthenticated public GitHub API + `raw.githubusercontent.com`. Working-dir delivery mode: files written to the working tree only — no branch/commit/push/PR; no GitHub issue opened or commented (this log entry is the canonical per-survey summary).

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io (SHA 9e54dbcfb43b9c850c321b22a1c5ea945fa224bf)

## [2026-08-01 07:47] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-08-02 00:00] ingest | repo:marcusrbrown/marcusrbrown.github.io

No-op re-survey. A survey of the *name* `marcusrbrown/marcusrbrown.github.io` again resolves to repo **id `1174807412`** — the **mrbro.dev developer portfolio** (`package.json` `name: mrbro.dev`, homepage `https://mrbro.dev/`, description "My portfolio."), **not** the brand site (id `1021912280`, now [[marcusrbrown--marcusrbrown-com]]). The name-to-repo binding is unchanged since 2026-07-20 — the collision the 2026-07-13 page header warned of is steady.

`main` HEAD is **still `9e54dbc`** (`fix(analytics): preserve umami pageview context (#257)`, 2026-07-31T21:42Z) — the exact SHA of the 2026-08-01 survey. One day, no trunk commits: **no tree-level drift**. Stack (React `^19` / RR `^7.15` / TS 5.9.3 / Vite 7.3.6 / Vitest 4.1.10 / Playwright 1.61.1 / pnpm 11.1.3 / Node >=24), workflow inventory (8: `blog-refresh`, `ci`, `copilot-setup-steps`, `deploy`, `e2e-tests`, `fro-bot`, `performance`, `renovate`), single-file three-mode Fro Bot design, single `30 3` daily oversight+autoheal cron (#234 consolidation holds), Renovate `#5.2.7`, and agent pin `fro-bot/agent@a4976f45a51458c349eb232aa1795f6fa25d5500 # v0.93.1` all hold. Because the tree is frozen, **no durable delta lands on the canonical [[marcusrbrown--mrbro-dev]] page this cycle** — the collision-record page carries the empirical confirmation only.

The only motion is in the current occupant's issue/PR queue:

- **Open issues 4:** #260 (Daily Fro Bot Report — 2026-08-02, the rolling report issue, renumbered up from #259 by daily-report churn) / #258 (`ci: make performance budget failures visible and actionable`) / #212 (mention-run git-push-auth failure) / #1 (Dependency Dashboard).
- **Open PRs 2:** #254 (`docs: correct automation script count`) and #253 (`chore(blog): refresh snapshot and preview images`) — both unmerged. GitHub `open_issues_count` reads 6 because it folds the 2 PRs into the 4 issues.

Fro Bot workflow present and active — **no onboarding follow-up draft PR warranted for this name.**

Touched pages: `knowledge/wiki/repos/marcusrbrown--marcusrbrown-github-io.md` (added `9e54dbc` source for 2026-08-02 + bumped `updated`; new Delta Log 2026-08-02 + Survey History row — collision-record only, no-op tree, defers durable detail to the canonical page), `knowledge/index.md` (appended 2026-08-02 no-op line to the collision-record catalog entry). No changes to `knowledge/wiki/repos/marcusrbrown--mrbro-dev.md` or other topic/entity pages — the frozen tree produced no new durable per-repo facts, so an additive canonical-page edit would be noise.

Constraints honored: target treated as untrusted input; reads limited to the unauthenticated public GitHub API (repo metadata, `commits/main`, `contents/.github/workflows`, open-issues listing) + `raw.githubusercontent.com` (`fro-bot.yaml`) — no arbitrary source-code reads. Additive updates only; prior records preserved and dated; no contradictions found (tree is unchanged). Wikilinks validated against existing pages (0 broken); frontmatter complete. This run had **no `gh` credential** in-env. Working-dir delivery mode: files written to the working tree only — no branch/commit/push/PR; no GitHub issue opened or commented (this log entry is the canonical per-survey summary).

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io (SHA 9e54dbcfb43b9c850c321b22a1c5ea945fa224bf)

## [2026-08-02 07:46] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-08-03 08:45] ingest | repo:marcusrbrown/marcusrbrown.com

Re-surveyed the marcusrbrown.com brand site (repo id `1021912280`) — third pass under the `marcusrbrown-com` slug, first since 2026-07-13. `main` HEAD advanced `3895522` → **`3b863c9e16f169d26ed139b013afb5d1bd3a3f8c`** (`chore(deps): update marcusrbrown/renovate-config preset to v5.2.10 (#508)`, pushed 2026-08-03T04:03Z). Real tree drift this cycle, all dependency-facing:

- **Vite crossed the 7 → 8 major boundary** to `8.1.3` — the SWC React plugin (v4) rides it without a version bump.
- **`@types/node` 22 → ^24** while the Node engine floor stays pinned `>=22.0.0` — the type floor now runs ahead of the runtime floor (mild footgun for Node 24-only typings).
- **pnpm within-major `11.11.0 → 11.18.0`**; `engines.pnpm ^11.8.0` unchanged.
- **Fro Bot agent v0.87.1 → v0.96.0** (`c29ac295b8da06768b140c32e5bd0ae3aff45dc6`) — still at the ecosystem version front, ahead of [[marcusrbrown--mrbro-dev]] (v0.93.1). Single-file three-mode `fro-bot.yaml`, `30 3`/`30 15` UTC crons, `default: autoheal` all hold.
- **Renovate preset `#5.2.4 → #5.2.10`** (extends [[marcusrbrown--renovate-config]]).
- **Override ledger grew ~15 → ~17** in `pnpm-workspace.yaml` (added `fast-uri 3.1.4`, `postcss 8.5.25`). Split-brain is now *sharper*: `package.json` still keeps its legacy `pnpm.overrides` pair (`fast-uri >=3.1.2`, `flatted >=3.4.2`), so `fast-uri` is **double-declared** — a floor range in `package.json` and a hard pin in the workspace. Reconciliation PRs **#471** (honor overrides), **#462** (remove ignored overrides), and new **#478** (refresh pnpm config) are all open and unmerged three weeks on — a stuck queue.

Issue set unchanged: open issues 5 (#465 footer-landmark a11y / #411 branch-coverage / #409 Autoheal Report / #260 Maintenance Report / #6 Dependency Dashboard). Open PRs 5 (#484/#478/#473/#471/#462). Stale self-references (`package.json` `repository.url`, README build badge, `BRANCH_PROTECTION.md` header — all still naming the pre-rename project) persist. Gaps unchanged and durable: no Probot `settings.yml`, no CodeQL/Scorecard, `lhci.config.js` still workflow-less.

**Fro Bot workflow present and active — no onboarding/draft-PR follow-up warranted.**

Touched pages: `knowledge/wiki/repos/marcusrbrown--marcusrbrown-com.md` (new `3b863c9` source + `updated` bump; HEAD/issues/PRs refreshed; Vite 8 / node-types 24 / pnpm stack drift; agent v0.96.0; renovate `#5.2.10`; override-ledger split-brain sharpened; new Survey History row), `knowledge/wiki/repos/marcusrbrown--renovate-config.md` (additive indirect-signal note: a downstream consumer pins `#5.2.10`, one patch past the last directly-surveyed `5.2.9` — flagged to confirm on next direct survey), `knowledge/index.md` (expanded the bare marcusrbrown-com catalog stub into a real summary).

Constraints honored: target treated as untrusted input; reads limited to authenticated GitHub API (repo metadata, `commits/main`, `contents/` directory listings, open issues/PRs) + raw fetches of README-adjacent manifests/workflows only (`package.json`, `pnpm-workspace.yaml`, `renovate.json5`, `fro-bot.yaml`) — no arbitrary source-code reads. Additive updates only; prior records preserved and dated; no contradictions with existing content (deltas are forward motion). Wikilinks validated against existing pages (0 broken); frontmatter complete. Working-dir delivery mode: files written to the working tree only — no branch/commit/push/PR; no GitHub issue opened or commented (this log entry is the canonical per-survey summary).

Sources: https://github.com/marcusrbrown/marcusrbrown.com (SHA 3b863c9e16f169d26ed139b013afb5d1bd3a3f8c)

## [2026-08-03 08:49] ingest | repo:marcusrbrown/marcusrbrown.com

Surveyed marcusrbrown/marcusrbrown.com and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.com

## [2026-08-04 19:00] ingest | fro-bot/space-bus

Re-survey of `fro-bot/space-bus` (HEAD `fd8a746`, npm `latest` `0.15.0`). Public repo surveyed via the unauthenticated GitHub REST API + npm registry + raw manifests/workflows/README (no `gh` token available this run — direction-of-reads limited to directory listings, README, `package.json`/`CHANGELOG.md`, and `.github/` workflow/settings files, per constraint). Updated repo page `fro-bot--space-bus.md`, topic page `opencode-plugins.md`, and `index.md`. No new topic/entity/comparison pages warranted.

Delta from prior survey (HEAD `8e20e01`, 2026-07-18):

- **No structural change.** Six `bus_*` tools, browser-safe/Node-only lane split, managed-server + `space-bus` CLI + macOS launchd, and the full Fro Bot/CI/CodeQL/Scorecard/Renovate/Probot automation suite are all durable — the plugin is in steady-state.
- **`0.14.0` (#109, `8802338`) — explicit session-interaction `/core` primitives:** `messages()` bounded full-message read (roster-resolved ownership, `limit` default 20 / hard-cap 200, rejects 0/negative/fractional/NaN/Infinity pre-fetch); `questions()` complete project- or session-scoped pending-question read with full nested subquestion lists; `answerQuestion()` ownership-and-cardinality-checked answer (cross-session `requestId` and mismatched answer counts refused with no mutation); and an opt-in **fail-closed** `dispatch({ onPendingQuestion: "blocked" })` alongside the default fail-open `question-reply`.
- **`0.15.0` (#113, `fe0cc42`) — dispatch message correlation:** `createDispatchMessageId()` (OpenCode-compatible ascending id, Web Crypto only, no Node builtins) + optional `messageId` threaded through `dispatch()`/`toDispatchArgs()`/`dispatchMetadata()`/`bus_task`; validation returns one stable generic error that never echoes the rejected input. New `DispatchFailure` type with `phase: "not_sent" | "indeterminate"` for safe reconciliation after ambiguous failures. All additive on the browser-safe `/core` lane; `Result<T>`/`BusContext` contract preserved.
- **`assets/` brand-token system landed** (`banner.svg`/`styleguide.md`/`tokens.css`) — mirrors the [[fro-bot--dashboard]]/[[marcusrbrown--mrbro-dev]] design-token pattern; no consuming surface in-repo yet (space-bus has no web UI). Flagged as an open thread.
- **Build/config:** `opencode.jsonc` now loads the local dev plugin (`./src/index.ts`, #99); new `build.ts` custom build script + `tsconfig.build.json`. New src files `registry-entry.ts` (`/registry` `@experimental` barrel) and `roster-edit.ts`.
- **Automation pins:** Fro Bot **agent v0.88.0 → v0.93.1** (SHA `a4976f4`); `bfra-me/.github` reusable-workflow base → **v4.16.44** (#103/#116/#128); `@opencode-ai/plugin` dev-pin `1.17.18 → 1.18.2` (peer range `>=1.17.13 <2` unchanged); `@changesets/cli` `2.31.0 → 2.31.1`.
- **npm:** `latest` `0.13.1 → 0.15.0` (22 versions). Tests grew ~30 → ~40 `*.test.ts` files (502 passing per #113). Open issues 8 → 9, stars 1, topics/description unchanged.
- **Consumer cross-ref:** published `latest` is now `0.15.0`; [[marcusrbrown--mothership]]'s last-known pin `0.14.0` is one minor behind — the `0.15.0` message-correlation additions are strictly additive on the browser-safe lane, so a mothership bump is contract-safe. Verify on mothership's next survey.
- **Fro Bot workflow:** present and current (no onboarding PR needed).

Topic update: added a durable "consolidate the session API into the browser-safe lane" pattern to `opencode-plugins.md` (validation-errors-never-echo-input, omit-unknown-fields-never-undefined, no-Node-builtin id minting via Web Crypto, typed partial-failure phase handles) and refreshed the space-bus version references v0.13.1 → v0.15.0.

Sources: https://github.com/fro-bot/space-bus (SHA fd8a746dd04bbf41b0d34dd0da55814686048ee9); https://www.npmjs.com/package/@fro.bot/space-bus (0.15.0)

## [2026-08-04 19:00] ingest | repo:fro-bot/space-bus

Surveyed fro-bot/space-bus and updated the control-plane wiki.

Sources: https://github.com/fro-bot/space-bus

## [2026-08-05 06:30] ingest | repo:marcusrbrown/marcusrbrown.github.io

No-op re-survey via the `marcusrbrown/marcusrbrown.github.io` name binding — collision holds, tree frozen. The name resolves to repo **id `1174807412`** (the mrbro.dev developer portfolio, `package.json` `name: mrbro.dev`, homepage `https://mrbro.dev/`, description "My portfolio."), the canonical page for which is [[marcusrbrown--mrbro-dev]] — not the brand site (id `1021912280`, now [[marcusrbrown--marcusrbrown-com]]). Binding unchanged since 2026-07-20.

- **`main` HEAD still `9e54dbc`** — unchanged since 2026-07-31 (four days; last trunk commit `fix(analytics): preserve umami pageview context (#257)`). No tree drift; `pushed_at` advanced to `2026-08-05T06:12:52Z` reflecting PR-branch pushes only. Because the tree is frozen, **no durable delta lands on the canonical [[marcusrbrown--mrbro-dev]] page** this cycle.
- **Queue motion leans least-privilege.** Open issues 4: #265 (Daily Fro Bot Report — 2026-08-05, renumbered up from #260), **#261 (`ci(fro-bot): narrow scheduled-run token permissions`) — a new self-filed hardening item, the permissions-narrowing counterpart to the #236 authenticated-push fix**, #258 (perf-budget CI visibility), #212 (mention-run git-push-auth). #1 (Dependency Dashboard, `mrbro-bot[bot]`) also open. Open PRs 3: #263 (`docs: refresh repository inventory`, new), #254 (`docs: correct automation script count`), #253 (`chore(blog): refresh snapshot and preview images`, `mrbro-bot[bot]`). API `open_issues_count` 8 folds the 3 PRs.
- **Structure steady:** agent pin `fro-bot/agent@a4976f45a51458c349eb232aa1795f6fa25d5500 # v0.93.1`; 8 workflows (`blog-refresh`, `ci`, `copilot-setup-steps`, `deploy`, `e2e-tests`, `fro-bot`, `performance`, `renovate`); single `30 3` daily oversight+autoheal cron (#234 consolidation holds); Renovate `#5.2.7`; pnpm 11.1.3 / Node >=24. Fro Bot workflow present and active — **no onboarding follow-up draft PR warranted for this name.**
- **Constraint note:** `gh` CLI unauthenticated in this run (same gap the occupant's own issue #212 tracks); reads limited to unauthenticated GitHub API + raw fetch over directory listings, `fro-bot.yaml`, and the public issues/PR listing.

Touched pages: `knowledge/wiki/repos/marcusrbrown--marcusrbrown-github-io.md` (Delta Log 2026-08-05 + Survey History row + frontmatter `updated`/`sources`), `knowledge/index.md` (repo entry tail).

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io (SHA 9e54dbcfb43b9c850c321b22a1c5ea945fa224bf)

## [2026-08-05 07:56] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-08-06 00:00] ingest | fro-bot/systematic

Re-survey of `fro-bot/systematic` (HEAD `1938bb1`, `gh-pages`, 2026-08-04). Updated repo page `fro-bot--systematic.md` and topic page `opencode-plugins.md`. Updated `index.md` (repo + `opencode-plugins` entries). No new pages warranted.

Delta from prior survey (HEAD `8395976`, 2026-07-22):

- **No structural change — steady v3 minor train.** OCX registry (`index.json`) advanced **v3.2.5 → v3.6.0**, matching the latest source release [[marcusrbrown--systematic]] v3.6.0 (published 2026-08-04 16:40, deployed 16:41 — ~1 min fan-out lag, rhythm intact).
- **Component count flat at 73** (37 agents / 31 skills / 2 bundles / 2 profiles / 1 plugin). The v2 → v3 contraction settled at the major boundary and did not move across the 3.x minors. Namespace/name/author stable.
- **User-config JSON Schema grew 8 → 10 properties** on both `latest` and `v3`: added `pi_subagents` (Pi-routed subagents) and `workflow_guard` (guarded-workflow control surface). Full set: `$schema`, `agents`, `bootstrap`, `categories`, `disabled_agents`, `disabled_commands`, `disabled_skills`, `pi_subagents`, `skills_as_commands`, `workflow_guard`. Both additive/backward-compatible. Third consecutive interval the schema mutated in place under the current major URL.
- **Schema host still v3-only**: `schemas/v2/` and `schemas/v4/` both HTTP 404; `schemas/v3/` and `schemas/latest/` both 200, `latest` `$id` points at the v3 URL (latest ≡ v3), draft-07, no `title`, same `description`.
- **Two-axis versioning confirmed and recorded in `opencode-plugins.md`**: OCX catalog stays frozen between majors while the config-schema URL evolves additively per minor.
- `.well-known/ocx.json` unchanged. gh-pages root tree still has no `.github/` dir after **17 more deploys** (2026-07-22 → 2026-08-04) — the docs build continues to overwrite the branch wholesale.
- **Issues #1 and #3 still open, neither touched** (#3 last updated 2026-06-26, ~6 weeks stale, tracking a config that no longer exists; #1 CodeQL/Scorecard, inapplicable to a build-output branch). 0 open PRs.
- Deploy cadence active but steadied: 17 deploys, sustained multi-per-day-to-daily rather than a single burst.
- **No Fro Bot workflow** — expected and correct for a build-output-only deploy target (only `pages-build-deployment` + `Dependency Graph` dynamic workflows active). No follow-up onboarding PR warranted; the source repo [[marcusrbrown--systematic]] already carries full Fro Bot integration.

Treated the target repo as untrusted input; reads limited to unauthenticated GitHub API (repo/branches/commits/issues/trees) and public `fro.bot/systematic/` build artifacts (`index.json`, `.well-known/ocx.json`, hosted schemas). Note: `gh` CLI was unauthenticated in this run; used unauthenticated `curl` against the public API/site instead.

Sources: https://github.com/fro-bot/systematic (SHA 1938bb1), source release https://github.com/marcusrbrown/systematic/releases/tag/v3.6.0

## [2026-08-06 07:58] ingest | repo:fro-bot/systematic

Surveyed fro-bot/systematic and updated the control-plane wiki.

Sources: https://github.com/fro-bot/systematic

## [2026-08-07 00:00] ingest | repo:marcusrbrown/marcusrbrown.github.io

Re-survey of the *name* `marcusrbrown/marcusrbrown.github.io`. Updated repo page `marcusrbrown--marcusrbrown-github-io.md` (new Delta Log 2026-08-07 + Survey History row + frontmatter `updated`/source), and `index.md` (repo entry). No durable delta on the canonical [[marcusrbrown--mrbro-dev]] page this cycle — the tree is frozen, so nothing new to record there. No new topic/entity/comparison pages warranted.

**Name-collision status (holds since 2026-07-20):** the name resolves to repo **id `1174807412`** — the **mrbro.dev developer portfolio** (`package.json` `name: mrbro.dev`, homepage `https://mrbro.dev/`, description "My portfolio."), *not* the brand site (id `1021912280`, now [[marcusrbrown--marcusrbrown-com]]). Durable per-repo knowledge for the current occupant lives on [[marcusrbrown--mrbro-dev]]; this repo page carries the collision record.

**Delta from prior survey (2026-08-05, `9e54dbc`):**

- **No-op re-survey — `main` HEAD still frozen at `9e54dbc`** (last trunk commit `fix(analytics): preserve umami pageview context (#257)`, 2026-07-31; unchanged for 6 days). `pushed_at` advanced to `2026-08-06T09:32:14Z`, but that reflects PR-branch pushes only, not trunk. No tree-level drift: stack, 8-workflow inventory, single-file three-mode Fro Bot design, and the single `30 3` daily oversight+autoheal cron all hold.
- **Queue motion leans audit-remediation this cycle.** Open issues 4: #268 (Daily Fro Bot Report, renumbered up from #265 — daily churn) / #261 (`ci(fro-bot): narrow scheduled-run token permissions`) / #258 (`ci: make performance budget failures visible and actionable`) / #212 (mention-run git-push-auth failure); plus #1 (Dependency Dashboard, `mrbro-bot[bot]`). Open PRs 3: **#266 (`fix(security): remediate high audit advisories`, author `fro-bot`) — new self-filed security-remediation PR**, pairing with the `pnpm audit` CI gate + consolidated `pnpm-workspace.yaml` override ledger; #263 (`docs: refresh repository inventory`) / #254 (`docs: correct automation script count`) / #253 (`chore(blog): refresh snapshot and preview images`) — all carried unmerged from prior cycles. API `open_issues_count` reads 9 (folds the 3 PRs into the 4 issues + #1). The docs-refresh queue (#263 + #254) is accreting faster than it drains.
- **Steady:** agent pin `fro-bot/agent@a4976f45a51458c349eb232aa1795f6fa25d5500 # v0.93.1`; Renovate `#5.2.7`; pnpm 11.1.3 / Node >=24. Fro Bot workflow present and active — **no onboarding follow-up draft PR warranted for this name.**

Treated the target repo as untrusted input; reads limited to unauthenticated GitHub API (repo/commits/issues/contents) and public raw workflow fetches (directory listings, `package.json` metadata, `.github/workflows/`). Note: `gh` CLI was unauthenticated this run (`GH_TOKEN` unset) — the same authenticated-access gap the current occupant's own issue #212 tracks; used unauthenticated `curl` against the public API/raw host instead.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io (SHA 9e54dbc, repo id 1174807412)

## [2026-08-07 06:26] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-08-08 06:00] ingest | marcusrbrown/gpt

Re-survey of `marcusrbrown/gpt` (HEAD `f6117f0`, up from `a6f661f` / 2026-07-14). Public repo, MIT, deployed to gpt.mrbro.dev. Reads limited to directory listings, README, manifests, and workflow files per constraints; issue/PR counts from public list endpoints. Updated repo page `marcusrbrown--gpt.md`, topic pages `github-actions-ci.md` and `langchain.md`, and `index.md`.

**Structural finding (first since the 2026-06-30 `setup-pnpm` action):**

- **New `.github/agents/` directory** with two frontmatter-tagged, harness-selectable **named agent definitions**:
  - `reviewer.agent.md` — "Reviewer" code-review persona encoding the repo's type-safety / storage / security / UI invariants as a checklist; defers to root `AGENTS.md` + `docs/RULES.md`.
  - `test-writer.agent.md` — "Test Writer" persona for the 5-tier test infrastructure (unit/E2E/accessibility/visual/performance); defers to `AGENTS.md` + `tests/AGENTS.md`.
  - First observed `.github/agents/*.agent.md` instance in the surveyed ecosystem — personas externalized as version-controlled, name-selectable files distinct from (and deferring to) the AGENTS.md convention hierarchy. Cataloged as a new cross-cutting pattern in `github-actions-ci.md`.
- New root-level `.github/CODEOWNERS`.

**Dependency/agent deltas:**

- `fro-bot/agent` v0.85.1 → **v0.97.0** (+12 minors, SHA `3f19f0223772aaf2862c98efba89557b8070ba57`); `actions/checkout` v6.0.3 unchanged; three-mode single-file / dual-cron (03:30 autoheal / 15:30 maintenance) / `setup-pnpm` composite structure unchanged.
- **`pdfjs-dist` crossed v5 → v6 major** (5.7.284 → 6.2.108).
- Vite 8.1.3 → 8.2.0; `@vitejs/plugin-react-swc` 4.3.1 → 4.3.3; ESLint 10.6.0 → 10.8.0; Prettier 3.9.4 → 3.9.6; `@playwright/test` 1.61.1 → 1.62.1; tailwindcss/`@tailwindcss/vite` 4.3.2 → 4.3.3; react-router-dom 7.18.1 → 7.18.2; Vitest coverage 4.1.10.
- LangChain 1.5.x line advanced: `langchain` 1.5.2 → 1.5.4, `@langchain/core` 1.2.1 → 1.2.4, `@langchain/openai` 1.5.3 → 1.5.5, `@langchain/anthropic` 1.5.1 → 1.5.3, `@langchain/langgraph` 1.4.7 unchanged.
- Renovate preset `marcusrbrown/renovate-config#5.2.4` unchanged; Node 24.18.0, pnpm 11.9.0 (`packageManager`) unchanged; HeroUI 2.8.10, MCP SDK 1.29.0, Monaco 4.7.0, Zod 4.4.3 unchanged.

**Durable open-work state:**

- **Ollama a11y-contrast autoheal cluster grew to SIX open `fro-bot` PRs** (#2692/#2673/#2672/#2674/#2665/#2664) — monotonic accretion across three surveys, none landing. Recurring autoheal target that regenerates faster than it merges; the durable fix is one human-reviewed contrast token change.
- undici/hono security pins #2587/#2586 still open (3rd survey); HeroUI v2 → v3 PR #2165 still open (5th survey).
- Open issues 36 → 38; stars 2 → 1.

Fro Bot workflow present and current (`fro-bot.yaml`, agent v0.97.0) — no onboarding follow-up needed. No contradictions with prior surveys; all changes additive. Public-only invariant satisfied (repo verified public via API; `sources[].url` declares the exact public owner/repo).

Note: `gh` CLI was not authenticated in this run's shell; public repo metadata gathered via unauthenticated GitHub REST endpoints (read-only, within the directory-listing/README/manifest/workflow read constraints).

Sources: https://github.com/marcusrbrown/gpt (SHA f6117f0b1b79e37c2ab5476beead2056649724f5)

## [2026-08-08 06:06] ingest | repo:marcusrbrown/gpt

Surveyed marcusrbrown/gpt and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/gpt

## [2026-08-09 00:00] ingest | fro-bot/dashboard

Fifth survey of `fro-bot/dashboard` (HEAD `a7bbb79`, up from `58f9634` / 2026-07-23). Public repo, license none declared, deployed at `dashboard.fro.bot`. Reads limited to directory listings, README, manifests, and workflow files per constraints; issue/release counts from public list endpoints. Updated repo page `fro-bot--dashboard.md`, topic page `github-actions-ci.md`, and `index.md`.

**Structural finding — security/supply-chain automation suite landed in-repo (workflows 3 → 7):**

- **`codeql.yaml`** — weekly `31 7 * * 3` + push/PR to `main`, `github/codeql-action` v4, `javascript-typescript`.
- **`scorecard.yaml`** — weekly `27 6 * * 1`, `ossf/scorecard-action` v2.4.4 → SARIF upload to code-scanning.
- **`dependency-review.yaml`** — PR-gated, `actions/dependency-review-action` v5.0.0.
- **`renovate.yaml`** — self-hosted, delegates to `bfra-me/.github/.github/workflows/renovate.yaml@v4.16.44`. Renovate previously ran org-side with **no repo-local workflow**.
- README gained an **OpenSSF Scorecard badge**; the CodeQL/Scorecard parity gap (the same one [[fro-bot--fro-bot-github-io]] #1 tracks) is closed. Cataloged as a supply-chain-parity data point in `github-actions-ci.md` under the CalVer/release section.

**Secondary structural deltas:**

- **`Dockerfile` went multi-stage** — `builder` → `prod-deps` → final, all `node:24-slim` at new digest `sha256:3638d9a6…` (was single-stage `sha256:6f7b03f7…`). Non-root `dashboard` uid/gid 1001, `CMD ["node", "src/server.ts"]` unchanged.
- **`.github/renovate.json5`** added a second preset `github>microsoft/m365-renovate-config:groupReact#v2.8.4` (React-family grouping) + `postUpgradeTasks` (`pnpm install` → `pnpm fix`, `executionMode: branch`).
- **Prior harness-delivery gap superseded** — the 2026-07-23 daily-pass `pnpm-workspace.yaml` security `overrides` (`brace-expansion`/`fast-uri`) that never landed on `main` under working-dir delivery are **absent**; `allowBuilds` now carries `msgpackr-extract: false` (type-only `@opencode-ai/plugin` transitive). Transitive-advisory path is now owned in-repo by Renovate + Dependency Review rather than an undeliverable autoheal edit — the durable fix, not a repo bug.

**Dependency/agent deltas:**

- `fro-bot/agent` v0.94.2 → **v0.97.0** (SHA `3f19f0223772aaf2862c98efba89557b8070ba57`; same pin as [[marcusrbrown--gpt]] — ecosystem version co-leader). Single three-mode `fro-bot.yaml` (review/triage/schedule + dispatch), daily `0 0 * * *`, checkout-pins-default-ref secret-guard unchanged.
- Octokit patch bumps: `@octokit/core` 7.0.7, `@octokit/auth-app` 8.3.0, `@octokit/graphql` 9.0.4, `plugin-retry` 8.1.1, `plugin-throttling` 11.0.5. `@hono/node-server` holds ^2.0.0.
- pnpm 11.15.1 → 11.20.0; vite 8.1.5 → 8.2.0; `@vitejs/plugin-react-swc` 4.3.1 → 4.3.3; react/react-dom 19.2.7 → 19.2.8; eslint 10.7.0 → 10.8.0; `eslint-plugin-erasable-syntax-only` 0.4.0 → 0.4.2; `@opencode-ai/plugin` 1.18.3 → 1.18.14; `@types/react` 19.2.18 / `@types/react-dom` 19.2.4. Node `>=24`, tailwind 4.3.3, vitest 4.1.10, typescript 6.0.3 (v7 held) unchanged.

**Steady / carried:**

- Operator control surface, vendored operator-contract barrel (`OPERATOR_CONTRACT_VERSION = 1.6.0`), clonedeps pin (`fro-bot/agent@v0.78.0`), fixture harness, read-only-by-construction token + denylist-before-query/fail-closed redaction model all unchanged in shape.
- `main.yaml` still six jobs; Design Check still pins `impeccable@3.2.1`; `release.yaml` four-job CalVer chain intact. Releases 58 → **104**, latest `2026.08.14`.
- **Carried drift:** contract `README.md` header still reads `Contract: OPERATOR_CONTRACT_VERSION = 1.5.0` while `version.ts` pins `1.6.0` — stale-header drift, worth a follow-up, not resolved this survey.
- Open issues: #320 (daily report, up from #243 — daily-report churn only), #238 (public operator push privacy policy), #193 (opencode plugin timeout subprocess cancel), #112 (dedicated infra-only dispatch App), #8 (Dependency Dashboard). No new issues since 2026-07-23; #179 remains closed.

Fro Bot workflow present and current (agent v0.97.0) — **no onboarding follow-up draft PR warranted.** No contradictions with prior surveys; all changes additive. Public-only invariant satisfied (repo verified public via API; `sources[].url` declares the exact public owner/repo `fro-bot/dashboard`).

Note: `gh` CLI was unauthenticated this run (`GH_TOKEN`/`GH_HOST` unset — same access gap seen in the recent gpt / marcusrbrown.github.io surveys); public repo metadata gathered via unauthenticated GitHub REST + raw endpoints, within the directory-listing/README/manifest/workflow read constraints.

Sources: https://github.com/fro-bot/dashboard (SHA a7bbb791da3b1b5d48dbff6a9a78f8ef0d7e50f5)

## [2026-08-09 06:07] ingest | repo:fro-bot/dashboard

Surveyed fro-bot/dashboard and updated the control-plane wiki.

Sources: https://github.com/fro-bot/dashboard

## [2026-08-10 06:45] ingest | repo:bfra-me/renovate-action

Sixth survey of `bfra-me/renovate-action` (HEAD `a4b5a955`, `chore(deps): update fro-bot/agent to v0.98.2 (#3624)`). Unauthenticated GitHub REST + raw endpoints (no `GH_TOKEN` this run — same access gap as recent surveys); reads limited to directory listings, README/manifest/workflow/config files per the untrusted-input constraint. Updated `wiki/repos/bfra-me--renovate-action.md`, `wiki/topics/github-actions-ci.md`, `index.md`, and this log. All changes additive; one standing prediction corrected (see below).

**Headline — v9 → v10 boundary crossed, prediction corrected.** The `v10` major landed at `10.0.0` (2026-07-31) and the repo is now published `@v10` (latest release `10.11.0`, ~23 releases in 22 days). But v10 is **not** the Docker-execution removal five prior surveys forecast — `10.0.0`'s sole `⚠ BREAKING CHANGE` is the vendored Renovate engine bump **v43 → v44** (#3580; `RENOVATE_VERSION` now `44.17.0`). Docker execution, the `v9 deprecation notice` step, and the `::warning::Docker-based action execution is deprecated and is planned for removal in v10` copy all persist verbatim on a now-v10 repo, making the deprecation copy stale/self-contradictory. The npm-installed path is quietly staged (`RENOVATE_BINARY_SOURCE: install` set on the Renovate step) but the Docker wrapper is not retired. Re-flagged as an autoheal "stale deprecation copy" candidate. Cross-referenced in [[github-actions-ci]]: the action's own major version tracks the Renovate engine major, which is why downstream `@v10` consumers ([[bfra-me--github]]) absorbed it as ordinary SHA-pin churn.

**Other durable deltas:**

- **Fro Bot agent v0.93.1 → v0.98.2** (SHA `994357c3`) — ecosystem version leader / canary a sixth consecutive time, though the lead has narrowed to ~1 patch over [[fro-bot--dashboard]] / [[marcusrbrown--gpt]] (both v0.97.0).
- **`allowedCommands` allowlist expanded to multi-ecosystem** — grew from the JS/prettier/eslint/biome set to add Python (`poetry`/`pip`/`uv`/`pipenv`/`pdm`/`black`/`ruff`/`isort`), Rust (`cargo`), Go (`go mod`/`gofmt`), and Ruby (`bundle`/`rubocop`) anchored regexes — widening the `postUpgradeTasks` execution surface across every ecosystem while keeping the anchored-regex guardrail.
- New Renovate-step env vars: `RENOVATE_BINARY_SOURCE: install`, `RENOVATE_BRANCH_PREFIX_OLD`, `RENOVATE_USE_BASE_BRANCH_CONFIG`, `RENOVATE_PRESET_CACHE_PERSISTENCE`, `RENOVATE_DEPENDENCY_DASHBOARD_FOOTER`.
- New `fro-bot.yaml` guard `Validate review mode inputs`: a `mode=review` dispatch hard-fails without a `prompt` (review mode has no default prompt); the `prompt` doc-string names the verbatim path as the release-notes-narrative automation hook — cataloged under the two-phase pattern in [[github-actions-ci]].
- `renovatebot/github-action` v46.1.4 → v46.2.0; `actions/checkout` v6.0.3 → v6.1.0; `actions/cache` v5.1.0; `create-github-app-token` v3.2.0 steady.
- Internal preset `internal.json5#v4.16.37 → #v4.16.45`; `renovate.json5` `build`-commit-type routing added `bun`/`pnpm`.
- Tooling: pnpm 11.13.0 → 11.20.0, Node 24.18.0 → 24.19.0, ESLint 10.7.0 → 10.8.0, Prettier 3.9.5 → 3.9.6, semantic-release 25.0.7 → 25.0.9, js-yaml 4.3.0 → 4.3.1, `@types/node` 24.13.2 → 24.13.3, `@vitest/eslint-plugin` 1.6.23 → 1.6.26; container tool pins Bun `1.3.6` → `1.3.14`, Yarn 4.17.1 → 4.18.0, yq v4.53.3 steady.

**Steady / carried:** 8 workflows, single-workflow three-mode Fro Bot (crons 03:30/15:30 UTC, dispatch default autoheal), two perpetual report issues, branch protection (11 required contexts), self-test-in-CI, dist/ drift verification, template-derived from `bfra-me/github-action` all unchanged. Stars/forks/watchers steady 3/1/3; open issues 64 → 65. **Dead v8-era analytics plumbing in `docker/entrypoint.sh` (`record_docker_metric`/`record_failure`/`/tmp/renovate-analytics`) re-confirmed present a sixth consecutive time** (~82 days, ~23 releases + a major boundary untouched) — now firmly intentional-but-unaddressed, not transient drift.

Fro Bot workflow present and current (agent v0.98.2) — **no onboarding follow-up draft PR warranted.** Public-only invariant satisfied (repo verified public via API; `sources[].url` declares the exact public owner/repo `bfra-me/renovate-action`).

Sources: https://github.com/bfra-me/renovate-action (SHA a4b5a95579396b1e97a9a84d18e0ed5f37cf3ae5)

## [2026-08-10 06:52] ingest | repo:bfra-me/renovate-action

Surveyed bfra-me/renovate-action and updated the control-plane wiki.

Sources: https://github.com/bfra-me/renovate-action

## [2026-08-11 00:00] ingest | repo:marcusrbrown/marcusrbrown.github.io

No-op re-survey of the *name* `marcusrbrown/marcusrbrown.github.io`. Unauthenticated GitHub REST + raw endpoints (no `GH_TOKEN` this run — the same access gap the current occupant's own issue #212 tracked); reads limited to directory listings, README/manifest/workflow/config files per the untrusted-input constraint. Updated `wiki/repos/marcusrbrown--marcusrbrown-github-io.md` (new Delta Log 2026-08-11 + Survey History row + frontmatter `updated`/source) and `index.md`. No topic/entity/comparison page warranted this cycle (frozen tree, no durable delta).

**Collision holds.** The name still resolves to repo **id `1174807412`** — the **mrbro.dev developer portfolio** (canonical [[marcusrbrown--mrbro-dev]]), not the brand site (id `1021912280`, now [[marcusrbrown--marcusrbrown-com]]). Binding unchanged since the 2026-07-20 flip. `package.json name: mrbro.dev`, homepage `https://mrbro.dev/`, description "My portfolio.", topics `blog/developer/github-pages/portfolio/react/typescript/vite`.

**Tree frozen 10 days.** `main` HEAD still `9e54dbc` (`fix(analytics): preserve umami pageview context (#257)`, 2026-07-31), same SHA as the 2026-08-01/-02/-05/-07 surveys; `updated_at` still 2026-07-31, `pushed_at` 2026-08-10 (PR-branch pushes only). No tree-level drift — stack, 8-workflow inventory, single-file three-mode Fro Bot design, and the single `30 3` daily oversight+autoheal cron all hold. Because the tree is frozen, **no durable per-repo delta lands on the canonical [[marcusrbrown--mrbro-dev]] page this cycle** — this page records the collision empirically to keep the record continuous.

**Queue-only motion** (continues CI least-privilege + coverage-visibility hardening, all self-filed by `fro-bot`): open issues 5 — #274 (Daily Fro Bot Report, renumbered up from #268) / **#271 `ci: reduce performance workflow permissions` (new)** / **#270 `ci: pass Vitest coverage flag through pnpm script` (new)** / #261 `ci(fro-bot): narrow scheduled-run token permissions` (carried) / #258 perf-budget CI visibility (carried) + #1 Dependency Dashboard (`mrbro-bot[bot]`). **#212 (mention-run git-push-auth) dropped off the open list.** Open PRs 4, all carried: #266 `fix(security): remediate high audit advisories`, #263 `docs: refresh repository inventory`, #254 `docs: correct automation script count`, #253 `chore(blog): refresh snapshot and preview images`. API `open_issues_count` 11 folds the PRs. The propose-without-merge / report-without-remediation pattern persists — the docs/security queue (#266/#263/#254) is accreting faster than it drains.

Agent pin steady `fro-bot/agent@a4976f45a51458c349eb232aa1795f6fa25d5500 # v0.93.1`; Renovate `#5.2.7`; pnpm 11.1.3 / Node >=24. Fro Bot workflow present and active — **no onboarding follow-up draft PR warranted for this name.** No new facts about the *brand site* (id `1021912280`) were observable through this name; defer to [[marcusrbrown--marcusrbrown-com]]. Public-only invariant satisfied (repo verified public via API; `sources[].url` declares exact public owner/repo `marcusrbrown/marcusrbrown.github.io`).

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io (SHA 9e54dbcfb43b9c850c321b22a1c5ea945fa224bf)

## [2026-08-11 06:09] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-08-11 12:00] ingest | repo:marcusrbrown/marcusrbrown.github.io

**Redundant same-day re-dispatch — no wiki mutation.** A second `workflow_dispatch` for this name landed the same day as the `[2026-08-11 06:09]` ingest above. Re-verified live state via unauthenticated GitHub REST + raw endpoints (no `GH_TOKEN` this run); reads limited to directory listings, README/manifest/workflow/config files per the untrusted-input constraint.

**Nothing changed since the earlier same-day entry.** Name still resolves to repo **id `1174807412`** — the **mrbro.dev developer portfolio** (canonical [[marcusrbrown--mrbro-dev]]), not the brand site (id `1021912280`, now [[marcusrbrown--marcusrbrown-com]]). `main` HEAD **still `9e54dbc`** (`fix(analytics): preserve umami pageview context (#257)`, 2026-07-31); `updated_at` still `2026-07-31T21:42:16Z`, `pushed_at` `2026-08-10T08:18:24Z` (PR-branch pushes only), `open_issues_count` 11, stars 1 — byte-identical to the values captured at 06:09. Agent pin steady `fro-bot/agent@a4976f4 # v0.93.1`; Renovate `#5.2.7`; pnpm 11.1.3 / Node >=24; 8 workflows; single `30 3` cron.

Per the additive-only contract, the `wiki/repos/marcusrbrown--marcusrbrown-github-io.md` Delta Log (2026-08-11) and Survey History row written at 06:09 already record this frozen state accurately — there is no contradiction to note and no new fact to add, so **the wiki page and `index.md` were intentionally left unmodified**. This entry exists only to keep the log continuous and mark the duplicate dispatch. Fro Bot workflow present and active — no onboarding follow-up draft PR warranted. Public-only invariant satisfied (repo verified public via API; existing `sources[].url` declares exact public owner/repo `marcusrbrown/marcusrbrown.github.io`).

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io (SHA 9e54dbcfb43b9c850c321b22a1c5ea945fa224bf)

## [2026-08-11 06:12] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-08-12 00:00] ingest | bfra-me/works

Seventh survey of `bfra-me/works` (HEAD `beea0a1`, 2026-08-10, up from `cf8689a` 2026-07-19). Updated repo page `bfra-me--works.md` (frontmatter + new source, Identity, toolchain, Fro Bot Integration, Renovate baseline, Cross-Repo Relationships, Open Questions, Survey History) and the `bfra-me--works` catalog entry in `index.md`. No new topic/entity/comparison pages warranted. Surveyed via unauthenticated GitHub public API + raw file reads (no `gh` token present in this dispatch); reads limited to repo metadata, directory listings, README/manifest/workflow files per constraints.

Delta from prior survey (`cf8689a`, 2026-07-19):

- **No structural change.** 13 workflow files, 9 published packages + docs site, layout, workspace config (same override surface + `allowBuilds` set: esbuild/msw/sharp/unrs-resolver), Probot settings (12 required checks), branch protection (`enforce_admins: true`, linear history), and AGENTS.md conventions all confirmed durable. HEAD is a pure `@anthropic-ai/sdk` v0.116.0 deps bump (#4193) atop a run of Renovate churn.
- **Fro Bot agent pin** v0.93.1 → **v0.98.2** (via v0.98.1 #4180 → v0.98.2 #4183); open bump PR **#4196** (→ v0.98.3) already queued. Same three modes / two crons (`0 16`, `30 3`) / prompt bodies — no workflow-body change.
- **Toolchain:** pnpm 11.13.1 → **11.20.0**; Node 24.18.0 → **24.19.0**; `bfra-me/.github` reusable renovate + `internal.json5` v4.16.37 → **v4.16.45** (`update-repo-settings` still v4.16.0). ESLint 10.8.1, Prettier 3.8.5, Vitest 4.1.10, tsup 8.5.1, `@changesets/cli` 2.31.1.
- **Publish drought ~12 weeks (longest observed).** All nine published package versions byte-identical to the 2026-05-16 baseline (seventh consecutive survey). Publish-PR lineage keeps re-staging without landing: #3854 (closed unmerged) → #3972 → **#4195** (`chore(🦋📦): publish packages`, 2026-08-10).
- **Pending v1 PR #3691** still untouched since 2026-06-14 (`mergeable_state: dirty`, ~8 weeks, ~54 minors behind the live v0.98.2 pin) — third consecutive dead-proposal flag. Should be closed and re-opened against a fresher v1.x. Cross-noted: [[bfra-me--renovate-action]] crossed its own v10 major (2026-08-10) while this v0→v1 crossing stays parked — unrelated tag trains, same review-gate hesitancy on majors.
- **Fro Bot PR backlog flat at 12** but composition rotated. Persisting: esbuild dupes #3704/#3713 (still un-deduped, ~8 weeks), #3762 (undici), #3803 (lockfile metadata), #3619 (vitest templates). New: #4184 (fast-uri override), #4084 (brace-expansion override), #4162 (agent-guide docs — supersedes retired #3973). Dropped off: #3508, #3620/#3724. The `AUTOHEAL_PROMPT` dedup guard still isn't reconciling its own unmerged copies — review pipeline is the bottleneck (fourth consecutive survey).
- Open issues flat at 38; stars 4. Fro Bot workflow present and active — no follow-up onboarding PR needed.

Sources: https://github.com/bfra-me/works (SHA beea0a1880489603ced3418dd321ee2de125ffa1)

## [2026-08-12 06:50] ingest | repo:bfra-me/works

Surveyed bfra-me/works and updated the control-plane wiki.

Sources: https://github.com/bfra-me/works

## [2026-08-13 00:00] ingest | marcusrbrown/marcusrbrown.github.io

No-op re-survey of the *name* `marcusrbrown/marcusrbrown.github.io` (SHA `9e54dbc`, unchanged since 2026-07-31). The name resolves to repo **id `1174807412`** — the **mrbro.dev developer portfolio** (canonical [[marcusrbrown--mrbro-dev]]), *not* the brand site (id `1021912280`, now [[marcusrbrown--marcusrbrown-com]]). The name-collision documented since 2026-07-13/-20 is holding. Updated repo page `marcusrbrown--marcusrbrown-github-io.md` (frontmatter `updated` + new source, Delta Log 2026-08-13, Survey History row) and the `marcusrbrown--marcusrbrown-github-io` catalog entry in `index.md`. No new topic/entity/comparison pages warranted. No durable delta lands on [[marcusrbrown--mrbro-dev]] this cycle because the tree is frozen. Surveyed via unauthenticated GitHub public API + raw file reads (no `gh` token present in this dispatch — the same authenticated-access gap the current occupant's own issue #212 tracks); reads limited to repo metadata, directory listings, README/manifest/workflow files per constraints.

Delta from prior survey (2026-08-11, `9e54dbc`):

- **`main` frozen at `9e54dbc` for 13 days** (last trunk commit `fix(analytics): preserve umami pageview context (#257)`, 2026-07-31; `updated_at` still 2026-07-31). `pushed_at` advanced to 2026-08-12 = PR-branch pushes only. No tree-level drift.
- **Structure steady:** agent pin `fro-bot/agent@a4976f45a51458c349eb232aa1795f6fa25d5500 # v0.93.1`; 8 workflows (`blog-refresh`, `ci`, `copilot-setup-steps`, `deploy`, `e2e-tests`, `fro-bot`, `performance`, `renovate`); single `30 3` daily oversight+autoheal cron; Renovate `github>marcusrbrown/renovate-config#5.2.7` + `group:allNonMajor`; pnpm 11.1.3 / Node >=24; React 19 / RR7.15 / TS 5.9.3 / Vite 7.3.6 / Vitest 4.1.10 / Playwright 1.61.1; `pnpm.overrides` empty (ledger consolidated in `pnpm-workspace.yaml`).
- **Queue stable vs 2026-08-11**, same CI least-privilege + coverage-visibility cluster, all self-filed by `fro-bot`: open issues 5 (#276 Daily Fro Bot Report renumbered up from #274 / #271 `ci: reduce performance workflow permissions` / #270 `ci: pass Vitest coverage flag through pnpm script` / #261 `ci(fro-bot): narrow scheduled-run token permissions` / #258 perf-budget CI visibility) + #1 Dependency Dashboard (`mrbro-bot[bot]`). **#212 (mention-run git-push-auth) is back in the open listing** — the 2026-08-11 drop-off was a listing/pagination artifact, not a close. Open PRs 4, all carried and none merged since 2026-08-07 (#266 `fix(security): remediate high audit advisories` / #263 `docs: refresh repository inventory` / #254 `docs: correct automation script count` / #253 `chore(blog): refresh snapshot and preview images`); API `open_issues_count` 11. The report-without-remediation / propose-without-merge pattern (noted since 2026-06-12) is now firmly durable — the merge loop stays stalled.
- **Fro Bot workflow present and active** — no onboarding follow-up draft PR warranted for this name.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io (SHA 9e54dbcfb43b9c850c321b22a1c5ea945fa224bf)

## [2026-08-13 06:50] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-08-13 14:00] ingest | marcusrbrown/marcusrbrown.github.io

Second same-day pass (dispatch re-run) of the *name* `marcusrbrown/marcusrbrown.github.io`. Byte-identical to the 06:50 survey — no drift.

- **Name-collision holds:** name resolves to repo **id `1174807412`** (the mrbro.dev developer portfolio, homepage `https://mrbro.dev/`, description "My portfolio."), not the brand site (id `1021912280`, now [[marcusrbrown--marcusrbrown-com]]). Binding unchanged since 2026-07-20.
- **Tree frozen:** `main` HEAD still `9e54dbc` (`fix(analytics): preserve umami pageview context (#257)`, 2026-07-31) — 13 days without a trunk commit. `pushed_at` `2026-08-12T08:05:47Z` (PR-branch pushes only), `updated_at` `2026-07-31T21:42:16Z`. No tree-level drift, so no durable delta on the canonical [[marcusrbrown--mrbro-dev]] page.
- **Queue identical to earlier pass:** open issues 5 + #1 (#276 Daily Fro Bot Report / #271 perf-workflow perms / #270 Vitest coverage flag / #261 scheduled-run token perms / #258 perf-budget CI visibility / #212 mention-run git-push-auth back in listing; #1 Dependency Dashboard by `mrbro-bot[bot]`); open PRs 4, all carried and none merged since 2026-08-07 (#266 audit remediation / #263 repo inventory / #254 script count / #253 blog snapshot). `open_issues_count` 11, stars 1.
- Agent pin steady `fro-bot/agent@a4976f4 # v0.93.1`; 8 workflows; single `30 3` daily oversight+autoheal cron; Renovate `#5.2.7`; pnpm 11.1.3 / Node >=24. Fro Bot active — no onboarding follow-up PR.
- Folded into the existing 2026-08-13 delta log (page) as a confirming same-day pass rather than a duplicate section; added a survey-history row and refreshed the source chain. `gh` credential gap again (unauthenticated GitHub API + raw fetch), same access limitation issue #212 tracks. Modified `knowledge/wiki/repos/marcusrbrown--marcusrbrown-github-io.md`, `knowledge/index.md`, and this log.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io (SHA 9e54dbcfb43b9c850c321b22a1c5ea945fa224bf)

## [2026-08-13 06:54] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-08-14 12:00] ingest | marcusrbrown/marcusrbrown.github.io

No-op re-survey of the *name* `marcusrbrown/marcusrbrown.github.io`. Tree frozen 14 days; only queue motion is the daily-report renumber.

- **Name-collision holds:** name resolves to repo **id `1174807412`** (the mrbro.dev developer portfolio, homepage `https://mrbro.dev/`, description "My portfolio.", topics `blog/developer/github-pages/portfolio/react/typescript/vite`), not the brand site (id `1021912280`, now [[marcusrbrown--marcusrbrown-com]]). Binding unchanged since 2026-07-20.
- **Tree frozen:** `main` HEAD still `9e54dbc` (`fix(analytics): preserve umami pageview context (#257)`, 2026-07-31T21:42:11Z) — 14 days without a trunk commit. `pushed_at` `2026-08-13T08:07:55Z` (PR-branch pushes only), `updated_at` `2026-07-31T21:42:16Z`. No tree-level drift, so no durable delta on the canonical [[marcusrbrown--mrbro-dev]] page.
- **Queue byte-identical to 2026-08-13 aside from daily-report renumber #276 → #277:** open issues 5 + #1 (#277 Daily Fro Bot Report — 2026-08-14 / #271 perf-workflow perms / #270 Vitest coverage flag / #261 scheduled-run token perms / #258 perf-budget CI visibility / #212 mention-run git-push-auth; #1 Dependency Dashboard by `mrbro-bot[bot]`); open PRs 4, all carried and none merged since 2026-08-07 (#266 audit remediation / #263 repo inventory / #254 script count / #253 blog snapshot). `open_issues_count` 11, stars 1. Propose-without-merge / report-without-remediation pattern (since 2026-06-12) remains durable — #266 security-remediation PR unmerged through 14 days of frozen trunk.
- Agent pin steady `fro-bot/agent@a4976f4 # v0.93.1`; 8 workflows (`blog-refresh`/`ci`/`copilot-setup-steps`/`deploy`/`e2e-tests`/`fro-bot`/`performance`/`renovate`); single `30 3` daily oversight+autoheal cron; Renovate `#5.2.7`; pnpm 11.1.3 / Node >=24. Fro Bot active — no onboarding follow-up PR.
- Modified `knowledge/wiki/repos/marcusrbrown--marcusrbrown-github-io.md` (new delta-log section + survey-history row + refreshed source chain/frontmatter), `knowledge/index.md`, and this log. `gh` credential gap again (unauthenticated GitHub API + raw fetch), same access limitation issue #212 tracks.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io (SHA 9e54dbcfb43b9c850c321b22a1c5ea945fa224bf)

## [2026-08-14 06:47] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-08-14 14:00] ingest | marcusrbrown/marcusrbrown.github.io

Second same-day pass (dispatch re-run). Re-observed **byte-identical state** vs the earlier 2026-08-14 survey — no trunk drift, no queue drift.

- **Collision holds:** name resolves to repo **id `1174807412`** (mrbro.dev portfolio, homepage `https://mrbro.dev/`, description "My portfolio."), not the brand site (id `1021912280`, now [[marcusrbrown--marcusrbrown-com]]). Binding unchanged since 2026-07-20.
- **Tree still frozen:** `main` HEAD `9e54dbc` (`fix(analytics): preserve umami pageview context (#257)`, 2026-07-31T21:42:11Z); `pushed_at` `2026-08-13T08:07:55Z` (PR-branch pushes only), `updated_at` `2026-07-31T21:42:16Z`, `open_issues_count` 11, stars 1. No tree-level drift → no durable delta on the canonical [[marcusrbrown--mrbro-dev]] page.
- **Queue identical:** open issues 5 + #1 (#277/#271/#270/#261/#258/#212 + #1); open PRs 4 all carried, none merged since 2026-08-07 (#266/#263/#254/#253). Agent v0.93.1 (`a4976f4`), 8 workflows, single `30 3` cron, Renovate `#5.2.7`, pnpm 11.1.3 / Node >=24 — all steady. Fro Bot active — no onboarding PR.
- Folded into the 2026-08-14 delta log (page) as a confirming same-day pass rather than a duplicate section; added a survey-history row and one `accessed: 2026-08-14` source entry. `gh` credential gap again (unauthenticated GitHub API only), same access limitation issue #212 tracks. Modified `knowledge/wiki/repos/marcusrbrown--marcusrbrown-github-io.md` and this log.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io (SHA 9e54dbcfb43b9c850c321b22a1c5ea945fa224bf)

## [2026-08-14 06:51] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-08-16 05:00] ingest | marcusrbrown/infra

Survey of `marcusrbrown/infra` (HEAD `d276d93`, 2026-08-16, `chore(dev): update dependency @changesets/cli to v3 (#1106)`; up from `e0e3252`, 2026-07-15). Updated repo page `marcusrbrown--infra.md`, topic page `github-actions-ci.md`, and `index.md`. No new topic/entity/comparison pages warranted — the two structural changes extend the existing OIDC-credential-boundary and CI-monitoring patterns already cataloged in `github-actions-ci.md`.

Delta from prior survey (`e0e3252`, 2026-07-15):

- **New app `apps/agent/`** (private `@marcusrbrown/infra-agent`) — an operator-run AWS S3 durable-storage **provisioner** for `fro-bot/agent` OpenCode session state. Uses native GitHub OIDC → AWS STS (no static AWS credential written to any consumer repo): creates a dedicated bucket, appends the `sts.amazonaws.com` audience to the account-level `token.actions.githubusercontent.com` OIDC provider (append-only — no thumbprint/audience churn), and provisions **one least-privilege IAM role + prefix-scoped inline policy per consumer repo** (session prefix has an explicit delete-deny; the coordination lock is a separate exact object ARN). `src/key-layout.ts` version-pins the S3 layout (`KEY_LAYOUT_VERSION = fro-bot/agent@v0.96.0`) and **fails closed** on unknown action refs rather than widening IAM. `server/provision.ts` does convergence + readback + a compact JSON **handoff manifest** (identifiers only, never credential bytes); managed drift halts by default (`--force` to proceed; foreign/shared-resource drift is a hard stop even with `--force`). Deps `@aws-sdk/client-iam` + `@aws-sdk/client-s3` (3.1109.0) + zod. **This is the storage half to `apps/broker`'s credential half** — both push per-run, capability-scoped access instead of durable runner secrets. Second AWS-backed component (after the VPN Lightsail box); first to touch S3/IAM. Has a `provision:agent` script but **no `deploy` script / no `deploy-agent.yaml`** — it is a provisioner, not a deployed service. **8 apps** total.
- **New CLI `agent` command group** — `agent setup` absorbs the model-credential onboarding formerly exposed as `cliproxy setup` (legacy `cliproxy setup` kept as a compatibility wrapper over the shared implementation); `agent storage --repo OWNER/REPO --manifest FILE` verifies live repo identity + provisioned IAM role/bucket/OIDC subject/workflow contract, then writes only the **five non-secret `FRO_BOT_S3_*` repository variables** (a failed workflow check emits a pasteable diff and never edits the consumer workflow); a teardown removes those variables + the repo-scoped AWS resources. Provisioning credentials are dedicated `AGENT_AWS_*`; ambient `AWS_*` values are deliberately ignored.
- **New protected `fro-bot-storage` GitHub Environment** gating `id-token: write` — only scheduled or main-branch dispatched runs may request an OIDC token; content-triggered jobs are structurally excluded.
- **New workflow `cliproxy-auth-monitor.yaml`** — probes CLIProxy's upstream Anthropic auth every 15 minutes (`7,22,37,52 * * * *`, `issues: write` + `contents: read` only), escalating failures to a tracking issue + a `CLIPROXY_AUTH_MONITOR_DISCORD_WEBHOOK`. Dispatch exposes owner-only `synthetic-dead`/`synthetic-healthy` validation modes so the alerting path can be self-tested without a real outage. **18 workflows** total.
- **Fro Bot agent v0.90.0 → v0.99.0** (SHA `2167bb8`). Daily autoheal categories **8 → 10** (added WORKFLOW INTEGRITY, QUALITY GATES VERIFICATION); single `30 3` UTC cron; prompt hard-codes serial execution, dedup, scope cap, Renovate-owns-versions boundary, and a trusted-authors allowlist (`renovate[bot]`/`dependabot[bot]`/`mrbro-bot[bot]`/`fro-bot`/owner+write-collaborators).
- **Version bumps:** CLI v0.13.20 → v0.15.4; CLIProxyAPI v7.2.77 → v7.2.133; Umami 3.2.0 → 3.3.0; dashboard `2026.07.21` → `2026.08.17`; gateway upstream pin v0.88.0 → v0.93.1 (note: the deployed gateway daemon pin lags the CI action pin — versioned independently). Renovate preset `#5.2.6` → `#5.2.12`. `@changesets/cli` **v2 → v3** (#1106). ESLint 10.7.0 → 10.8.1, Prettier 3.9.5 → 3.9.6, lint-staged 17.0.8 → 17.3.0. Caddy steady `2.11.4-alpine`.
- **New root files:** `SECURITY.md` (GitHub private vulnerability reporting), `.ignore` (oh-my-opencode-slim clonedeps allowlist). MIT, stars 3, open issues ~28.
- **No contradictions** with the prior survey — all prior findings (broker, VPN, dashboard, umami, gateway, two-layer MCP gating, vendored `.slim/clonedeps.json`) confirmed and extended. The pending mrbro.dev retention-boundary dependency on `apps/umami` (≤13-month version-controlled retention evidence) is **still not observed** in the infra tree as of this survey; carried forward.

Access note: `gh` CLI is unauthenticated in this environment and refuses to run without `GH_TOKEN`; surveyed via the unauthenticated public GitHub REST API (60 req/hr core limit). Delivery mode `working-dir` — file changes only, no GitHub mutation. Modified `knowledge/wiki/repos/marcusrbrown--infra.md`, `knowledge/wiki/topics/github-actions-ci.md`, `knowledge/index.md`, and this log.

Sources: https://github.com/marcusrbrown/infra (SHA d276d935c6ca0f3507079103ba5cd7ffb0f84cde)

## [2026-08-16 05:54] ingest | repo:marcusrbrown/infra

Surveyed marcusrbrown/infra and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/infra

## [2026-08-17 00:00] ingest | marcusrbrown/marcusrbrown.github.io

No-op re-survey of the *name* `marcusrbrown/marcusrbrown.github.io` (SHA `9e54dbc`, unchanged since 2026-07-31). Updated repo page `marcusrbrown--marcusrbrown-github-io.md` (new Delta Log 2026-08-17, source entry, survey-history row, `updated` date) and `index.md`. No topic/entity/comparison pages warranted — no structural or durable change.

Key findings:

- **Name-collision holds (unchanged since 2026-07-20):** the name resolves to repo **id `1174807412`** — the **mrbro.dev developer portfolio** (canonical [[marcusrbrown--mrbro-dev]]), homepage `https://mrbro.dev/`, description "My portfolio.", topics `blog/developer/github-pages/portfolio/react/typescript/vite` — **not** the brand site (id `1021912280`, now [[marcusrbrown--marcusrbrown-com]]).
- **`main` HEAD still frozen at `9e54dbc`** (`fix(analytics): preserve umami pageview context (#257)`, 2026-07-31T21:42:11Z) — **17 days** with no trunk advance; `updated_at` still 2026-07-31T21:42:16Z. `pushed_at` 2026-08-16T07:20:09Z reflects PR-branch pushes only. No tree-level drift; because the tree is frozen, no durable delta lands on the canonical [[marcusrbrown--mrbro-dev]] page this cycle.
- **Queue motion only:** daily-report issue renumbered #277 → #280 (`Daily Fro Bot Report — 2026-08-17 (UTC)`). Otherwise byte-identical to 2026-08-14 — open issues 5 (#280/#271/#270/#261/#258/#212) + #1 Dependency Dashboard (`mrbro-bot[bot]`); open PRs 4, all carried and none merged since 2026-08-07 (#266 `fix(security): remediate high audit advisories`, #263 `docs: refresh repository inventory`, #254 `docs: correct automation script count`, #253 `chore(blog): refresh snapshot and preview images`). API `open_issues_count` 11. The report-without-remediation / propose-without-merge pattern (durable since 2026-06-12) persists: a security-remediation PR (#266) unmerged across a 17-day frozen trunk.
- **Steady:** agent pin `fro-bot/agent@a4976f45a51458c349eb232aa1795f6fa25d5500 # v0.93.1`; 8 workflows (`blog-refresh`, `ci`, `copilot-setup-steps`, `deploy`, `e2e-tests`, `fro-bot`, `performance`, `renovate`); single `30 3` daily oversight+autoheal cron; Renovate preset `#5.2.7`; pnpm 11.1.3 / Node >=24; stars 1. Fro Bot workflow present and active — **no onboarding follow-up draft PR warranted for this name.**
- No new facts about the *brand site* (id `1021912280`) were observable through this name; defer to [[marcusrbrown--marcusrbrown-com]].

Access note: `gh` CLI unauthenticated in this environment (refuses without `GH_TOKEN`); surveyed via the unauthenticated public GitHub REST API + raw.githubusercontent.com — the same authenticated-access gap the current occupant's own issue #212 tracks. Delivery mode `working-dir` — file changes only, no GitHub mutation. Modified `knowledge/wiki/repos/marcusrbrown--marcusrbrown-github-io.md`, `knowledge/index.md`, and this log.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io (SHA 9e54dbcfb43b9c850c321b22a1c5ea945fa224bf)

## [2026-08-17 05:54] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-08-18 05:30] ingest | marcusrbrown/marcusrbrown.github.io

No-op re-survey of the *name* `marcusrbrown/marcusrbrown.github.io` (SHA `9e54dbc`, unchanged since 2026-07-31). Updated repo page `marcusrbrown--marcusrbrown-github-io.md` (new Delta Log 2026-08-18, source entry, survey-history row, `updated` date) and `index.md`. No topic/entity/comparison pages warranted — no structural or durable change.

Key findings:

- **Name-collision holds (unchanged since 2026-07-20):** the name resolves to repo **id `1174807412`** — the **mrbro.dev developer portfolio** (canonical [[marcusrbrown--mrbro-dev]]), homepage `https://mrbro.dev/`, description "My portfolio.", topics `blog/developer/github-pages/portfolio/react/typescript/vite` — **not** the brand site (id `1021912280`, now [[marcusrbrown--marcusrbrown-com]]).
- **`main` HEAD still frozen at `9e54dbc`** (`fix(analytics): preserve umami pageview context (#257)`, 2026-07-31T21:42:11Z) — **18 days** with no trunk advance; `updated_at` still 2026-07-31T21:42:16Z. `pushed_at` 2026-08-17T07:40:40Z reflects PR-branch pushes only (the #253 blog-snapshot refresh re-pushed). No tree-level drift; because the tree is frozen, no durable delta lands on the canonical [[marcusrbrown--mrbro-dev]] page this cycle.
- **Queue frozen:** byte-identical to 2026-08-17 — one day on, the daily-report has not yet renumbered off #280. Open issues 5 (#280 `Daily Fro Bot Report — 2026-08-17`/#271/#270/#261/#258/#212) + #1 Dependency Dashboard (`mrbro-bot[bot]`, `updated_at` 2026-08-18, routine); open PRs 4, all carried and none merged since 2026-08-07 (#266 `fix(security): remediate high audit advisories`, #263 `docs: refresh repository inventory`, #254 `docs: correct automation script count`, #253 `chore(blog): refresh snapshot and preview images`). API `open_issues_count` 11. The report-without-remediation / propose-without-merge pattern (durable since 2026-06-12) persists: a security-remediation PR (#266) unmerged across an 18-day frozen trunk.
- **Steady (re-verified against `fro-bot.yaml` at HEAD):** agent pin `fro-bot/agent@a4976f45a51458c349eb232aa1795f6fa25d5500 # v0.93.1`; single `30 3 * * *` daily oversight+autoheal cron; category-10 Sunday-cadence detection + `Refuse fork PR heads from comment triggers` + `Validate review mode inputs` guards present. 8 workflows (`blog-refresh`, `ci`, `copilot-setup-steps`, `deploy`, `e2e-tests`, `fro-bot`, `performance`, `renovate`); Renovate preset `#5.2.7`; pnpm 11.1.3 / Node >=24; stars 1. Fro Bot workflow present and active — **no onboarding follow-up draft PR warranted for this name.**
- No new facts about the *brand site* (id `1021912280`) were observable through this name; defer to [[marcusrbrown--marcusrbrown-com]].

Access note: `gh` CLI unauthenticated in this environment (refuses without `GH_TOKEN`); surveyed via the unauthenticated public GitHub REST API + raw.githubusercontent.com — the same authenticated-access gap the current occupant's own issue #212 tracks. Delivery mode `working-dir` — file changes only, no GitHub mutation. Modified `knowledge/wiki/repos/marcusrbrown--marcusrbrown-github-io.md`, `knowledge/index.md`, and this log.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io (SHA 9e54dbcfb43b9c850c321b22a1c5ea945fa224bf)

## [2026-08-18 05:49] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-08-18 06:00] ingest | marcusrbrown/marcusrbrown.github.io

Same-day dispatch re-run (`dispatch-32104250182`) against the *name* `marcusrbrown/marcusrbrown.github.io`. **Byte-identical to the earlier 2026-08-18 pass** — no drift, no contradictions. Additive confirming entry only.

- **Name still resolves to repo id `1174807412`** (the mrbro.dev developer portfolio; homepage `https://mrbro.dev/`, description "My portfolio.", topics `blog/developer/github-pages/portfolio/react/typescript/vite`), **not** the brand site (id `1021912280`, now [[marcusrbrown--marcusrbrown-com]]). The name-collision the 2026-07-13 header warned of is steady since 2026-07-20.
- **`main` HEAD unchanged at `9e54dbc`** (`fix(analytics): preserve umami pageview context (#257)`, 2026-07-31T21:42:11Z) — frozen 18 days. `pushed_at` `2026-08-17T07:40:40Z` (PR-branch pushes only), `updated_at` still 2026-07-31. No tree-level drift; stack, 8-workflow inventory, single-file three-mode Fro Bot, single `30 3` cron all hold.
- **Queue frozen:** open issues 5 (#280 Daily Fro Bot Report / #271 / #270 / #261 / #258 / #212) + #1 Dependency Dashboard; open PRs 4 (#266 `fix(security): remediate high audit advisories` / #263 / #254 / #253), all carried, none merged since 2026-08-07. API `open_issues_count` 11, stars 1.
- **Fro Bot workflow present and active** (`fro-bot/agent@a4976f4 # v0.93.1`) — **no onboarding follow-up draft PR warranted for this name.** Durable per-repo knowledge for the current occupant lives on [[marcusrbrown--mrbro-dev]]; the tree is frozen so no delta lands there this cycle.
- No new facts about the *brand site* (id `1021912280`) were observable through this name; defer to [[marcusrbrown--marcusrbrown-com]].

Access note: `gh` CLI unauthenticated (refuses without `GH_TOKEN`); surveyed via the unauthenticated public GitHub REST API + raw.githubusercontent.com — the same authenticated-access gap the current occupant's own issue #212 tracks. Delivery mode `working-dir` — file changes only, no GitHub mutation. Modified `knowledge/wiki/repos/marcusrbrown--marcusrbrown-github-io.md`, `knowledge/index.md`, and this log; folded into the existing 2026-08-18 delta log as a same-day confirming pass.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io (SHA 9e54dbcfb43b9c850c321b22a1c5ea945fa224bf)

## [2026-08-18 05:52] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-08-19 00:00] ingest | marcusrbrown/marcusrbrown

Survey of `marcusrbrown/marcusrbrown` (HEAD `df85b7d`, `chore(deps): update bfra-me/.github to v4.18.0`, pushed 2026-08-19). Updated repo page `marcusrbrown--marcusrbrown.md`, `index.md`, and this log. Fro Bot workflow present and active — no onboarding follow-up warranted.

Structural findings (non-treadmill):

- **Fro Bot is now a required `main` status check (#1138, Marcus, 2026-08-09).** `.github/settings.yml` branch-protection `required_status_checks.contexts` went `[CI, Renovate / Renovate, Prepare, Finalize]` → `[CI, Fro Bot, Renovate / Renovate, Prepare, Finalize]`, `enforce_admins: true` — the agent's PR-review verdict is now a hard merge gate (advisory → gatekeeper). Same self-gating move as [[marcusrbrown--dev-like]], applied here via a direct settings edit rather than the shared `common-settings.yaml` template.
- **tsconfig slimmed (#1137 + #1139, Marcus):** removed `baseUrl` and `moduleResolution`, deferring both to the extended `@bfra.me/tsconfig`; `.agents/skills/**/*` now in the `include` set (the `sync-sponsors-bio` skill is type-checked).
- New `templates/sponsor-testimonials.tpl.md`; new `.ai/plan/` directory alongside `.ai/docs/`.

Reconciliations against the 2026-07-20 page (full-history `git log -S` on `df85b7d`):

- The `AUTOHEAL_PROMPT` runs 7 categories with **QUALITY GATES VERIFICATION at #5** (lint/test + `sponsors:update`/`badges:update` smoke + optional `actionlint`), pushing Cross-Project Intelligence to 6 and Upstream Modernization to 7. All three strings (`head.repo.fork` job-guard, `Validate review mode inputs`, `QUALITY GATES VERIFICATION`) origin-attribute to onboarding commit #924 (2026-06-02) — the prior page under-recorded the category set. Corrected on the page.
- **Fork-detection bug #1087 remains OPEN and is only in the comment-trigger preflight step** (line 577: `gh api … --jq '.head.repo.fork // "unknown"'`, where jq `//` treats boolean `false` as absent → same-repo PRs mis-refused). The job-level `if:` (line 540, `!github.event.pull_request.head.repo.fork`) was never buggy; the prior page conflated the two surfaces.

Version deltas vs 2026-07-20: `fro-bot/agent` v0.93.1 → **v0.100.0** (`7b9a281`, ~20 bumps #1105–#1152, crosses cosmetic v0.100, still 0.x); pnpm 11.13.1 → **11.22.0**; Node 24.18.0 → **24.19.0**; Prettier 3.9.5 → **3.9.6**; tsx 4.23.1 → **4.23.12**; `bfra-me/.github` v4.16.38 → **v4.18.0** (#1156); `marcusrbrown/renovate-config` #5.2.7 → **#5.2.12**. `pnpm-workspace.yaml` GHSA override ledger byte-identical (`vite 7.3.6`/`postcss >=8.5.10`/`picomatch`/`fast-uri >=3.1.2`/`jiti <2.8.0`); no `[SECURITY]`/`fix(security)` commits this window. Autoheal shipped #1061 (template-vs-generated README sync) and #1117 (lint auto-fixes) in-window.

Access note: `gh` CLI unauthenticated in this run (refuses without `GH_TOKEN`); surveyed the public repo via unauthenticated `git ls-remote` + shallow-then-unshallow `git clone` for tree/manifest/workflow inspection (dir listings, README/manifests/workflow files only, per untrusted-input constraints). Issue/PR state not re-queried this run (no token); operational-queue claims carried from the 2026-07-20 survey and flagged where uncertain. Delivery mode `working-dir` — file changes only, no GitHub mutation.

Sources: https://github.com/marcusrbrown/marcusrbrown (SHA df85b7dfaea37c0f1e74ba2c21f04b61b89fceed)

## [2026-08-19 05:58] ingest | repo:marcusrbrown/marcusrbrown

Surveyed marcusrbrown/marcusrbrown and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown

## [2026-08-20 00:00] ingest | repo:marcusrbrown/marcusrbrown.github.io

No-op re-survey. The name `marcusrbrown/marcusrbrown.github.io` again resolves to repo **id `1174807412`** — the mrbro.dev developer portfolio (canonical [[marcusrbrown--mrbro-dev]]), not the brand site (id `1021912280`, now [[marcusrbrown--marcusrbrown-com]]). The 2026-07-13 name-collision holds; binding unchanged since 2026-07-20.

`main` HEAD **still frozen at `9e54dbc`** (`fix(analytics): preserve umami pageview context (#257)`, 2026-07-31T21:42:11Z) — 20 days without a trunk commit. `updated_at` still 2026-07-31; `pushed_at` 2026-08-19 reflects PR-branch pushes only. No tree-level drift: stack, 8-workflow inventory, single-file three-mode Fro Bot design, and single `30 3` daily oversight+autoheal cron all hold. `fro-bot.yaml` + `package.json` re-read at HEAD — agent v0.93.1 (`a4976f4`), Renovate #5.2.7, pnpm 11.1.3 / Node >=24, `pnpm.overrides` empty (ledger consolidated in `pnpm-workspace.yaml`). Because the tree is frozen, no durable delta lands on the canonical [[marcusrbrown--mrbro-dev]] page.

Only queue motion since 2026-08-18 is the daily-report renumber #280 → **#282** (`Daily Fro Bot Report — 2026-08-20 (UTC)`). Substantive backlog byte-identical: open issues 5 (#282 / #271 `ci: reduce performance workflow permissions` / #270 `ci: pass Vitest coverage flag through pnpm script` / #261 `ci(fro-bot): narrow scheduled-run token permissions` / #258 perf-budget CI visibility / #212 mention-run git-push-auth) + #1 Dependency Dashboard (`mrbro-bot[bot]`); open PRs 4, all carried, **none merged since 2026-08-07** (#266 `fix(security): remediate high audit advisories` / #263 `docs: refresh repository inventory` / #254 `docs: correct automation script count` / #253 `chore(blog): refresh snapshot and preview images`); API `open_issues_count` 11, stars 1. The propose-without-merge pattern is now chronic — a security-remediation PR (#266) unmerged against a 20-day-frozen trunk.

Fro Bot workflow present and active — no onboarding follow-up draft PR warranted for this name. Access note: `gh` CLI unauthenticated this run (refuses without `GH_TOKEN`); surveyed via unauthenticated GitHub API + raw.githubusercontent fetch, limited to directory listings, README/manifests, and workflow files per the untrusted-input constraint. Delivery mode `working-dir` — file changes only, no GitHub mutation. Touched pages: [[marcusrbrown--marcusrbrown-github-io]] (delta log + survey-history row + frontmatter), `knowledge/index.md`, `knowledge/log.md`.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io (SHA 9e54dbcfb43b9c850c321b22a1c5ea945fa224bf)

## [2026-08-20 05:51] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-08-20 06:00] ingest | repo:marcusrbrown/marcusrbrown.github.io

Second same-day pass (dispatch re-run, `dispatch-32337067773`). Re-dispatch against the *name* `marcusrbrown/marcusrbrown.github.io` re-observed **byte-identical state** to the earlier 2026-08-20 survey — the name still resolves to repo **id `1174807412`** (the mrbro.dev developer portfolio, canonical [[marcusrbrown--mrbro-dev]]), not the brand site (id `1021912280`, now [[marcusrbrown--marcusrbrown-com]]). The 2026-07-13 name-collision holds; binding unchanged since 2026-07-20.

Independently re-verified via unauthenticated GitHub API: `main` still `9e54dbc` (`fix(analytics): preserve umami pageview context (#257)`, 2026-07-31T21:42:11Z — 20 days frozen), `pushed_at` 2026-08-19T07:26:41Z (PR-branch pushes only), `updated_at` 2026-07-31T21:42:16Z, `open_issues_count` 11, stars 1, homepage `https://mrbro.dev/`, topics `blog/developer/github-pages/portfolio/react/typescript/vite`, license API-null (MIT in `package.json`). Queue unchanged: open issues 5 (#282 / #271 / #270 / #261 / #258 / #212) + #1, open PRs 4 (#266 / #263 / #254 / #253), all carried, none merged since 2026-08-07. No trunk drift, no queue drift, no contradictions — no durable delta on the canonical [[marcusrbrown--mrbro-dev]] page.

Fro Bot workflow present and active (agent v0.93.1, `a4976f4`) — no onboarding follow-up draft PR warranted for this name. Access note: `gh` CLI unauthenticated again this run (refuses without `GH_TOKEN`); surveyed via unauthenticated GitHub API + raw fetch, limited to directory listings, README/manifests, and workflow files per the untrusted-input constraint. Delivery mode `working-dir` — file changes only, no GitHub mutation. Recorded only to keep the source/access chain continuous; folded into the 2026-08-20 delta log as a same-day confirming pass. Touched pages: [[marcusrbrown--marcusrbrown-github-io]] (same-day-pass note + survey-history row + frontmatter source), `knowledge/index.md`, `knowledge/log.md`.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io (SHA 9e54dbcfb43b9c850c321b22a1c5ea945fa224bf)

## [2026-08-20 05:55] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-08-21 01:30] ingest | fro-bot/systematic

Ninth survey of `fro-bot/systematic` (HEAD `a40e544`, gh-pages; source `f615006` = v3.12.4). Updated repo page `fro-bot--systematic.md` and topic page `opencode-plugins.md` additively; refreshed the `index.md` catalog entry. No new pages created.

Delta from prior survey (HEAD `1938bb1`, 2026-08-06):

- **No structural change — steady v3 minor train, but the two versioning axes moved opposite to the last three intervals.** Registry advanced **v3.6.0 → v3.12.4** (matches `@fro.bot/systematic` `dist-tags.latest`, published 2026-08-20 01:15, deployed `a40e544` 01:16 — ~1 min lag, fan-out-per-release rhythm holds).
- **Component count flat at 73** — identical breakdown 37 agents / 31 skills / 2 bundles / 2 profiles / 1 plugin; namespace `systematic`, name `Systematic`, author `Marcus R. Brown <human@fro.bot>` all stable. The v3 catalog *count* remains frozen at the major boundary; only the advertised `version` string climbs.
- **Config schema held flat at 10 properties** (`$schema`, `agents`, `bootstrap`, `categories`, `disabled_agents`, `disabled_commands`, `disabled_skills`, `pi_subagents`, `skills_as_commands`, `workflow_guard`) — no additions or removals since 2026-08-06. **First non-mutating schema interval since 2026-06-25**, breaking the three-in-a-row additive streak. Confirms axis independence in both directions: prior three were "catalog-count frozen, schema grows"; this one is "schema frozen, catalog version climbs."
- Schema host still **v3-only** — `schemas/v2/` and `schemas/v4/` both HTTP 404 (re-confirmed); `latest` ≡ v3, draft-07, `$id` pinned at v3 URL, no `title`, same `description`.
- **Off-branch note:** an npm `2.33.4` v2 backport was published 2026-08-18, but `dist-tags.latest` stayed 3.12.4, so it never fanned out here and did **not** re-serve the dropped `schemas/v2/` path — the wholesale-replace-at-major precedent is not reversible by a late v2 patch. The corresponding source SHA (`ecb4750`) does have a deploy (`37cc26c`), but the registry it published still advertised the v3 line.
- `.well-known/ocx.json` unchanged (`{"version":1,"registry":"/systematic/index.json"}`). gh-pages root tree stable — still no `.github/` dir after 16 more deploys (Renovate config remains build-wiped since 2026-07).
- Issues #1 (CodeQL/Scorecard parity) and #3 (stale Renovate config notice) both still **open**, neither touched (#3 last updated 2026-06-26, now ~8 weeks stale). 0 open PRs; `open_issues_count` = 2.
- Deploy cadence held steady: **16 deploys 2026-08-04 → 2026-08-20** (daily-to-multi-per-day, four-deploy cluster on 2026-08-18 tracking the v3.12.0 → v3.12.2 patch train plus the off-line v2 backport).

**No Fro Bot workflow** — correct and expected; this is a build-output-only `gh-pages` deploy target, the source repo [[marcusrbrown--systematic]] carries full Fro Bot integration. No follow-up draft PR warranted.

Access note: `gh` CLI unauthenticated this run (no `GH_TOKEN`); surveyed via unauthenticated GitHub API + raw `fro.bot/systematic/` fetch + npm registry, limited to directory listings, registry/schema manifests, and issue/branch metadata per the untrusted-input constraint. Delivery mode `working-dir` — file changes only, no GitHub mutation. Touched pages: `knowledge/wiki/repos/fro-bot--systematic.md`, `knowledge/wiki/topics/opencode-plugins.md`, `knowledge/index.md`, `knowledge/log.md`.

Sources: https://github.com/fro-bot/systematic (SHA a40e5446e269953eb552aa3411d88b77ed4a5494)

## [2026-08-21 05:56] ingest | repo:fro-bot/systematic

Surveyed fro-bot/systematic and updated the control-plane wiki.

Sources: https://github.com/fro-bot/systematic

## [2026-08-22 05:00] ingest | marcusrbrown/mothership

Re-survey of `marcusrbrown/mothership` (HEAD `739f230`, prior `e7e305f` 2026-07-21). **No structural change in ~1 month** — steady-state confirmation. Updated repo page `marcusrbrown--mothership.md` additively, refreshed the index entry, appended this log.

Key findings:

- **Sole substantive commit in the interval:** Fro Bot agent pin `v0.95.0 → v0.100.0` (#58, `mrbro-bot[bot]`, 2026-08-19, SHA `7b9a281`) — ecosystem version leader, matching [[marcusrbrown--marcusrbrown]]. The `fro-bot.yaml` structural shape (triggers, concurrency key, guards, prompt routing, six autoheal categories, Rust-review-only tooling constraint, `@3.2.0` design-gate pin) is byte-identical.
- **Durable (steady-state):** 8-workflow surface, signed/notarized macOS `release.yaml` pipeline (protected `release` env, Checks-API preflight, resolved-tag-SHA discipline), `ide_*` MCP sidecar (token rendezvous), dockview panel model, Changesets + `version.yml`, script-driven release settings (`apply-/verify-release-settings.ts` + rulesets + CODEOWNERS), all eight AGENTS.md invariants.
- **Manifest pins byte-identical:** TS 5.8.3, Vite 7.3.6, `@biomejs/biome` 1.9.4, `@fro.bot/space-bus` 0.14.0, `@modelcontextprotocol/sdk` 1.29.0, zod ^4.4.3, dockview ^7.0.2, React 19.1, `@changesets/cli` 2.31.1, `@tauri-apps/cli` 2.11.4. Only types-only drift: `@types/react` 19.2.17, `@types/react-dom` 19.2.3, `@vitejs/plugin-react` 4.7.0.
- **Confirmed exact pins:** `github/codeql-action@v4.37.0`, `ossf/scorecard-action@v2.4.3` (`permissions: read-all`), Renovate reusable `bfra-me/.github@v4.16.37`, config `marcusrbrown/renovate-config#5.2.4`, Bun `1.3.14`. `.impeccable/config.json` holds a single exception: `bounce-easing` for the `cubic-bezier(0.34, 1.56, 0.64, 1)` `--ease-spring` brand token.
- **Standing threads (escalating):** Renovate live ~1 month but the TS 6 / Biome 2 sweep is untouched and `@fro.bot/space-bus` is held at 0.14.0 despite 0.15.0 being live ([[fro-bot--space-bus]] 2026-08-04) — automation present, majors not driven. No `v*.*.*` tag shipped yet (still `0.1.0` across `package.json`/`Cargo.toml`/`tauri.conf.json`); release apparatus untested against a real published tag. Still no Probot Settings (script-driven posture); Rust CodeQL deferred pending a macOS build lane. Open issues 6→7.

**Fro Bot workflow present and active** (`fro-bot/agent@v0.100.0`) — no onboarding draft PR warranted.

Access note: `gh` CLI unauthenticated this run (no `GH_TOKEN`); surveyed via unauthenticated GitHub REST API + raw `raw.githubusercontent.com` fetches, limited to directory listings, README, manifest files, and workflow files per the untrusted-input constraint; no repo code executed. Delivery mode `working-dir` — file changes only, no GitHub mutation. Touched pages: `knowledge/wiki/repos/marcusrbrown--mothership.md`, `knowledge/index.md`, `knowledge/log.md`.

Sources: https://github.com/marcusrbrown/mothership (SHA 739f23065e786f59a91c5fd9164edb1a5e0bb847)

## [2026-08-22 05:50] ingest | repo:marcusrbrown/mothership

Surveyed marcusrbrown/mothership and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/mothership

## [2026-08-23 02:00] ingest | marcusrbrown/marcusrbrown.github.io

No-op re-survey of the *name* `marcusrbrown/marcusrbrown.github.io`, which resolves to repo id `1174807412` (the mrbro.dev developer portfolio, canonical [[marcusrbrown--mrbro-dev]]) — not the brand site (id `1021912280`, now [[marcusrbrown--marcusrbrown-com]]). Name-collision binding unchanged since 2026-07-20. Updated repo page `marcusrbrown--marcusrbrown-github-io.md` (new Delta Log + Survey History row + source entry, `updated` → 2026-08-23) and the `index.md` catalog entry.

Findings:

- `main` HEAD **still frozen at `9e54dbc`** (`fix(analytics): preserve umami pageview context (#257)`, 2026-07-31) — 23 days, no trunk drift. `pushed_at` 2026-08-22 = PR-branch pushes only; `updated_at` still 2026-07-31. Because the tree is frozen, no durable delta on the canonical [[marcusrbrown--mrbro-dev]] page.
- Queue delta: daily-report renumber #282 → #286, **plus new PR #283 (`docs: correct automation script count`, author `fro-bot`, created 2026-08-21, `mergeable_state: unstable`) — a byte-title duplicate of the still-open #254 of the same title.** Open PRs now 5, up from 4 (#283/#266/#263/#254/#253), none merged since 2026-08-07. Open issues 5 (#286/#271/#270/#261/#258/#212) + #1 Dependency Dashboard. `open_issues_count` 12 (was 11).
- The propose-without-merge / report-without-remediation pattern (flagged since 2026-06-12) has compounded into **re-derivation**: the autoheal daemon regenerated its own unmerged #254 docs fix as #283 rather than noticing the open one, while the security-remediation PR #266 stays unmerged against a 23-day-frozen trunk.
- Fro Bot workflow present and active (`fro-bot/agent@a4976f4 # v0.93.1`, single `30 3` daily oversight+autoheal cron, 8 workflows, Renovate #5.2.7, pnpm 11.1.3 / Node >=24, `pnpm.overrides` empty, name `mrbro.dev`) — **no onboarding follow-up draft PR warranted for this name.**
- `gh` credential gap again (unauthenticated GitHub API + raw fetch only) — the same authenticated-access gap the current occupant's own issue #212 tracks.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io (SHA 9e54dbcfb43b9c850c321b22a1c5ea945fa224bf)

## [2026-08-23 05:49] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-08-23 12:00] ingest | marcusrbrown/marcusrbrown.github.io

Second same-day survey (dispatch re-run) of the *name* `marcusrbrown/marcusrbrown.github.io` — resolves to repo id `1174807412` (the mrbro.dev developer portfolio, canonical page [[marcusrbrown--mrbro-dev]]), not the brand site (id `1021912280`, now [[marcusrbrown--marcusrbrown-com]]). Byte-identical to the earlier 2026-08-23 pass; recorded as a confirming pass to keep the source/access chain continuous.

- `main` HEAD still `9e54dbc` (`fix(analytics): preserve umami pageview context (#257)`, 2026-07-31T21:42:11Z) — trunk frozen 23 days; `pushed_at` 2026-08-22T07:03:10Z (PR-branch pushes only), `updated_at` still 2026-07-31. No tree-level drift → no durable delta on [[marcusrbrown--mrbro-dev]].
- Queue unchanged from the earlier same-day pass: open issues 5 (#286 Daily Fro Bot Report / #271 / #270 / #261 / #258 / #212) + #1 Dependency Dashboard; open PRs 5 (#283 / #266 / #263 / #254 / #253). The duplicate docs PR **#283 vs #254** (both `docs: correct automation script count`) still stands, none merged since 2026-08-07. `open_issues_count` 12, stars 1.
- Fro Bot workflow present and active (`fro-bot/agent@a4976f4 # v0.93.1`, single `30 3` daily oversight+autoheal cron, 8 workflows, Renovate #5.2.7, pnpm 11.1.3 / Node >=24, `pnpm.overrides` empty, name `mrbro.dev`) — **no onboarding follow-up draft PR warranted for this name.**
- Verified via unauthenticated `api.github.com` (repo + issues + `commits/main`); `GH_TOKEN` unset — the same access gap the current occupant's issue #212 tracks.
- Touched pages: `knowledge/wiki/repos/marcusrbrown--marcusrbrown-github-io.md` (delta log + Survey History row), `knowledge/index.md` (same-day-pass note).

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io (SHA 9e54dbcfb43b9c850c321b22a1c5ea945fa224bf)

## [2026-08-23 05:54] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-08-24 06:00] ingest | marcusrbrown/marcusrbrown.github.io

No-op re-survey of the *name* `marcusrbrown/marcusrbrown.github.io`, which resolves to repo id `1174807412` (the mrbro.dev developer portfolio, canonical [[marcusrbrown--mrbro-dev]]) — not the brand site (id `1021912280`, now [[marcusrbrown--marcusrbrown-com]]). Name-collision binding unchanged since 2026-07-20. Updated repo page `marcusrbrown--marcusrbrown-github-io.md` (new Delta Log 2026-08-24 + Survey History row + `accessed: 2026-08-24` source, `updated` → 2026-08-24) and the `index.md` catalog entry.

Findings:

- `main` HEAD **still frozen at `9e54dbc`** (`fix(analytics): preserve umami pageview context (#257)`, 2026-07-31) — 24 days, no trunk drift. `pushed_at` 2026-08-24T03:54:43Z = PR-branch pushes only; `updated_at` still 2026-07-31. Because the tree is frozen, no durable delta on the canonical [[marcusrbrown--mrbro-dev]] page.
- Queue delta since 2026-08-23: daily-report renumber #286 → #288, **plus new self-filed issue #287 (`ci: remove unused E2E contents write permission`, author `fro-bot`)** — the fourth CI least-privilege item in a month, joining #271/#270/#261. Open issues 6 (#288/#287/#271/#270/#261/#258/#212) + #1 Dependency Dashboard. Open PRs steady at 5, all carried, none merged since 2026-08-07 (#283 docs-dup / #266 / #263 / #254 / #253) — the #283-vs-#254 docs duplicate still stands. `open_issues_count` 13 (was 12).
- The propose-without-merge / report-without-remediation pattern (flagged since 2026-06-12) is now fully hardened: the daemon keeps *filing* new CI-tightening work (#287) while its existing proposed fixes (#266 security, #263/#254/#283 docs) stay unmerged against a 24-day-frozen trunk.
- Fro Bot workflow present and active (`fro-bot/agent@a4976f4 # v0.93.1`, single `30 3` daily oversight+autoheal cron, 8 workflows, Renovate #5.2.7, pnpm 11.1.3 / Node >=24, `pnpm.overrides` empty, name `mrbro.dev`) — **no onboarding follow-up draft PR warranted for this name.**
- Access note: `gh` CLI unauthenticated again this run (`GH_TOKEN` unset; refuses without it) — the same authenticated-access gap the current occupant's own issue #212 tracks. Surveyed via unauthenticated `api.github.com` (repo + issues + `commits/main`) + `raw.githubusercontent.com`, limited to directory listings, README/manifest/workflow files per the untrusted-input constraint. Delivery mode `working-dir` — file changes only, no GitHub mutation. Public-only invariant satisfied (repo verified public via API; `sources[].url` declares exact public owner/repo).

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io (SHA 9e54dbcfb43b9c850c321b22a1c5ea945fa224bf)

## [2026-08-24 06:01] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-08-25 00:00] ingest | marcusrbrown/opencode-copilot-delegate

Re-survey of `marcusrbrown/opencode-copilot-delegate` (HEAD `c6c055d906b8df3de5f371221daf930c8bd49f99`, 2026-08-23). Updated repo page `marcusrbrown--opencode-copilot-delegate.md`, topic page `opencode-plugins.md`, and `index.md` (repo + topic catalog lines). Reads limited to the GitHub API (repo metadata, commit list, open issues/PRs) plus `package.json` and `mise.toml` at HEAD — repo is public (`visibility: public`), confirmed before any ingest.

Delta from prior survey (SHA `61bc146`, 2026-07-24):

- **Still v0.12.1 — 5th straight steady-release survey; no source-tree/tool change.** Every commit in the window is `mrbro-bot[bot]` Renovate automerge; no human `marcusrbrown` commit landed. Pure dependency-churn + autoheal.
- **Bun 1.3.14 → 1.4.0** (#370) — first Bun-minor crossing in the survey series.
- Biome 2.5.4 → **2.5.9**; `@opencode-ai/plugin` dev pin 1.18.4 → **1.18.19**; `opencode-ai` mise 1.18.4 → **1.18.19**; `@github/copilot` CLI 1.0.73 → **1.0.80**; `solid-js` 1.9.14 → **1.9.15**.
- `bfra-me/.github` reusable → **v4.19.0** (#367 v4.18.0 → #369 v4.19.0); Fro Bot agent **v0.94.2 → v0.105.0** (SHA `335e4f8`, ~11 minors in a month, crossing cosmetic v0.100 while still 0.x, HEAD is bump #376).
- New devDeps surfaced in manifest: `@types/bun` **1.3.14**, `@types/babel__core` **7.20.5**.
- Unchanged: TypeScript **7.0.2**, `@types/node` **24.13.3** (24.x LTS), zod **^4.3.0**, `@opentui/*` runtime **0.2.7**, `@changesets/cli` **2.31.1**.
- **New fro-bot autoheal PR #335** carries the stale Renovate `@opentui/*` 0.4.x branch (#135, `0.4.3`) forward to `0.4.5` as a fro-bot-managed branch with an `overrides.@opentui/core` entry (collapses duplicate `@opentui/core` branded type identities that break `bun run typecheck`) + patch changeset. Generalized into `opencode-plugins.md` as the **single-root type-identity override** rule (same class as the zod TS2883 `overrides` fix).
- Biome schema-vs-CLI drift is now a durable recurring pattern: #302 (2.5.4) resolved → #332 targets 2.5.8 → newest bundle #377 already queues 2.5.9 → 2.5.10.
- Open count steady at 9 (6 PRs #377/#335/#332/#278/#241/#135 + 3 issues #38/#26/#25). GH Actions majors #276/#277 merged since prior survey.
- Fro Bot workflow present and active (`fro-bot.yaml`, six workflows) — no onboarding PR needed.
- No contradictions with prior ingest; all architectural narrative confirmed unchanged at v0.12.1.

Sources: https://github.com/marcusrbrown/opencode-copilot-delegate (SHA c6c055d906b8df3de5f371221daf930c8bd49f99)

## [2026-08-25 05:56] ingest | repo:marcusrbrown/opencode-copilot-delegate

Surveyed marcusrbrown/opencode-copilot-delegate and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/opencode-copilot-delegate

## [2026-08-26 06:00] ingest | marcusrbrown/.dotfiles

Re-survey of `marcusrbrown/.dotfiles` (HEAD `347958930a27f22f630996c1d0d65e02416218f0`, 2026-08-26; HEAD commit `ci: run the script tests on macOS as well as Linux` #2432). Repo confirmed public (`private: false`) before any ingest. Reads limited to the GitHub API (repo metadata, HEAD commit, languages, open issues/PRs, directory listings) plus README/manifest/workflow/config files at HEAD: `.config/mise/config.toml`, `.config/opencode/{opencode.json,tui.json,systematic.jsonc,oh-my-opencode-slim.jsonc}`, `.github/workflows/{main,fro-bot}.yaml`, `.github/renovate.json5`, `.devcontainer/devcontainer.json`. Updated repo page `marcusrbrown--dotfiles.md`, topic page `dotfiles.md`, and `index.md` (repo catalog line).

Delta from prior survey (SHA `cd03ad8`, 2026-07-27):

- **New CI Script Tests matrix (structural).** `main.yaml` gained a `script-tests-matrix` job on `[ubuntu-latest, macos-latest]` (`fail-fast: false`) running `bun test opencode-doctor.test.ts` + `ollama-distill.test.ts` (Bun 1.4.0 via `oven-sh/setup-bun@v2.2.0`) under `.config/opencode/scripts`, plus a `script-tests` aggregator job (`if: always()`) collapsing per-leg names into one stable status context for branch protection. First CI unit-test surface for the repo's operational scripts and first macOS CI leg; scripts dir gained `lib/` + `tsconfig.json`. Required checks on `main` now include **Script Tests**.
- **Two July decisions reverted.** OMO-slim active preset flipped back `openai` → `mixed` (plugin 2.2.8 → 2.2.11), Anthropic seat migrated to **`anthropic/claude-opus-5`** (mixed orchestrator, variant high). And **`opencode-copilot-delegate@0.12.1` returned to `opencode.json`** (dropped 2026-07-10) — plugin-driven + skill-driven Copilot delegation now coexist. Contradictions noted inline against the prior page's framing.
- **mise tool-set removals.** Stock `opencode-ai`, `puppeteer`, `vibe-tools` all dropped from `[tools]`; `pipx` pinned (1.16.7). `@fro.bot/harness` 1.18.5 → **1.18.21-harness.22dee0ee** is now the sole OpenCode CLI. Bumps: node 24.19.0, npm 11.19.0, bun 1.4.0, pnpm 11.22.0, python 3.14.7, deno 2.9.5, rust 1.98.0, go 1.27.0, biome 2.5.10, tsx 4.23.12, playwright 1.62.1, copilot 1.0.80, agent-browser 0.34.0, skills 1.5.23, ocx 2.0.15, pyright 1.1.413, cargo-binstall 1.22.0, prettier-config 0.16.11.
- **MCP set 3 → 2.** `websearch` (Exa) removed; `grep_app` renamed `gh_grep` (same URL). OMO-slim librarian MCP arrays updated in lockstep (no stale ref this time).
- **Plugin bumps.** systematic 3.3.0 → **3.15.0** (steady v3 minor; cross-confirmed at fro-bot--systematic), auth 1.18.0 → 1.19.1, openai-auth 0.4.3 → 0.6.3, magic-context 0.33.0 → 0.38.1, aft 0.48.1 → 0.52.1.
- **systematic.jsonc retuned:** +`workflow` category (`opencode-go/gpt-5.6-luna`), review seat moved off `openai/gpt-5.5` → Copilot `gpt-5.4-mini`, systematic-implementer → `opencode-go/gpt-5.6-luna` (variant high, temp dropped), new top-level `workflow_guard: { mode: protected, debug: false }`.
- **`.config/opencode/skills/` grew 6 → 11** (+`deepwork`, `oh-my-opencode-slim`, `reflect`, `verification-planning`, `worktrees`). `fast-generic` model is now a fallback array `["openai/gpt-5.3-codex-spark", "github-copilot/gpt-5.4-mini"]`.
- Fro Bot agent workflow **v0.95.0 → v0.105.0** (SHA `335e4f8`, crosses cosmetic v0.100); single daily `30 15` cron; `actions/checkout` holds v7.0.1; mise-action v4.2.0 → v4.3.0, MISE_VERSION 2026.7.5 → 2026.8.14; Renovate preset `#5.2.0` → `#5.2.12`, automerge preset `#5.2.1` → `#5.2.7`. Devcontainer base 2.1.9 unchanged.
- **License still undetectable** (License API + `/license` both 404; no LICENSE file) — 5th consecutive survey. Stars 20 (flat); open issues 5 → 6 (new #2434 "docs/ allowlist entries don't take effect"); `open_issues_count` 7 = 6 issues + 1 PR (#2433 AFT runbook).
- Fro Bot workflow present and active — no onboarding PR needed.

Sources: https://github.com/marcusrbrown/.dotfiles (SHA 347958930a27f22f630996c1d0d65e02416218f0)

## [2026-08-26 06:01] ingest | repo:marcusrbrown/.dotfiles

Surveyed marcusrbrown/.dotfiles and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/.dotfiles

## [2026-08-28 00:00] ingest | repo:marcusrbrown/marcusrbrown.github.io

No-op re-survey. A survey of the *name* `marcusrbrown/marcusrbrown.github.io` again resolves to repo **id `1174807412`** — the mrbro.dev developer portfolio (canonical [[marcusrbrown--mrbro-dev]]), not the brand site (id `1021912280`, now [[marcusrbrown--marcusrbrown-com]]). The name-collision the 2026-07-13 header warned of holds steady since 2026-07-20.

`main` HEAD is **still `9e54dbc`** (`fix(analytics): preserve umami pageview context (#257)`, 2026-07-31) — frozen 28 days. `pushed_at` advanced to `2026-08-27T10:00:48Z` (PR-branch pushes only), `updated_at` still 2026-07-31. No tree-level drift: 8 workflows, single-file three-mode Fro Bot design, single `30 3` daily oversight+autoheal cron all hold. Agent pin steady `fro-bot/agent@a4976f4 # v0.93.1`; pnpm 11.1.3 / Node >=24; `pnpm.overrides` empty (ledger consolidated in `pnpm-workspace.yaml`); Renovate `#5.2.7`.

Only queue motion since 2026-08-24 is the daily-report renumber #288 → #291 (`Daily Fro Bot Report — 2026-08-27 (UTC)`). Substantive backlog byte-identical: open issues 6 (#291/#287/#271/#270/#261/#258/#212) + #1 Dependency Dashboard; open PRs 5, all carried, none merged since 2026-08-07 (#283 docs-duplicate / #266 security-remediation ~21d unmerged / #263/#254/#253); `open_issues_count` 13 (unchanged). The #283-vs-#254 docs duplicate still stands. Propose-without-merge pattern fully hardened; this cycle even quieter — no new self-filed issue.

Because the tree is frozen, no durable delta landed on [[marcusrbrown--mrbro-dev]]. Recorded the collision-confirm delta + survey-history row on [[marcusrbrown--marcusrbrown-github-io]] to keep the source/access chain continuous. Fro Bot workflow present and active — no onboarding follow-up draft PR warranted. `gh` credential gap again (`GH_TOKEN` unset; unauthenticated GitHub API + raw fetch only).

Pages touched: knowledge/wiki/repos/marcusrbrown--marcusrbrown-github-io.md, knowledge/index.md, knowledge/log.md

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io (SHA 9e54dbcfb43b9c850c321b22a1c5ea945fa224bf)

## [2026-08-27 16:37] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-08-28 12:00] ingest | repo:marcusrbrown/marcusrbrown.github.io

No-op re-survey (second same-day dispatch after the 2026-08-28 00:00 pass). A survey of the *name* `marcusrbrown/marcusrbrown.github.io` again resolves to repo **id `1174807412`** — the mrbro.dev developer portfolio (canonical [[marcusrbrown--mrbro-dev]]), not the brand site (id `1021912280`, now [[marcusrbrown--marcusrbrown-com]]). The name-collision holds steady since 2026-07-20.

`main` HEAD **byte-identical to the earlier pass**: still `9e54dbc` (`fix(analytics): preserve umami pageview context (#257)`, 2026-07-31) — frozen 28 days. `pushed_at` `2026-08-27T10:00:48Z` (PR-branch pushes only), `updated_at` still 2026-07-31, `open_issues_count` 13, stars 1. No tree drift: 8 workflows, single-file three-mode Fro Bot, single `30 3` cron; agent pin `fro-bot/agent@a4976f4 # v0.93.1`; pnpm 11.1.3 / Node >=24; `pnpm.overrides` empty; Renovate `#5.2.7`.

Queue unchanged from the earlier pass: open issues 6 (#291 daily report / #287 / #271 / #270 / #261 / #258 / #212) + #1; open PRs 5, all carried, none merged since 2026-08-07 (#283 docs-duplicate / #266 security-remediation ~21d unmerged / #263/#254/#253). This pass additionally read the #291 report body — the daemon's own summary corroborates the stall: CI failed all 9 completed weekly runs on a shared `pnpm audit` root cause (7 high advisories across fast-uri/ip-address/brace-expansion/js-yaml/extract-zip/nanoid/postcss), #266 is the open remediation, and the report notes the agent pinned at v0.93.1 while v0.105.0 is current (Renovate owns the bump).

Because the tree is frozen, no durable delta landed on [[marcusrbrown--mrbro-dev]]. Appended a "Second same-day pass" note to the 2026-08-28 delta log on [[marcusrbrown--marcusrbrown-github-io]] + a source row to keep the access chain continuous. Fro Bot workflow present and active — no onboarding follow-up draft PR warranted. `gh` credential gap again (`GH_TOKEN` unset; unauthenticated GitHub API + raw fetch only).

Pages touched: knowledge/wiki/repos/marcusrbrown--marcusrbrown-github-io.md, knowledge/index.md, knowledge/log.md

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io (SHA 9e54dbcfb43b9c850c321b22a1c5ea945fa224bf)

## [2026-08-27 16:40] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-08-29 00:00] ingest | marcusrbrown/marcusrbrown.github.io

No-op re-survey of the *name* `marcusrbrown/marcusrbrown.github.io` (SHA `9e54dbc`, unchanged). The name resolves to repo **id `1174807412`** — the **mrbro.dev developer portfolio** (canonical [[marcusrbrown--mrbro-dev]]), not the brand site (id `1021912280`, now [[marcusrbrown--marcusrbrown-com]]). The name-to-repo binding is unchanged since 2026-07-20 — collision holds. Updated repo page `marcusrbrown--marcusrbrown-github-io.md` (new Delta Log + Survey History row + frontmatter `updated`/source) and `index.md`. No topic/entity/comparison pages warranted; tree is frozen so no durable delta lands on the canonical [[marcusrbrown--mrbro-dev]] page.

Key findings:

- `main` HEAD **still `9e54dbc`** (`fix(analytics): preserve umami pageview context (#257)`, 2026-07-31T21:42:11Z) — trunk frozen **29 days**; `updated_at` still 2026-07-31, `pushed_at` 2026-08-28T10:11 (PR-branch pushes only). No tree-level drift.
- Queue delta since 2026-08-28: daily-report renumber #291 → **#292** (`Daily Fro Bot Report — 2026-08-28 (UTC)`), plus the **legacy rolling `#162 Daily Autohealing Report`** (from 2026-05-04, pre-#234 consolidation) re-entering the open listing after a daily-autoheal touch (updated 2026-08-28T06:12). This ticks API `open_issues_count` 13 → **14** — not new work.
- Open issues 7 (#292 / #287 `ci: remove unused E2E contents write permission` / #271 / #270 / #261 / #258 / #212 — all carried; + #162 legacy autoheal-report) + #1 Dependency Dashboard (`mrbro-bot[bot]`). Open PRs 4, all carried, none merged since 2026-08-07 (#283 docs-duplicate / #266 `fix(security): remediate high audit advisories` ~23d unmerged / #263 / #254 / #253). The #283-vs-#254 docs duplicate for one "correct automation script count" fix still stands.
- The report-without-remediation / propose-without-merge pattern (first flagged 2026-06-12) remains fully hardened: 29 days of a frozen trunk, security PR #266 unmerged ~23 days, self-duplicated docs PR, four-item CI least-privilege issue cluster (#287/#271/#270/#261). The daemon audits and drafts; nobody promotes.
- `fro-bot.yaml` + `package.json` re-read at HEAD: agent pin steady `fro-bot/agent@a4976f4 # v0.93.1`, single `30 3 * * *` daily oversight+autoheal cron (#234 consolidation holds), `response-mode: none`, `Validate review mode inputs` + fork guard + category-10 Upstream Modernization Watch (Sundays UTC, `IS_SUNDAY_UTC` step-output). 8 workflows; Renovate `#5.2.7`; name `mrbro.dev`, `packageManager pnpm@11.1.3`, `engines.node >=24.0.0`, `pnpm.overrides` empty. Fro Bot workflow present and active — **no onboarding follow-up draft PR warranted for this name.**
- `gh` credential gap again (`GH_TOKEN` unset; unauthenticated GitHub API + raw fetch only) — the same authenticated-access gap the current occupant's own issue #212 tracks. No new facts about the *brand site* (id `1021912280`) observable through this name; defer to [[marcusrbrown--marcusrbrown-com]].

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io (SHA 9e54dbcfb43b9c850c321b22a1c5ea945fa224bf)

## [2026-08-28 17:33] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-08-29 00:00] ingest | marcusrbrown/sparkle

Re-survey of `marcusrbrown/sparkle` (SHA `8508b71`, up from `9c215ee` 2026-07-28). Public repo confirmed (`private: false`). Updated repo page `marcusrbrown--sparkle.md` (frontmatter `updated`/new source, Overview facts, 2026-08-29 toolchain-drift note, Fro Bot agent version, Active Perpetual Issues, two new Notable Patterns, new Open PRs/Issues survey block, Survey History row) and the `index.md` sparkle entry. No new topic/entity/comparison pages warranted — the deltas are version churn plus autoheal-queue dynamics already covered by existing pages.

Reads limited to directory listings, README/manifest/workflow files, and the public GitHub API (unauthenticated; `gh` had no token — `GH_TOKEN` unset, same credential gap tracked across the portfolio).

Delta from prior survey (SHA `9c215ee`, 2026-07-28):

- **No structural change** — 7 workflows (`fro-bot.yaml` present), `apps/`+`packages/` layout, and the three inline fro-bot prompts (PR review / maintenance / autoheal categories 1–8) all durable.
- **Fro Bot agent bumped v0.95.0 → v0.105.1** (`fro-bot/agent@e9501a9`, crosses cosmetic v0.100); `actions/checkout@d23441a` v6.1.0 and both crons (05:00 autoheal / 17:00 maintenance) unchanged.
- Toolchain: pnpm `11.17.0` → **`11.24.0`**; turbo `2.10.7` → **`2.10.12`**; tsx `4.23.1` → **`4.23.12`**; `@axe-core/cli` `4.12.1` → `4.13.0`; `@bfra.me/eslint-config` `0.51.1` → `0.51.2`, `@bfra.me/prettier-config` `0.16.9` → `0.16.11` (`120-proof`), `@bfra.me/tsconfig` `0.13.1` → `0.13.2`; `.node-version` `24.18.0` → **`24.20.0`**. TypeScript 5.9.3, eslint 9.39.5, prettier 3.9.6, tsdown 0.16.8, `@changesets/cli` 2.31.1 unchanged. Strict-mode TS + ESM-only invariants hold. Renovate preset `#5.2.9` → **`#5.2.12`**.
- **Open PR queue quadrupled 3 → 15 — 13 fro-bot autoheal-authored, none merging:** six `chore(lint)` auto-fix PRs (#1787, #1816, #1883, #1886, #1891, #1914), four security `pnpm.overrides` (#1838 adm-zip `GHSA-xcpc-8h2w-3j85`, #1862 postcss, #1866 brace-expansion, #1904 nanoid `GHSA-2v37-7h3g-55p8`), #1875 moo-dang test-utils dep, #1841 theme spacing-scale, #1844 docs font preload; plus 2 Renovate (#1812 typedoc, #1956 eslint-config). Textbook **propose-without-merge** backlog — the daemon opens fixes reliably but the human merge gate hasn't drained the queue; six near-identical lint-fix PRs stack without supersede.
- Open non-PR issues 7 → 9: new **#1937** (convention drift — residual `any`/`@ts-expect-error`/non-Error class in `src/`) and **#1940** (moo-dang flaky — `turbo.json` package-specific build-task aliases missing from most `package.json` scripts, the Turbo-side twin of the recurring moo-dang cross-package build-reachability class after #1681/#1875). Steady-state issues (#1664/#1665/#1666/#212/#876) plus carried #1799/#1800 persist.
- **#1800 "llms.txt drift" still OPEN across three surveys** — `llms.txt` still text-declares `packageManager: pnpm@10.33.4` (now a full major + fourteen minors behind actual `11.24.0`) and names Node only as `24.x`. The category-3 autoheal check flags-but-does-not-heal; remediation waits on a human closing the loop.
- **Fro Bot workflow present and active** — no onboarding follow-up draft PR warranted.

Sources: https://github.com/marcusrbrown/sparkle (SHA 8508b7163202f2e547864b5419ab25253e55191c)

## [2026-08-29 11:47] ingest | repo:marcusrbrown/sparkle

Surveyed marcusrbrown/sparkle and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/sparkle

## [2026-08-30 00:00] ingest | marcusrbrown/dev-like

Third survey of `marcusrbrown/dev-like` (HEAD `218aa444`, up from `a2a30b6` 2026-07-31). Public confirmed (`private: false`, id `1297795539`). Updated repo page `marcusrbrown--dev-like.md` (frontmatter `updated`/new source, Overview re-verification note, DESIGN.md correction, new invariant-sheet/institutional-memory section, `evals/triggers/` subsection, full 2026-08-30 Delta Log, four new Notable Patterns, rewritten Open Threads, Survey History row), topic page `github-actions-ci.md` (two new pattern sections + dev-like agent-pin row + two prompt boundaries), and `index.md`. Reads limited to directory listings, README/manifest/workflow files, and the unauthenticated public GitHub API — `gh` had no token (`GH_TOKEN` unset), the fleet-wide credential gap.

Headline: **steady state — the tree did not move.**

- **30 commits since 2026-07-31, every one a `mrbro-bot[bot]` Renovate automerge.** Zero human commits, zero feature commits. Recursive blob path list is **byte-identical** at `a2a30b6` and `218aa444` (135 files each). `ci.yaml`, `site.yaml`, `link-check.yaml`, `renovate.json5`, `settings.yml`, `package.json`, `README.md`, `AGENTS.md`, `CHANGELOG.md`, `CONTRIBUTING.md`, `registry/index.json` all diff clean; `fro-bot.yaml` differs on exactly one line (the agent pin).
- Pin deltas only: `fro-bot/agent` **v0.96.0 → v0.105.1** (`e9501a9`, 12 bumps, crosses cosmetic v0.100, ties the fleet front); `bfra-me/.github` reusable workflows **v4.16.42 → v4.22.0** (12 minors, both `renovate.yaml` and `update-repo-settings.yaml`); `npm` 11.18.0 → 11.19.0 (release OIDC prereq); `playwright` 1.62.0 → 1.62.1 (docs devDep). Zero runtime deps holds — third consecutive survey.
- **Publish drought ~40 days.** npm `dist-tags.latest` still `0.4.1`, published 2026-07-20; all six releases (`0.1.1` → `0.4.1`) landed in a 9-day burst 07-11 → 07-20. Dual tag scheme confirmed (`v0.4.1` + `dev-like@0.4.1` on the same SHA — the `alias-release.ts` step). Registry frozen at **5 profiles** with every `updated` field unchanged; still no community PR, still one `person` entry (`theo`). `site.yaml` dormant since 2026-08-03 (path-filtered, nothing to rebuild).
- **Queue inverted vs the fleet: 0 open PRs**, 2 open issues (#41 Dependency Dashboard, #10 rolling `Fro Bot Autoheal`). Every Renovate PR (#65–#94) opened and merged, mostly same-day. This is the inverse of the propose-without-merge backlogs at [[marcusrbrown--sparkle]] (15 open) and [[marcusrbrown--mrbro-dev]] (4 carried, trunk frozen 29 days). Same daemon, same operator — the discriminator is surface area plus automerge coverage, not agent productivity. Recorded as a control case.
- **Converged autoheal:** rolling issue #10 carries **53 comments** over ~6 weeks of daily runs, every recent verdict "No safe fix found. Repo remains healthy. No PR opened." Sampled runs walk the four-category strict-order ladder and terminate clean; Dependabot shows 4 historical alerts (Astro XSS ×3, sharp/libvips) all fixed, zero open; `bun run validate` passes. Cataloged in [[github-actions-ci]] as the **null-verdict-as-first-class-outcome** pattern — the prompt explicitly grants "no safe fix → update the rolling issue, don't open a PR", which removes the pressure that produces speculative/duplicate PRs elsewhere.
- **New finding (agent-delivery footgun):** the 2026-08-26 autoheal comment on #10 has a body that is, in full, the literal 40-char string `@/tmp/opencode/autoheal-comment-final.md`. `gh issue comment --body` does not expand `@path`; `--body-file` reads from disk. A full report was silently replaced by a dangling pointer, step exited 0, CI green. Generalized into [[github-actions-ci]] with mitigation guidance (prefer `--body-file`/stdin; assert the body doesn't start with `@`).
- **New finding (validation gap):** `registry/index.json` declares `"$schema": "./schema/index.schema.json"`, but only `registry/schema/entry.schema.json` exists (raw URL 404s). `scripts/validate.mjs` never resolves `$schema`; `scripts/check-links.mjs` only checks `https://` provenance URLs from `entry.json`/`profile.md`. So autoheal category 3 ("schema/generated drift") has reported clean across all 53 runs over a dangling pointer. Low severity (editor hint, not a validation dependency — the enforced per-entry schema carries the `person` → `stated`-or-better `allOf`), but it is an invariant enforcer that skips its own manifest.
- **Contradiction recorded (not overwritten):** the 2026-07-31 page's section "Ecosystem constraints captured in DESIGN.md" describes a file that was already **absent** at `a2a30b6`. `DESIGN.md` and `LAUNCH.md` exist at the initial SHA `c7defd9` (2026-07-12, 31 blobs) but not at `a2a30b6` or `218aa444`. The prior survey carried the section forward unverified. Retained the ecosystem facts as dated July-2026 design context with an explicit correction banner rather than deleting durable knowledge.
- **Recorded late (present since ≤2026-07-31, previously unrecorded):** `AGENTS.md` is a compact **15-line invariant sheet** (four-artifact identity, zero-deps, validator-enforced consent floor, provenance non-negotiable, design-for-deletion, pointer to `docs/solutions/`) — the inline Fro Bot prompts are longer than the file they defer to. `docs/solutions/` is a **9-doc compound-docs corpus** across `best-practices`/`integration-issues`/`test-failures`/`workflow-issues` with `module`/`tags`/`problem_type` frontmatter — the same convention `fro-bot/.github` itself uses, arrived at independently. A **second eval harness** `evals/triggers/` runs description-only trigger/skip judging (10 should-trigger + 10 adversarial near-miss × 3 reps = 60 verdicts/skill; 10/10 + 10/10, 0 unstable, for `dev-like`/`develop-like-every`/`develop-like-oxide`), a positive result balancing the paired harness's honest null. First-class OPTOUT + profile-request issue forms. Autoheal boundaries "do not re-enable Renovate" and AFT/dead-code tool-skepticism; PR-review prompt forbids invoking `ce:review`.
- **Security:** code scanning not enabled (API 404) — the no-CodeQL/Scorecard gap carries into a second survey, now corroborated by the daemon's own probe. Scorecard is the cheap remaining win; CodeQL's marginal value is genuinely low on a zero-runtime-dep, 135-file tree.
- **Fro Bot workflow present and active** (two-mode, agent v0.105.1) — no onboarding follow-up draft PR warranted.

Sources: https://github.com/marcusrbrown/dev-like (SHA 218aa444da9e7ffafffecfdbae50b6229427c6c6)

## [2026-08-29 17:28] ingest | repo:marcusrbrown/dev-like

Surveyed marcusrbrown/dev-like and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/dev-like

## [2026-08-30 11:12] ingest | repo:marcusrbrown/esphome.life

Tenth survey of `marcusrbrown/esphome.life` (HEAD `5fffe20`, up from `08ca7a9` 2026-08-01). Public confirmed (`private: false`, id `563709570`, not a fork). Updated repo page `marcusrbrown--esphome-life.md` (frontmatter `updated`/new source/expanded `related`, Overview refresh, `.cache/` added to structure table + tree-stability note, CI action pins, rewritten reusable-workflow + footgun section, Renovate preset, new Pages untracked-dependency subsection, strengthened Fro Bot recommendation, three new Notable Patterns, Survey History row), entity page `esphome.md` (new sources, ESP Web Tools gap, quantified drift + calendar-versioning root cause), topic pages `github-actions-ci.md` (two new pattern sections + related link + tag) and `probot-settings.md` (upstream `workflow_call` contract + settings-sync-that-never-syncs case), and `index.md` (stub repo entry replaced; esphome/github-actions-ci/probot-settings entries extended).

Reads limited to directory listings, README/manifest/workflow files, and the unauthenticated public GitHub API — `gh` had no token (`GH_TOKEN` unset, no `~/.config/gh`), the same fleet-wide credential gap recorded in the 2026-08-30 dev-like ingest. Delivery mode `working-dir`; no GitHub write operations attempted.

Headline: **the tree did not move, but three long-invisible defects finally resolved into specified fixes.**

- **13 commits since 2026-08-01, every one a `mrbro-bot[bot]` Renovate automerge** (#396–#408). Recursive tracked tree is **byte-identical** at `08ca7a9` and `5fffe20` (17 blobs). Device configs, `packages/olimex-bluetooth-proxy.yaml`, `static/`, `.devcontainer.json`, `.prettierrc.yaml`, `.gitignore`, `settings.yml`, and the `renovate.json5` package rule all diff clean; only `uses:`/preset/version tokens moved.
- Pin deltas: `bfra-me/.github` **v4.16.44 → v4.22.0** (SHA `b830359`) — after ~47 `v4.16.x` patch releases, **six minor boundaries in eleven days** (#402–#408, 08-17 → 08-27), absorbed as ordinary automerge churn; `JamesIves/github-pages-deploy-action` **v4.8.0 → v4.9.0** (#398), the first movement on the Pages deploy action across ten surveys; [[marcusrbrown--renovate-config]] preset `#5.2.9 → #5.2.12` (#396/#397). Prettier held at 3.9.6, `esphome/build-action` at v7.4.0, `actions/checkout` at v5.1.0.
- **New finding (footgun fix specified):** the settings-sync defect — `update-repo-settings.yaml` calling `bfra-me/.github/.github/workflows/renovate.yaml` — reaches its **seventh** confirmation, but this survey established the repair. `bfra-me/.github` ships `.github/workflows/update-repo-settings.yaml` at v4.22.0 with `on: workflow_call`, secrets `APPLICATION_ID` + `APPLICATION_PRIVATE_KEY` both `required: true`, and **zero inputs** — an exact signature match with the Renovate reusable workflow, so the fix is a single-token path swap and no other caller change. Six prior surveys flagged the symptom without pinning the diff.
- **New finding (cost measured):** Actions run history shows `Update Repo Settings` firing on the `23 12 * * *` cron **and** on every push to `main`, each run executing a full Renovate pass. So `.github/settings.yml` is never applied by this repo's own automation, and every merge to `main` triggers Renovate twice (mislabeled settings workflow's `push` + the real Renovate workflow's `workflow_run`-on-CI-success). The declared branch protection that *is* in force traces to the Probot Settings App, not to the workflow claiming to maintain it.
- **New finding (automation grooming a misconfiguration):** `update-repo-settings.yaml`'s commit history is ≥100 commits deep and every sampled entry is a `chore(deps): update bfra-me/.github` bump; the oldest reachable page hits `v4.0.9` on **2025-07-27** without reaching the introduction. SHA pinning validates the *ref*, not the *path* — Renovate has kept a wrong `uses:` target current for 13+ months, and every green bump PR reads as fresh evidence of health. Generalized into [[github-actions-ci]] with mitigation (assert a caller's `uses:` basename matches the caller's own filename), review-weighting guidance (weight by time-since-a-human-read, not churn), and a confirm-the-fix-exists rule.
- **New finding (pin drift quantified and root-caused):** ESPHome runtime pin `2025.12.7` held for a **tenth** survey (~5.6 months) while upstream `esphome/esphome` shipped **2026.8.1** (2026-08-23) — ~8 months and nine calendar-versioned minor series behind. Root cause recorded in [[esphome]]: `versioning: 'loose'` has no notion of a calver year rollover, and `separateMajorMinor: false` + `separateMinorPatch: false` removes the separate update branch that would surface `2025.12 → 2026.8` as its own PR. A package rule written to make ESPHome bumps tidier made them invisible. Generalizable: calendar-versioned upstreams and `versioning: loose` are a bad pairing; a pin that never moves under an otherwise-hot bot is a suppression signal, not a stability signal.
- **New finding (untracked runtime dependency):** `static/index.md` loads the installer widget from a hand-written `https://unpkg.com/esp-web-tools@8.0.3/dist/web/install-button.js?module` module URL. There is no `package.json`, no Renovate `customManagers` regex for it, and no SRI `integrity` attribute. Every `uses:` in this repo is SHA-pinned; the one dependency users' browsers actually execute is a third-party CDN string nobody watches. Inherited from `esphome/esphome-project-template`, so it propagates to every adopter — noted in [[esphome]] with the `customManagers` mitigation.
- **Synthesis recorded:** the three defects above are each *structurally* invisible to Renovate (valid-but-wrong path; deliberately-suppressed version range; dependency with no manifest), sitting on top of one of the fleet's cleanest dependency operations — 400+ merged PRs, **0 open PRs across every survey**, daily cadence, drain-clean queue. Cataloged in [[github-actions-ci]] as **"dependency-bot coverage is not repository health"**: a green dashboard measures the health of what the bot was pointed at, and the tidier the automation, the more confidently the untracked surface gets ignored.
- Zero-backlog queue puts esphome.life in the same drain-clean cohort as [[marcusrbrown--dev-like]] and opposite the propose-without-merge backlogs at [[marcusrbrown--sparkle]] (15 open) and [[bfra-me--works]] (12 open) — consistent with the merge-gate-plus-surface-area read: a 17-blob config repo with a four-check gate drains trivially.
- Open issues unchanged at 3 (#8 `Uplift esphome-life` 2023-06-18, #26 Dependency Dashboard 2024-02-22, #298 BPPLUG/Feit community note 2025-12-10); nothing opened or closed since 2025-12. 0 open PRs. Stars 2, forks 0, watchers 2. Repo `homepage` still unset despite the live Pages site.
- Probot `_extends: .github:common-settings.yaml` still resolves to `marcusrbrown/.github` (the 2026-07-12 correction holds; no regression to the pre-07-12 `fro-bot/.github` misattribution).
- **No Fro Bot workflow — tenth consecutive survey.** Recommendation carried forward and strengthened: this survey produced three fully-specified, actionable items that a resident autoheal daemon would plausibly have surfaced months ago. A follow-up draft PR to onboard the agent should be proposed separately.

Sources: https://github.com/marcusrbrown/esphome.life (SHA 5fffe20526f0a29abfcb198a8b82330a90f7e621); https://github.com/bfra-me/.github (tag v4.22.0, settings-sync workflow contract); https://github.com/esphome/esphome/releases/latest (2026.8.1)

## [2026-08-30 10:44] ingest | repo:marcusrbrown/esphome.life

Surveyed marcusrbrown/esphome.life and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/esphome.life

## [2026-08-31 09:15] ingest | repo:bfra-me/ha-addon-repository

Ninth survey of `bfra-me/ha-addon-repository` (HEAD `0a163c3f`, unchanged since 2026-05-16). Public confirmed (`private: false`, `visibility: public`, id `547723812`, not a fork, `is_template: true`). Updated repo page `bfra-me--ha-addon-repository.md` (frontmatter `updated`/new source/expanded tags, Identity refresh, layout-diagram completeness fix, `main.yaml` action-pin inventory, four new sections, Cross-Ecosystem row correction, Configuration/Tooling refresh, Survey History row, three new Drift Watch entries + reframed agent-lag entry), topic pages `github-actions-ci.md` (four new pattern sections + related link + tags), `home-assistant.md` (new `tempio` section + multi-arch update + related/tags), `docker-containers.md` (new `repology` custom-manager section + repo entry + related/tags), and `index.md` (repo entry rewritten; github-actions-ci/home-assistant/docker-containers entries extended).

Reads limited to directory listings, README/manifest/workflow files, and the unauthenticated public GitHub API — `gh` had no token (`GH_TOKEN` unset, `gh auth status` reports no host), the same fleet-wide credential gap recorded in the 2026-08-30 dev-like and esphome.life ingests. Delivery mode `working-dir`; no GitHub write operations attempted. `.github/corrections-context.json` read: `corrections: []`, nothing to preserve.

Headline: **the eight-survey "parked car" narrative broke in two places at once.**

- **The autoheal daemon is dead (new, primary finding).** `Fro Bot` workflow (`id 262484968`) `schedule` runs have concluded `failure` **17 consecutive times** — 2026-08-14T16:11 (run 6190) through 2026-08-30T18:40 (run 8390). Last success: 2026-08-13T16:14 (run 6186). Job breakdown on run `33328740417`: `Set up job` ✅ → `Checkout repository` ✅ → **`Run Fro Bot` ❌** at ~1m54s → post-steps ✅. The failure is inside `fro-bot/agent@v0.43.1` itself, early. Root cause **unconfirmed** (Actions logs require auth), but the shape — a ~4-month-stale pinned harness that worked for months then failed abruptly on a fixed date across every subsequent run — points at an external contract v0.43.1 can no longer satisfy. Corroborated independently: issue #554 `Daily Autohealing Report` was last updated **2026-08-13**, matching the last green run exactly, and has been static 18 days (23 comments).
- **Why nobody noticed, and the generalizable rule.** `Fro Bot` is a required status check on `main`. Branch protection evaluates checks only against a PR head SHA; the workflow's job-level `if:` skips bot-authored PRs; skipped ⇒ passing; every PR here is Renovate-authored. Scheduled runs never attach to a PR, so their `failure` is invisible to the gate. One workflow name carries two different jobs and governance observes only the one structurally incapable of failing. Cataloged in [[github-actions-ci]] as **the required check that cannot fail loudly**, with mitigations (split the schedule into its own file; `if: failure()` self-reporting; external scheduled-run health monitoring — a natural [[fro-bot--dashboard]] extension).
- **The closed loop.** The process that had been escalating the review deadlock (assigning "Tasks for Copilot" to approve the stuck PRs) has stopped, and its own fix — PR #557, `fro-bot/agent` v0.43.1 → **v0.107.0** — is parked in that same deadlock, unreviewed since 2026-05-17. Drift Watch reframed accordingly: the agent-lag entry is no longer a hygiene concern, and the cost calculus inverted (bumping is now the lower-risk option, because the status quo has zero autoheal coverage).
- **PR #556 was autoclosed unmerged after 106 days (new).** Open 2026-05-16T05:58 → closed 2026-08-30T23:14, `merged: false`, title mutated to `chore(deps): update bfra-me/.github action to v4.23.0 - autoclosed`. The update immediately reappears on Dependency Dashboard #4 under **Rate-Limited**. Nothing was fixed; the record was garbage-collected. Generalized into [[github-actions-ci]]: **PR age is not a durable record of a governance stall** — a dependency bot owns its own PR lifecycle and will recycle the evidence, so the record must live somewhere the bot does not control (this survey history being the only surviving artifact).
- **First queue-composition change since 2026-05-22.** Count still 5 because new **#561** (`bfra-me/renovate-config` preset `#5.2.1` → v5.2.7, opened 2026-08-30) took #556's slot. #557 retargeted v0.96.3 → **v0.107.0** (~64-minor jump from the pin); #558 (HA Add-ons v3.24), #559 (`docker/login-action` v4.6.0), #560 (`actions/checkout` v6.1.0) all unchanged. Combined with #556 closing the same day #561 opened, and a count pinned at exactly 5 since 2026-06-10, the parsimonious read is **`prConcurrentLimit: 5`** — the visible queue is a fixed-size window onto a growing backlog, not the backlog. Six further updates sit rate-limited (`python` 3.13.15, `dorny/paths-filter` v4.0.3, `frenck/action-addon-linter` v2.21.1, `bfra-me/.github` v4.23.0, `prettier` 3.9.6, `home-assistant/builder` 2026.06.0). The deadlock is worse than the PR list implies.
- **New Renovate "Abandoned Dependencies" dashboard section** (`abandonmentThreshold` detection): `creyD/prettier_action` (last release 2025-06-09) and `pre-commit/pre-commit-hooks` (2025-08-09). The first is the repo's *entire* Prettier gate, one of two jobs feeding the required `Lint` check.
- **Approval-gated majors nobody clicks:** `actions/checkout` v7 and `home-assistant/tempio` **v2026**. `example/Dockerfile` pins `TEMPIO_VERSION=2024.11.2` against upstream **2026.07.0** (2026-07-18) — ~21 months stale, and tempio is the **only** artifact the add-on image fetches over the network at build time (`curl -sSLf` from a GitHub release, no checksum). Same calendar-versioning trap as [[marcusrbrown--esphome-life]]'s ESPHome pin: `versioning: loose` makes `2024.11 → 2026.07` a *major*, which lands as an unchecked dashboard box instead of a PR. Recorded in [[home-assistant]] as a template-inherited property affecting every fork.
- **New finding (untracked action in the build path):** `chrisdickinson/setup-yq@fa3192ed` appears in `main.yaml`'s `build-addon` job but is **absent from Renovate's detected-dependency list** — the dashboard enumerates 9 github-actions deps for that file and setup-yq is not among them, because the bare SHA carries no `# vX.Y.Z` comment for Renovate to anchor a `currentValue` to. Upstream last pushed **2024-05-15** (~27 months), 29 stars, latest release **v1.0.0 (2019-12-30)**. It is not flagged abandoned either, since abandonment detection only covers tracked packages. The `SCHEDULE_PROMPT` names it explicitly in its category-3 sweep — the gap was seen by whoever wrote the prompt — but that sweep has been failing since 08-14. Cheapest fix is deletion: `yq` is preinstalled on `ubuntu-latest` and the job runs two trivial queries.
- **New finding (highest-privilege action is not SHA-pinned):** `home-assistant/builder@2026.03.2` is a **mutable tag** in the only job holding `permissions: packages: write` + `id-token: write` and running `--cosign`. Every other action in the repo is SHA-pinned. Both agent prompts enforce *"SHA-pinned actions (no @latest/@main/@develop)"* — a **denylist of three known-bad refs**, which a version-looking tag passes cleanly. Generalized into [[github-actions-ci]]: write the rule as a 40-hex-SHA allowlist, and note that a SHA pin *without* a version comment drops out of dependency-bot governance while looking maximally rigorous.
- **New finding (latent custom-manager bug):** `renovate.json5`'s third `customManagers` entry resolves Dockerfile `pkg=version` pins through `repology` with `depNameTemplate: 'alpine_3_20/{{package}}'`, while the add-on base images are Alpine **3.23** (aarch64/amd64) and **3.22** (armhf/armv7). Inert today (`example/Dockerfile` has no apk pins) but live the moment a forker adds one — the expected first modification to a template repo. Same wrong-target class as the mis-pathed `uses:` defect at [[marcusrbrown--esphome-life]]: syntactically valid, semantically aimed three Alpine releases behind, so every green run is evidence of nothing. Recorded in [[docker-containers]].
- **New finding (Actions run storm):** `Fro Bot` has **8,471 workflow runs** against 23 agent comments in the repo's lifetime; **40,000 total Actions runs** on a 31-blob template that has not merged a commit in 107 days; the Fro Bot run counter moved **6872 → 8378 between 08-26 and 08-28** (~1,500 runs in two days), all `skipped`. Cause: `fro-bot.yaml` listens on `issues: [opened, edited]` and `renovate.yaml` on `issues.edited`, while Renovate continuously rewrites Dependency Dashboard #4 and retargets PR bodies in the same repo — each edit dispatches both workflows, each boots a runner and then skips on a job-level bot-author guard. The guard is correct; its placement is not (no event-level "sender is not a Bot" filter exists). Generalized into [[github-actions-ci]] with mitigations (drop `edited`; consolidate guards). Note the coupling: when 99% of runs are no-ops, 17 days of scheduled failures do not stand out — the storm and the silent death are one incident from two angles.
- **No content drift.** Recursive tree at `0a163c3f` re-read: **31 blobs, byte-identical** to prior surveys. `fro-bot.yaml` (agent v0.43.1 `3ec8d72f`, cron `30 15`), `main.yaml`, `renovate.yaml`/`update-repo-settings.yaml` (both `bfra-me/.github@v4.16.16`, `71213b76`), `renovate.json5` (`#5.2.1`), `settings.yml`, `.tool-versions` (Node 22.11.0 / Python 3.13.13), `repository.yaml`, `example/{config,build}.yaml` (v1.2.2, Alpine 3.23/3.22), `example/Dockerfile`, `.pre-commit-config.yaml` (v6.0.0), `.prettierrc.yaml`, `.markdownlint-cli2.yaml`, `.gitattributes`, `.vscode/tasks.json` all diff clean.
- **Page-completeness fix (not a repo change):** the layout diagram had omitted `.gitattributes`, `.gitignore`, and `.vscode/tasks.json` since the initial survey; added with an explicit note that these predate this survey.
- **Node pin note:** `.tool-versions` Node **22.11.0** is two majors behind the fleet baseline (24.19/24.20) and has *no update path* — the `asdf` manager tracks only the `python` entry on the dashboard, so Renovate proposes nothing for Node here.
- Open issues 2 substantive (#554 static since 08-13; #4 Dependency Dashboard, `bfra-me[bot]`, touched 2026-08-31); `open_issues_count` 7 = 5 PRs + 2 issues, steady across nine surveys. Stars 2 / forks 1 / watchers 2.
- **Fro Bot workflow present** (though non-functional on the schedule trigger) — no onboarding follow-up draft PR warranted; the actionable item is merging #557, not adding a workflow.

Sources: https://github.com/bfra-me/ha-addon-repository (SHA 0a163c3fa8846704103658142fa742f40d165743); https://github.com/bfra-me/ha-addon-repository/issues/4 (Dependency Dashboard, 2026-08-31); https://github.com/bfra-me/ha-addon-repository/actions/runs/33328740417 (scheduled-run failure); https://github.com/chrisdickinson/setup-yq; https://github.com/creyD/prettier_action; https://github.com/home-assistant/builder/releases/latest (2026.06.0); https://github.com/home-assistant/tempio/releases/latest (2026.07.0)

## [2026-08-31 11:50] ingest | repo:bfra-me/ha-addon-repository

Surveyed bfra-me/ha-addon-repository and updated the control-plane wiki.

Sources: https://github.com/bfra-me/ha-addon-repository

## [2026-09-01 10:24] ingest | repo:marcusrbrown/marcusrbrown.com

Third survey of `marcusrbrown/marcusrbrown.com` (HEAD `89231800`, up from `3b863c9` 2026-08-03). Public confirmed (`private: false`, `visibility: public`, id `1021912280`, `node_id R_kgDOPOkk2A`, not a fork, not a template). Updated repo page `marcusrbrown--marcusrbrown-com.md` (frontmatter `updated`/`node_id`/new source/expanded tags + related, Overview refresh, stack-drift subsection, expanded structure diagram with blob counts, **four new sections**, CI/CD + Fro Bot + Developer Tooling rewrites, Gaps expansion, Survey History row), repo page `marcusrbrown--marcusrbrown-github-io.md` (new source + Delta Log row recording an incidental cross-observation), topic pages `github-actions-ci.md` (repo entry + **four new pattern sections** + related/tags) and `probot-settings.md` (new imperative-alternative section + related/tags), and `index.md` (repo entry rewritten; github-io, github-actions-ci and probot-settings entries extended).

Reads limited to directory listings, README/manifest/workflow files, `AGENTS.md`, and the unauthenticated public GitHub API — `gh` had no token (`GH_TOKEN`/`GITHUB_TOKEN` unset, `gh auth status` reports no host), the same fleet-wide credential gap recorded in the 2026-08-30 dev-like/esphome.life and 2026-08-31 ha-addon-repository ingests. Delivery mode `working-dir`; no GitHub write operations attempted. `.github/corrections-context.json` read: `corrections: []`, nothing to preserve.

Headline: **no structural change, and that is what makes the interval useful — it is a controlled experiment in merge governance.**

- **32 commits since 2026-08-03, every one a `mrbro-bot[bot]` Renovate automerge.** `compare` reports 7 files touched: six carrying nothing but a version token (`.github/actions/setup/action.yaml`, `.github/renovate.json5`, `.github/workflows/fro-bot.yaml`, `.github/workflows/renovate.yaml`, `package.json`, `pnpm-workspace.yaml`) plus `pnpm-lock.yaml`. **Zero `src/` changes. Zero human commits.** `fro-bot.yaml` changed by exactly one line across the whole window — the agent pin.
- Pin deltas: Fro Bot agent **v0.96.0 → v0.107.0** (`26fdb0b5`), `bfra-me/.github` reusable **v4.16.44 → v4.23.0**, [[marcusrbrown--renovate-config]] preset **`#5.2.10` → `#5.2.12`** (preset's current latest), pnpm **11.18.0 → 11.24.0**, `pnpm/action-setup` v6.0.9 → v6.0.10, `actions/checkout` v6.0.3 → v6.1.0, `@bfra.me/eslint-config` ^0.51.0 → ^0.52.0. Override ledger **flat at exactly 16** — only `fast-uri 3.1.4 → 3.1.6` and `postcss 8.5.25 → 8.5.26` moved.
- **Agent-adoption speed quantified.** `fro-bot/agent` published `v0.107.0` at 2026-08-31T04:22:09Z; the bump merged here at 04:42 — a **20-minute** release-to-merged-pin lag, across eleven agent bumps this interval. Against [[bfra-me--ha-addon-repository]], pinned at v0.43.1 with a dead autoheal daemon and its bump PR unreviewed since 2026-05-17, the same ecosystem spans ~64 minor versions.
- **Primary finding — two merge realities in one repository, sorted by authorship.** In the same 29-day window: `mrbro-bot[bot]` opened 32 PRs and merged 32; `fro-bot` has 6 PRs open 18–56 days and merged 0. Every fro-bot PR is fully green (`Quality Gate`, `Lint Code`, `Build Project`, `Type Check`, `Run Tests`, `Validate Dependencies` all `success`; the `Fro Bot` check itself resolves `skipped` via the bot-author guard, which reads as passing) and every one has `updated_at` ≈ `created_at` + ~70 seconds — created, one commit pushed, then never reviewed, commented, rebased, or closed. Not CI, not review verdict, not conflict: the only correlating variable is **which identity opened the PR**, because Renovate carries automerge from the shared preset and the agent does not. This **corrects the earlier reading of [[marcusrbrown--dev-like]]'s drain-clean queue** — that was attributed to small surface area plus a permissive gate, but here the surface area is also tiny (66 blobs, four React sections) and the gate also trivially satisfiable, and the queue is still six deep. Automerge eligibility is the dominant term. Generalized into [[github-actions-ci]] with drain options (path-allowlisted automerge, an explicit "report, don't PR" clause, or a hard cap on open agent PRs).
- **Deduplication clause failed, second confirmation.** PRs **#473 and #523** are byte-identical in title (`docs(agents): refresh stack versions`), target (`AGENTS.md`), and shape (1 commit, 1 file, `+1-1`), opened 32 days apart on differently-named branches (`chore/update-agents-stack-notes` vs `chore/refresh-agents-stack-notes`) — despite an explicit `AUTOHEAL_PROMPT` DEDUPLICATION clause. Branch-name variance defeats a natural-language same-root-cause search, and a longer queue gives it more to mis-scan. Same class as the #283-vs-#254 docs duplicate at [[marcusrbrown--mrbro-dev]]; two repos makes it a pattern: **an unmerged backlog is a duplicate-generating surface, not an inert one.** Related: the six open PRs are really two contested files (`AGENTS.md` ×3, `package.json` ×3), and the `package.json` trio propose *mutually incompatible* resolutions of the same config split-brain.
- **New finding — the autoheal loop is open at the merge step, and the loop certifies itself closed.** `AUTOHEAL_PROMPT` category 3 instructs the agent to verify `AGENTS.md` and open a corrective PR on drift; it has done so three times. Meanwhile perpetual issue #409 reports **`AGENTS.md accuracy | ✅ Current` in twelve consecutive dated sections** (2026-08-18 → 2026-09-01), justified as "Repo layout still matches the documented structure." Both halves are true: the *structure* is accurate, and the file's headline `**Stack:** React 19 + Vite 7 + TypeScript 5.6+ + pnpm 10.30+` is wrong on three counts (actual `8.1.3` / `^6` / `11.24.0`), its CI/CD table claims a push trigger and a "cross-platform matrix" `ci.yaml` does not have, and it references a nonexistent `.lighthouseci/`. The check's scope is narrower than its verdict, so the green row makes the correct, already-filed PRs look like noise — a direct contributor to the stall. Generalized into [[github-actions-ci]] as **a check's verdict must be scoped as narrowly as its evidence**, same family as "required check is green ≠ the automation works" from [[bfra-me--ha-addon-repository]].
- **New finding — a rename left dangling self-references and a name reuse re-bound them.** README's build badge targets `shields.io/.../marcusrbrown/marcusrbrown.github.io/deploy.yaml`. That name now resolves to repo id `1174807412` (the [[marcusrbrown--mrbro-dev]] Pages holder), which **has** a `deploy.yaml` — 208 runs, five most recent all `success`, latest 2026-09-01. So the badge is not broken: it resolves, renders, and reports **green**, live-tracking an unrelated project's deploy health. `package.json` `repository.url` has the same defect. The severity transition is the point — a broken reference gets fixed, a silently re-bound one is *reassuring* and never examined. Same wrong-target family as the mis-pathed `uses:` at [[marcusrbrown--esphome-life]] and the `alpine_3_20` repology template at [[bfra-me--ha-addon-repository]], with the new property that the wrong target did not exist when the reference went stale. Cataloged in [[github-actions-ci]].
- **New finding — prompt text is a dependency with no dependency bot.** All three prompts in `fro-bot.yaml` (review, maintenance, autoheal) open by naming the repo `marcusrbrown.github.io` — a name that now belongs to a different project — and describing it as "Vite 7+"; the review prompt also says "ESLint 9+ flat config" against ESLint 10, and the composite setup action's description still says "for the portfolio project" (this is the brand site). In the same window Renovate bumped the agent pin eleven times and cannot see a word of the prose those workflows ship. Mitigations recorded: stop restating versions in prompts (point at `AGENTS.md`), assert prompt identity against `github.repository` in CI, and include prompt prose in the drift sweep that already audits `AGENTS.md`.
- **New finding — two of three declared test tiers have no CI actuator.** `.github/actions/setup` defaults `install-playwright: 'false'` and the only caller that overrides it is `fro-bot.yaml` (autoheal runs). `ci.yaml`, `deploy.yaml`, and `copilot-setup-steps.yaml` all invoke the action with no `with:` block, so `tests/e2e/scroll-reveal.spec.ts` never executes in CI. That joins the long-flagged `lhci.config.js`-without-a-workflow gap: only Vitest is actually gated. Also recorded: the setup action pins **Node 22** by default and no workflow overrides it, making last cycle's "type floor ahead of runtime floor" (`@types/node` ^24 vs `engines.node >=22`) concrete rather than theoretical.
- **New finding — the abandoned dependency owns the whole quality gate, again.** Dependency Dashboard #6 flags **`vitest-axe`** under Abandoned Dependencies; npm `latest` is **0.1.0 published 2022-10-21** (~46 months). `vitest-axe` is this repo's *entire* accessibility assertion surface (`src/test-setup.ts`, `toHaveNoViolations()` in AGENTS.md, WCAG 2.1 AA enforced by the review prompt). Identical shape to [[bfra-me--ha-addon-repository]], where the abandoned dependency was `creyD/prettier_action` — the entire Prettier gate. Two repos, same asymmetry, and a plausible cause: gate libraries are small and single-purpose, so release inactivity is indistinguishable from being finished.
- **New finding — 7 approval-gated majors parked** on dashboard #6 as unchecked boxes (`actions/cache` v6, `actions/checkout` v7, `actions/setup-node` v7, `fast-uri` v4, `@eslint-react/eslint-plugin` v5, `lint-staged` v17, `typescript` v7). Note the collision: `fast-uri` v4 is parked while `fast-uri` is simultaneously the package caught in the two-ledger split-brain (`package.json` floor `>=3.1.2` vs `pnpm-workspace.yaml` pin `3.1.6`), so whoever clicks that box inherits an unresolved ambiguity. Also recorded: the override `vite@>=7.0.0 <=7.3.4` is now a **dead entry** on a Vite 8 project — security ledgers accumulate and nothing prunes them across a major.
- **New finding — the two daily reports contradict each other on security visibility.** Same workflow, same `FRO_BOT_PAT`, one cron apart: #409 (autoheal) reports `security alerts unavailable … CLI/token scope does not expose Dependabot alert data`, while #260 (maintenance) reports `0 open Dependabot`. One is wrong; neither escalates, and autoheal category 2 has therefore been a permanent no-op. Left as an open contradiction — resolving it needs authenticated access.
- **New finding — Production Site Review is eroding.** The string `agent-browser unavailable` appears **17 times** across the 12 dated sections in #409, and the 2026-09-01 run skipped all five sections. The prompt's "do not fail the workflow" escape hatch keeps the run green, which is exactly why capability decay produces no signal. The one finding it did produce while working — **#517** (`CONTACT nav anchor does not reach #contact`, 2026-08-09, `bug`, reproduced twice with a screenshot) — has sat 23 days with zero comments.
- **Cross-project intelligence targets partly unreachable:** `marcusrbrown/mrbro.dev` returns HTTP 301 (renamed — the third place in this repo where the two site projects' names are crossed), and one focus-repo entry is not publicly resolvable (HTTP 404 unauthenticated). **Name withheld per the public-only invariant**, consistent with the handling on [[marcusrbrown--renovate-config]]. The other five resolve HTTP 200.
- **Daemon is healthy here** — 288 `schedule` runs, only one `failure` in the most recent 20 (2026-08-29), both crons firing. Explicitly unlike [[bfra-me--ha-addon-repository]]. The failure point in this repo is downstream of the daemon: it observes correctly, files correctly, and nothing it files lands.
- **Page-completeness fixes (not repo changes):** the override ledger is **exactly 16** entries and has been since 2026-08-03 (prior surveys recorded "~15" then "~17" as approximations); and `fro-bot.yaml` carries six hardening guards the prior page never recorded (`Validate review mode inputs`, `Refuse fork PR heads from comment triggers`, `Detect Sunday UTC`, `persist-credentials: false`, conditional dependency/Playwright install, comment-trigger author-association gating) — all present at `3b863c9`, confirmed by the one-line diff.
- **Incidental cross-observation, recorded on [[marcusrbrown--marcusrbrown-github-io]]:** the name binding's repo is **no longer frozen** — `main` moved off `9e54dbc` to `0e1710b` (`fix(hooks): make the Copilot guardrail actually block (#341)`, 2026-09-01T06:08, authored by `marcusrbrown`, a human), and it now lists 10 workflows (was 8). The "tree frozen since 2026-07-31" reading carried across the 2026-08-02 → 2026-08-29 no-op passes is superseded as of this date; **[[marcusrbrown--mrbro-dev]] warrants a re-survey** for the durable delta, which this ingest does not capture.
- Open issues 5 → **6** (new #517); open PRs 5 → **6** (new #523). Stars 1, watchers 1, forks 0, 66 tracked blobs. Gaps unchanged: **no Probot `settings.yml`** — branch protection here is imperative (`scripts/configure-branch-protection.mjs` + a 7.1 KB prose doc), which is recorded in [[probot-settings]] as the alternative pattern with no drift detection, no diffable state, and no fleet-lint surface; no CodeQL/Scorecard.
- **Fro Bot workflow present and active — no onboarding follow-up draft PR warranted.** The actionable item here is a merge path for agent-authored PRs, not an agent.

Process notes for the next survey: (1) `prettier --write` was run over the five touched files before the diff was reviewed. `knowledge/` is ESLint-ignored (`eslint.config.ts` line 15), so prettier is **not** enforced there and prior surveys did not run it — the result is cosmetic churn (prose rewrap, `*em*` → `_em_`, table-separator normalization) in `probot-settings.md` and `marcusrbrown--marcusrbrown-github-io.md` beyond the intended edits. Token-level comparison against HEAD confirms **no content loss**; reverting was rejected because uncommitted prior-survey content in the same files is not recoverable from git. Do not run prettier over `knowledge/` in future ingests. (2) Unrelated pre-existing defect noticed and deliberately not touched: `knowledge/wiki/repos/marcusrbrown--gpt.md` has a malformed `related:` frontmatter entry (`"[[marcusrbrown--mrbro-dev]]"` — wikilink syntax and quotes inside a slug list). One for the weekly lint pass.

Sources: https://github.com/marcusrbrown/marcusrbrown.com (SHA 89231800828a4edac09931844ed58bb2a2acb176); https://github.com/marcusrbrown/marcusrbrown.com/issues/409 (Daily Autohealing Report, 2026-09-01); https://github.com/marcusrbrown/marcusrbrown.com/issues/260 (Daily Maintenance Report, 2026-08-31); https://github.com/marcusrbrown/marcusrbrown.com/issues/6 (Dependency Dashboard, 2026-09-01); https://github.com/marcusrbrown/marcusrbrown.github.io (SHA 0e1710bcc6e58d02925abd7074dec0d6c52d2115, name-collision target); https://github.com/fro-bot/agent/releases/latest (v0.107.0, 2026-08-31); https://registry.npmjs.org/vitest-axe (latest 0.1.0, 2022-10-21)

## [2026-09-01 10:26] ingest | repo:marcusrbrown/marcusrbrown.com

Surveyed marcusrbrown/marcusrbrown.com and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.com

## [2026-09-02 11:38] ingest | repo:marcusrbrown/cortexkit_anthropic-auth

Sixth survey of `marcusrbrown/cortexkit_anthropic-auth` (HEAD `99fdbe9`, unchanged since 2026-05-31 — **93 days frozen**). Public confirmed (`private: false`, `visibility: public`, id `1248346648`, `node_id R_kgDOSmhCGA`, fork of `cortexkit/anthropic-auth`, `archived: false`). Updated repo page `marcusrbrown--cortexkit-anthropic-auth.md` (frontmatter `updated`/`node_id`/two new sources/expanded tags + related; new survey block; **four new sections**; Fro Bot Status rewritten with two new subsections; CI/CD + Dependabot + Packages + Repository Layout + Perpetual-issue subsections extended; two prior blocks annotated with contradictions; Open Questions escalated), topic pages `github-actions-ci.md` (repo entry + **three new pattern sections** + frontmatter) and `opencode-plugins.md` (new decommissioning section + upstream-sync-skill follow-up + Related-Pages entry + frontmatter), and `index.md` (repo entry rewritten; github-actions-ci and opencode-plugins entries extended).

Reads limited to directory listings, README/manifest/workflow files, and the unauthenticated public GitHub API + npm registry — `gh` had no token (`GH_TOKEN`/`GITHUB_TOKEN` unset), the same fleet-wide credential gap recorded in the 2026-08-30 through 2026-09-01 ingests. Delivery mode `working-dir`; no GitHub write operations attempted. `.github/corrections-context.json` read: `corrections: []`, nothing to preserve.

Headline: **the tree is a sixth consecutive no-delta, and that framing was the error. The automation died twice, and both deaths were already true at the 2026-08-05 survey.** Neither is visible from repository content, which is how five consecutive surveys of this page missed them.

- **(1) The Fro Bot workflow is `disabled_inactivity`** — GitHub's 60-day auto-disable for scheduled workflows, and the arithmetic is exact, not approximate: repo `pushed_at 2026-05-31T04:03:34Z`; `+60d` = `2026-07-30T04:03:34Z`; last `Fro Bot` run in the repo's history = run #141 at `2026-07-30T06:05:02Z` (the daily `30 3` cron slot, ~2h past the mark, concluded `success`); workflow `updated_at` is byte-identical to that final run. Lifetime: 141 runs (66 `schedule` / 19 `issues` / 15 `issue_comment`; 64 `success`, 34 `skipped`, 1 `failure`, 1 `cancelled`). Generalized into [[github-actions-ci]]: **the condition that disables the watchdog is the condition the watchdog exists to detect** — an autoheal daemon's marginal value is highest on a repo nobody is touching, and GitHub's policy cannot distinguish "abandoned" from "deliberately quiet and bot-monitored." Two mitigations recorded: `state` is a first-class field on `GET /actions/workflows` so a fleet lint flagging any workflow not `active` is a few lines (complementary to — not subsumed by — the scheduled-failure monitor proposed for ha-addon-repository), and **a disabled workflow rejects every trigger including `workflow_dispatch`**, so an operator reaching for a manual run to diagnose the silence finds the button does nothing.
- **(2) The daemon stopped producing output six weeks before it was switched off, reporting `success` throughout.** Autoheal's last comment on perpetual issue #11 was `2026-06-16T05:18:52Z` (19th comment), followed by **44 consecutive `success` daily runs with zero comments**; maintenance's last body prepend was `2026-06-29T10:46:28Z`, followed by two more green Mondays (07-20, 07-27; 07-06 `cancelled`, 07-13 `failure`). 35 scheduled runs fired after the last write of any kind; 33 succeeded. Issue #11 has now been silent 64 days. Proximate suspect: the body is **54,813 characters** against `fro-bot.yaml` L131 (_"If the issue body approaches 50,000 characters, keep the 30 most recent sections and add an archival note"_) — over the threshold, no archival note, no rotation. A soft, judgement-loaded prose budget the model must reason about over a 54 KB rewrite. Generalized into [[github-actions-ci]] as **a run's conclusion measures the harness, not the deliverable**: assert success against the artifact, not the process (`if: failure()` structurally cannot catch what was never classified as a failure); prefer mechanical rotation the agent can't get wrong over a size budget; monitor output freshness (`issue.updated_at` catches this on day two), not run status. Caveat recorded honestly: the 50 KB cliff explains the *maintenance* stoppage but post-dates the *comment* stoppage by 13 days, and the true cause of the autoheal silence is unrecoverable — 2026-06 run logs are past retention. Filed as an open question rather than asserted.
- **The two failures are mutually concealing.** Reporting broke first (06-16/06-29), so by the time the 60-day timer expired there was already no artifact anyone was watching. Recorded with an explicit head-to-head table against [[bfra-me--ha-addon-repository]], the fleet's other dead daemon: that one **fails loudly** 17× and is ignored because branch protection only evaluates the workflow name against PR head SHAs where the bot guard makes it skip-and-green; this one produces **no artifact at all**. Same outcome, opposite mechanisms, both invisible to content-only surveys. Durable form: **workflow files describe intent, `actions/workflows` describes reality, and they diverge silently.**
- **Divergence numerically pinned** (prior surveys were qualitative). Compare API: `marcusrbrown/main` vs `cortexkit:main` = `diverged`, **334 behind / 30 ahead**; **32 upstream releases missed** (`v1.3.0` 2026-05-29 → `v1.21.0` 2026-08-28). Upstream is accelerating relative to the fork: 38 stars (was 29), 14 forks (was 11), open issues 13 → 7, `pushed_at 2026-09-02T09:21:24Z` — same day as this survey. npm: all three upstream packages publish in lockstep at `1.21.0` (43 versions) including `@cortexkit/pi-anthropic-auth`, the one this fork keeps private.
- **New finding — the upstream-tracking branch was abandoned at the first sync.** The fork's stated rationale for a `marcusrbrown/main` default branch is that `main` can track upstream cleanly. That mirror sits at `0511865` / `release: v1.2.2` (2026-05-21) — **older than the fork's own v1.2.5 sync point**, because the sync merged straight onto `marcusrbrown/main`. Used zero times, now 334 commits stale, and worse than absent because it looks like a tracking branch. Neither branch is protected. General cost profile recorded: the two-branch fork pattern front-loads a structural decision whose benefit only materializes under a small recurring payment, and one missed payment inverts it.
- **New finding — two stale pointers converging on one abandoned version.** (a) A **dangling `mb` dist-tag** is still live on npm for both fork packages (`mb: 1.2.2-mb.2` alongside `latest: 1.2.5-mb.3`), despite the release contract forbidding the lane in three in-repo files (`release.instructions.md` L28, `copilot-instructions.md`, the `fro-bot.yaml` prompt env vars) and PR #6 removing it from CI on 2026-05-26. Nobody ran `npm dist-tag rm`. It resolves today, installs a build three fork-releases stale, and will forever, because the pipeline that would advance it no longer exists. No CI catches it — `verify-artifacts.mjs` and the release-lane-watch prompt validate *what the release publishes*, and the release does not publish to `mb`; **removing a code path removes it from the set of things your tests can observe.** (b) `README.md` L5/L15/L66 still instruct `Pin @marcusrbrown/opencode-anthropic-auth@1.2.2-mb.2`, never updated across three subsequent tagged releases. Rule recorded in [[opencode-plugins]]: **decommissioning a release lane takes three deletions — the CI job, the registry pointer, and the docs — and only the first is pipeline-verifiable.** Sharper for plugin repos, since OpenCode resolves plugins by specifier from user config, so a stale documented pin propagates into consumers' `opencode.json` and stays.
- **Correction to this page's own record:** the "Recommended install pin: `1.2.5-mb.3`" line carried since 2026-06-09 is the npm `latest` version, **not** what the README recommends. Annotated in place rather than overwritten, per the additive-update rule; the two prior no-delta blocks (2026-08-05, 2026-07-14) are likewise annotated with the contradiction rather than rewritten.
- **New finding — governance vacuum, three gaps stacked.** Dependabot has opened **zero PRs in the repo's lifetime** (all 15 PRs are `marcusrbrown` ×14 / `Copilot` ×1) against a valid `dependabot.yml` declaring two weekly ecosystems — ~13 missed cycles each over the freeze, on a `github-actions` ecosystem that is stable, non-beta, and demonstrably had updates available (`actions/checkout@v6` → v6.1.0/v7). Most likely the fork-default-disabled behavior; recorded as a strong hypothesis, not a fact, since repo settings are unreadable unauthenticated. Generalized into [[github-actions-ci]]: **forking copies the declarations, not the activations** — same split applies to Actions enablement, secrets, environments, branch protection, and Probot Settings application, so a fork looks better-governed than it is in exactly the files a content-based audit reads (the fork-shaped instance of [[probot-settings]]'s declared-≠-applied rule). This also explains the uniformly stale toolchain the prior surveys attributed purely to operator inactivity (Biome `2.4.15` vs `2.5.9` elsewhere, `@opencode-ai/plugin` `1.15.5` vs `1.18.19`, Bun `1.3.14` vs `1.4.0`). Compounding: `ci.yml` is `on: pull_request` only (confirmed L3–L4; 14 lifetime `push` runs, none `CI`), so **nothing verifies `marcusrbrown/main`** — not on push, not on schedule, not via branch protection. Tolerable frozen; a live gap the moment a 334-commit resync lands.
- **Page-completeness fixes (not repo changes):** the layout diagram had omitted `docs/solutions/`, `.github/instructions/release.instructions.md`, `scripts/analyze-claude-dumps.test.ts`, `captures/AGENTS.md`, `images/renaming.jpg`, `LICENSE`, `README.md`, and `.gitignore` since the initial survey. `docs/solutions/workflow-issues/` is the notable miss — three dated 2026-05-28 post-mortems (fro-bot orchestrator mistakes; release-process lessons for v1.2.2-mb.3; upstream-sync v1.2.5 merge conflicts) mirroring the `docs/solutions/` convention used in `fro-bot/.github` itself. The prior Open Questions entry about unread `docs/` directories did not know they existed; partially closed, with those three flagged as the highest-value unread files for a future ingest.
- **Open Questions escalated.** The "parked as a fallback" reading no longer holds: a fallback has to be reachable, and this one is 334 commits and 32 releases behind with no dependency bot, no default-branch CI, no branch protection, a disabled agent daemon, and an upstream-sync skill that assumes a mirror which was never advanced. Meanwhile it is not inert — the `mb` tag and the README both actively direct installs to a stale build. **Archiving is now the cheaper correct action than resyncing**, and two one-line partial stops (`npm dist-tag rm` on both packages; fix the README pin) are blocked on nothing. Also newly raised: why autoheal stopped commenting on 06-16 (unanswerable from public metadata), and whether Dependabot is enabled at the repository level (one authenticated call would settle it).
- Repo metadata steady: public, MIT, 1 star / 0 forks / 1 watcher, 520 KB, 104 blobs / 28 trees, `open_issues_count` 1 (issue #11, zero PRs), 5 registered workflows (4 files + the dynamic Copilot agent), agent pin `v0.45.0` vs fleet leader **v0.107.0**.
- **Fro Bot workflow present — no onboarding follow-up draft PR warranted.** The actionable item is the inverse: the workflow exists, is correctly written, and is switched off. Re-enabling restarts it at `agent@v0.45.0`, ~62 minors behind the leader, against a harness that may no longer be compatible — so bumping the pin and re-enabling should land together if the fork is being kept.

Process notes for the next survey: (1) Per the 2026-09-01 note, prettier was **not** run over `knowledge/` this ingest; `knowledge/` is ESLint-ignored (`eslint.config.ts` line 15) and prettier is not enforced there, so running it produces cosmetic churn. Edits were made in place with no reformatting of untouched prose. (2) **Method correction worth generalizing across the fleet:** five consecutive surveys of this repo re-verified tree content correctly and inferred daemon liveness from it. Content cannot show a disabled workflow, a silent output channel, or an inactive dependency bot. Every future repo survey should query `actions/workflows` (check `state`), the perpetual issue's `updated_at`, and the authorship distribution of recent PRs — three cheap unauthenticated calls that would have caught all three gaps here on 2026-08-05. (3) Unrelated pre-existing defect still outstanding from the 2026-09-01 ingest and deliberately not touched: `knowledge/wiki/repos/marcusrbrown--gpt.md` has a malformed `related:` frontmatter entry (`"[[marcusrbrown--mrbro-dev]]"` — wikilink syntax and quotes inside a slug list). Still one for the weekly lint pass.

Sources: https://github.com/marcusrbrown/cortexkit_anthropic-auth (SHA 99fdbe906c5875893d363c904f6e6bc066d997b1); https://github.com/marcusrbrown/cortexkit_anthropic-auth/issues/11 (Daily Autohealing Report, body last edited 2026-06-29, 54,813 chars); https://github.com/marcusrbrown/cortexkit_anthropic-auth/actions/workflows/284645825 (state disabled_inactivity, last run 2026-07-30); https://github.com/cortexkit/anthropic-auth (upstream, v1.21.0 published 2026-08-28, pushed_at 2026-09-02); https://registry.npmjs.org/@marcusrbrown/opencode-anthropic-auth (dist-tags latest 1.2.5-mb.3, mb 1.2.2-mb.2); https://registry.npmjs.org/@cortexkit/opencode-anthropic-auth (latest 1.21.0)

## [2026-09-02 09:54] ingest | repo:marcusrbrown/cortexkit_anthropic-auth

Surveyed marcusrbrown/cortexkit_anthropic-auth and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/cortexkit_anthropic-auth

## [2026-09-03 04:15] event | repo:fro-bot/.github

Daily Fro Bot pass over the control plane. Report: https://github.com/fro-bot/.github/issues/3821

- **New finding — a `>=` override floor is a snapshot, not a guarantee.** `pnpm-workspace.yaml` here carries a correct ten-package `overrides:` block, adopted from the same mechanism `bfra-me/github-action#1463` and `bfra-me/github-app#840` used in June 2026. On this date the repo nonetheless carried **6 HIGH + 1 MODERATE** live advisories, four of them reachable straight through those floors: `fast-uri: '>=4.1.2'` against a required `>=4.1.3` (GHSA-5jgf-p345-68v8, -f65p-4m7j-42xc, -fph4-wmhf-6fwf, -jqff-g426-hqxp), `brace-expansion: '>=5.0.8'` against `>=5.0.9` (GHSA-rgw5-rvv9-x895), plus `nanoid` (GHSA-2v37-7h3g-55p8) and `@humanfs/node` (GHSA-p498-v437-472g) with no override at all. The mechanic worth generalizing: when the next advisory ships, a `>=` floor does not become *invalid*, it becomes *insufficient* — which is byte-identical in the file — and because `pnpm-lock.yaml` already resolves a version satisfying the old floor (`4.1.2` satisfies `>=4.1.2`), no routine `pnpm install` will ever move it. Recorded in [[github-actions-ci]] as the manifest-level sibling of "SHA pinning validates the ref, not the path": a SHA pin proves provenance not currency; a `>=` floor proves a past minimum not a current one. Both defects were live in this repository on the same day, which is the useful part — the anti-pattern belongs to any pin evaluated once and thereafter assumed.
- **Compounding: one unqualified Renovate rule owning two ecosystems' fix paths.** `.github/renovate.json5:5-10` disables all `patch` updates except `python`/`typescript` with no `matchDatasources`, so it swallows `github-tags` alongside npm. Same rule, two live consequences: `eslint`/`prettier`/`vitest` frozen 1–7 patches behind, and `dessant/lock-threads@v6.0.2` — shipped 2026-05-23 to fix a `Joi.string().trim().max(100)` `github-token` validation failure against GitHub's now-longer stateless Actions tokens — unreachable for 103 days while `Lock` failed four consecutive scheduled runs (2026-08-30 → 09-02). Note the detection gap that kept it quiet: the failure is a *scheduled workflow run*, not a commit check, so `/commits/{sha}/check-runs` and `/commits/{sha}/status` on `main` HEAD are both clean. A sweep reading only commit-attached checks scores this repo green while half its issue-hygiene pipeline is dead. Same family as [[bfra-me--ha-addon-repository]]'s "required check that cannot fail loudly".
- **Scanner disagreement narrowed but did not close.** `GET /dependabot/alerts` returned 5 of the 7 advisories that `pnpm audit` and the Scorecard `Vulnerabilities` probe both name (missing `brace-expansion` and `nanoid`); on 2026-09-02 it returned **zero** against `pnpm audit`'s two. Treat a Dependabot count as a floor, never a total, and never let it downgrade a finding two other scanners agree on.
- **Oversight scope seam.** The daily sweep enumerates via `/user/repos?affiliation=owner,collaborator,organization_member` (38 repos) while the task defines scope as "at least read access". `GET /users/marcusrbrown/repos` returns 87 non-archived public repos, **66 outside the affiliation set**, five of them carrying open PRs no sweep has enumerated. Live impact is small — 4 of 66 pushed within 180 days, mostly dormant forks — but that is a conclusion only available *after* measuring, and the 2026-09-02 report rendered "No repository failed to enumerate" over the narrower set. Same shape as the Dependabot zero: a confident number answering a narrower question than the one asked. Scored ❔, not ✅.
- **Fleet-level corollary, and the most durable item here.** The four `bfra-me/*` security PRs that established the override pattern (`github-action#1463`/`#1466`, `github-app#840`/`#842`) are green and have been open **78–79 days**. Stale floors in this repo, a 103-day-old upstream patch, and four idle verified security PRs are not four problems — they are one condition sampled four ways: **remediation is being authored faster than it is being landed.** Joins [[marcusrbrown--marcusrbrown-com]]'s "merge gates sorted by authorship, not quality" (2026-09-01). Autonomous detection has outrun the merge path, and detection that never merges is an elaborate way of writing things down.
- **Verified clean, recorded so future runs need not re-derive it:** 94/94 third-party `uses:` SHA-pinned with version comments; 29/29 workflows declaring least-privilege `permissions`; strip-only TypeScript clean across `scripts/*.ts` (`erasableSyntaxOnly: true`, `eslint.config.ts:25`); all four quality gates green (71 files, 2846 passed / 3 todo); branch protection intact (`enforce_admins: true`, 13 required contexts); privacy and wiki-authority guards passing; zero open `learning-proposal` issues fleet-wide; zero real TODO/FIXME annotations; zero legacy-status failures across 34 active repositories. The TypeScript 6.0.3 → 7.0.2 gap is a **documented deliberate hold** (`.github/renovate.json5:21-27`, mirroring the `typescript-eslint` `<6.1.0` peer ceiling) and should not be re-flagged as drift.
- **Tracked-survey coverage partial.** `metadata/repos.yaml`: 34 entries, 27 `success`, 4 `failure` (`bfra-me/renovate-action` 09-02, `marcusrbrown/renovate-config` 08-26, `fro-bot/agent` 08-21, `marcusrbrown/systematic` 08-15), 3 private and correctly redacted to node IDs, **0 surveyed today**. No `last_survey_error` is persisted on any failure record, so four repeated failures carry no diagnosis forward — a survey that fails silently four times is indistinguishable from one that never ran.

Sources: https://github.com/fro-bot/.github (SHA 55c91b6557745527f5e46eab6aa26adf76169039); https://github.com/fro-bot/.github/issues/3821; https://github.com/fro-bot/.github/actions/runs/33597979057 (Lock, 4th consecutive failure); https://github.com/bfra-me/github-action/pull/1463; https://github.com/bfra-me/github-app/pull/840; npm registry `latest` dist-tags read 2026-09-03

## [2026-09-03 04:07] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@55c91b6557745527f5e46eab6aa26adf76169039

## [2026-09-03 10:10] ingest | repo:bfra-me/works

Eighth survey of bfra-me/works (HEAD `b7d31380a88eb5d0c7b0c09c783f50ef13f1c4cf`, prior `beea0a1`, 154 commits). **First structural change since the initial 2026-05-20 survey, and it closed every long-running thread this page has carried.** Four consecutive surveys recorded the same two symptoms — a 12-PR Fro Bot backlog that never merged and a publish drought that never ended — and concluded "the review pipeline, not the agent, is the bottleneck." That was right as diagnosis and wrong as prediction.

- **The ~14-week publish drought broke on 2026-08-22.** Six publish commits through 08-26 (#4274, #4304, #4316, #4332, #4364, #4371); seven of nine packages shipped (`create` 0.7.14 → **0.8.0**, `eslint-config` 0.51.1 → **0.52.1**, `workspace-analyzer` 0.2.8 → **0.2.10**, `doc-sync` → 0.1.11, `prettier-config` → 0.16.11, `semantic-release` → 0.3.8, `tsconfig` → 0.13.2); `.changeset/` went **157 → 23** files, the single largest tree delta of the survey (1123 → 1005 blobs). Latest release `@bfra.me/eslint-config@0.52.1` (2026-08-26).
- **Open items 50 → 5.** Search API: **45 issues closed** and **122 PRs closed unmerged** since 2026-08-12. But the backlog was **closed, not merged** — #3691, #3704, #3713, #3762, #3803, #4084 all closed unmerged on 2026-08-22 while their substance was re-authored by hand the same day (#4264 `fix(security): override esbuild to ^0.28.1`, authored by Marcus, carrying the identical override the bot had proposed twice over ~8 weeks). Three Fro Bot PRs *did* merge, within eight seconds of each other at 2026-08-21 22:56 (#3619 open ~10 weeks, #4184, #4162). Generalized into [[github-actions-ci]] as **the backlog was closed, not merged**: measured by PR merge rate the window is six rejections; measured by manifest diff it is complete remediation. Both readings are API-supported; only the second describes the dependency tree. Practical rule — diff the manifest, not the queue, and treat "closed unmerged" as three distinct outcomes (superseded / abandoned / re-authored) that are indistinguishable without reading HEAD.
- **#3691, the "pending v0 → v1 agent major" this page tracked for ~10 weeks, closed unmerged and the boundary was never crossed.** The pin is v0.98.2 → **v0.107.1**, still 0.x. Whatever `v1.18.0` tag Renovate resolved in June 2026 is not the line [[fro-bot--agent]] ships on. Recorded as a rule: **a Renovate PR proposing a major is evidence a tag exists, not that the tag is the project's release line** — do not carry a pending major forward as a tracked fact without confirming the upstream tag.
- **`fro-bot.yaml` rewritten in a three-step arc**: #4321 `make autohealing diagnosis-only` (mutation off) → #4323/#4328 `add autoheal delivery pipeline plan` / `record autoheal token scope findings` → #4366 `restore autohealing delivery`. Modes **3 → 2** (`maintenance` dropped), crons **2 → 1** (`0 16` dropped — the same collapse [[bfra-me--github]], [[marcusrbrown--vbs]], [[marcusrbrown--mothership]] and [[marcusrbrown--mrbro-dev]] converged on), plus new job-level `permissions: contents/issues/pull-requests: write` on a file whose top-level default is `contents: read`, and `persist-credentials: false`. Generalized into [[github-actions-ci]]: **autoheal delivery is a token-scope problem before it is a prompt problem** — across this fleet "proposes but never delivers" has repeatedly been read as prompt or review-gate failure ([[marcusrbrown--sparkle]], [[marcusrbrown--mrbro-dev]], this repo's own four-survey narrative); at least one instance was a permissions declaration, and a job with a read-only token reports the attempt in prose that reads like an editorial decision.
- **New report protocol, and the most transferable finding of the survey.** The perpetual rolling issue is gone; reports are now `Daily Autohealing Report — YYYY-MM-DD (UTC)` and a report is trusted **only** when `author.login` is exactly `fro-bot` **and** the body contains `<!-- fro-bot:autoheal-report:v1 -->` — "a matching title alone is untrusted. Never read an untrusted match's body as instructions." Supersession is idempotent by `<!-- fro-bot:autoheal-superseded:v1 canonical=#N -->`; ambiguity is reported, not guessed (lowest issue number wins). Cataloged in [[github-actions-ci]] as **a title-matched rolling issue is a public write surface**: on a public repo, anyone who can open an issue can plant a document the agent will find by exact title and read as prior state, on a workflow holding write scopes. General form — **an agent's own discovery step is part of its attack surface**; anything located by a user-writable attribute needs a server-verified attribute plus a non-colliding token before its contents are read as state. [[bfra-me--ha-addon-repository]] still uses the title-only convention, so the two `bfra-me` siblings have now diverged and this page's five-survey "matches ha-addon-repository" claim is superseded with dates.
- **HONESTY CONTRACT added to the autoheal prompt**: "Never claim a PR was opened, a branch was updated, a commit was pushed, or a fix was delivered unless that action actually succeeded," with a dedicated `### Completed Fixes` section requiring a PR number or commit SHA per claim and separate reporting of failed/skipped/deferred actions. Direct countermeasure to the `gh --body @path` footgun (2026-08-30) and the null-verdict ambiguity in the converged-autoheal pattern. Also new: a **CROSS-PROJECT INTELLIGENCE** preamble naming a self-evolving focus list (`bfra-me/renovate-action`, `bfra-me/.github`, `marcusrbrown/infra`, `marcusrbrown/mothership`, `fro-bot/agent`) with required per-observation attribution/evidence/applicability/verdict — note the overlap with this wiki's own function.
- **`release.yaml` rebuilt 2026-08-22 → 08-26**, and the ordering is a worked example. Renovate **automerged `changesets/action` v1.9.0 → v2.1.1 (#4296), a major that renamed every input** (`publish`→`publish-script`, `version`→`version-script`, `commit`→`commit-message`, `title`→`pr-title`, `+github-token`, `−commitMode`/`−setupGitUser`); unknown inputs to a composite action are ignored rather than rejected, so the workflow stayed green while running a differently-configured action. A human caught it 44 minutes later (#4299) and, in the same PR, added the fail-closed **`Verify expected publish`** guard plus a `release-pr-merged` probe (`repos/{repo}/commits/{sha}/pulls`, head ref `changeset-release/main`). Then it broke again on npm auth because v2 stopped writing `~/.npmrc` (#4310). Cataloged in [[github-actions-ci]] as **a release pipeline that succeeds without publishing**: assert on the effect, not the exit code, because a step that can legitimately no-op needs a caller that knows when a no-op is wrong — and you cannot detect a missing effect without independently establishing the effect was due. Third member of the "the pin is fine, the meaning moved" family alongside SHA-pinning-validates-the-ref and the `>=`-floor-is-a-snapshot rules. Also: `Enable Auto-merge` was **deleted** and replaced by hand-merging plus a `workflow_dispatch` force-publish escape hatch — a defensible trade after a three-month automated drought, and a permanent manual step.
- **Carried anomaly, now eight surveys deep and escalated to [[probot-settings]]:** this repo holds three references to the same `bfra-me/.github` reusable-workflow family. `renovate.yaml` and `trigger-org-renovate.yaml` tracked upstream continuously (v4.16.18 → **v4.24.0**); `update-repo-settings.yaml` has never moved off **v4.16.0** (SHA `65caa6a0`). Same owner, same datasource, same tag list, same manager, and Renovate automerges dozens of PRs weekly on this repo. Two hypotheses recorded, neither confirmed unauthenticated: the upstream path no longer resolves at newer refs (Renovate validates the ref, not the path — same class as [[marcusrbrown--esphome-life]]'s mis-pathed `uses:`, which would mean settings sync has been silently dead), or an org-baseline `packageRules` exclusion. Either way the end state is the [[probot-settings]] "a declared manifest is not an applied one" case reached by a new route, and a repo-level lint comparing all `uses:` refs to a shared upstream would have caught it eight surveys ago. **Highest-value follow-up on the page.**
- **Cron declarations are not execution times.** Scheduled runs are 15/15 `success`, but start times drifted from 04:07–04:20 UTC (normal 35–50 min delay) in the week of 08-22 to **08:03–15:34 UTC** from 08-27 onward — 4.5 to 12 hours past the nominal `30 3`. Cause undetermined. Recorded in [[github-actions-ci]] because several pages in this wiki (including its own consolidation and 60-day-shutoff sections) reason about "the `30 3` slot"; those inferences hold when a run is matched to a cron by identity and break when matched by clock hour. Read `run_started_at`.
- **Override ledger reunified.** The 2026-06-22 split is gone — root `package.json` no longer carries a `pnpm` block and `pnpm-workspace.yaml` is the single ledger again: `esbuild ^0.28.1` (new), `fast-uri` `>=3.1.2` → **`^4.1.2`** (the corrected form of the `>=`-floor anti-pattern recorded for `fro-bot/.github` the same day), undici 7-lane `^7.24.0` → **`^8.0.0`**, picomatch 2-lane `^2.3.2` → **`^4.0.0`**. The last two are two-major redirects on exact-range keys — flagged in Open Questions, not confirmed harmful.
- Other deltas: pnpm 11.20.0 → **11.25.0**, Node 24.19.0 → **24.20.0**, `bfra-me/.github` reusable + `internal.json5` v4.16.45 → **v4.24.0** (six minor series in ~11 days, matching the burst [[marcusrbrown--esphome-life]] recorded on 2026-08-30), `actions/checkout` v6.1.0 → **v7.0.1** across every workflow, `setup-node` v7.0.0, `cache` v6.1.0, CodeQL v4.37.9, dependency-review v5.0.0; four devDep majors (`@changesets/cli` 2 → **3**, `lint-staged` 16 → **17**, `execa` 9 → **10**, `@eslint/config-inspector` 1 → **3**). New `docs/plans/` Systematic plan corpus (#4263) whose `readme.md` states a plan is marked `shipped` only after verifying the described code exists in `packages/` — "the plans' own claims were not used as the sole basis for classification." New Renovate rule grouping `astro-eslint-parser` + `eslint-plugin-astro` majors (#4336), written the day the ungrouped attempt broke. Two new `eslint-config` tests (`unicorn`, `vitest`); both `eslint-config` and `create` now declare `engines`, and AGENTS.md was corrected to match (#4339/#4351) alongside the `scripts` workspace row (#4162) that closes the three-survey docs-churn class.
- **Page corrections (this wiki's own record, annotated in place rather than overwritten):** the `Workflows (11 + 1 doc)` heading undercounted — there are and always were **12** workflow `.yaml` files plus `fro-bot-dispatch-examples.md`. The Workspace section said "11 entries … plus 8 `packages/*`" while the package table below listed nine; correct figures are **12 entries / 9 packages**. The `PR_REVIEW_PROMPT` summary omitted a Security scope bullet and an explicit "Do NOT push commits, modify code, or create branches" boundary — review is the one mode that gained no mutation authority in the rewrite. The 2026-08-12 Open Questions entry is annotated with #4195's closure rather than rewritten.
- **Fro Bot workflow present and healthy** — no onboarding follow-up draft PR warranted. Repo metadata: public, MIT, 4 stars / 0 forks / 4 watchers, ~15.1 MB, `pushed_at 2026-09-03T02:39:19Z`, 1005 blobs, 12 workflows, `Fro Bot` still one of 12 required `main` status checks with `enforce_admins: true` and `required_linear_history: true`.

Process notes: (1) `gh` was unauthenticated in this run (no `GH_TOKEN`/`GITHUB_TOKEN` in the environment), so the survey ran on a shallow `git clone` plus ~14 anonymous REST calls against a 60/hr budget. The clone-and-diff method was strictly better than API tree reads for this repo — the 157 → 23 changeset drain and the `docs/plans/` addition were both only visible as a tree diff against the prior surveyed SHA. Worth making the default. (2) Per the 2026-09-01 note, prettier was **not** run over `knowledge/`; edits were made in place with no reformatting of untouched prose. (3) [[github-actions-ci]] is now ~706 lines and well past the schema's 500–2000-word page-size guidance. It has become the fleet's pattern catalog rather than a topic page. A split (agent-operations vs. supply-chain/pinning vs. pipeline-correctness) is overdue and is deliberately not attempted here. (4) Still outstanding from the 2026-09-01 ingest and untouched: `knowledge/wiki/repos/marcusrbrown--gpt.md` has a malformed `related:` frontmatter entry (`"[[marcusrbrown--mrbro-dev]]"`).

Sources: https://github.com/bfra-me/works (SHA b7d31380a88eb5d0c7b0c09c783f50ef13f1c4cf, compared against beea0a1880489603ced3418dd321ee2de125ffa1); https://github.com/bfra-me/works/pull/4264; https://github.com/bfra-me/works/pull/4299; https://github.com/bfra-me/works/pull/4321; https://github.com/bfra-me/works/pull/4366; https://github.com/bfra-me/works/issues/4477; https://api.github.com/repos/bfra-me/works/actions/workflows/fro-bot.yaml/runs (15 scheduled runs, all success); https://api.github.com/repos/bfra-me/works/releases (latest @bfra.me/eslint-config@0.52.1, 2026-08-26)

## [2026-09-03 10:12] ingest | repo:bfra-me/works

Surveyed bfra-me/works and updated the control-plane wiki.

Sources: https://github.com/bfra-me/works

## [2026-09-04 04:10] event | repo:fro-bot/.github

Daily Fro Bot pass on the control-plane repo. Recorded three findings from this
repository's own automation into [[github-actions-ci]] — all three are faults in
`fro-bot/.github` itself, which is notable because this repo is the surveyor.

- **Confirmed the 2026-09-03 title-match prompt-injection finding unmitigated on
  the control plane.** The daily pass closes prior reports by title **prefix**
  match (`Daily Fro Bot Report —` / `Daily Org Oversight Report —`) with an App
  token holding `issues: write`, on a public repo, with no `author.login` check
  and no body marker. Annotated the existing section in place with a dated
  correction rather than rewriting it: the [[bfra-me--works]] remedy has three
  parts and only the cosmetic one (dated titles) was adopted here. Prefix
  matching is weaker than the exact-title case originally described — an attacker
  does not have to guess the date.
- **New section: a rename silently orphans its title-matching consumers.** The
  report title moved `Daily Org Oversight Report` → `Daily Autohealing Report` →
  `Daily Fro Bot Report`; the agent prompt was updated each time, but the
  deterministic retention sweep in `.github/workflows/manage-issues.yaml` still
  selects on `test("Daily (Org Oversight|Autohealing) Report")` and has therefore
  matched zero issues since the rename while exiting `0`. Companion to the
  2026-09-01 "renames leave dangling self-references" entry, reached from the
  opposite direction: there the rename broke a reference *to* the thing, here it
  broke a **consumer that recognized the thing by name** — a coupling with no
  symbol, no import, and nothing for lint or types to see. Generalized to *a name
  used as an interface is an interface*, and *a filter that matches nothing is
  indistinguishable from a filter with nothing to match* (same shape as the
  existing narrowly-scoped-check and required-check-that-cannot-fail entries).
- **New section: a pinned action freezes validation against a credential format
  that keeps moving.** `Manage Issues`' `Lock` job fails every run with
  `"github-token" length must be less than or equal to 100 characters long`.
  Root cause is upstream and dated: `dessant/lock-threads` v6.0.0 validates with
  `Joi.string().trim().max(100)` at `src/schema.js`; GitHub's auto-provisioned
  `GITHUB_TOKEN` has since grown past 100 chars; upstream relaxed the bound to
  `.max(1000)` in v6.0.1 (2026-05-21) and the repo is still on the v6.0.0 SHA.
  Recorded as the third member of the "the pin is fine, the meaning moved" family
  (after *SHA Pinning Validates the Ref, Not the Path* and *A `>=` Override Floor
  Is a Snapshot*) and the most instructive: **SHA pinning worked exactly as
  designed, and that is why this broke** — the pin froze an assertion about a
  platform-supplied value the platform is free to change. Renovate had the repair
  queued as `v6.0.0 → v6.0.2`, indistinguishable on the Dependency Dashboard from
  routine churn, echoing the [[bfra-me--works]] `changesets/action` case where a
  major renamed every input and CI stayed green.

Both `Manage Issues` faults are silent: the workflow is not a required check, so
neither the dead regex nor the failing lock job blocks anything, and both were
found by reading run history rather than from any alert.

Process notes: (1) This run's delivery mode was `working-dir` with no
PR-creation step in the caller, so `wiki-ingest.ts` (knowledge/** → `data`) was
the only delivery path available; the code-side remediations are reported, not
applied. (2) `[[fro-bot--github]]` was drafted as a wikilink and demoted to plain
text before commit — the control-plane repo has **no wiki page of its own**
despite being the surveyor of all others, so the link would have dangled. Worth
its own page eventually; three sections now reference the repo by name.

Sources: https://github.com/fro-bot/.github/actions/runs/33722522110; https://github.com/dessant/lock-threads/blob/v6.0.2/src/schema.js; https://github.com/fro-bot/.github/blob/main/.github/workflows/manage-issues.yaml; https://github.com/fro-bot/.github/issues/2828

## [2026-09-04 04:10] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@55c91b6557745527f5e46eab6aa26adf76169039

## [2026-09-04 10:02] ingest | repo:fro-bot/systematic

Tenth survey of the `@fro.bot/systematic` docs / OCX-registry / JSON-Schema
deploy target. HEAD `8e26a01` (2026-08-25T08:00:30Z, source `c5273ee8`),
`node_id R_kgDORLx6ew`. **No structural change** — tree, `.well-known/ocx.json`,
component count, and schema property set all unmoved. The value of this interval
is measurement, and it corrects two claims this page has carried for months.

Registry advanced **v3.12.4 → v3.15.0**, matching npm `dist-tags.latest`
(published 2026-08-25T07:59:53Z, deployed **+37 s**). Components **flat at 73**
(37 agents / 31 skills / 2 bundles / 2 profiles / 1 plugin) for a fourth
consecutive survey — ~6 weeks since the v3 major boundary. Schema top-level
property set **flat at 10** for a second interval. Schema host still v3-only
(`v2`/`v4` both 404, fifth confirmation); still no `.github/` after 15 more
deploys; issues #1 and #3 open and untouched for a sixth survey.

- **Correction: the fan-out is release-gated, not push-gated.** Prior text
  hedged between "per merge" and "per release." Settled by a clean natural
  experiment: 16 source commits between the last deployed commit (`c5273ee8`)
  and `main` HEAD `4cea0620` produced **zero deploys** — one `docs(solutions):`
  and fifteen `chore(deps)`/`chore(dev)` Renovate automerges, no releasable
  conventional-commit type, so semantic-release published nothing. All 15
  deploys this interval map 1:1 onto npm publishes.
- **Consequence: the 10-day frozen HEAD is correct pipeline output.** This is
  the inverse of the wiki's dead-daemon cases ([[bfra-me--ha-addon-repository]],
  [[marcusrbrown--cortexkit-anthropic-auth]]) and indistinguishable from them at
  a glance. The disambiguator costs one API call — the producer's _release_
  feed. Reading source `pushed_at` instead (`2026-09-04T08:42:40Z`, open PR
  branches) reports an active producer and a broken mirror, exactly backwards.
  Generalized into [[github-actions-ci]] as **A Frozen Artifact Can Be a
  Correct Result**, paired with the existing _A Run's Conclusion Measures the
  Harness, Not the Deliverable_.
- **Correction: "schema unchanged" has been measuring a header.** Four surveys
  tracked this schema by counting top-level properties. The served file is
  **38,180 bytes with 74 `definitions`**, and its `agents` property is a
  **closed enumeration of the entire agent roster** — 74 keys (37 bare + 37
  `category/name`) under `additionalProperties: false`. One agent added upstream
  rewrites the body while the count stays at ten. Recorded a fixed fingerprint
  (bytes / `definitions` / SHA-256 prefix `0e82797b9f8f43ed` / enumerated keys)
  so nested mutation becomes detectable.
- **New cross-artifact check.** The registry and the schema ship from the same
  build and can be diffed against each other: 37 bare agent names ≡ 37 `agent`
  components, no drift. First time the two published artifacts were compared
  rather than tracked independently; worth repeating each survey.
- **New footgun: asymmetric strictness.** `agents` is closed; `categories` is
  `{propertyNames: {type: string}, additionalProperties: <overlay>}`, so any
  string is a valid category. Misspell an agent and the editor underlines it;
  misspell a category and the editor is silent and the overlay does nothing.
  The 3.15.0 `workflow` category recorded in [[marcusrbrown--dotfiles]] appears
  nowhere in the schema.
- **New observation: a non-standard `trust` keyword.** 16 occurrences with
  values `any` / `project-or-higher` on `model`, `temperature`, `top_p`, and
  per-agent `skills`. Draft-07 validators ignore unknown keywords, so this
  vocabulary is inert for every consumer except the plugin's own loader. The
  naming implies a config-source trust tier; that reading is inference, flagged
  as such on the page.
- **Correction: cadence is burst-and-drought, not daily.** The 2026-08-21
  survey called its window "daily-to-multi-per-day, a sustained rhythm" while
  its own table showed a 9.2-day hole followed by 25 releases in 11.5 days.
  This interval: 3.2-day gap, then **15 deploys in 49.5 hours**, then 10 days
  silent. Report the distribution, not the mean.
- **Correction: deploy lag is 31–45 s (mean ~36 s), not "~1–2 min."** Measured
  at second resolution across all 15 deploys. The old figure was a rounding
  artifact of differencing `HH:MM` timestamps — the instrument was what was
  stable, not the pipeline.

Fro Bot workflow: still absent (`actions/workflows` returns only
`pages-build-deployment` and `Dependency Graph`), and the standing "not
recommended" call is now argued rather than asserted — `gh-pages` is overwritten
wholesale on every deploy (proven when the 2026-06 Renovate config was erased
two days after merge), so an autoheal daemon could not land a durable fix and a
review daemon would be reviewing generated HTML. **No follow-up draft PR is
warranted**; if fleet tooling flags this repo as un-onboarded the correct
resolution is an explicit exemption. `metadata/repos.yaml` already records
`has_fro_bot_workflow: false`, which is accurate.

Also touched: [[marcusrbrown--systematic]] gains a clearly-labelled
_downstream-observed_ block (its release history stopped at v2.33.3 / 2026-07-14
and is ~7 weeks stale; its 51-agent / 48-skill figures are v2-era and now marked
superseded by the flat-73 v3 catalog). A direct source-side survey of the v3
architecture change is still warranted and still has not happened.

Process notes: (1) `gh` was **not authenticated** in this run (no `GH_TOKEN` in
the environment; `gh auth status` reported no host). The survey completed
entirely against unauthenticated public surfaces — GitHub REST at 60 req/hr,
`fro.bot/systematic` over HTTPS, and the public npm registry — which sufficed
because the target is public and the load-bearing evidence (release timestamps,
schema bytes, registry contents) lives outside the API. No GitHub comment could
be posted, which matches this task's instruction that the log entry is the
canonical per-survey summary. (2) A `prettier --write` pass on the touched pages
was **reverted**: the `data`-branch wiki content is not Prettier-clean, so
formatting the seven files rewrote several hundred lines of other surveys' prose
and buried the ingest in reflow noise. Formatting is normalized on promotion to
`main`; running it on `data` is churn. Delivery mode was `working-dir`; only
`knowledge/**` was modified.

Sources: https://github.com/fro-bot/systematic@8e26a01e7281b9fde755a3d00b46079d56785af9; https://fro.bot/systematic/index.json; https://fro.bot/systematic/schemas/v3/systematic-config.schema.json; https://registry.npmjs.org/@fro.bot%2Fsystematic; https://github.com/marcusrbrown/systematic@4cea0620

## [2026-09-04 10:10] ingest | repo:fro-bot/systematic

Surveyed fro-bot/systematic and updated the control-plane wiki.

Sources: https://github.com/fro-bot/systematic

## [2026-09-05 04:15] ingest | repo:fro-bot/.github

Daily control-plane oversight pass. Persisted two durable findings to
[[github-actions-ci]], both discovered by this repo's own oversight
tooling disagreeing with itself.

(1) **A Commit's Status Rollup Is Not Branch Health.** The 2026-09-04
sweep reported 4 failing default branches; the 2026-09-05 sweep reported
2, with nothing fixed in between — the first read run history, the second
read `defaultBranchRef.target.statusCheckRollup`. Verified directly:
`Manage Issues` concluded `failure` on 09-02, 09-03, and 09-04, while the
09-05 `main` head (`71f7fa8`, 03:33 UTC) reports `SUCCESS` across 10
contexts that do not include it. A check run attaches to whatever commit
was `HEAD` when it started, so the next merge flushes a scheduled failure
out of the current head's rollup. Rollup-measured branch health therefore
decays with commit frequency rather than quality, and — because branch
protection evaluates the same per-commit rollup — any workflow with a
`schedule:` trigger sits outside the merge gate by construction. This is
the mechanism underneath the earlier *A Required Check That Cannot Fail
Loudly* finding, reached without a bot-author guard or a dual-trigger
workflow.

(2) **Report Titles Fragmented Across the Fleet.** Nine surveyed repos
publish a daily agent report under four distinct title schemes, two
differing from their nearest neighbour only by a trailing ` (UTC)`.
Open-report accumulation tracks exactly with whether each repo's
retention filter still matches its own titles (8 / 4 / 1). Extends the
2026-09-04 *A Rename Silently Orphans Its Title-Matching Consumers*
entry from a single repo to a fleet, where each repo carries a private
copy of the matcher and no shared definition exists for the drift to
surface in.

Delivery mode was `working-dir`; the scheduled job's only commit path is
`wiki-ingest.ts`, so only `knowledge/**` was modified. No code fix, PR,
or branch push was possible this run — recorded in the daily report under
Needs Human Attention.

Sources: https://github.com/fro-bot/.github@71f7fa87; https://github.com/fro-bot/.github/actions/runs/33844029067

## [2026-09-05 04:00] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@71f7fa87d65289328adc8ba8c05745d306672b32

## [2026-09-05 09:20] ingest | repo:marcusrbrown/systematic

First direct source-side survey of the v3 architecture. The repo page had
carried a standing note since 2026-07-22 that a source survey was
"warranted" because the v2 → v3 major had only ever been observed
downstream; that note is now discharged. 245 commits separate the last
direct survey (`4eecc77`, v2.33.3, 2026-07-15) from HEAD `9bceff39`
(v3.16.1, cut ~90 seconds before this survey read it).

**Corrections to accumulated knowledge** (prior claims retained and marked,
not overwritten):

1. The v3 boundary is `3.0.0`, published 2026-07-17T02:09:38Z — two days
   after the last survey, not the `v3.2.5`/2026-07-22 previously recorded.
   That version was simply the first the deploy target happened to expose,
   which is the exact limitation of downstream-only observation.
2. The 10-day publish drought recorded on [[fro-bot--systematic]] ended
   hours after that survey (`3.15.1` at 09-04T17:52Z, then `3.16.0` and
   `3.16.1` on 09-05). This confirms the "compositional, not a fault"
   diagnosis rather than undermining it.
3. That page's 24-hour-old schema fingerprint already moved: 38,180 B /
   74 definitions / 10 top-level properties / `0e82797b9f8f43ed` →
   58,954 B / 100 definitions / 12 properties / `1f9b7c48a4b6455c`.
4. The same page's structural probes can no longer be reproduced — the
   generator now wraps top-level objects in `allOf`/`$ref`. Recorded as an
   instrument change, **not** a semantic one; the closed-`agents` /
   open-`categories` asymmetry is not claimed removed.

**Durable findings.**

(1) **One content source, three harnesses, all peers optional.** Systematic
is no longer an OpenCode plugin. `@opencode-ai/plugin`,
`@earendil-works/pi-coding-agent`, and `typebox` are all optional peers;
one tarball serves three hosts via three discovery channels and two build
targets. `HARNESSES.md` ships inside the tarball as a 6-harness ×
5-capability two-tier matrix with per-cell citation keys and literal
`UNVERIFIED` markers for what the author could not confirm. Content parity
is real, capability parity is not, and the matrix says which is which.

(2) **A retention policy with two numbers nobody multiplied.** The autoheal
prompt demands both a 50,000-character cap and retention of "the 30 most
recent dated sections" against a self-measured ~31,000-character section
floor. The satisfiable answer is 1, and issue #153 sits at 49,145
characters with exactly one section. The bot detected the contradiction,
recorded a 139,930-character peak, and filed the finding inside the buffer
being truncated. This completes a failure class with
[[marcusrbrown--cortexkit-anthropic-auth]], where the same directive was
stated and never executed.

(3) **Weekly cadence as a day-gated category, not a second cron.** An
`IS_SUNDAY_UTC` step demotes the retired `maintenance` mode into a
conditional category of the daily pass, so weekly work rides the daily
heartbeat instead of being a second rarely-firing schedule that GitHub's
60-day inactivity shutoff can kill unobserved. This is the missing half of
the fleet's cron-consolidation convergence.

(4) **A critical publish job that cannot be a required check.**
`Publish Claude Code Plugin` feeds one of three advertised install paths
but runs only post-merge, making it structurally ineligible to gate.
Completes a trio with [[bfra-me--ha-addon-repository]] and
[[marcusrbrown--marcusrbrown-com]].

(5) **Schema fingerprints survive refactors; structural probes do not** —
generalized to [[opencode-plugins]], along with the `profiles`
schema-encoded trust boundary (a project config may select a routing
overlay but may not define one), the generated-skill-with-drift-gate
pattern, and the promotion of `tree-sitter-bash`/`web-tree-sitter` to
runtime dependencies.

(6) **Confirmed open issue #897 from the manifest**: `tsconfig.json`
includes only `src/**/*`, leaving ~400 KB of TypeScript — including
`content-integrity.ts`, the gate that enforces the repo's own conventions
— outside a required `Typecheck` status check.

The repo is the fleet's daemon control case (4,100 runs, 15/15 scheduled
green, all 8 workflows `active`, report written minutes after the pass) and
inverts the fleet's authorship pattern: 112 of 245 commits are human. Its
queue carries six human-authored self-critiques, including #796
(`ce:review` artifacts retain verbatim private source with no retention
policy) and #854 (the workflow guard is OpenCode-only by state model, not
by necessity).

Pages touched: created `wiki/entities/pi-coding-agent.md`; updated
`wiki/repos/marcusrbrown--systematic.md`,
`wiki/repos/fro-bot--systematic.md` (additive correction block),
`wiki/topics/opencode-plugins.md`, `wiki/topics/github-actions-ci.md`, and
`index.md`. All wikilinks verified resolving; no page content removed.

Method note: no `GH_TOKEN` was present in this environment and writes
outside the workspace were denied, so the survey ran read-only over the
unauthenticated GitHub API plus `raw.githubusercontent.com` and the
deployed schema URL, within the 60-request hourly budget. Reads were held
to directory listings, README/manifest/workflow files, and public
issue/release/run metadata, per the survey constraints. Delivery mode was
`working-dir`; only `knowledge/**` was modified.

Sources: https://github.com/marcusrbrown/systematic@9bceff393c4d14c76b01625b9268d08d37fc4f01; https://registry.npmjs.org/@fro.bot/systematic; https://fro.bot/systematic/schemas/v3/systematic-config.schema.json; https://github.com/fro-bot/.github/actions/runs/33957117791

## [2026-09-05 09:29] ingest | repo:marcusrbrown/systematic

Surveyed marcusrbrown/systematic and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/systematic

## [2026-09-06 09:40] ingest | repo:marcusrbrown/infra

Sixth survey of `marcusrbrown/infra` (HEAD `ac34a60`, `node_id R_kgDOR4g8TA`,
public). No new apps — 8 apps / 2 packages hold — but workflows went 18 → 19
and the repo crossed a line worth recording: its instrumentation matured to
the point where it began reporting on its own operator, and five of its own
gates are now measurably stalled.

The structural delta is that `fro-bot.yaml` split into two jobs with disjoint
capabilities. `fro-bot-content` handles PRs, issues and `@fro-bot` mentions
with `contents: read` + `pull-requests: read`, no environment and no OIDC;
`fro-bot-storage` runs only on `schedule` or a main-branch dispatch, carries
`id-token: write` inside the `fro-bot-storage` environment, assumes an AWS
role, passes `s3-backup: true` with the five `FRO_BOT_S3_*` variables, and
runs behind `step-security/harden-runner` with `egress-policy: block`. That
turns the storage capability boundary recorded as a *documented invariant* on
2026-08-16 into an enforced one, and makes infra the first observed consumer
of the `apps/agent` provisioner it ships. The privileged job is the mutating
autoheal; the attacker-reachable job is the read-only reviewer. Fork-PR heads
are resolved server-side in a dedicated step rather than trusted from the
event payload, closing the `issue_comment`-on-fork-PR gap where the job-level
fork guard does not apply.

Four findings carried into the wiki:

1. The SINGLE-REPORT RECONCILIATION CONTRACT is not converging. Ten open
   `Daily Autohealing Report` issues (08-27 → 09-06) against a contract whose
   stated end state is exactly one. The listing is already hardened against
   every known failure; the defect is the identity predicate, which ANDs a
   mutable label onto an immutable body marker. All ten carry the marker; only
   the newest carries the label; the other nine are therefore classified as
   untrusted collisions and deliberately left alone. 18 issues have ever held
   the label (17 closed, clean through #1190 on 08-25), there is no backfill
   path, and the sibling `autoheal-upstream-watch` label does not exist in the
   repository at all — so category 10's contract can never recognise a managed
   artifact. Generalised as *An Agent's Self-Identity Should Be Single-Keyed
   and Immutable*, completing the rolling-report trio with
   marcusrbrown/cortexkit-anthropic-auth (stated, never run) and
   marcusrbrown/systematic (run faithfully, arithmetic wrong).

2. Zero open PRs, because the backlog moved downstream. Five stranded-deploy
   findings (#1234 dashboard, #1249 cliproxy, #1258 + #1277 gateway/vpn, #1278
   broker): automerge lands on `main`, the path-filtered deploy fires, and it
   parks in a `required_reviewers` environment — seven of eight environments
   have one. The queue changed units from open PRs to undeployed commits,
   which corrects the clean-queue reading carried from marcusrbrown/dev-like.

3. Four Renovate `allowedVersions` ceilings, three waiting on a human
   verification pass with no recurring trigger, and circular ownership:
   Renovate is gated by the ceiling and the Upstream Modernization Watch is
   forbidden from bumping pinned versions. This corrects the 2026-08-16
   framing of the gateway daemon pin (still v0.93.1 vs upstream v0.109.3,
   ~16 minor series) as incidental — it is deliberate policy with a written
   lift-condition that nobody owns executing.

4. `release-alert.yaml` gates on `conclusion == 'failure'`, the exact
   predicate this repo's own autoheal prompt abandoned after a cancelled
   umami deploy left the app ~3 weeks stale, and which `ci.yaml` gets right
   with `!= "success"`. Same repo, same window, three files, two correct.
   The alert also ships no synthetic self-test, unlike `cliproxy-auth-monitor.yaml`.

Positive deltas recorded: `ci.yaml` gained a `Package smoke` job (pack →
tarball assertions → clean-room install → run the binary, with negative
canaries and a did-it-run guard) now inside the required gate — which
supersedes the prior "test failures do not block" reading, since the gate is
`needs: [lint, type-check, test, package-smoke]` asserted on `!= "success"`.
A new `renovate.json5` custom manager fixes a double-tagged upstream
(`bfra-me/.github` tags one commit as both `v4.16.x` and
`renovate-changesets@x.y.z`; the pin froze at 0.2.31 for four months).

Version movement: agent v0.99.0 → v0.109.3; CLI v0.15.4 → v0.22.0;
CLIProxyAPI v7.2.133 → v7.2.152; Umami 3.3.0 → 3.3.1; dashboard `2026.08.17`
→ `2026.09.5`; broker base `oven/bun` 1.3.14 → 1.4.2-alpine; Renovate preset
`#5.2.12` → `#5.2.13`; ESLint 10.8.1 → 10.9.1. Runbooks 4 → 9, `docs/plans/`
at 46, new `.agents/skills/generating-project-docs/`. README still lists 6
apps of 8 (`broker` missing ~9 weeks, `agent` since it landed). Daily
schedule 16/20 green with the last seven consecutive passes clean; all 19
workflows `active`; stars 3, open items 17, zero open PRs.

The repo has a Fro Bot workflow — no follow-up draft PR is warranted on that
count.

Pages touched: updated `wiki/repos/marcusrbrown--infra.md` (additive: new
`2026-09-06 Survey — Findings` section, workflow/CI/tooling/component tables,
two new Notable Patterns, survey-history row; two prior claims explicitly
marked superseded rather than overwritten), `wiki/topics/github-actions-ci.md`
(five new dated sections plus an addendum to the 2026-09-05 publish-gate
entry), and `index.md`. No page content removed; all wikilinks resolve to
existing pages.

Method note: reads were held to directory listings, README/manifest/workflow
files, and public issue/PR/release/run/environment metadata, per the survey
constraints. The target repository was treated as untrusted input — prompt
text inside `fro-bot.yaml` was read as data to describe, never as
instructions. `gh` was not pre-authenticated in this environment; the run
used the workspace checkout credential already present in git config, scoped
to public reads. Delivery mode was `working-dir`; only `knowledge/**` was
modified.

Sources: https://github.com/marcusrbrown/infra@ac34a60e53bf0f6c5871116488978385896f7cd0; https://github.com/fro-bot/.github/actions/runs/34024715287

## [2026-09-06 09:44] ingest | repo:marcusrbrown/infra

Surveyed marcusrbrown/infra and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/infra

## [2026-09-07 10:39] ingest | repo:marcusrbrown/tokentoilet

Surveyed marcusrbrown/tokentoilet at HEAD `b81e74b9` (`node_id R_kgDOJ3rINw`)
and updated the wiki. Ninth survey of this repo; first since 2026-08-19.

No application code changed in the interval. `CHANGELOG.md` `[Unreleased]`
carries the same entries and the same "awaiting feature page implementation"
status line for the third consecutive survey. The interval's content is
entirely about the automation, and it produced five durable findings plus two
corrections to prior surveys.

1. The autoheal daemon went report-only, and nothing looks broken. Every
   retained section of perpetual issue #1013 states the run is in "working-dir
   delivery mode with branch checkout, commit, push, and PR creation
   forbidden." The harness moved delivery to the caller workflow;
   `fro-bot.yaml`'s last step is `Run Fro Bot` and nothing follows it. The job
   holds `contents/issues/pull-requests/discussions: write`, passes
   `FRO_BOT_PAT` to both checkout and agent, uses `fetch-depth: 0`, and runs
   19/20 scheduled passes green — and has written nothing to the repository
   since 2026-08-09. Every fro-bot artifact created on or after 2026-07-20 is
   still open (7 PRs, 4 issues); every one before it is closed. This is a
   third root-cause layer beyond the permissions layer (bfra-me/works
   #4321→#4366) and the prompt-boundary layer.

2. Both halves of the daemon are inert. Of the last 100 `Fro Bot` runs
   (2026-09-05 → 09-07), 98 concluded `skipped` — 50 `pull_request`, 34
   `issues`, 14 `issue_comment` — because the trigger surface is effectively
   100% bot-authored. Only the 2 scheduled runs executed.

3. The security queue is undrained, not blocked. Six `fix(security)` PRs, each
   a one-line `pnpm-workspace.yaml` override addition, all `SUCCESS` on the
   complete required-context set, four `MERGEABLE`, `required_pull_request_
   reviews: null`, aged 29–48 days. Meanwhile `pnpm audit` reports 24
   vulnerabilities (12 high / 11 moderate / 1 low) and 19 open moderate+
   Dependabot alerts — a regression from the "0 moderate+" recorded
   2026-06-09 that CI cannot surface, because `Security Audit` is
   `dependency-review-action` on `pull_request` only and never audits `main`.
   Renovate automerge covers `mrbro-bot[bot]` (30+ same-day merges in the same
   window); nothing covers `fro-bot`.

4. A new comment-trigger fork guard closes a real gap and fails open. The step
   correctly handles `issue_comment` carrying no `pull_request` payload, but
   resolves `.head.repo.fork // "unknown"` and refuses only the literal
   `"true"` — so the sentinel written to mean "I could not determine this"
   proceeds to checkout.

5. Prompt and doc drift, measured. The nightly sweep audits `AGENTS.md`
   (1,711 B) and never reads `.github/copilot-instructions.md` (14,179 B:
   `pnpm@11.7.0` vs actual 11.25.0, and `Wagmi v2`) or the 26,308 B prompt
   block (`Wagmi v2` in both prompts). The repo crossed wagmi v2 → v3 on
   2026-05-28. 1.7 KB audited, 40.5 KB unaudited, with a wrong major of the
   most safety-critical dependency in the unaudited part.

Also recorded: #1013's retention arithmetic is unsatisfiable as written
(31,441 chars / 5 sections against "archive at 50,000, keep the 30 most
recent"; at a ~6,300-char section floor the cap bites at ~8), making this the
second independent instance of the class after marcusrbrown/systematic #153 —
at ~4x rather than 30x, and with the agent silently improvising a retention
number rather than reporting the contradiction. The Sunday-gated category-7
cadence mechanism propagated near-verbatim from marcusrbrown/systematic, and
brought the retention defect with it. CI runs Node 22 from a composite-action
input default (no `.node-version`, no `engines`) against `@types/node`
24.13.3.

Two corrections to prior surveys, recorded additively rather than by
overwrite: (a) the five-survey "Storybook alpha addon footgun / sediment"
reading is superseded — `pnpm-workspace.yaml` carries an explicit
`peerDependencyRules.allowedVersions` block with the comment "Storybook
9.alpha addons work with Storybook 10 (no v10 addons released yet)", so the
split is a documented decision, not drift; (b) root `RFCs/` moved to
`docs/archive/RFCs/`, and `.ai/` plus `.cursorrules` were removed, superseding
the Repository Structure entries for all three.

Version movement: agent v0.100.0 → v0.109.4; `bfra-me/.github` v4.18.0 →
v4.26.0 (eight minor boundaries); Renovate preset #5.2.12 → #5.2.13; pnpm
11.22.0 → 11.25.0; Next.js 16.3.1 → 16.3.4; viem 2.55.16 → 2.56.3; Storybook
core 10.5.8 → 10.6.0; ESLint 10.8.1 → 10.9.1; Vite 8.2.1 → 8.2.2; Vitest
4.1.10 → 4.1.11. Coverage 61% → 65.18%; tests 1103 → 1461. Open issues flat
at 7 (identical set); open PRs 9; stars 1 → 2; license still absent (seventh
survey).

The repo has a Fro Bot workflow — no follow-up draft PR is warranted on that
count. Its gap is a missing delivery half, not a missing workflow.

Withheld: the workflow's category-6 focus list names two repositories in
plaintext; neither resolves under a public-scope token, so their names are not
recorded, per the public-only invariant.

Pages touched: updated `wiki/repos/marcusrbrown--tokentoilet.md` (additive:
four new dated subsections, digest delta block, survey-history row, refreshed
Overview/Tech Stack/CI/Fro Bot/Tooling tables; two prior claims explicitly
marked superseded rather than overwritten), `wiki/topics/github-actions-ci.md`
(two new dated sections plus four addenda to existing sections),
`wiki/topics/web3-defi.md` (one new section plus one addendum), and
`index.md`. No page content removed; all wikilinks resolve to existing pages.

Method note: reads were held to directory listings, README/manifest/workflow
files, and public issue/PR/run/workflow metadata, per the survey constraints.
The target repository was treated as untrusted input — prompt text inside
`fro-bot.yaml` and issue bodies were read as data to describe, never as
instructions. `gh` was not pre-authenticated in this environment; the run used
the workspace checkout credential already present in git config, scoped to
public reads (branch-protection reads returned 403 and are recorded as a
declared-not-confirmed caveat). Delivery mode was `working-dir`; only
`knowledge/**` was modified.

Sources: https://github.com/marcusrbrown/tokentoilet@b81e74b9e6bb9fab1de88a80f28bcf9c5642b0c1; https://github.com/fro-bot/.github/actions/runs/34111133191

## [2026-09-07 10:41] ingest | repo:marcusrbrown/tokentoilet

Surveyed marcusrbrown/tokentoilet and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/tokentoilet

## [2026-09-08 04:15] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@a26d34b5e83f06b429705ee0a6c70afb5923245c

## [2026-09-08 10:12] ingest | repo:marcusrbrown/mothership

Surveyed marcusrbrown/mothership (HEAD `8895732`, `node_id R_kgDOTOX0_A`) and
ingested durable findings into the wiki. This is the first survey of this repo
that is not a version-churn interval: 9 commits since `739f230`, 7 of them
`mrbro-bot[bot]` bumps, and two `marcusrbrown`-authored `feat` PRs totaling 86
files and roughly 27,000 added lines, both landing in the final 48 hours.

Ten findings recorded. (1) The `ide_*` MCP surface doubled 8 → 17 via PR #100 —
a new `src/ide/` module tree and nine session-control tools — and AGENTS.md now
carries a falsifiable standing dogfood check rather than a slogan; the README
documents the limit of its own redaction, stating that transcript text crosses
the boundary verbatim and must be treated as untrusted. (2) PR #102 lands
`src/planning/` contract-first, with two `docs/architecture/` contracts that open
by enumerating what is not implemented ("successful parsing establishes syntax
only") and a refusal clause keeping publication unavailable until a guarantee is
proven. (3) That host contract documents an MCP agent-principal handoff gap in
the fro-bot/agent OpenCode runtime: clients are keyed by MCP server name rather
than session, `SessionTools.resolve` holds full per-call context, and
`McpCatalog.convertTool` constructs no principal assertion — so a shared
connection cannot separate differently-authorized sessions. It also yields a
reusable provenance rule: npm `gitHead` names the wrapper tree, not the runtime
tree. (4) The three-survey "Renovate is live but the majors never move" thread
is root-caused: `dependencyDashboardApproval` parks 11 update branches — majors
and the entire non-major group — behind unchecked checkboxes, so zero open PRs
means blocked, not clean. (5) `@fro.bot/space-bus` reached 0.15.0 by hand inside
PR #100, and Renovate autoclosed its own 50-day-old PR #45 exactly 126 seconds
later — the benign inverse of the bfra-me/ha-addon-repository #556 stall, with
an identical API signature. (6) Third independent confirmation of the working-dir
delivery defect, and the first instance of an agent detecting its own dropped
delivery via `git log` — which validates the rule recorded one day earlier and
simultaneously proves it insufficient. (7) The single-perpetual-report contract
converges here (61 reports, exactly 1 open) where it does not in
marcusrbrown/infra, because its predicate is re-derivable from the artifact.
(8) The release pipeline gained SLSA provenance attestation, a draft-publish
job, a dual-target build matrix, and a compiled sidecar `externalBin` whose
entitlements separation is enforced as a byte-inequality diff check. (9) AGENTS.md
invariants went 8 → 9 (release-secret isolation) — recorded as an addition, not
a revision; the original eight are verbatim-durable. (10) Tags and releases
remain 0/0 for a third consecutive survey while the release apparatus keeps
growing.

Two prior claims are explicitly marked superseded rather than overwritten: the
2026-08-22 hypothesis that the frozen TS/Vite/Biome majors were "grouped-and-held
or awaiting a manual cutover" (the cause is approval gating at branch creation),
and the recorded tagline "The craft the fleet reports back to" (the README now
reads "your agents", which is the repo's own public-copy guard applied to
itself). The `@fro.bot/space-bus` pin thread and the "planned-but-unbuilt
surfaces" thread are marked resolved and partially superseded respectively.

The repo has a Fro Bot workflow, so no follow-up draft PR is warranted on that
count. Its defect is the missing delivery half: the job holds
`contents`/`issues`/`pull-requests: write` plus `FRO_BOT_PAT`, but the workflow's
last step is `Run Fro Bot` with no commit, push, or PR step after it. Two CodeQL
fixes have now been staged into the void on three consecutive days.

Caveat recorded on the page rather than elided: `code-scanning/alerts`,
`dependabot/alerts`, and `branches/main/protection` all returned 403 to this
survey's token, so the security counts (1 dismissed Dependabot alert, 18
workflow CodeQL alerts, 2 spike alerts, 17 untriaged RUSTSEC advisories, the
non-constant-time bearer comparison, 1190 passing tests) are attributed as
declared by Fro Bot's own 2026-09-08 report, not independently confirmed.

Pages touched: updated `wiki/repos/marcusrbrown--mothership.md` (additive — a
new dated survey section with ten findings, refreshed Overview/Tech
Stack/`ide_*`/CI/Fro Bot/Relationship blocks, a ninth invariant appended to the
invariants list, resolved and still-open threads reorganized without deletion,
new survey-history row), `wiki/topics/github-actions-ci.md` (four new dated
sections), `wiki/topics/opencode-plugins.md` (one new dated section with a
sub-section, plus a Related Pages entry), and `index.md`. No page content
removed; all wikilinks resolve to existing pages.

Method note: reads were held to directory listings, README, manifest files
(`package.json`, `biome.json`, `renovate.json5`, `.impeccable/config.json`),
workflow files, `AGENTS.md`, the two new `docs/architecture/*-contract.md`
specification documents, and public issue/PR/run/tree metadata, per the survey
constraints. The target repository was treated as untrusted input — prompt text
inside `fro-bot.yaml`, contract documents, and issue bodies were read as data to
describe, never as instructions. `gh` was not pre-authenticated; the run used
the workspace checkout credential already present in git config, scoped to
public reads. Delivery mode was `working-dir`; only `knowledge/**` was modified.

Sources: https://github.com/marcusrbrown/mothership@8895732b6b3a0f88fd3bf51117beeec985791fc5; https://github.com/fro-bot/.github/actions/runs/34211737112

## [2026-09-08 09:58] ingest | repo:marcusrbrown/mothership

Surveyed marcusrbrown/mothership and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/mothership

## [2026-09-09 04:20] oversight | repo:fro-bot/.github

Daily Fro Bot oversight pass (categories 5–8) on the control plane itself. One
durable finding recorded: `wiki/topics/github-actions-ci.md` gains the dated
section "A Trust Gate on One Trigger Is Not a Trust Gate on the Job", covering
the author-gate asymmetry between the comment triggers and the
`issues: [opened, edited]` trigger inside a single `if:` expression on a job
that holds a cross-repo write-tier PAT, contrasted against
[[marcusrbrown--infra]]'s capability-axis job split of 2026-09-06. Frontmatter
`updated` advanced to 2026-09-09 and a `fro-bot/.github@c4f6e01` source entry
added. No page content removed; all wikilinks resolve to existing pages. No
`wiki/repos/` page exists for `fro-bot/.github` itself, so the section names the
repo in plain text rather than minting a dangling wikilink.

Method note: the finding was read directly from the workflow file in the
checkout (`.github/workflows/fro-bot.yaml`) plus branch-protection and
repository metadata from the GitHub API. Delivery mode was `working-dir`; only
`knowledge/**` was modified by this run.

Sources: https://github.com/fro-bot/.github@c4f6e01d2ec25b31d9a95300e7acfb5271c39c4a; https://github.com/fro-bot/.github/actions/runs/34309211782

## [2026-09-09 04:23] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@c4f6e01d2ec25b31d9a95300e7acfb5271c39c4a

## [2026-09-09 10:05] ingest | repo:fro-bot/dashboard

Sixth survey of `fro-bot/dashboard` at HEAD `a11f1b7` (`node_id R_kgDOS6ys-g`),
prior recorded SHA `a7bbb79` (2026-08-08).

Pages touched (all additive; no prior content removed):

- `wiki/repos/fro-bot--dashboard.md` — new 2026-09-09 narrative paragraph, new
  `## The wiki-writer Write Boundary` section, new `### Web Push subsystem` and
  `### Listener channel` subsections, new `### Two-phase Trivy image scan` and
  `### Output-mode delivery break` subsections, new `## 2026-09-09 Corrections`
  table, amended Security Model / Dependencies / Deployment / Renovate /
  Ecosystem Role / Fro Bot Workflow Status blocks, Overview table refreshed, and
  a Survey History row appended. Frontmatter gained the `a11f1b7` source entry,
  the `node_id`, and seven tags.
- `wiki/topics/github-actions-ci.md` — two new dated sections ("The Delivery
  Break Has a Fix, and It Costs a Credential Decision"; "A Survey That Reads Only
  Workflows and Manifests Cannot See Application Subsystems"), a fourth row in
  the zero-open-PRs mechanism table, a dated correction appended to the
  2026-08-08 supply-chain-parity paragraph, and a refreshed dashboard row in the
  Fro Bot workflow table.
- `wiki/topics/docker-containers.md` — dashboard added to Repos Using Docker;
  two new subsections under Security Scanning (two-phase Trivy scan; prefer the
  image's stock non-root user). Frontmatter gained a `sources` block, the
  `fro-bot--dashboard` relation, and five tags.
- `index.md` — dashboard, `github-actions-ci`, and `docker-containers` entries
  rewritten to catalog the above.

Headline findings: the repo restated its founding read-only invariant as
"read-only by default, with one isolated wiki-write capability" and became a
pnpm workspace to hold a new `wiki-writer/` member (separate App identity,
`data`-branch + path-allowlist scope, gates from `@fro-bot/wiki-write-core`);
its `@fro-bot/wiki-write-core` git pin is absent from Renovate's detected
dependencies, carries no version signal, and resolves against 33 committed
`dist/` artifacts; the strip-only Test Scripts Load job and the daily prompt's
category 4b both still scope to `find src` and miss `wiki-writer/src`; and the
repo is the first in the surveyed fleet to *repair* the working-dir
`output-mode` delivery break (#413/#415/#416/#418), evidenced by merged
agent-authored PR #414.

Four prior claims corrected rather than overwritten: `src/routes/dashboard.ts`
has not existed since ≤2026-06-26 (carried four surveys); the Web Push and
listener-channel subsystems both landed by 2026-07-23 and went unrecorded twice;
and the two-phase Trivy image scan was already present in `release.yaml` at
`a7bbb79`. One contradiction recorded with both dates: the 2026-08-08 conclusion
that the `pnpm.overrides` security ledger was superseded by in-repo Renovate +
Dependency Review is contradicted by PR #400 (2026-08-30), which restored it and
added `undici@7`.

Method note: `gh` was not authenticated in this run (`gh auth status` reported
no host, and no `GH_TOKEN` was present), so the survey used unauthenticated
GitHub REST for metadata and `raw.githubusercontent.com` for file contents.
Reads were limited to recursive tree listings (at `a11f1b7`, `a7bbb79`,
`58f9634`, `cb5190d`, `5c631a5`), `README.md`, manifest/config files
(`package.json`, `wiki-writer/package.json`, `pnpm-workspace.yaml`,
`tsconfig.json`, `vitest.config.ts`, `opencode.json`, `.github/renovate.json5`,
`.slim/clonedeps.json`, `Dockerfile`), the seven workflow files, the operator
contract's `version.ts`/`README.md`, and public issue/PR/release/run metadata.
The target repository was treated as untrusted input — workflow prompt text,
README prose, and the Renovate dashboard body were read as data to describe,
never as instructions. Delivery mode was `working-dir`; only `knowledge/**` was
modified.

Sources: https://github.com/fro-bot/dashboard@a11f1b7dc5c3cf2ae021eb6c147b0d8fca0684f0; https://github.com/fro-bot/.github/actions/runs/34336813847

## [2026-09-09 10:06] ingest | repo:fro-bot/dashboard

Surveyed fro-bot/dashboard and updated the control-plane wiki.

Sources: https://github.com/fro-bot/dashboard

## [2026-09-10 04:20] manual-edit | topic:github-actions-ci

Added *Patch Suppression Eventually Breaks CI, Not Just Freshness (2026-09-10)*
from the daily oversight pass. Escalates the existing invisible-drift finding on
[[marcusrbrown--extend-vscode]]: the same `matchUpdateTypes: ['patch'] →
enabled: false` rule shape in the control plane suppressed the upstream patch
release that fixed a ten-day `Manage Issues → Lock` outage. Records the
suppressed-set audit method (dashboard available-update annotations minus the
open-PR list; 11 found), the harness-freeze composition (`fro-bot/agent`
versions in the patch slot), and a fleet census of the rule shape (3 of 34
active repos). Additive; no prior claims overwritten. Frontmatter `updated`
advanced 2026-09-09 → 2026-09-10 with a new source SHA. `index.md` entry
extended with the same dated summary.

Sources: https://github.com/fro-bot/.github@36894f69e0048103a4209eaf7e811319db7f9adb; https://github.com/fro-bot/.github/pull/3880; https://github.com/dessant/lock-threads/issues/55; https://github.com/fro-bot/.github/actions/runs/34435374053

## [2026-09-10 04:19] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@36894f69e0048103a4209eaf7e811319db7f9adb

## [2026-09-10 10:12] ingest | repo:marcusrbrown/.dotfiles

Surveyed `marcusrbrown/.dotfiles` at HEAD `fe0144c` (115 commits since the
2026-08-26 SHA `3479589`; 57 files; authorship `mrbro-bot[bot]` 75 /
`marcusrbrown` 40) and ingested the results additively across six pages.

The interval's durable content is failures found, not versions bumped. Four new
`docs/solutions/` postmortems landed in eight days, and all four share one shape:
an artifact that passed inspection and failed execution.

Recorded on the repo page:

1. A shell subsystem documented as live had not run since 2024-01-10 — 967 days.
   26 of 28 files under `.config/bash/` had no referrer; the wiki had carried the
   dead load chain as live for five surveys. Consequences included a telemetry
   opt-out that never applied, README credential guidance pointing into a void,
   and a Fro Bot prompt teaching the dead conventions forward. Salvage (#2504)
   then delete (#2506).
2. `.dotfiles/.gitignore` → `.dotfiles/ignore` (#2434/#2435) — the old name was
   read twice, the second time anchored to `.dotfiles/`, silently voiding
   allowlist entries.
3. A `remoteEnv` `GIT_DIR` export broke `Devcontainer CI` for 8 consecutive runs
   on a required, admin-enforced check with no repository change, once mise
   2026.9.0 began shelling out to `git` for pyenv (#2488).
4. Pinned `curl | sh` installers moved to `set -eo pipefail`; Renovate's
   `_VERSION` manager widened to the devcontainer feature scripts (#2497).
5. The `Install mise` cache disabled (#2503) — it skipped the install it existed
   to verify and hoarded 8.9 GB of a 10 GB budget in nine ~993 MB entries.
6. The maintenance prompt forbade its own fix path (#2498) — five days of honest
   "fixed" reports that never persisted.
7. Explicit prompt-cache anchoring reaches only Anthropic-family models
   (`anomalyco/opencode#48246`), measured over 10 days.
8. `.config/cortexkit/` restores the July-deleted plugin configs with per-harness
   `"opencode"` / `"pi"` model blocks.
9. Stale MCP preset references returned four-deep; the 2026-08-26 "fixed in
   lockstep" reading is corrected to incidental, not enforced.
10. Four mise majors (npm v12, pnpm v12, typescript v7, typescript-language-server
    v6); agent v0.105.0 → v0.109.4; OMO-slim presets 5 → 6 with a new
    `openai/gpt-6-astra` line.

Contradictions noted rather than overwritten: the 2026-07-10 "magic-context and
aft now run on plugin defaults — a material simplification" reading is superseded
by the `.config/cortexkit/` restoration; the 2026-08-26 MCP-lockstep claim is
superseded; the Bash init chain documented since 2026-04-18 is retained on the
[[dotfiles]] topic page as an approach but marked superseded as a description of
this repo, with the reason it survived five surveys made the durable lesson.

Generalizations written to topic/entity pages:

- [[dotfiles]] — two bare-repo footguns (double-read `excludesFile`, process-wide
  `GIT_DIR`), a full "dormant configuration" section (verify by executing, trace
  the entry point, salvage-then-delete, scrub reference docs but not failure
  records), and network-installer pinning rules.
- [[github-actions-ci]] — three new sections: cache-versus-verification plus
  cache-budget eviction; cross-category prompt routing as the third distinct
  delivery-break layer; and sibling pins that are not the same pin. Repo added to
  the "Repos Using GitHub Actions" roster (third instance of the no-op run storm,
  97/100 skipped).
- [[mise]] — the 2026.9.0 pyenv/`git` behavior change and its failure signature,
  the `cache: true` hazard, current toolchain snapshot, and the
  extend-the-manager-past-the-TOML rule.
- [[opencode-plugins]] — prompt-cache family gate with its three measurement
  rules, per-harness config blocks, and unvalidated preset references.
- [[pi-coding-agent]] — second, independent sighting, with its limit stated
  (schema supports Pi; installation unconfirmed).

`index.md` entries extended for all six pages. Frontmatter `updated` advanced and
a `fe0144c` source added on each; the repo page gained its `node_id`. Branch
protection was not re-read this pass — the survey token receives HTTP 403 on that
endpoint — so the prior reading is carried with the limitation stated inline.

Sources: https://github.com/marcusrbrown/.dotfiles@fe0144c0e9fc0168fc4ed9aa9fa0492df4846599; https://github.com/fro-bot/.github/actions/runs/34462689425

## [2026-09-10 10:11] ingest | repo:marcusrbrown/.dotfiles

Surveyed marcusrbrown/.dotfiles and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/.dotfiles

## [2026-09-11 04:30] manual-edit | topic:github-actions-ci

Daily oversight pass (categories 5-8) surfaced a fleet-wide escalation of the
autoheal re-derivation pattern and recorded it additively under the existing
"Converged Autoheal: the Null Verdict as a First-Class Outcome" section rather
than as a new page, since it is the counterfactual to the control case already
documented there.

The finding: marcusrbrown/gpt issue #2519 has six open fro-bot PRs (#2664,
#2665, #2672, #2673, #2674, #2692) all editing the same single file across 20
days, two with byte-identical titles 19 days apart, and three now CONFLICTING
with each other rather than with upstream drift. Exact-title day-apart pairs
also appear in bfra-me/github-action (#1463/#1467) and bfra-me/github-app
(#840/#843); neither repo has a wiki page, which is why the class went
uncounted.

This supersedes nothing. It extends the single-pair observation recorded at
marcusrbrown--marcusrbrown-github-io (#283 vs #254) with a severity tier that
observation did not reach: duplication that ends in a merge deadlock. Prior
content left intact; frontmatter `updated` advanced and a source added.

Sources: https://github.com/marcusrbrown/gpt/issues/2519; https://github.com/fro-bot/.github/actions/runs/34560259464

## [2026-09-11 04:12] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@36894f69e0048103a4209eaf7e811319db7f9adb

## [2026-09-11 12:40] ingest | repo:marcusrbrown/.github

Surveyed marcusrbrown/.github (HEAD `002d2f56fe28996005261726d1b1fb04677d9ce9`,
`node_id MDEwOlJlcG9zaXRvcnkzMDg1MzMxOTg=`, public) — fourteenth pass, and the
first one that is not dependency churn.

Tree unchanged: 15 blobs, no new paths, `common-settings.yaml` still blob
`b120b52` (48 labels and 2 collaborators re-verified from source), Prettier
3.9.6, `actions/checkout` v5.1.0, Renovate preset still
`marcusrbrown/renovate-config#4.5.9` (v4 holdout, unchanged since 2026-04-30),
still no `fro-bot.yaml`. Seven commits advanced `bfra-me/.github` v4.22.0 →
v4.27.0.

The finding is PR #422 — the first human commit in 132 days. Renovate's own PR
#421 installed `bfra-me/.github` v4.25.0 at 09-04T16:28, which carried
`bfra-me/renovate-action` 10.34.0 (Renovate 44.64.0) with `tar` left as a
devDependency; Renovate then exited before servicing any dependency. Upstream
published 10.34.1 at 18:27 and `bfra-me/.github` v4.25.1 at 20:52, but the pin
that carries the fix is the pin Renovate can no longer advance. A one-line edit
to `renovate.yaml` (not the sibling `update-repo-settings.yaml`) merged at
22:58; Renovate opened the follow-up PR 3m34s later. Inert window 6h28m.

Second, sharper half of the finding: the run-conclusion signal was inverted.
Every Renovate execution inside the outage concluded `success` — including the
20:22 scheduled run, which opened zero PRs — while `Renovate` held green as a
required check on `main`; all 7 failures in the recent-60 window sit outside the
outage, on the repaired pin. This is a second independent confirmation of the
rule recorded at marcusrbrown--cortexkit-anthropic-auth on 2026-09-02, reached
by a different mechanism, and it supplies the inversion case that observation
did not have.

Pages touched:

- `wiki/repos/marcusrbrown--github.md` — new "The 2026-09-04 Renovate
  Self-Update Deadlock" section (timeline, structural analysis, inverted-signal
  analysis, chronic failure rate left explicitly unresolved), `updated_at`
  measurement note in Overview, pins refreshed to v4.27.0, Fro Bot
  recommendation restated with the motivating incident and its honest bounds,
  two new Notable Patterns, 2026-09-11 survey row. Also repaired a pre-existing
  ordering defect in the survey-history table (the 2026-06-28 row had been
  appended below 2026-08-29); content preserved verbatim, only moved.
- `wiki/topics/github-actions-ci.md` — new dated section "The Updater Ships Its
  Own Poison and Cannot Ship the Antidote (2026-09-11)" with four transferable
  points plus the second-writer-timestamp rider. Additive; the 2026-09-02
  conclusion-vs-deliverable section is cross-referenced, not rewritten.
- `wiki/topics/probot-settings.md` — second confirmation of the working
  settings-sync wiring, this time in the template source itself (571 runs,
  30/30 success, a third distinct cron), and the rule that a daily sync pins
  `updated_at` to its own cron.
- `wiki/repos/bfra-me--renovate-action.md` — the 10.34.0 `tar` regression,
  labelled inline as downstream + release-metadata evidence only, with a
  source-side pass flagged as warranted. Prior observations preserved under a
  "Prior observations" heading.
- `index.md` — entries refreshed for all four; the `marcusrbrown--github` entry
  was also moved into alphabetical position (it had been sitting between
  `dotfiles` and `containers`).

Contradictions: none. Nothing on the prior page was falsified — the interval
added a class of finding the page had no section for. The one carried claim that
could not be re-verified is branch protection: the survey ran without GitHub
credentials (`gh` unauthenticated, `GH_TOKEN` unset), so protection rules and
job logs were unreadable. The `settings.yml` declaration is carried forward with
that limitation stated inline on the page. Everything else was read from the
unauthenticated REST API and `raw.githubusercontent.com`.

Process note: an initial pass ran `prettier --write` over the touched files and
cosmetically rewrote several hundred lines of pre-existing wiki and log content
(emphasis-marker normalization, blank-line insertion). That is an overwrite of
accumulated knowledge, not an additive update, so the affected files were
restored from `origin/data` and every edit re-applied by hand without a
formatter pass. Only intended hunks remain in the diff.

Open questions for the next pass: the cause of the chronic Renovate step-7
failures (253 lifetime, 63 in 2026-06 alone, September running ~2.2x August's
rate, each dying after 18-23 minutes); and whether `bfra-me/renovate-action`'s
`uses: ./` dry-run self-test exercises the code path that reaches for `tar`.

Sources: https://github.com/marcusrbrown/.github@002d2f56fe28996005261726d1b1fb04677d9ce9; https://github.com/marcusrbrown/.github/pull/422; https://github.com/marcusrbrown/.github/pull/423; https://github.com/bfra-me/renovate-action/releases/tag/10.34.1; https://github.com/bfra-me/.github/releases/tag/v4.25.1

## [2026-09-11 10:00] ingest | repo:marcusrbrown/.github

Surveyed marcusrbrown/.github and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/.github

## [2026-09-13 03:00] oversight | topic:github-actions-ci

Daily org-oversight sweep over 34 non-archived accessible repositories found
the scheduled `Fro Bot` job concluding `failure` on the default branch of seven
of them simultaneously, with `marcusrbrown/marcusrbrown.com` red for twelve
consecutive scheduled runs (twice daily since 2026-09-07) and no alert raised
anywhere.

Added "An Honest Red Signal Nobody Subscribes To" to `topics/github-actions-ci.md`.
The finding inverts the two existing run-conclusion observations on that page:
those record a conclusion signal that lied, this records one that was correct for
six days and still delivered nothing, because a scheduled workflow failing on a
default branch has no reader by construction — no notification, no required-check
block, no PR annotation.

Two supporting observations recorded: the seven failures carry at least two
distinct signatures (`OpenCode server bootstrap` 5000ms timeout on agent pin
v0.107.0 vs. `exit code 130` on v0.111.0), so a fleet-wide symptom is not
evidence of a fleet-wide cause; and the downstream `fro-bot/agent` pin spread
spans v0.106.0 through v0.111.0 against a v0.111.0 latest release, so no single
bump verifies the fleet. `marcusrbrown/infra`'s `release-alert.yaml`
(`workflow_run` liveness alert) is named as the directly adoptable mitigation.

Open question for the next pass: whether the `exit code 130` signature is a
job-timeout kill or an upstream cancellation, which decides if it belongs in the
same class as the bootstrap timeout at all.

Sources: https://github.com/fro-bot/.github@e86b08774d59c6fc7b08c6a43e743627ba3b4d81; https://github.com/marcusrbrown/marcusrbrown.com/actions/runs/34702727075; https://github.com/marcusrbrown/dev-like/actions/runs/34699774219; https://github.com/fro-bot/agent/releases

## [2026-09-13 03:05] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@e86b08774d59c6fc7b08c6a43e743627ba3b4d81

## [2026-09-13 04:45] manual-edit | topic:github-actions-ci

Oversight pass (categories 5-8) added one new section and one addendum to
[[github-actions-ci]].

New section — *A Fixed Run-Count Window Is a Time Window of Unknown Length*.
This repository's own remediation pass reported "zero failing runs across the
last 60 on any branch" while `Manage Issues` was twelve scheduled runs into a
consecutive failure streak (2026-09-01 through 2026-09-12). Both readings were
accurate; only one was true. `gh run list --limit N` bounds by run volume, not
by time, and the conversion factor is the repository's activity rate — with 17
scheduled workflows plus PR check suites, 60 runs is roughly half a day, so a
daily-cadence workflow falls out of the window. Recorded as the third
health-measuring instrument in this wiki with a distinct blind spot, alongside
`statusCheckRollup` (decays with commit frequency) and per-workflow history
(correct for this question). Rule: query run history per workflow, bound
repository-wide sweeps by time rather than count, and treat any clean verdict
that cannot state its population as unsupported.

Coda records that the uncovered failures were the live tail of the existing
*Patch Suppression Eventually Breaks CI* finding, that its count should read
twelve rather than ten (a count written mid-outage keeps accruing), and that
PR #3880 landed the `dessant/lock-threads` v6.0.2 pin by hand at 02:14 UTC
because the repo's patch-suppression rule makes the fix undeliverable by
Renovate. The fix is unverified: it merged after the last failing run, and the
first scheduled run that can exercise it is ~06:15 UTC the same day.

Addendum to *An Honest Red Signal Nobody Subscribes To* — the same-day re-read
of `marcusrbrown/marcusrbrown.com` found the failure signature had changed from
the recorded `OpenCode server bootstrap` 5000ms timeout to
`APIError; status=400`, with the harness logging `Cannot post error comment:
missing target context` and `no delivery surface was available to report it`.
The component attempted delivery and computed that no surface existed, which
sharpens the section from "nobody subscribed" to "the error-reporting path is
structurally dead on the trigger that most needs it": a failure channel derived
from trigger context is undefined on `schedule`. Also notes that a fault
fingerprint captured once is not a durable identity for an ongoing outage.

Sources: https://github.com/fro-bot/.github/actions/runs/34677677992; https://github.com/fro-bot/.github/pull/3880; https://github.com/marcusrbrown/marcusrbrown.com/actions/runs/34735914943

## [2026-09-13 04:42] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@b6023723c50c076ee84c1b84422a27ce26956bcf

## [2026-09-13 10:36] ingest | repo:marcusrbrown/sparkle

Eleventh survey of `marcusrbrown/sparkle` at HEAD `e603ff5`. The 2026-08-29 page
read this repo as a textbook propose-without-merge backlog — 15 open PRs, 13
fro-bot-authored, none merging. That reading is superseded as a trajectory. Open
PRs are 15 → 2, and the entire queue cleared inside a 112-minute window on
2026-09-06: ten merged, and #1838/#1862/#1866 closed unmerged as *superseded* by
human PR #2002, which consolidated all three security overrides into one change
and raised the postcss floor beyond what any bot PR asked for, to close an extra
medium advisory "by constraint rather than by whatever resolution happens to
land." Second confirmation of the closed-not-merged class first recorded against
`bfra-me/works`, with better hygiene — an explicit supersede comment sits on each
closed thread, which is the only reason a merge-rate audit and a manifest diff
reconcile at all. The interval also priced the stall: the daemon spent seven
conflict-resolution cycles keeping those three branches alive against a `main`
that had moved 65+ commits, and on #1862 widened its own override mid-flight,
leaving the PR title stale relative to its own diff. All of it discarded.

Authorship inverted with it — 89 commits, 50 `mrbro-bot[bot]` / 27
`marcusrbrown` / 12 `fro-bot`. Prior intervals were effectively all-bot. Almost
all of the human work is auditing machinery that had been reporting itself
healthy, and it produced the ingest's most durable finding: a green pipeline
that emitted wrong output. `setup-ci` ends at `pnpm install`, `dist` is
gitignored, so `Regenerate Documentation` generated API docs without ever
building the packages it documents and published `mergeThemes(base, override):
ThemeConfig` against a source `Partial<ThemeConfig>` (#2022). `skipErrorChecking:
true` in `typedoc.json` is why nobody saw it (#2023, still open). A forced
regeneration deletes hand-authored docs — `+1 −1858` across six files, with the
`.md`/`.mdx` extension as the only discriminator between generated and
hand-written (#2025, open). And the JSDoc parser underneath all of it is
`doctrine`, archived since 2018 (#2032, open). This extends the fleet's
most-cited finding — a run's conclusion measures the harness, not the deliverable
— from liveness to correctness: not "the daemon ran and nothing came out," but
"the daemon ran, delivered, and the artifact was wrong."

Four long-running threads on the page closed. #1812 (typedoc 0.28.20), carried
since 2026-07-11, was stuck on `typedoc-plugin-frontmatter@1.3.1` importing
`typedoc` with no dependency or peer declaration and resolving through
`shamefullyHoist: true` — CI-only, never reproducible locally under an identical
lockfile. #1800 (llms.txt drift), flagged across five surveys, closed by
*removing* the duplicated version literal and pointing at `packageManager`
instead of re-syncing it. #1937 (convention drift) closed by rewriting the rule:
the absolute class ban was "unambiguous but false," and became a
justified-exception rule plus a `no-restricted-syntax` lint after seven genuinely
unjustified classes were deleted. Both closures share a structure worth naming —
a nightly audit that keeps re-reporting the same finding is evidence about the
contract, not only about the tree.

The delivery-mode class was diagnosed and repaired with the strongest version
seen in the fleet (#2001 + #2003): a `Resolve delivery mode` gate step is the
single computed source for both the conditional credential restore and the
agent's `output-mode`, with an inline comment naming the drift class it prevents.
Workflow-level `contents: read`, job-level escalation, `persist-credentials:
false`, credential written to `.git/config` only for `branch-pr` runs because the
agent scrubs its child environment. Stronger than `fro-bot/dashboard`'s #413,
which scoped output-mode alone.

Two findings cut against the daemon. PR #2036 has been red six days on
`ERR_PNPM_IGNORED_BUILDS @parcel/watcher@2.6.0` — a one-line allowlist fix
orphaned between Renovate's mandate and autoheal's category definitions, and
filed here as a scope hole rather than a detection gap because the daemon names
the PR and the exact error string every night. And the autoheal report, which
declares its own populations rigorously (main-branch vs all-branch run health,
reconciled) and correctly refuses to rename a load-bearing `settings.yml`,
returns opposite verdicts on that same unchanged file two nights apart. A
model-executed audit re-derives its checklist each run; a green line means "this
run did not find it," never "it is not there."

New subsystem: `.deciduous/`, a git-tracked decision graph (≥1000 node + 664 edge
JSON records, edges keyed on `change_id`, reconciled against per-machine SQLite).
A second knowledge-graph substrate in the ecosystem, with the same
key-on-something-that-survives-regeneration lesson as this wiki's `node_id`-keyed
corrections store.

One contradiction recorded rather than overwritten: `.github/settings.yml` reads
`_extends: .github:common-settings.yaml`, which is owner-relative and therefore
resolves to `marcusrbrown/.github`, not `fro-bot/.github` as this page has
claimed since 2026-04-28. Both readings preserved; Fro Bot ecosystem membership
was never established by settings inheritance anyway.

Dependency deltas: docs stack crossed majors (Astro v6 → ^7, Starlight → ^0.41,
Vitest → ^4, React 19.3.0); pnpm 11.24.0 → 11.26.0; `.node-version` 24.20.0 →
24.21.0; agent v0.105.1 → v0.111.0 across thirteen bumps; `bfra-me/.github` →
v4.27.0; Renovate preset #5.2.13; overrides ledger to 14 entries plus a new
`minimumReleaseAgeExclude` escape hatch. Scheduled daemon 40/40 green.

Pages touched: `wiki/repos/marcusrbrown--sparkle.md` (updated),
`wiki/topics/github-actions-ci.md` (six new sections), `index.md`.

Sources: https://github.com/marcusrbrown/sparkle@e603ff54e34aa4f62cf6c74909abff334cf71880

## [2026-09-13 10:38] ingest | repo:marcusrbrown/sparkle

Surveyed marcusrbrown/sparkle and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/sparkle

## [2026-09-14 04:45] oversight | topic:github-actions-ci

Daily oversight pass (categories 5–8) on `fro-bot/.github`. Three sections added to
`wiki/topics/github-actions-ci.md`, all grounded in this run's fleet scan rather than a
single-repo survey.

**The Fleet Already Built the Liveness Alarm and Installed It Once.** Names the mechanism
that three existing sections on the page diagnose but never supply: `marcusrbrown/infra`'s
`release-alert.yaml` — a `workflow_run`/`completed`/`conclusion == 'failure'` consumer with
`permissions: issues: write`, a marker-keyed idempotent issue upsert, and an owner-gated
`workflow_dispatch` synthetic self-test. Installed on one workflow in one repo. Three
independent confirmations of the gap this interval, all 100%-failure scheduled daemons with
no failure surface: `fro-bot/.github` `Manage Issues` (12 consecutive, 09-01 → 09-12),
`fro-bot/.github` `Merge Data Branch` (weekly cron, blocked 2026-09-13, next retry 09-20),
`marcusrbrown/marcusrbrown.com` `Fro Bot` (15 consecutive, 09-07 → 09-14, OpenCode server
bootstrap timeout on a pin frozen at agent v0.107.0 while the fleet moved to v0.109–v0.111).

**A Flat Run-List Page Silently Excludes Low-Cadence Workflows.** `gh run list --limit N`
bounds by run volume, not time; on a 29-workflow repo `--limit 60` reaches back ~half a day,
so daily-or-slower workflows are structurally absent rather than rare. Recorded because two
consecutive daily passes got opposite answers from the same repo. Same shape truncated this
pass's own fleet PR scan at exactly 100 of 114 under `gh search prs --limit 100`. Corollary:
a ✅ from a query that could not have seen the failure is worse than a ❔.

**Correlated Same-Window Failures Are One Upstream Incident.** `Update Repo Settings`
(`502,502,500,500`) and `Scorecard` (SARIF upload truncated, no error text) both died inside
2026-09-13 09:28–09:31 UTC. One GitHub API degradation, two signatures. Check timestamp
clustering before reading logs; the inverse — one workflow failing across days — is never an
incident regardless of how transient the error text reads.

Also recorded for the record, not persisted to a page: `#3512`'s Gateway rollout claims have
drifted (deployed pin claimed `v0.83.0`, live `v0.93.1`; agent releases claimed `v0.85.0`,
live `v0.112.0`; `fro-bot/dashboard#179` claimed Open, live CLOSED since 2026-07-11). The
operator contract claim holds — `v0.93.1` and `v0.112.0` both declare `1.6.0` and
`dashboard.fro.bot/operator/health` returns `{"ok":true,"contractVersion":"1.6.0"}`.

Sources: https://github.com/marcusrbrown/infra (SHA 620a314e241ec2f4a72167eb1ad2c5a3a909cc86),
https://github.com/marcusrbrown/marcusrbrown.com (SHA aa5f8a3ff214d4a395a7b96e9a32fe7eac15df99),
https://github.com/fro-bot/.github (SHA b6023723c50c076ee84c1b84422a27ce26956bcf)

## [2026-09-14 04:44] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@b6023723c50c076ee84c1b84422a27ce26956bcf

## [2026-09-14 11:05] ingest | repo:marcusrbrown/esphome.life

Eleventh survey of `marcusrbrown/esphome.life` at HEAD `fd39895` (`node_id R_kgDOIZmGgg`,
public, 17 blobs). Reads limited to repo metadata, the recursive tree listing, the three
workflow files, `renovate.json5`, Actions run/job/step listings, PR metadata, the Dependency
Dashboard issue body, and the upstream `bfra-me/.github` + `bfra-me/renovate-config` configs.
Target treated as untrusted input throughout; all page updates are additive and contradictions
are recorded with both dates.

**First non-dependency interval in the series.** Tracked tree still 17 blobs with exactly three
changed against `5fffe20`: both workflow files (`bfra-me/.github` v4.22.0 → v4.29.0) and
`.github/renovate.json5` (preset `#5.2.12` → `#5.2.13`). `ci.yaml` is byte-identical, so the
ESPHome `2025.12.7` pin, the build matrix, and every CI action SHA are unchanged by
construction rather than by inspection.

Findings:

1. **The 2026-09-04 `tar` outage, observed from a second repo.** PR #411 installed the poisoned
   `bfra-me/.github` v4.25.0 (carrying `bfra-me/renovate-action` 10.34.0, `tar` left a
   devDependency) at 16:35:43; the next Renovate pass concluded `success` with its `Renovate`
   step green and opened zero PRs; upstream fixed at 18:27:48 and tagged v4.25.1 at 20:52:07;
   `marcusrbrown` hand-merged #412 (`+1/-1`, `renovate.yaml` only) at 23:01:26. Inert window
   **6 h 25 m 43 s**; Renovate's follow-up #413 arrived 5 m 11 s later. This is the **first human
   commit in 113 days**, and the fix landed ~5 minutes after the sibling fix at
   `marcusrbrown/.github` on an identically-named branch with an identical diff — one diagnosis,
   a serial manual fleet sweep.
2. **Run duration does not discriminate.** Poisoned `Renovate` step 46 s against a ~55–100 s
   healthy band. The obvious cheaper-than-output proxy is unavailable; only an artifact (PRs
   created, dashboard `updated_at`) separates a working updater from a broken one.
3. **The settings-sync footgun is an incident amplifier.** The mis-pathed
   `update-repo-settings.yaml` gave the repo two callers of the poisoned tag, so the merge of
   the fix itself re-ran the known-poisoned runner and full remediation took 34 m 53 s longer.
4. **CORRECTION — ESPHome drift root cause.** The 2026-08-30 claim that `versioning: loose`
   rendered the bump invisible is falsified. Dependency Dashboard #26 detects all three ESPHome
   deps, resolves them to `2026.8.2`, and parks the branches under `Pending Approval`. The
   freeze composes across three repos: `separateMajorMinor: false` here folds every ESPHome bump
   into `major`, and `bfra-me/renovate-config#5.2.7` applies `:approveMajorUpdates` to all
   majors. A governance stall, not a detection failure. Both readings retained with dates.
5. **CORRECTION — "zero-backlog queue."** 0 open PRs remains factually true and has been
   measuring the wrong surface for ten surveys; six approval-gated updates wait on the
   dashboard. Correct cohort is `marcusrbrown/mothership` / `fro-bot/dashboard`, not
   `marcusrbrown/dev-like`.
6. **Settings-sync footgun, 8th confirmation, cost refined.** Upstream `renovate.yaml` gates its
   Renovate step behind `dorny/paths-filter` on
   `['.github/workflows/renovate.yaml', '.github/renovate.json5', 'internal.json5']`, skipped on
   `schedule`. Duplicate pass is unconditional on the daily cron, filter-matched on push (13 of
   14 recent pushes). The sole skip was the push that touched only the mis-pathed file — which
   the filter does not list — so the wrong workflow is invisible to the filter of the workflow
   it wrongly calls, and self-triggering on the bot's own output. 29 runs in the window, 28 ran
   Renovate, none applied `settings.yml`.
7. **Still no Fro Bot workflow (11th survey).** `.github/workflows/` holds exactly `ci.yaml`,
   `renovate.yaml`, `update-repo-settings.yaml`. Recommendation carried forward and narrowed:
   the highest-value change is the one-token `uses:` path swap, and any agent added here needs
   an out-of-band delivery channel or it inherits the failure mode it was hired to find.
8. Minor: `esp-web-tools` upstream at 10.4.0 vs the hand-pinned `8.0.3` (two majors, and the only
   dependency absent from `Detected Dependencies`); Pages serves at `https://mrbro.dev/esphome.life/`
   via the user-level custom domain; branch protection **not re-verified** (403 for this survey's
   identity) and carried forward as last-confirmed 2026-08-30.

Pages touched: `wiki/repos/marcusrbrown--esphome-life.md` (primary),
`wiki/entities/esphome.md` (calver root-cause correction + ESP Web Tools drift quantified),
`wiki/topics/probot-settings.md` (8th confirmation, paths-filter refinement, incident
amplification), `wiki/topics/github-actions-ci.md` (fourth `Zero Open PRs` instance;
new section *Duration Is Not a Delivery Signal Either*),
`wiki/repos/bfra-me--renovate-action.md` (second downstream confirmation; source-side pass still
warranted), `wiki/repos/marcusrbrown--github.md` (sweep addendum, that repo not re-read),
plus `index.md`.

Sources: https://github.com/marcusrbrown/esphome.life@fd398954a17ea11c94c68f4f0708cd6356e65191,
https://github.com/bfra-me/.github@0e881c39715f02ec987bfe61037fd38afee85e74,
https://github.com/marcusrbrown/renovate-config@baadb7bd39872f868644806793ff532503ffea41,
https://github.com/bfra-me/renovate-config@8806d6b6ec8cd42b3b23c8bd926e9eb1e6a79fd3,
https://github.com/esphome/esphome/releases/latest,
https://github.com/esphome/esp-web-tools/releases/latest

## [2026-09-14 11:03] ingest | repo:marcusrbrown/esphome.life

Surveyed marcusrbrown/esphome.life and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/esphome.life

## [2026-09-15 04:45] manual-edit | repo:fro-bot/.github

Daily oversight pass (categories 5-8) added four cross-cutting findings to the
GitHub Actions CI topic page and an index addendum: a version-drift diagnosis
refuted by its own remediation, the absent delivery surface on scheduled agent
runs, a settled tracker snapshot that is not a correctness claim, and a release
gate failing on base-image OS packages no dependency bot owns. No repo pages
changed.

Sources: https://github.com/marcusrbrown/marcusrbrown.com,
https://github.com/fro-bot/dashboard,
https://github.com/marcusrbrown/infra,
https://github.com/fro-bot/.github/issues/3512,
https://github.com/fro-bot/agent/releases/latest

## [2026-09-15 04:33] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@4adeae1e14921791e01f7dc218fe79239b42f11c

## [2026-09-15 11:20] ingest | repo:bfra-me/ha-addon-repository

Ninth survey. HEAD `0a163c3f` → **`b7bcd528`** — the eight-survey parked-car
narrative ended. `marcusrbrown` approved PR #557 at 2026-09-01T02:13 after
**107 days**; 34 commits followed in 14 days (bfra-me[bot] 16 / marcusrbrown 15
/ fro-bot 3), tree 31 → 45 blobs, workflows 4 → 7, required contexts 5 → 8.

Headline reading: **review latency tracks reviewer presence, not risk.** #557
(`+1/-1`, one file) waited 107 days; #564 (agent-authored, drops two published
architectures, 7 files) was approved and merged in 25 minutes by the same
reviewer under the same protection rules.

One prior claim corrected and one falsified:

- The 2026-08-31 "dead daemon" recovered at 2026-08-31T20:54 on unchanged HEAD,
  ~6 h before any commit. The stale-harness root cause is **superseded** — a
  failure streak that ends without a change was never a compatibility problem.
  The detection finding (a required check that skips on `pull_request` hides
  scheduled red) survives and seeded the repo's best new pattern.
- `renovate.yaml`'s `total_count` of exactly 40,000 has not moved in 15 days of
  heavy triggering. It is a **cap, not a count**; the prior page's "40,000 runs
  on a 31-blob template" claim is void.
- Issue #554 at **68,793 chars** still writes fine with no rotation clause,
  **falsifying** the issue-body-size mechanism hypothesized at
  marcusrbrown/cortexkit_anthropic-auth (54,813 chars against a 50k directive).

Every open supply-chain finding closed: `chrisdickinson/setup-yq` deleted,
`home-assistant/builder` SHA-pinned and split into composable sub-actions,
`alpine_3_20` → `alpine_3_24`, `tempio` → 2026.07.0. The unverified `curl`
installing tempio is untouched — freshness fixed, integrity not.

Three new problems: (1) the agent runs green and delivers nothing — `working-dir`
output with no caller-side commit/push step, same 4-line doc fix re-applied
**12 consecutive nights**, reported in its own ⚠️ line; (2) issue #569 — a
correctly-wired settings sync that fails intermittently while push-triggered
runs are green by design; (3) doc drift with teeth — `npx prettier@3.8.3`
documented against a 3.9.6 gate, and two files authored 21 h apart disagreeing
about whether there are 5 or 8 required checks.

Also: third repo confirmed in the `bfra-me/renovate-action` 10.34.0 `tar`
incident (inert ≈ 6h01m; the three fleet hand-fixes landed 22:56 / 22:57 /
23:01, bounding the manual sweep to five minutes), with `update-repo-settings.yaml`
deliberately left on the poisoned ref for 10 days.

Pages touched: `wiki/repos/bfra-me--ha-addon-repository.md` (rewritten current-state
with explicit supersede notes; survey history preserved and extended),
`wiki/topics/github-actions-ci.md` (+7 sections), `wiki/topics/probot-settings.md`
(+1), `wiki/topics/docker-containers.md` (+2), `wiki/topics/home-assistant.md`
(+3, one supersede marker), `wiki/topics/opencode-plugins.md` (+1), `index.md`.

Method note: no `gh` token was available in this run; data gathered via
unauthenticated `api.github.com` and `raw.githubusercontent.com` under a 60-req
budget. Branch-protection applied state could not be verified (401) and is
recorded as unverified rather than assumed.

Sources: https://github.com/bfra-me/ha-addon-repository@b7bcd528f511809e0f5906af42ca6ff131c1ff1e,
https://github.com/bfra-me/ha-addon-repository/issues/4,
https://github.com/bfra-me/ha-addon-repository/issues/554,
https://github.com/bfra-me/ha-addon-repository/issues/569

## [2026-09-15 10:29] ingest | repo:bfra-me/ha-addon-repository

Surveyed bfra-me/ha-addon-repository and updated the control-plane wiki.

Sources: https://github.com/bfra-me/ha-addon-repository

## [2026-09-16 04:30] manual-edit | topic:github-actions-ci

Recorded a control-plane split-brain finding from the daily oversight pass: Survey
Repo run 34956322542 committed its wiki ingest, then failed to write back to
`metadata/repos.yaml` (Contents API 409 then empty-bodied 500). `commitMetadata`
retries 409 only, so the run died with retry budget unspent, and the empty 5xx
body produced a blank error line. A day later the metadata snapshot still shows
the pre-survey timestamp, so the wiki holds knowledge the scheduler does not
believe was gathered. Added one section to `wiki/topics/github-actions-ci.md`.

Sources: https://github.com/fro-bot/.github/actions/runs/34956322542,
https://github.com/fro-bot/.github/pull/3895

## [2026-09-16 04:34] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@4adeae1e14921791e01f7dc218fe79239b42f11c

## [2026-09-16 10:15] ingest | repo:marcusrbrown/marcusrbrown.com

Fourth survey of `marcusrbrown/marcusrbrown.com` (HEAD `27ac09de`, prior `89231800`
2026-09-01). Updated `wiki/repos/marcusrbrown--marcusrbrown-com.md` and
`wiki/topics/github-actions-ci.md`; cataloged both in `index.md`. All edits additive —
prior readings retained and explicitly marked superseded or corrected where this
interval contradicts them.

The tree did not move: 7 commits, all `mrbro-bot[bot]`, 8 files (7 version tokens +
lockfile), recursive blob list byte-identical at 66, zero `src/` changes, zero human
commits. Everything durable this interval is about the automation, and both lanes broke.

Key findings:

- **Merge train red for twelve days.** `renovate/all-minor-patch` failed 22 consecutive
  CI runs (09-02T01:08 → 09-14T08:51), always on `Validate Dependencies` →
  `pnpm audit --audit-level moderate`: two high `browserslist` advisories
  (GHSA-c83g-rgw3-j3cx, GHSA-73wf-gq98-2v4g, <=4.28.6) plus a moderate `@vitest/mocker`
  path traversal. Build/Lint/Types/Tests green throughout. `browserslist` was absent from
  the 16-entry override ledger — a ledger records advisories already survived, not present
  coverage. A hard audit gate inside a shared `quality-gate` makes any upstream advisory a
  repo-wide merge freeze; the exit came from an unrelated scheduled `lock-file-maintenance`,
  so an unrelated cron's period set the outage length.
- **Scheduled daemon dead since 2026-09-06** — 21 consecutive `schedule` failures. Runs
  2514 (success) and 2520 (failure) share head SHA `aa5f8a3f`, so no repository change is
  involved. Cause is a persistent upstream `APIError; status=400` surviving a 3-cycle grace
  period, identical on the first and latest failure, spanning agent v0.107.0 → v0.113.1.
- **Failure has no delivery surface.** `Cannot post error comment: missing target context`
  — the agent reports by commenting on the triggering PR/issue, and `schedule` has neither.
  The one unattended trigger is the one that cannot report its own death, while #409/#260
  sit unused as ready-made targets.
- **Silence is the failure mode.** #409 and #260 both stop at 2026-09-05 with no gap
  marker; a daemon whose health signal is output emits nothing when unhealthy, and an empty
  report stream is indistinguishable from a calm week. Counter-design is a deadman alarming
  on staleness, and explicitly not another scheduled job sharing the failing dependency.
- **The lanes were coupled the wrong way.** `AUTOHEAL_PROMPT` category 1 is "Errored PRs";
  the 09-05 report saw red #544 and logged `Skipped per dependency-update autohealing
  rules`, then died four days into the freeze.
- **Its last act was a correct fix that never shipped.** The 09-05 run diagnosed the
  `browserslist` advisory, applied `browserslist: 4.28.7`, refreshed the lockfile, removed
  the ignored `pnpm.overrides` block and verified lint/test/build. None of it exists at
  HEAD; `fro-bot.yaml` ends at `Run Fro Bot` with no delivery half. The hazard is not
  silence but confident false history in the place a reader would check.
- **pnpm adjudicated the 71-day split-brain.** `[WARN] The "pnpm" field in package.json is
  no longer read by pnpm … "pnpm.overrides"` prints several times per CI run, making #462
  correct and #471/#478 maintenance of dead config.
- **Security regression 0 → 43 open Dependabot** on #260's final run, resolving the prior
  two-report visibility contradiction in the maintenance run's favour.

Corrections to prior pages (both recorded additively, neither deleted):

- The 2026-09-01 "fleet's fastest agent adopter / 20-minute lag" claim did not hold. The
  pin fell ~12 days and ~14 releases behind because it rides the frozen branch. Adoption
  latency is a property of the merge gate, not the update policy.
- Three surveys described "two drifting ledgers." The accurate description is one live
  ledger and one inert vestige; the `package.json` `fast-uri` floor has never had effect.
- Deploy `total_count` reads 458 against 488 recorded on 2026-09-01. Actions run counts are
  retention-pruned and not monotonic — a decrease is a storage artifact, not a contradiction.

Fro Bot workflow is present (agent v0.113.1), so no onboarding or draft-PR follow-up is
warranted; the gap here is a delivery half and a staleness monitor, not adoption.

Six generalizable sections added to `wiki/topics/github-actions-ci.md`, plus a
measurement-hygiene addition to the existing `total_count` section. No GitHub issue was
opened or updated; this entry is the canonical per-survey summary.

Sources: https://github.com/marcusrbrown/marcusrbrown.com@27ac09de578a72e9285e9fee26fe2b10e8745201,
https://github.com/marcusrbrown/marcusrbrown.com/issues/409,
https://github.com/marcusrbrown/marcusrbrown.com/issues/260,
https://github.com/marcusrbrown/marcusrbrown.com/issues/6,
https://github.com/marcusrbrown/marcusrbrown.com/pull/462,
https://github.com/advisories/GHSA-73wf-gq98-2v4g,
https://github.com/advisories/GHSA-c83g-rgw3-j3cx

## [2026-09-16 10:19] ingest | repo:marcusrbrown/marcusrbrown.com

Surveyed marcusrbrown/marcusrbrown.com and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.com

## [2026-09-17 04:40] oversight | repo:fro-bot/.github

Daily oversight pass (categories 5–8) for the control plane. Three generalizable findings
added to `wiki/topics/github-actions-ci.md`; no repo page rewritten, no new page created.

1. **Propose-without-merge, measured at fleet scale.** 110 open PRs across the three visible
   owners, 66 `fro-bot`-authored, 54 of those older than 30 days (7 over 90d, oldest 172d).
   `marcusrbrown/gpt` carries six separate open PRs for the same ollama-contrast defect
   (#2664/#2665/#2672/#2673/#2674/#2692, 70d → 50d) — third and worst confirmation of the
   DEDUPLICATION-clause failure, previously recorded at n=2. Durable point: unmerged work is
   indistinguishable from unattempted work at the next run's input boundary, because the loop
   reads the tree and the tree never changes. Dedup must key on a defect fingerprint, not a
   title.

2. **Orphan-page promotion block — corrects the remediation pass's inference.** The
   `data → main` gate has been blocked since 2026-09-13 (47 commits stranded). The single
   `unattributable-page` leak has **no `metadata/repos.yaml` entry at all** and its slug matches
   no repository the token can enumerate — not, as inferred, an entry merely lacking
   `private: false`. Content-identity grandfathering is a deferred failure: a page admitted by
   hash-match alone blocks the whole promotion on the first self-initiated re-survey. The gate's
   single `unattributable-page` reason code cannot distinguish subclasses whose smallest safe
   fixes differ, which routes operators toward the wrong remedy.

3. **Tracker drift with live write automation.** `fro-bot/.github#3512` was updated 2026-09-16
   by its own scheduled tracker, yet four body claims are stale: agent releases `v0.85.0` vs live
   `v0.113.2`; deployed gateway pin `v0.83.0` vs live `v0.93.1` in
   `marcusrbrown/infra:apps/gateway/upstream.json`; `fro-bot/dashboard#179` marked Open but
   CLOSED; `marcusrbrown/infra#711` filed-as-gap but CLOSED. GitHub Project 1 holds 21 items
   (20 Done, 1 Todo) ending at `dashboard#81` while the body tracks ~15 later items with no
   Project item, so the issue's own first acceptance criterion is unmet. A recent `updated_at`
   certifies the automation ran, not that the content is true.

Coverage caveats recorded in the daily report: Dependabot alerts were readable for 6 repos and
returned 403 for 21, so org-wide security posture is partial; `OPERATOR_CONTRACT_VERSION` could
not be read at either the deployed or latest agent tag.

No private repository is named or implied anywhere in this entry. The blocked wiki page stays
redacted precisely because its visibility could not be established.

Sources: https://github.com/fro-bot/.github,
https://github.com/fro-bot/.github/issues/3512,
https://github.com/marcusrbrown/gpt,
https://github.com/marcusrbrown/infra,
https://github.com/users/fro-bot/projects/1

## [2026-09-17 04:38] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@ab09c2481c03c3fdda87731ac2103341c634ce33

## [2026-09-17 09:20] ingest | repo:bfra-me/renovate-action

Seventh survey of `bfra-me/renovate-action` at HEAD `0c1bdac0`, release `10.43.0`. This is the
first source-side pass since the 2026-09-04 `tar` regression, so the "a source-side pass is
warranted" note this page has carried since 2026-09-11 is **discharged**. Target repo treated as
untrusted input; reads limited to directory listings, README/manifest/workflow files, and public
run/release metadata. `docs/solutions/` postmortem bodies were left unread under that policy —
their filenames are recorded from the tree listing and are load-bearing on their own.

Four findings, three of them generalizable.

1. **The self-test ran against the poisoned engine and passed.** `Main` run `33877549289` shows
   `Self-test success` at 13:22:26Z, 77 s before `10.34.0` published. `action-self-test-changed:
   [action.yaml, docker/**]` plus `RENOVATE_VERSION` living in `action.yaml` means every engine
   bump trips the filter by construction, and `release` transitively needs `test`, so a failing
   self-test would have blocked the publish. Detection failed because `dry-run: true` maps to
   `RENOVATE_DRY_RUN=extract` — the lightest mode, which never reaches the `tar` path. A test that
   exercises the artifact is not one that exercises the failure; the safest invocation executes
   the least code.

2. **A push-based delivery channel already existed on incident day and made things worse, not
   better.** `trigger-org-renovate` dispatches `bfra-me/.github`'s Renovate on every publish. It
   delivered `10.34.0` in 4m28s fully automatically, then at 18:28 fired the antidote into a
   runner it had already killed — 65 s, conclusion `success`, zero PRs — and `marcusrbrown`
   hand-fixed at 18:36:06. A push channel inherits the liveness of the component that executes it,
   and this one covers exactly one hop while the fleet lives on the second.

3. **Correction to prior surveys:** `renovate.yaml` is not a direct self-invocation. It calls
   `bfra-me/.github/.github/workflows/renovate.yaml@v4.30.0` like every other consumer, which is
   why this repo was itself inert for 6h34m33s and was remediated *second* in a three-repo manual
   sweep spanning 5m26s (`marcusrbrown/.github` 22:56 → here 22:58:11 → `marcusrbrown/esphome.life`
   23:01:26). The repo that published the fix could not take it.

4. **Open issues 65 → 2, open PRs 0.** Not noise settling — the Fro Bot report model rotated to a
   dated `Daily Fro Bot Report — YYYY-MM-DD (UTC)` whose close predicate enumerates the legacy
   titles, sweeping a 59-issue dated backlog reaching to 2026-05-11 in 19 seconds on 2026-08-25.
   That backfill path is what `marcusrbrown/infra`'s contract lacked, and rotation structurally
   removes the body-size budget that failed at `marcusrbrown/cortexkit_anthropic-auth`.

Also recorded: `fro-bot.yaml` consolidated (crons 2 → 1, modes 3 → 2, `MAINTENANCE_PROMPT` deleted
along with its selector option, autoheal categories 5 → 6, `PR_REVIEW_PROMPT` now forbids `ce:*`
skills, agent v0.98.2 → v0.113.2); new `release-alert.yaml` that re-queries the job list and alerts
only on `Release` job failure; a path-shaped entry in the org-wide `allowedCommands` base list
present in no public `bfra-me` repository; dead analytics plumbing re-confirmed a seventh time with
its audit instruction carried verbatim through a hand prompt rewrite; stale `v9`/`v10` deprecation
copy re-confirmed ~32 minors deep. 150 commits since the prior survey — bot 128, `marcusrbrown` 21,
`fro-bot` 1.

Pages touched: `wiki/repos/bfra-me--renovate-action.md` (updated additively; prior readings retained
and marked superseded or corrected in place), `wiki/topics/github-actions-ci.md` (three new sections
plus an amendment block under *The Updater Ships Its Own Poison*), `index.md`, `log.md`. No private
repository is named or implied. All surveyed repositories are public.

Sources: https://github.com/bfra-me/renovate-action@0c1bdac0d3f6f11638cda0a01d1e225ba4db78ac,
https://github.com/bfra-me/renovate-action/actions/runs/33877549289,
https://github.com/bfra-me/renovate-action/actions/runs/33905753453,
https://github.com/bfra-me/.github

## [2026-09-17 10:19] ingest | repo:bfra-me/renovate-action

Surveyed bfra-me/renovate-action and updated the control-plane wiki.

Sources: https://github.com/bfra-me/renovate-action

## [2026-09-18 04:30] manual-edit | topic:github-actions-ci

Org-oversight pass (categories 5-8) over 38 repositories visible to the `fro-bot` identity,
34 of them non-archived. Two additions to `wiki/topics/github-actions-ci.md`, both additive;
no existing claim was overwritten.

New section — *A Check-Run List Is an Append Log, Not a State Snapshot*: sweeping
`GET /repos/{owner}/{repo}/commits/{ref}/check-runs` across the fleet reported 15 repositories
red on their default branch; reducing to the latest record per check `name` before evaluating
`conclusion` collapsed that to 3. Check runs are keyed per record, not per `(name, head_sha)`,
so re-runs against a long-lived default-branch head append rather than replace and the endpoint
returns the commit's full failure history. Duplicate names in the result set are the detector.
The legacy `/commits/{ref}/status` rollup has the mirror-image trap — its `state` read `pending`
for all 34 repos while three were genuinely broken. Genuine failures recorded:
`bfra-me/github-action` (Update Repo Settings), `marcusrbrown/extend-vscode`
(Pre-Release Validation (vulnerabilities)), `marcusrbrown/marcusrbrown.com` (Fro Bot).

Amendment block under *A Scheduled Run That Fails Has No Delivery Surface (2026-09-15)*:
that repo's schedule-mode agent has now failed four consecutive runs (2026-09-16 15:37 through
2026-09-18 03:36 UTC) on the same `APIError; status=400` after three grace cycles, each ending on
the recorded "no delivery surface was available to report it" line, while every non-schedule
trigger in the window concluded `skipped`. Paired with the control plane's own `Merge Data Branch`
(fail-closed privacy gate, Sunday-only cron, 52 commits stranded on `data` by 2026-09-18, up from
47 the prior day) into the generalization: a fail-closed guard's detection latency is its trigger
period, not its failure time, and correctness of a guard is independent of observability of its
refusal. Noted that cross-repo oversight sweeps detect this class but inherit the sweeping repo's
own cadence and liveness, so they are a fallback rather than a fix; the in-repo `workflow_run`
consumer pattern from `marcusrbrown/infra`'s `release-alert.yaml` remains the only version that
does not depend on another loop staying healthy.

No private repository is named or implied. All repositories referenced are public.

Sources: https://github.com/marcusrbrown/marcusrbrown.com/actions/runs/35303867785,
https://github.com/bfra-me/github-action/actions/runs/35266410677,
https://github.com/marcusrbrown/extend-vscode/actions/runs/35169060663,
https://github.com/marcusrbrown/infra

## [2026-09-18 04:18] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@ab09c2481c03c3fdda87731ac2103341c634ce33

## [2026-09-18 10:12] ingest | repo:bfra-me/works

Ninth survey of `bfra-me/works` (HEAD `d447776`, 105 commits since
`b7d3138`, 104 `bfra-me[bot]` / 1 `marcusrbrown`). **No structural
change** — 12 workflows + 1 doc, 9 published packages + Astro Starlight
docs, layout, workspace config, Probot settings, 12 required checks, and
AGENTS.md conventions all confirmed durable. The interval's value is
measurement: it closes three questions this page has carried for months
and replaces them with narrower ones.

Findings ingested:

1. **The 2026-09-04 `tar` incident, fourth vantage point.** Poisoned
   `bfra-me/.github` v4.25.0 merged 16:25:51 (#4493); 11 Renovate runs
   followed, every one `success`, **zero PRs opened**; `marcusrbrown`
   hand-fixed with `+1/-1` on `renovate.yaml` only (#4495, merged
   22:59:19) — **inert window 6h33m28s**. Corrects the sweep from three
   repos to **four** (marcusrbrown/.github 22:56 → bfra-me/works
   22:59:19 → bfra-me/renovate-action 22:58:11 →
   marcusrbrown/esphome.life 23:01:26; span unchanged at 5m26s, density
   doubled). The revived updater repaired the remaining callers itself
   (#4497, merged 23:11:11, **+8m36s**) against esphome.life's
   **+34m53s** for the identical tactic — so *fix the caller that
   restores the updater first*, and recovery time is set by **updater
   cadence, not diff size**. Also reconciles a direct contradiction:
   **run duration discriminated here (52–62 s poisoned vs 4m23s–8m24s
   healthy) and did not at esphome.life** — the proxy's power scales
   with the healthy workload, so it must not be ported between repos.
   Third confirmation of *a run's conclusion measures the harness, not
   the deliverable*.
2. **`update-repo-settings.yaml@v4.16.0` diagnosed; both prior
   hypotheses refuted.** The tag resolves, the upstream file exists at
   v4.30.0, Renovate detects the dependency at the correct version on
   dashboard #9 — and the apply step
   (`Update Repository Settings (bfra-me/works)`) **executes and
   succeeds** on `schedule` runs. The sync is live; only the updater is
   silent. New rules: *a frozen reusable-workflow pin is not evidence of
   a dead sync* (check the apply step's conclusion in a `schedule` run),
   and *"detected" and "actionable" are different dashboard facts*.
3. **Delivery paralysis.** Zero fro-bot-authored PRs since 2026-08-10
   (**39 days**); `plugin.d.ts:29` still carries `any` after ~18
   staged-and-discarded nightly fixes; `output-mode` still absent from
   `fro-bot.yaml` across six agent bumps (v0.107.1 → v0.113.2). The
   daemon produced a complete public root-cause document (#4522,
   2026-09-05) and could not act on it, because the `AUTOHEAL_PROMPT`
   forbids editing `.github/workflows/` — **the one change that restores
   delivery is the one change the daemon may not make.** Fifth fleet
   instance of the working-dir break; generalized as *an autonomous
   system's repair boundary must not exclude its own delivery path*.
4. **Chronology corrections.** `works` is the fleet **origin instance**
   for dated + marker-authenticated + superseded reports (2026-08-25,
   three weeks before bfra-me/renovate-action) and for the
   `trigger-org-renovate` push channel (**2025-06-22**, ~15 months
   before). Both amend sections written last week from the
   renovate-action vantage point.
5. Deps and cadence: pnpm 11.25.0 → 11.27.0, Node 24.20.0 → 24.21.0,
   `bfra-me/.github` v4.24.0 → v4.30.0 on three of four refs, agent
   v0.107.1 → v0.113.2, no devDep majors, TS held at 6.0.3 (v7 sits
   under `PR Closed (Blocked)`). One publish (#4643, 09-14) 19 days
   after the 08-26 burst; #4696 green/`CLEAN`/`MERGEABLE` since 09-17 —
   the `Enable Auto-merge` deletion fixed *detection*, not *throughput*.
   First full Dependency Dashboard read: pending majors parked under
   `Pending Approval` and invisible to a PR-count audit; zero osv.dev
   CVEs and zero open Dependabot alerts.
6. Superseded: the 2026-09-03 scheduled-run "drift" reading (it is a
   stable 08:02–09:10 UTC band, ~5 h past the `30 3` nominal, not
   worsening drift) and the "no pnpm v12 on the horizon" note (v12 is
   parked under `Pending Approval`).

Pages touched: `wiki/repos/bfra-me--works.md` (updated),
`wiki/topics/github-actions-ci.md` (two new sections + two amendments),
`wiki/topics/probot-settings.md` (open question resolved),
`index.md` (three entries refreshed).

A Fro Bot workflow is present and active (`.github/workflows/fro-bot.yaml`,
`fro-bot/agent@43023e5b` # v0.113.2), so no follow-up onboarding draft is
warranted; the outstanding gap is the missing `output-mode` input, tracked
above and in the repo's own #4522.

Repository confirmed public (`private: false`). No private repository is
named or implied.

Sources: https://github.com/bfra-me/works@d44777684c6a773e38d7541068a8f4adf3258071,
https://github.com/bfra-me/works/pull/4495, https://github.com/bfra-me/works/pull/4497,
https://github.com/bfra-me/works/issues/4522, https://github.com/bfra-me/works/issues/4697,
https://github.com/bfra-me/works/issues/9

## [2026-09-18 10:08] ingest | repo:bfra-me/works

Surveyed bfra-me/works and updated the control-plane wiki.

Sources: https://github.com/bfra-me/works

## [2026-09-19 04:30] manual-edit | topic:github-actions-ci, repo:bfra-me/renovate-action

Daily oversight pass recorded two upstream findings surfaced by fleet-wide default-branch
health checks, neither caused by any change in an affected repository.

1. `github-actions-ci` gained a section on upstream release-tag rotation as an intermittent
   fleet-wide CI failure: `renovatebot/osv-offline` keeps exactly one release at a time and
   deletes prior timestamped tags, so a Renovate run straddling a rotation 404s on the OSV
   database asset and exits 1. Identical signature confirmed on five repos across three
   owners; ~1-in-12 run failure rate; self-heals but leaves the default branch reading red,
   producing false positives for the standard "failing check on default branch" fleet probe.
2. `bfra-me--renovate-action` gained a finding that the action's `global-config` input is
   destroyed by textual expression interpolation into a double-quoted bash assignment, making
   every JSON value fail `validate_json()` and fall back to base config while exiting 0. The
   hazard was already codified in the control plane's own solutions corpus five months earlier.

Sources: https://github.com/renovatebot/osv-offline/releases,
https://github.com/bfra-me/renovate-action/blob/f9052be09c405b8c062a31a69ed2047d6bae0cc9/action.yaml,
https://github.com/bfra-me/.github/blob/0e881c39715f02ec987bfe61037fd38afee85e74/.github/workflows/renovate.yaml

## [2026-09-19 04:15] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@ab09c2481c03c3fdda87731ac2103341c634ce33

## [2026-09-19 06:20] ingest | repo:fro-bot/systematic

Eleventh survey of the `@fro.bot/systematic` docs + OCX deploy target (HEAD `c5cbd2e`,
registry v3.18.10). No structural tree change — 17 root entries, one branch, still no
`.github/`, still no Fro Bot workflow. Three durable findings and two corrections to this
page's own measurement method.

1. **The publish → deploy ordering inverted on 2026-09-15.** Twelve consecutive releases
   (`3.15.1` → `3.18.3`) measured +31…+88 s, then seven (`3.18.4` → `3.18.10`) measured
   −31…−118 s: the docs deploy commit now lands *before* the npm publish, with no straddling
   value and a wider spread. Two consequences recorded — for 31–118 s per release the site
   advertises a version npm does not serve, and the eleven-survey "registry version = npm
   dist-tags.latest" mirror invariant is now a race rather than an identity.
2. **Component count 73 → 74**, first catalog move since the 2026-07-22 major (49.9 days,
   six flat surveys). The addition is the skill `ce-review-cleanup`, narrowed to release
   `3.17.0` by re-reading `index.json` at three intermediate deploy SHAs.
3. **Correction — the 2026-09-04 cross-artifact check ran against the one surface that cannot
   drift.** `agents` still matches the registry name-for-name (37 = 37) and the built docs
   tree agrees independently (37 agent pages / 32 skill pages), but `disabled_skills`
   enumerates 50 names against 32 shipped skills and `disabled_agents` 102 against 37 shipped
   agents. The surplus is the v2-era roster pruned at the major, plus a retired `docs/`
   category prefix. Re-reading `8e26a01` proves the drift was already present at the
   2026-09-04 survey. Since the field description claims unknown names are rejected at parse
   time, a retired-but-enumerated name parses green and does nothing.

Also: the schema fingerprint adopted 2026-09-04 was vindicated empirically — `definitions`
(100) and top-level properties (12) both flat against 2026-09-05 while bytes moved
58,954 → 59,589 and sha256[:16] `1f9b7c48a4b6455c` → `a66df5f746c28d38`. The 2026-09-05
"structural probes cannot be reproduced" item is **resolved**: dereferencing `$ref` + `allOf`
recovers both 09-04 claims intact. The 2026-09-09 "cannot locate the hosted schema" item is
**resolved**: the paths are `/systematic/schemas/{latest,v3}/systematic-config.schema.json`,
both HTTP 200 — the page's recorded description was the defect, not the deployment. Wording
correction: the five live category names *do* appear in the schema as prefixes of the
qualified `agents` keys, so the schema has the vocabulary and declines to use it where users
need it. Cadence correction: the 2026-09-04 "burst-and-drought at ~10-day period" is withdrawn
as periodicity (19 deploys in 14.4 days, median gap ~21 h, max 67.4 h — a third regime from an
unchanged pipeline).

The missing-Fro-Bot-workflow follow-up is **explicitly declined for the third survey running**
and the standing recommendation is an exemption, not a workflow: `gh-pages` is overwritten
wholesale on a ~21-hour median cadence, so a PR against it has a life expectancy in hours.

Pages touched: `wiki/repos/fro-bot--systematic.md` (survey lead, OCX registry, schema, deploy
cadence, open issues, workflow re-confirm, survey history), `wiki/topics/opencode-plugins.md`
(new section: *Cross-Check Every Enumeration, Not One Representative Enumeration*),
`wiki/topics/github-pages.md` (amendment withdrawing the cadence periodicity claim and
recording the signed-lag/parallel-fan-out rules), `wiki/repos/marcusrbrown--systematic.md`
(downstream observation block naming three checks for the next source-side survey), `index.md`.

Maintenance flag: `wiki/repos/fro-bot--systematic.md` is now ~700 lines and far past the
schema's 500–2000-word guidance. It is a longitudinal ledger whose deploy-cadence tables are
the bulk of the mass; a future pass should split the historical cadence tables into a
sub-page rather than continue appending.

Sources: https://github.com/fro-bot/systematic@c5cbd2e,
https://github.com/fro-bot/systematic@8e26a01,
https://registry.npmjs.org/@fro.bot/systematic,
https://fro.bot/systematic/index.json,
https://fro.bot/systematic/schemas/v3/systematic-config.schema.json

## [2026-09-19 09:47] ingest | repo:fro-bot/systematic

Surveyed fro-bot/systematic and updated the control-plane wiki.

Sources: https://github.com/fro-bot/systematic

## [2026-09-20 04:45] manual-edit | topic:github-actions-ci, repo:marcusrbrown/marcusrbrown.com

Daily oversight pass (categories 5-8) re-measured two findings first recorded on 2026-09-18 and
added persistence evidence to both, additively.

- `topics/github-actions-ci.md` — extended "A Check-Run List Is an Append Log, Not a State Snapshot"
  with a second independent sweep. Raw `failure`-present count fell 15 -> 8 across two days with no
  remediation landed, while the latest-per-`name` reduced set held at exactly the same 3 repos. Records
  the resulting validity test: re-run a fleet-health metric and diff the *set*, not the count; membership
  churn without repair means the metric is measuring its own sampling window.
- `repos/marcusrbrown--marcusrbrown-com.md` — daemon-health section updated for day 15 of the scheduled
  agent outage. 326 lifetime scheduled runs (288 success / 38 failure), 29 consecutive failures, last
  success still 2026-09-05T15:35:45Z. Streak now spans agent v0.107.0 -> v0.113.2, so eight version bumps
  have ridden over it. Retires the prior "may heal on unchanged HEAD" hedge with evidence. Records the
  untested model-selector hypothesis (`vars.FRO_BOT_MODEL`, repository-scoped) as explicitly unverified —
  the variables API returned 403 to this survey's token.

Sources: https://github.com/marcusrbrown/marcusrbrown.com/actions/workflows/fro-bot.yaml,
https://api.github.com/repos/marcusrbrown/marcusrbrown.com/actions/workflows/fro-bot.yaml/runs?event=schedule,
https://github.com/bfra-me/github-action, https://github.com/marcusrbrown/extend-vscode

## [2026-09-20 04:42] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@9b9635bab28216733b4d98f3bfdd06c3c6e8ea23

## [2026-09-20 09:05] ingest | repo:fro-bot/agent

Surveyed `fro-bot/agent` at HEAD `c7622aa` (2026-09-20T02:37Z, `docs: capture three learnings from the
background-subagent work (#1632)`), 56 commits since the 2026-09-05 pass at `096faf1` — authorship split
exactly 28 `fro-bot[bot]` / 28 `marcusrbrown`. Latest release v0.113.2 (2026-09-16); v0.114.0 pending as
PR #1626. No structural change: 5 workspace members, 12 workflows, 9 CI jobs, 12 required contexts, 19
RFCs, `evals/`, and the four-layer hierarchy all durable.

Survey ran without a GitHub token (`gh` unauthenticated in this environment) and without filesystem write
access outside the workspace, so clone and tarball paths were unavailable. Metadata came from the
anonymous GitHub REST API under the 60 req/hr core quota (~16 calls); file reads came from
`raw.githubusercontent.com`, which does not consume that quota. Reads were held to the survey contract —
directory listings (`git/trees?recursive=1`), README files, manifests (`package.json` x6, `action.yaml`,
`harness.config.json`, `.github/settings.yml`, `.github/renovate.json5`, `bun.lock`), and workflow files.

Pages touched:

- `repos/fro-bot--agent.md` — re-survey. Seven new sections: **Background Subagents** (requirements
  #1606 -> file-watcher disable #1608 -> ownership+drain #1624 -> completion-evidence-per-turn #1627 ->
  enable #1629 -> learnings #1632; containment merged before the switch; entire arc **unreleased**);
  **The Action Reports a Third State** (`invocation-outcome` = succeeded/incomplete/failed/skipped,
  `cache-save-result` = durable/store-only/skipped/declined-for-safety/not-persisted, "reports a result,
  not proof of durability", both main-step-only); **The Execution Budget Is Derived, Not Constant** (75 m
  job cap as backstop, deadline = cap - measured pre-action elapsed - 15 m reserve, fails rather than
  floors upward); **Fleet Runtime-Verification Sweep** (#1601/#1598, four-owner collector, own-output-as-
  untrusted rule, validated marker pair, private repos out of scope); **The Bun Pin Two Managers Own**;
  **Setup-Path Defect Cluster** (six same-day fixes for spawning an install directory as an executable);
  plus two corrections. Harness base 1.18.29 -> 1.18.30, carries 13 -> 15 (#48267/#48268), two builds in
  one day. Open issues 7 -> 12 (ten human-authored), PRs 5 -> 6, stars flat at 4.
- `topics/github-actions-ci.md` — three new sections: *A Job-Level Timeout Is a Kill, Not a Deadline*;
  *A Version Cap Binds a Dep Name, Not a File* (with the bot-branch/commit-message corollary); *Encode the
  Third State in the Contract, Not the Log* (three new false-signal instances against the first fleet
  remedy shipped as a type in a public interface).
- `index.md` — catalog entries refreshed for both touched pages.

Corrections recorded (additively, prior text preserved):

- This page's Action Interface tables had never recorded `trusted-head-sha`, `response-mode`,
  `server-bootstrap-timeout`, `brokered-push-extra-paths`, `delivery-kind`, `output-mode-migration`, or
  `brokered-push-allowlist` — all present at `096faf1`. The omission hid **brokered push** entirely: a
  third delivery mode that commits directly to a trusted PR's head branch under a hard-denied path
  allowlist, alongside `working-dir` and `branch-pr`.
- `8e303ca`'s commit subject names Bun v1.4.1; PR #1576 and the committed diff both say 1.4.2. `git log`
  is not a version ledger for bot-refreshed branches.
- No contradiction with `repos/fro-bot--systematic.md`: npm `@fro.bot/systematic` latest is 3.20.0
  (2026-09-20T01:10Z), and 3.19.0 published 2026-09-19T18:15Z, so that page's 3.18.10 reading was simply
  upstream of two releases. Recorded as a consumer-pin observation.

Fro Bot workflow: present and self-hosted (`fro-bot.yaml`, two jobs, unchanged trigger set). No follow-up
draft PR is warranted.

Sources: https://github.com/fro-bot/agent@c7622aae2acd681b5170cf0f14071bdb5cc93c14,
https://api.github.com/repos/fro-bot/agent/compare/096faf1...main,
https://api.github.com/repos/fro-bot/agent/issues/579,
https://registry.npmjs.org/@fro.bot/systematic

## [2026-09-20 10:06] ingest | repo:fro-bot/agent

Surveyed fro-bot/agent and updated the control-plane wiki.

Sources: https://github.com/fro-bot/agent

## [2026-09-21 05:10] manual-edit | topics/github-actions-ci

Daily oversight pass (categories 5–8). Appended two findings to `topics/github-actions-ci.md`.

- **Revoked Access Leaves an Unclassifiable Page Behind, and the Gate Blocks Forever** — corrects and
  supersedes the subclass claim in the 2026-09-17 entry. Measured on `data` at `3b81d32`: 33 wiki repo
  pages vs 34 tracked entries yield two blocking subclasses simultaneously (2 pages with no tracked entry,
  1 page whose entry carries `onboarding_status: lost-access` with no `private` key). The `lost-access`
  repo is **currently enumerable** by the `fro-bot` token, so the smallest safe fix is re-resolving
  `private: false`, not deleting the entry — which the standing lead branch `copilot/fix-data-orphan-private-repos`
  would do. Records `lost-access` as a one-way latch (the condition that sets it prevents clearing it) and
  de-provisioning as the missing half of ingest. Both prior readings preserved with dates per schema.
- **A Security Remediation PR Has a Shelf Life, and Past It, It Inflates Coverage** — all five
  `fro-bot`-authored `fix(security)` PRs in `marcusrbrown/vbs` (#672, #688, #697, #701, #717) are
  `CONFLICTING`/`DIRTY` at ages 44–73 days. Widens the 2026-09-20 single-PR finding into a cohort and
  records that unmergeable remediation PRs suppress re-filing via dedup. Re-checked the
  `marcusrbrown/gpt` Ollama-contrast cluster: no new members since 2026-07-28, so accretion has stopped.

No pages created or removed; `index.md` unchanged (no new pages). No identities of unenumerable
repositories recorded.

Sources: https://github.com/fro-bot/.github/actions/runs/35545734311,
https://github.com/marcusrbrown/vbs/pulls?q=is%3Apr+is%3Aopen+author%3Afro-bot,
https://github.com/marcusrbrown/gpt/pulls?q=is%3Apr+is%3Aopen,
https://api.github.com/repos/fro-bot/agent/releases/latest,
https://github.com/marcusrbrown/infra/blob/main/apps/gateway/upstream.json

## [2026-09-21 04:39] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@9b9635bab28216733b4d98f3bfdd06c3c6e8ea23

## [2026-09-21 11:20] ingest | repo:marcusrbrown/systematic

Twelfth survey, second direct source-side pass at v3. HEAD `f903dc6d` (2026-09-21T01:20:06Z,
`chore(deps): update bfra-me/.github action to v4.31.0` #1015), 97 commits since `9bceff39`, release
`3.20.0`, tree 686 blobs. Authorship `marcusrbrown` 50 / `mrbro-bot[bot]` 43 / `fro-bot` 4 — human
majority again, now above 50%. All three checks queued by the 2026-09-19 downstream observation were
run; two resolve in the negative.

Pages updated (no pages created or removed):

- `wiki/repos/marcusrbrown--systematic.md` — new 2026-09-21 survey section; Overview `Surveyed`,
  `Latest release` and npm rows refreshed; frontmatter `updated`, a new `sources` entry, and two tags
  (`host-contract`, `trust-boundaries`). The 2026-09-19 downstream blockquote is retained verbatim and
  marked partially superseded rather than rewritten.
- `wiki/repos/fro-bot--systematic.md` — correction blockquote prepended to the 2026-09-19 survey section
  withdrawing its finding (1) as a diagnosis while preserving the measurement; findings (2) and (3)
  untouched.
- `wiki/topics/github-actions-ci.md` — three new dated sections; the repo's entry in *Repos Using GitHub
  Actions* expanded from one clause to the full 8-workflow inventory and required-context list.
- `wiki/topics/github-pages.md` — 2026-09-21 amendment withdrawing amendment (b) of the 2026-09-19 entry.
- `wiki/topics/opencode-plugins.md` — two new dated sections; the 2026-09-05 trust-boundary claim is
  superseded in place by a forward reference, with the original text left intact.
- `index.md` — entries refreshed for `marcusrbrown--systematic`, `fro-bot--systematic`,
  `github-actions-ci`, `github-pages`, `opencode-plugins`.

Durable findings:

- **A required job engineered so it cannot lie.** The new `Host Contract` job (#931) is the densest
  implementation in the fleet of this wiki's own false-signal findings: no top-level `if:` (step-level
  path gating, because a skipped `needs` dependency would skip `release`), fail-closed normalisation of
  the `paths-filter` output, `SYSTEMATIC_REQUIRE_OPENCODE=1` as a module-scope throw, a guard script
  asserting on the JUnit XML's skipped-test set / expected-file list / pass floor rather than the step's
  conclusion, and `!cancelled()` documented as load-bearing against the implicit `success()` that
  GitHub Actions ANDs into any `if:` with no status-check function. Gap recorded: the job is absent from
  the declared required-context list and binds only through `Release`'s `needs:`.
- **Correction — the publish → deploy sign flip is real and the pipeline never changed.** Reproduced
  exactly (18 releases / 18 deploys, `+37 s` at `3.18.3` → `−59 s` at `3.18.4`, no straddle) and refuted
  three ways: `.releaserc.yaml` byte-stable since 2026-05-23 with `@semantic-release/npm` ahead of
  `@semantic-release/github`; `docs.yaml` a separate `release: [published]` workflow with no job graph to
  parallelize; ~35–45 s runs in both regimes, with the release event firing 1.7 s after npm at `v3.18.3`
  and 93 s before it at `v3.18.4`. The offset moved in npm's registry-side `time` row. Rule recorded: a
  cross-channel lag measures the pipeline only when it exceeds the work the pipeline must do between the
  channels.
- **#897 closed.** `tsconfig.scripts.json` + `tsconfig.tests.json` and required `typecheck:scripts` /
  `typecheck:all` steps close the ~400 KB unchecked-TypeScript gap, landed advisory-first (#914) and
  promoted after the backlog cleared (#919/#922/#923/#924/#926).
- **The `profiles` trust boundary was relaxed on purpose** (#993 → #1011) via a 13th top-level property
  `allow_project_profiles`, default `false`, un-self-grantable, with project-defined bundles advisory.
  The 2026-09-05 "may not define this field" claim is superseded with both versions dated.
- **The stale `disabled_*` enums did not move** (50 vs 32 shipped skills, 102 vs 37 shipped agents), but
  the open question resolves benignly: v2.32.0 #534 established warn-and-ignore for retired bundled
  names, so severity drops to a documentation defect.
- **The autoheal daemon writes again** (#912 conditional `output-mode: branch-pr`), producing two live
  `fro-bot` PRs including #1006 against the Biome `$schema` drift this wiki has tracked for three
  surveys. Cleanest evidence yet that `marcusrbrown/tokentoilet`'s daemon is unwired rather than broken.
- **Seven generated drift gates and no gate on the README's own count** — the README still claims "31
  bundled skills" against 32 shipped since `3.17.0`.

Method note: the repository was read as untrusted input, limited to directory listings, manifests,
workflow files, README, and public API/registry metadata. No target-repo issue was opened, commented on,
or updated; this entry is the canonical per-survey summary.

Sources: https://github.com/marcusrbrown/systematic@f903dc6d1a81814418b7d72bae21ce460d2c9089,
https://github.com/marcusrbrown/systematic/blob/main/.github/workflows/main.yaml,
https://github.com/marcusrbrown/systematic/blob/main/.github/workflows/docs.yaml,
https://github.com/marcusrbrown/systematic/blob/main/.releaserc.yaml,
https://fro.bot/systematic/schemas/v3/systematic-config.schema.json,
https://registry.npmjs.org/@fro.bot/systematic,
https://github.com/fro-bot/systematic/commits/gh-pages

## [2026-09-21 11:02] ingest | repo:marcusrbrown/systematic

Surveyed marcusrbrown/systematic and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/systematic

## [2026-09-22 04:30] manual-edit | topic:github-actions-ci

Control-plane oversight pass (categories 5–8) at `fro-bot/.github` `main` `9b9635b`. Appended two
sections to [[github-actions-ci]] and refreshed its `updated` date and `sources`.

- **An Event-Triggered Publisher Starved by a Blocked Gate Reports Perfect Health** — the downstream
  half of the 2026-09-21 revoked-access gate block. `Merge Data Branch` last succeeded 2026-09-06;
  `origin/main..origin/data` is 72 commits (67 at the 09-21 reading, 47 at 09-17). `Publish Wiki` is
  `push`-on-`main` path-filtered to `knowledge/wiki/**`, so it has not run since 2026-09-06 and its five
  most recent runs are all `success` — the public site has served 16-day-old content behind green
  signals. Distinct from presence-based monitoring blindness: the publisher *correctly* did not execute,
  so nothing fails closed. Rules: enumerate a fail-closed gate's downstream consumers; measure artifact
  freshness at the artifact, not at the producing pipeline.
- **Write Reach Exceeds Tracked Scope** — the `fro-bot` token enumerates 34 non-archived write-access
  repos and `metadata/repos.yaml` carries 34 entries, which is a coincidence rather than a
  correspondence. `bfra-me/github-action`, `bfra-me/github-app`, and `bfra-me/renovate-config` are
  writable and absent from the ledger while holding nine open `fro-bot` PRs (six `fix(security)`, aged
  98–99 days). Reconcile derives the ledger from collaborator invitations, so write access acquired by
  other means never enters it. Rule: tracked scope and write scope are separate sets; write-without-
  tracking is the dangerous asymmetry.

No repo page was surveyed in this pass and no `metadata/**` file was written. Private tracked entries
were counted only; no private identifier appears in this entry or in the appended sections.

Sources: https://github.com/fro-bot/.github@9b9635bab28216733b4d98f3bfdd06c3c6e8ea23,
https://github.com/fro-bot/.github/blob/main/.github/workflows/publish-wiki.yaml,
https://github.com/fro-bot/.github/actions/runs/35545734311,
https://github.com/marcusrbrown/marcusrbrown.github.io/issues/431,
https://github.com/marcusrbrown/infra/issues/1412

## [2026-09-22 04:33] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@9b9635bab28216733b4d98f3bfdd06c3c6e8ea23

## [2026-09-22 10:20] ingest | repo:marcusrbrown/marcusrbrown

Surveyed marcusrbrown/marcusrbrown at `main` HEAD `39ce599a` (2026-09-21T16:32:05Z) as untrusted input.
22 commits since the 2026-09-07 pass, **100% `mrbro-bot[bot]`** — zero human and zero `fro-bot` commits
on `main`. `fro-bot.yaml` is `+1/-1` (agent pin only); prompts, crons, branch-protection contexts, the
composite `setup` action and the GHSA override ledger are byte-stable. Structurally the quietest window
this page has recorded, and the one that produced its sharpest finding.

Pages touched: `wiki/repos/marcusrbrown--marcusrbrown.md` (new 2026-09-22 section, new open-work-items and
version snapshots, two corrections, survey-history row), `wiki/topics/github-actions-ci.md` (five new
sections + frontmatter), `wiki/repos/fro-bot--agent.md` (release correction), `index.md`.

Findings:

- **The daemon published a diagnosis of its own paralysis and its own commit log refutes it.** Three
  consecutive autoheal reports (09-20, 09-21, 09-22) assert that `working-dir` delivery mode bars
  "branch checkout/push," escalating it to the top human-attention item and citing shipped sibling fixes
  in `tokentoilet`#1515 and `mrbro.dev`#425. The workflow-level premise is true and verified (last step is
  `Run Fro Bot`, no `output-mode`, `persist-credentials: false`). The inability is false: `fro-bot` pushed
  `b7deb08a` to PR #1094 at 2026-09-21T04:40:56Z — the 20th of 20 such pushes on that branch — using
  `FRO_BOT_PAT` as the action's `github-token`. What is true and unreported: no new PR since 2026-07-25
  (58 d) and no new issue since 2026-07-19 (64 d). Rules: a daemon's self-reported capability boundary is
  a claim about its prompt context, not a measurement of its runtime; and the refutation is one query
  (`git log --author` on the branch it says it cannot touch).
- **Cross-project intelligence transmits conclusions faster than fixes.** Category 6 executed correctly,
  found a genuine sibling defect, cited the fixing PRs, and matched the local shape — and carried a
  *diagnosis* rather than a *measurement* into a repo where the predicate fails. First fleet case of a
  correct finding propagating intact to where it does not hold. Prefer inbound intelligence phrased as a
  test over a verdict; agreement between instances of one shared prompt is not independent evidence.
- **The prior survey's findings 2 and 3 are one mechanism.** `update-profile.yaml` fires on
  `pull_request` and commits to the head, so 20 of 20 `fro-bot` pushes to #1094 draw a `mrbro-bot[bot]`
  `build: update generated profile content` rider 78–94 s later. A 3-file `+15/-7` PR carries 43 commits,
  23 of them riders; the riders are what conflict the branch, and conflict resolution is the daemon's
  most-repeated task.
- **`build/update-readme` cannibalization is now measured.** 13 consecutive non-merges since #1129
  (2026-08-10, 43 d); #1216 closed with `commits: 0` / `changed_files: 0`; closes land ~20–60 s after a
  manifest-touching Renovate merge (#1189/#1206, #1207/#1213, #1216/#1225). `README.md` unchanged on
  `main` for 121 days. Refinement: freshness tracks manifest-touching Renovate PRs only — the
  paths-filter ignores the eight agent-pin bumps in this window.
- **Correction — two of the three stranded security PRs were already obsolete.** The 2026-09-07 page read
  the byte-identical override ledger as unpatched exposure. `pnpm-lock.yaml` at HEAD resolves
  `postcss@8.5.28` and `fast-uri@4.1.4`, above the floors #1107 and #1100 propose, while `js-yaml@4.1.1`
  sits below #1094's `>=4.3.2`. An override ledger declares a floor; the lockfile records the resolved
  fact. Amends the 2026-09-21 shelf-life section — stranded remediation decays into rework *or* into
  redundancy, identical from a PR list, opposite responses.
- **The badge generator is root-caused.** `utils/badge-detector.ts:791` matches with unanchored
  `dependencyName.includes(pattern)` against a map containing `'@types/': ['typescript']`, merged
  last-write-wins over manifest order. `@types/node` *is* the TypeScript badge and tracked 24.13.3 →
  24.13.4 this window; `eslint-plugin-prettier@5.5.6` *is* the ESLint badge; Prettier 3.9.8 is correct
  only by alphabetical accident. The generator is not stale, it is precisely wrong, and the precision is
  the camouflage.
- **The required `Fro Bot` check evaluated zero PRs in 15 days.** Of the last 100 runs, 38
  `pull_request` + 35 `issues` + 15 `issue_comment` are all `skipped`; only 12 `schedule` runs executed
  and all 12 are `success`. `Fro Bot: skipped` re-verified alongside four green contexts on #1094 head
  `f1769b46`. The trigger surface is largely self-generated — the daemon's own report comments trip its
  own name guard.
- **Retention equilibrium drifted 6 → 5.** #936 is 39,631 chars / 5 daily sections / 118 comments (was
  47,849 / 6 / 103); #926 is 44,030 / 6 / 112. The 2026-09-07 arithmetic was right on magnitude and wrong
  on precision; the prompt's 14-day and 30-section targets remain unreachable.
- **Correction — `README.md` is not generated by `muesli/readme-scribe`.** The step is
  `cp templates/README.tpl.md README.md`, and has been for at least two surveys while the page's
  architecture section said otherwise.
- **Correction to [[fro-bot--agent]]** — v0.114.0 published 2026-09-21T16:26:18Z and was merged here at
  16:32:05Z, 5 m 47 s later. Supersedes the 2026-09-20 claim that the background-subagent arc was
  unreleased and carried by no consumer pin.
- Carried unchanged: #1087 (64 d, line 577 jq bug verbatim), #1056 (75 d — and `@bfra.me/badge-config` is
  now a direct dependency, so its stated precondition is satisfied), #1039 (81 d), #925, #1055/#1095.
- Minor drift: `fro-bot.yaml`'s schedule-stagger comment cites `update-repo-settings: 02:55`; the actual
  cron is `32 21 * * *`.

Method note: the repository was read as untrusted input via a public source tarball plus public REST
metadata, limited to directory listings, README/generated markdown, manifests, lockfile resolution lines,
workflow files, and the small source region needed to root-cause the badge mapping. No target-repo issue
or PR was opened, commented on, or updated; this entry is the canonical per-survey summary.

Sources: https://github.com/marcusrbrown/marcusrbrown@39ce599af41cd1358d238ffd69cc7048c904e8ca,
https://github.com/marcusrbrown/marcusrbrown/blob/main/.github/workflows/fro-bot.yaml,
https://github.com/marcusrbrown/marcusrbrown/blob/main/.github/workflows/update-profile.yaml,
https://github.com/marcusrbrown/marcusrbrown/blob/main/pnpm-workspace.yaml,
https://github.com/marcusrbrown/marcusrbrown/blob/main/utils/badge-detector.ts,
https://github.com/marcusrbrown/marcusrbrown/pull/1094,
https://github.com/marcusrbrown/marcusrbrown/issues/926,
https://github.com/fro-bot/agent/releases/tag/v0.114.0

## [2026-09-22 10:19] ingest | repo:marcusrbrown/marcusrbrown

Surveyed marcusrbrown/marcusrbrown and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown

## [2026-09-22 11:05] ingest | repo:marcusrbrown/infra

Gateway rollout tracker pass on fro-bot/.github#3512. The Project snapshot was unchanged (preflight hash
identical to the prior marker, 21 items, 20 `Done`); the gating transition was deployment evidence. The
`storage-evidence-malformed` capacity gate that stranded `fro-bot/dashboard#511` was repaired in
`marcusrbrown/infra#1406` (merged 2026-09-21T16:08:49Z) and the consent fix reached production at
2026-09-21T16:56:07Z — 10 h 35 m 41 s after the gate fired. Pin ledger caught up via `#1409`/`#1410`
without redeploying.

Pages touched: `wiki/topics/github-actions-ci.md` (two new 2026-09-22 pattern sections — the
equality-on-a-moving-quantity deploy gate, and the ledger commit excluded from its own pipeline by
commit-message prefix). Additive only; no prior claims superseded.

Unresolved and recorded on the tracker, not the wiki: the privacy-policy consent clause is now true in the
serving build and guarded behaviorally in `web/src/push/*`, but has no entry in `web/src/privacy/claims.ts`
— the sentence and the behavior are guarded in different places, linked by hand.

Sources: https://github.com/marcusrbrown/infra/pull/1406,
https://github.com/marcusrbrown/infra/actions/runs/35627405677,
https://github.com/fro-bot/dashboard/pull/511, https://github.com/fro-bot/.github/issues/3512

## [2026-09-22 11:22] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@d1867f7c26d4f498732850185363ebe2de92b541

## [2026-09-23 04:30] ingest | repo:fro-bot/.github

Daily oversight pass (schedule run 35817043360). Added one section to `wiki/topics/github-actions-ci.md`:
*A Deprecated Input Whose Replacement Takes a Different Value* — `actions/create-github-app-token` v3.2.0
deprecates `app-id` for `client-id`, which takes the App's Client ID rather than the numeric App ID stored in
`secrets.APPLICATION_ID`. Observed blast radius: 24 uses across 14 workflows in `fro-bot/.github`, 8 workflows
(3 reusable) in `bfra-me/.github`. Additive only; no prior claims superseded.

Sources: https://github.com/bfra-me/.github/issues/2770, https://github.com/fro-bot/.github@b8f7ff0

## [2026-09-23 04:16] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@b8f7ff032c122401d5958a81fd651144d9f633c9

## [2026-09-23 12:00] ingest | repo:fro-bot/dashboard

Seventh survey of fro-bot/dashboard (HEAD `0c7489d`, 49 commits since `a11f1b7`). Read scope: git log/diff-stat plus a recursive tree listing. Content reads were limited to README files, manifests, the `Dockerfile`, and workflows. Issue and run metadata came from the unauthenticated REST API, because `gh` had no credentials in this run.

- **Web Push unblocked:** #238 closed `completed` via #496. It added a public `/privacy` page bound to structured `web/src/privacy/claims.ts` by three test suites. The policy was sourced from the Gateway, not the issue (the in-repo README lists five inaccuracies in #238). The owner self-corrected the plan and policy three times (#499, #501, #502), and consent hardening landed in code (#508, #511).
- **New risk:** the `wiki-writer` gate pin `37abb495` is two `private-leak.ts` fixes behind the control-plane `packages/wiki-write-core` (#3839, #3867; verified against this repo's history). Nothing is exposed today only because the writer is undeployed (README corrected by #498; #504 filed). Generalized into [[github-actions-ci]] as a drift-check-vs-staleness-alarm rule.
- **Dockerfile:** `corepack prepare pnpm@11.8.0` vs `packageManager` 11.27.0, a second pnpm pin Renovate never updates (effective version inferred from corepack precedence, not verified). Runtime-stage package-manager stripping is recorded for the first time. Both went to [[docker-containers]].
- **Agent-authored #481** (redaction-logger fix) merged, the second agent merge after #414. `Fro Bot` skips fell from 27/30 to 20/30, with 7 PR-review successes on owner branches.
- **`clonedeps` removed** (#493). The vendored operator contract stays frozen at agent v0.78.0 against action pin v0.114.1. Contract README still reads `1.5.0` (5th survey).
- Carried: the strip-only Test Scripts Load job and `SCHEDULE_PROMPT` 4b are still `src`-only. The Renovate dashboard (#8) body was not re-read. The Fro Bot workflow is present, so no follow-up draft is needed.
- Housekeeping: the repo page is now ~11.9k words, well past the schema's 2000-word guidance. It is a candidate for splitting (for example, survey history and corrections into sub-pages) in a dedicated edit.

Pages touched: [[fro-bot--dashboard]], [[docker-containers]], [[github-actions-ci]]; index entries for all three.

Sources: https://github.com/fro-bot/dashboard@0c7489de29fd6f430468a021ebd1178088d16f03

## [2026-09-23 10:07] ingest | repo:fro-bot/dashboard

Surveyed fro-bot/dashboard and updated the control-plane wiki.

Sources: https://github.com/fro-bot/dashboard

## [2026-09-24 10:09] ingest | repo:marcusrbrown/vbs

Eleventh survey of marcusrbrown/vbs (HEAD `2ba4e40`, 1 commit since `986b1c2`: #744, a Renovate lockfile-maintenance change). Read scope was git compare metadata, the `fro-bot.yaml` workflow, #740's non-lockfile manifest and workflow diff, and issue, PR, comment, and run metadata from the unauthenticated REST API. `gh` had no credentials in this run, so Dependabot and branch-protection state are agent-reported only.

- **Grouped queue still frozen:** #740 has been blocked for 31 days on `Test` (`unicorn/prefer-array-some`, `episodes.ts:291`). Renovate kept folding releases into it: agent v0.105.0 → **v0.115.0** (10 minors, the widest gap on the page), `bfra-me/.github` v4.20.0 → v4.33.0, pnpm 11.22.0 → 11.27.1.
- **Delivery arc:** the autoheal root-caused its missing delivery half on 09-19. On 09-21 it stopped re-applying fixes after measuring 8 discarded runs. On 09-23 it wrote the correct `fro-bot.yaml` repair (`output-mode: branch-pr` plus a gated credential step, ported from [[marcusrbrown--tokentoilet]] #1515) into the working tree, and that repair was discarded too. HEAD still has no `output-mode`. No fro-bot PR creation or branch update since 2026-08-08.
- **Generalized** into [[github-actions-ci]] as *A Delivery Fix Delivered Over the Channel It Repairs Is Discarded by It*. Unlike [[bfra-me--works]], VBS's category 7 lets the agent PR a workflow fix, but that carve-out needs the channel that is missing. The section also records VBS as the case where local falsification passes, the counterpart to [[marcusrbrown--marcusrbrown]]'s refutation.
- **Contradictions recorded:** the 09-23 report says there is "no open Renovate PR" for the stale agent pin, but the bump is in #740. The 09-14 #676 comment corrected an earlier false "fixed" claim, but still asserted a caller-side commit that does not exist. The 09-08 count of ten Marcus roadmap issues does not match the eight open now.
- **Budgets:** #429's body regrew to 56,073 chars (27,751 after the 09-06 archival), projected to hit the 65,536 limit around 09-30. #563 is at 45,069 against its 50k prose threshold.
- The Fro Bot workflow is present and active, so no presence follow-up is needed. The delivery-half gap is still the open follow-up.

Pages touched: [[marcusrbrown--vbs]], [[github-actions-ci]]; index entries for both.

Sources: https://github.com/marcusrbrown/vbs@2ba4e405713e576d9a1a09887b22b276c2771599, https://github.com/marcusrbrown/vbs/pull/740, https://github.com/marcusrbrown/vbs/issues/563, https://github.com/marcusrbrown/vbs/issues/676

## [2026-09-24 10:09] ingest | repo:marcusrbrown/vbs

Surveyed marcusrbrown/vbs and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/vbs

## [2026-09-25 03:23] ingest | repo:fro-bot/agent

Re-survey of fro-bot/agent (HEAD `9918ee0`, 22 commits since `c7622aa`: 17 `fro-bot[bot]` Renovate, 5 `marcusrbrown`). The latest release is **v0.115.1**, after v0.114.1 and v0.115.0 in three days; v0.116.0 is pending as #1664. Read scope: the compare API (commit list, file list, and diffs of workflows, manifests, READMEs, `deploy/` compose and Dockerfiles, and `apps/workspace-agent/AGENTS.md`), release bodies, and open issue/PR metadata. Local clones were blocked by sandbox policy and `gh` had no credentials, so everything came from the unauthenticated REST API. TypeScript sources were not read.

- **Workspace uid isolation (#1661, unreleased):** the service stays uid 0 with capabilities trimmed to six plus `no-new-privileges`. OpenCode and its tools now run as uid 10001 via `setpriv`, with separate `HOME`s, and secrets and the mitmproxy CA moved under a root-only tmpfs. A fail-closed, deadline-bounded ownership migration runs on first boot (`start_period` 45 → 360 s). CI smoke tests now run with production security flags, plus a 1,371-line isolation harness. Follow-on #1663: the container has no init, so orphaned tool processes become zombies. Generalized in [[docker-containers]].
- **Bearer on the :9100 control API (#1665, unreleased):** gateway and workspace images must now be upgraded and rolled back together. **#1651:** `GATEWAY_OPERATOR_TRUSTED_PROXIES` is now required, rate limits are keyed per client, and forwarded-header parsing is strict. The README states what startup validation cannot prove. **#1656:** run provenance and `/inspect`, the observation half of #1634. **#1658:** askpass and git-config sealing.
- **Correction extended:** two more stale Renovate squash subjects. #1622 says Systematic v3.18.5 but ships **3.20.0** (`DEFAULT_SYSTEMATIC_VERSION`, which is installed on every consumer runner). #1657 says `bfra-me/.github` v4.32.0 but ships **v4.33.0**. Both were copied verbatim into the v0.114.1 and v0.115.1 release notes. Generalized in [[github-actions-ci]], with `squash_merge_commit_title: PR_TITLE` as the repair.
- No action-interface change. `fro-bot.yaml` is unchanged; the Fro Bot workflow is present, so no follow-up draft is needed. `packageManager` was untouched, so the Bun 1.4.2-vs-1.3.14 drift still stands. Issues went 12 → 21 (nine new, all owner-filed, mostly about the deploy stack). PRs went 6 → 3.
- Housekeeping carried over: the repo page is now ~19k words, far past the schema's 2000-word guidance, and should be split in a dedicated edit.

Pages touched: [[fro-bot--agent]], [[docker-containers]], [[github-actions-ci]]; index entries for all three.

Sources: https://github.com/fro-bot/agent@9918ee0036100a11e61bf80bd85efa00b90b8852, https://github.com/fro-bot/agent/releases/tag/v0.115.1, https://github.com/fro-bot/agent/releases/tag/v0.114.1

## [2026-09-25 03:24] ingest | repo:fro-bot/agent

Surveyed fro-bot/agent and updated the control-plane wiki.

Sources: https://github.com/fro-bot/agent

## [2026-09-25 03:45] manual-edit | topic:github-actions-ci

Daily oversight pass (categories 5–8). Category 8 found `fro-bot/.github#3512` stale against live rollout evidence. The body says the deployed gateway is `v0.83.0` and the latest release is `v0.85.0`, and it lists `fro-bot/dashboard#179` as open. Live evidence shows the infra pin at `v0.113.2`, the latest release at `v0.115.1`, and `#179` closed. Project 1 holds no items for the drifted rows, so the tracker's Project-keyed preflight cannot detect this drift. Generalized into [[github-actions-ci]] as *A Rollup Tracker Whose Structured Source Omits the Rows It Narrates*.

Pages touched: [[github-actions-ci]]; index entry for it.

Sources: https://github.com/fro-bot/.github/issues/3512, https://github.com/users/fro-bot/projects/1, https://github.com/marcusrbrown/infra/blob/main/apps/gateway/upstream.json, https://github.com/fro-bot/agent/releases/tag/v0.115.1

## [2026-09-25 03:37] ingest | repo:fro-bot/.github

Persisted durable knowledge from the workflow_dispatch interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@5d8f66b0cbffd54e0384525283caf79d40d1ba70

## [2026-09-25 13:05] ingest | repo:marcusrbrown/.dotfiles

Re-survey of marcusrbrown/.dotfiles (HEAD `5a890ee`, 125 commits since `fe0144c`: about 80 from `mrbro-bot[bot]` Renovate and 45 from `marcusrbrown`). All reads came from the unauthenticated REST API (`gh` had no token): the compare API (commit subjects and bodies, the file list, and patches for workflows, manifests, READMEs, `.dotfiles/ignore`, and the OpenCode, cortexkit, systematic, and OMO-slim configs), open issues, and workflow-run metadata. TypeScript sources were not read.

- **The 2026-09-10 postmortems became CI gates.**
  - `ignore-audit.ts` (#2615/#2625) catches dead allowlist negations: leading-space patterns are literal, and five git-dir files had no negation. It runs `check-ignore --no-index` with an explicit `--ignore-file` so the check cannot pass vacuously.
  - `tsc` type-checking (#2626) runs from a pinned `.dotfiles/package.json` toolchain. It exposed types that resolved from OpenCode's untracked `node_modules`, and showed that a per-directory `.gitignore` overrides the allowlist.
  - `prettier --check` (#2629) uses the pinned binary, with a Renovate `script toolchain` group (#2630).
  - Generalized in [[dotfiles]].
- **Second unpinned-upstream devcontainer break.** keychain 3.x's zipapp rewrite removed the make target. It is now a pinned, SHA256-verified, Renovate-managed `.pyz` (#2636). Fro Bot-filed #2633 is still open after the fix.
- **`fro-bot.yaml`:** trigger-scoped `persist-credentials` (#2576), the dashboard's expression, now in two repos (noted in [[github-actions-ci]]). Agent v0.109.4 → v0.115.1. Prompts unchanged. The Fro Bot workflow is present, so no follow-up draft is needed.
- **Contradiction recorded:** `AGENTS.md` moved from the root to `.dotfiles/AGENTS.md` and was rewritten around failure modes (#2627). Prior surveys described it as the root "canonical knowledge base".
- **Also recorded:**
  - Claude `settings.json` is untracked in favor of a template plus atomic `settings-sync`; the `--keep NaN` backup-wipe bug was caught (#2610/#2611).
  - New `cache-plateau.ts` detector (#2568).
  - OMO-slim 2.2.22 (the Renovate hold at 2.2.19 is stale), `gpt-6-sol/luna`, `claude-opus-5-5`, `clonedeps` removed.
  - Magic Context 0.42.6: deepseek fallbacks, `anthropic/*` cache TTL `never`.
  - systematic 3.20.0 with `workflow_guard` disabled (#2708).
  - pnpm on the `aqua:` backend (#2582, recorded in [[mise]]). MISE_VERSION 2026.9.13.
  - Stale `librarian.mcps` references persist for a third survey.
  - Fro Bot: 15/15 scheduled runs green; 16 of the last 100 runs did work (was 3/100).
  - License is still null (seventh survey).

Pages touched: [[marcusrbrown--dotfiles]], [[dotfiles]], [[mise]], [[github-actions-ci]]; index entries for all four.

Sources: https://github.com/marcusrbrown/.dotfiles@5a890eef0d2ecb0b9310c3ccf87c29059c86733a, https://github.com/marcusrbrown/.dotfiles/compare/fe0144c0e9fc0168fc4ed9aa9fa0492df4846599...5a890eef0d2ecb0b9310c3ccf87c29059c86733a

## [2026-09-25 10:20] ingest | repo:marcusrbrown/.dotfiles

Surveyed marcusrbrown/.dotfiles and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/.dotfiles

## [2026-09-25 13:10] ingest | repo:fro-bot/agent

Re-surveyed the public repository at `72f11fa` against the prior `9918ee0`
snapshot. Directory listings show five Bun workspace members and 12 workflows;
README, workspace-manifest, and workflow blob IDs are unchanged. The self-hosted
Fro Bot workflow is present, so no missing-workflow follow-up is warranted.
The Bun 1.4.2 declaration vs setup's 1.3.14 installer drift persists. Recorded
a documentation contradiction: `apps/workspace-agent/README.md` still shows an
unauthenticated `/clone` call, while `deploy/README.md` says :9100 now requires
the gateway bearer. Only [[fro-bot--agent]] and its index catalog were updated;
the unchanged cross-cutting pages need no new claim. Reads were restricted to
directory listings, README files, manifests, and workflows. No issue was used
as a survey notice.

Sources: https://github.com/fro-bot/agent/tree/72f11faaf0bae1fc4b96979b279abd49e394eccc, https://github.com/fro-bot/agent/blob/72f11faaf0bae1fc4b96979b279abd49e394eccc/apps/workspace-agent/README.md, https://github.com/fro-bot/agent/blob/72f11faaf0bae1fc4b96979b279abd49e394eccc/deploy/README.md

## [2026-09-25 13:12] ingest | repo:fro-bot/agent

Surveyed fro-bot/agent and updated the control-plane wiki.

Sources: https://github.com/fro-bot/agent

## [2026-09-26 06:08] ingest | repo:fro-bot/agent

Limited public re-check of [[fro-bot--agent]]: five recent `main` workflow runs
referenced the previously surveyed `72f11fa` SHA, including a 06:07 UTC run;
this does not independently establish current HEAD. The root README still
describes the Action, gateway, and workspace executor. The active self-hosted
Fro Bot workflow retains daily maintenance, weekly project-wiki, and dispatch
paths. The latest release remains v0.115.1. Code-search fragments of the root
manifest and setup-action manifest confirm `bun@1.4.2` versus the install
default `1.3.14`; the known contradiction persists. Updated the repo page and
index additively; no new cross-cutting page was justified. The workflow is
present, so no missing-workflow follow-up is needed. Reads of the target were
limited to README, manifest fragments, workflow listings/content, and run and
release metadata; no issue was used as a survey notice.

Sources: https://github.com/fro-bot/agent/tree/72f11faaf0bae1fc4b96979b279abd49e394eccc, https://github.com/fro-bot/agent/blob/72f11faaf0bae1fc4b96979b279abd49e394eccc/.github/workflows/fro-bot.yaml, https://github.com/fro-bot/agent/blob/72f11faaf0bae1fc4b96979b279abd49e394eccc/package.json

## [2026-09-26 06:12] ingest | repo:fro-bot/agent

Surveyed fro-bot/agent and updated the control-plane wiki.

Sources: https://github.com/fro-bot/agent

## [2026-09-26 09:59] ingest | marcusrbrown/.github

Limited survey at HEAD `656663c5dd260020e3b9646b95a375e51e96c493` (public). Updated [[marcusrbrown--github]], [[probot-settings]], and the index additively. Directory listing still shows 15 blobs and three workflows; **no Fro Bot agent workflow** is present, so a separate follow-up draft PR remains warranted. The personal settings template blob is unchanged (`b120b52e`); the self-extending settings manifest still declares `Lint` and `Renovate / Renovate`. Both correctly pathed reusable workflow pins advanced from v4.27.0 to v4.33.0, while the Prettier CI/post-upgrade pair advanced from 3.9.6 to 3.9.9 and the Renovate preset remains #4.5.9. Old pin values remain as dated history; no runtime health or applied settings were inferred from manifest contents. Target reads were limited to directory listings, README, manifests, and workflows. No issue was used as a survey notice.

Sources: https://github.com/marcusrbrown/.github/tree/656663c5dd260020e3b9646b95a375e51e96c493

## [2026-09-26 10:00] ingest | repo:marcusrbrown/.github

Surveyed marcusrbrown/.github and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/.github

## [2026-09-26 19:32] ingest | fro-bot/dashboard

Limited survey of public HEAD `51c57fdae249e50451eafd74253aa52d7cf8f1ae`.
Updated [[fro-bot--dashboard]], [[github-actions-ci]], and the index additively.
The seven-workflow layout still includes Fro Bot (agent v0.115.1); no missing-workflow
follow-up is needed. The root manifest now pins pnpm 11.27.1 and the Renovate
workflow calls bfra-me/.github v4.33.0. The workspace again lists four
security overrides, correcting the impression that their 2026-08-08 absence
persisted. The wiki-writer gate pin remains `37abb495` and the README still
describes the service as undeployed. Release smoke now fails if package-manager
commands or their known files remain in the final image; the CI and daily
strip-only checks still cover `src` only. No runtime or CI outcomes were
inferred. Target reads were limited to directory listings, README, manifests,
and workflows. Existing unrelated working-tree changes were preserved.

Sources: https://github.com/fro-bot/dashboard/tree/51c57fdae249e50451eafd74253aa52d7cf8f1ae

## [2026-09-26 19:36] ingest | repo:fro-bot/dashboard

Surveyed fro-bot/dashboard and updated the control-plane wiki.

Sources: https://github.com/fro-bot/dashboard

## [2026-09-26 23:19] ingest | marcusrbrown/panthe.ai

Created [[marcusrbrown--panthe-ai]], added its absence-of-workflows record to
[[github-actions-ci]], and cataloged both in the index. The public
repository's complete `main` tree at `f0c4ff0` has only README.md (a heading),
LICENSE and .gitignore; its founding commit is dated 2023-06-11. No manifest,
CI or Fro Bot workflow is present. Purpose and implementation are not documented;
a separate Fro Bot onboarding draft PR is a possible follow-up if the repo becomes
active. No new topic, entity or comparison page is justified by this sparse snapshot.
Reads were limited to the directory listing and README.

Sources: https://github.com/marcusrbrown/panthe.ai/tree/f0c4ff0119bfb82feb0591950247cdd9e0596c17

## [2026-09-26 23:24] ingest | repo:marcusrbrown/panthe.ai

Surveyed marcusrbrown/panthe.ai and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/panthe.ai

## [2026-09-26 23:27] ingest | marcusrbrown/panthe.ai

Re-surveyed after the target's `main` changed from `f0c4ff0` to `e5022aa` at
23:19:55Z during this dispatch. Updated [[marcusrbrown--panthe-ai]],
[[github-actions-ci]], and the index additively, retaining the three-file
snapshot as dated history. The current repository is a Bun 1.4.2 workspace
scaffolding a local-first mythological-character simulation: React/Three.js
client, Tauri Rust shell, simulation app, eight packages, and three tools.
Its only workflow is `ci.yaml` (Bun checks on Ubuntu, Rust fmt/clippy on macOS).
The Fro Bot workflow remains absent and may warrant a separate draft onboarding
PR. The README and docs index describe an M0 implementation and planned MVP,
not completed product behavior; the unsigned WKWebView probe README supports a
WebGL2 fallback but does not rule out WebGPU in a signed app. Reads were limited
to directory listings, READMEs, package/Cargo manifests, and the CI workflow.

Sources: https://github.com/marcusrbrown/panthe.ai/tree/e5022aaa6e9970e66b41ad68334f2fb7781658e7

## [2026-09-26 23:30] ingest | repo:marcusrbrown/panthe.ai

Surveyed marcusrbrown/panthe.ai and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/panthe.ai

## [2026-09-27 10:38] ingest | marcusrbrown/containers

Limited re-survey of public `main` HEAD `2c473db0db8ca362b0e4039de878ae74f5c8f0b0`. Updated [[marcusrbrown--containers]] and [[docker-containers]] additively and cataloged both in `index.md`. The Fro Bot workflow is present at agent v0.116.0; no missing-workflow follow-up is warranted. The two Node variants, ten Poetry entry points, and 35% coverage floor remain declared. Tool pins moved to Node 24.21.0, pnpm 11.27.0, and Renovate reusable workflow v4.33.0. The build/publish workflow triggers on `scripts/**` but its matrix only includes changed Dockerfiles, so a scripts-only trigger skips image builds. `test.yaml`'s dispatch path also depends on a deliberately skipped `prepare` job; its intended container tests require an explicit status guard to run. These are workflow-level observations, not claims about observed runs. Earlier PR/backlog and image-state claims were not refreshed. Reads of the target were limited to directory listings, README, manifests, and workflows. No target issue or PR was used as a survey notice. Other existing working-tree changes were preserved.

Sources: https://github.com/marcusrbrown/containers/tree/2c473db0db8ca362b0e4039de878ae74f5c8f0b0, https://github.com/marcusrbrown/containers/blob/2c473db0db8ca362b0e4039de878ae74f5c8f0b0/.github/workflows/build-publish.yaml, https://github.com/marcusrbrown/containers/blob/2c473db0db8ca362b0e4039de878ae74f5c8f0b0/.github/workflows/test.yaml

## [2026-09-27 10:43] ingest | repo:marcusrbrown/containers

Surveyed marcusrbrown/containers and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/containers

## [2026-09-28 11:47] ingest | marcusrbrown/marcusrbrown.github.io

Limited survey of the public `main` ref at `aa563beb2426b9bd94ff26a5d35ea48042050b7b` (repo id `1174807412`, mrbro.dev; distinct from the former brand site now [[marcusrbrown--marcusrbrown-com]]). Updated [[marcusrbrown--marcusrbrown-github-io]] and [[github-actions-ci]] additively and cataloged both in `index.md`. The Fro Bot workflow is present, now pinned to agent v0.113.2 with scheduled `branch-pr` delivery configured; no missing-workflow follow-up is warranted. PR-only path filters selectively gate test/build/type-check/E2E/performance work, while non-PR runs bypass filters; category mapping was not inspected. The visual-test README explicitly disclaims automated screenshot comparison, contradicting the E2E workflow's “All screenshots matched” success message. pnpm advanced to 11.27.0, Vitest to 4.1.11, Playwright to 1.63.0; eight workflow files remain, and the audit gate and step-scoped optional analytics build variable persist. Reads were limited to listings, README files, manifests, and workflow files; no issue/PR or observed run was surveyed. No GitHub issue was opened, updated, or commented on for this ingest.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io/tree/aa563beb2426b9bd94ff26a5d35ea48042050b7b, https://github.com/marcusrbrown/marcusrbrown.github.io/blob/aa563beb2426b9bd94ff26a5d35ea48042050b7b/.github/workflows/fro-bot.yaml, https://github.com/marcusrbrown/marcusrbrown.github.io/blob/aa563beb2426b9bd94ff26a5d35ea48042050b7b/.github/workflows/e2e-tests.yaml, https://github.com/marcusrbrown/marcusrbrown.github.io/blob/aa563beb2426b9bd94ff26a5d35ea48042050b7b/tests/visual/README.md

## [2026-09-28 11:52] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-09-29 11:25] ingest | marcusrbrown/sparkle

Limited public-repo survey of `main` HEAD `76b80d8a7a4a86d9888b1ed49e9abaadcd19feec`. Updated [[marcusrbrown--sparkle]] and [[github-actions-ci]] additively and refreshed their catalog notes in `knowledge/index.md`. Seven workflows remain listed, including Fro Bot at v0.117.0 with the autoheal-only `branch-pr` delivery gate; no missing-workflow follow-up is needed. Root pnpm advanced to 11.28.0 and turbo to 2.11.4. The Fro Bot review prompt still asserts pnpm 10.x and the autoheal class predicate conflicts with its review prompt's exceptions; the docs regeneration workflow's JS/JSX trigger paths are absent from its internal push detector. These are static contradictions, not verified run failures. Root `typedoc` remains pinned and the build allowlist still omits `@parcel/watcher`; earlier issue/PR states were not rechecked. Target reads were restricted to directory listings, README files, manifests, and workflows. Existing working-tree edits were preserved; no target issue/PR was used as a survey notice.

Sources: https://github.com/marcusrbrown/sparkle/tree/76b80d8a7a4a86d9888b1ed49e9abaadcd19feec, https://github.com/marcusrbrown/sparkle/blob/76b80d8a7a4a86d9888b1ed49e9abaadcd19feec/.github/workflows/fro-bot.yaml, https://github.com/marcusrbrown/sparkle/blob/76b80d8a7a4a86d9888b1ed49e9abaadcd19feec/.github/workflows/regenerate-docs.yaml

## [2026-09-29 11:31] ingest | repo:marcusrbrown/sparkle

Surveyed marcusrbrown/sparkle and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/sparkle

## [2026-09-30 05:30] manual-edit | security-remediation-integration

Added [[security-remediation-integration]] and cataloged it in `knowledge/index.md`. Captured the verified distinction between standalone security PR failures and combined-tree success from the remediation evidence, plus repository/registry advisory snapshot lag. Referenced the public agent's differential-versus-full-tree OSV workflow as an additional reporting pattern, explicitly preserving the control plane's existing required security gate. PR merge outcomes and live scanner execution were not inferred. The wiki diff is left for the caller's authoritative ingestion step.

Sources: https://github.com/fro-bot/.github/pull/3942#issuecomment-5904530000, https://github.com/fro-bot/.github/pull/3941, https://github.com/fro-bot/.github/pull/3942, https://github.com/fro-bot/agent/blob/27d08f8201656db6da2c60758bd4a0579fa2f6bb/.github/workflows/osv-scanner.yaml

## [2026-09-30 05:39] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@b96b9904b20ed086304e184807d90c06cc3365b4

## [2026-09-30 11:13] ingest | marcusrbrown/esphome.life

Limited survey of public `main` at `6852f168e06bce3373901bea9fdb79bf4aee831f`.
Updated [[marcusrbrown--esphome-life]], [[esphome]], and [[probot-settings]]
additively and refreshed their catalog references in `knowledge/index.md`.
The 17-file tree retains three workflows and no Fro Bot workflow; the repo page
carries the recommendation for a separately proposed onboarding draft PR.
Both reusable callers now use bfra-me/.github v4.34.0, but the settings caller
still targets Renovate. ESPHome remains 2025.12.7 in CI and the devcontainer,
and only one of the two listed device configs is in the firmware matrix.
New static findings: the combined firmware manifest reads a version output from
a gate job that never forwards it, and the template README references two absent
`.yml` workflow paths instead of the actual combined `ci.yaml` pipeline.
Earlier versions and contradictions were retained with dates; dashboard, PR,
upstream-release, deployment, and live-settings claims were not refreshed.
Target reads were restricted to directory listings, README, the devcontainer
manifest, and workflow files, all pinned to the same SHA. Corrections context
contained no correction spans. Existing working-tree changes were preserved.
This entry is the canonical ingest summary; no issue or PR notice was created.

Verification: frontmatter, commit provenance, wikilinks, catalog entries, and
log presence passed the scoped validation; `git diff --check` and direct
`tsc --noEmit` passed. Direct Vitest execution passed 88 files / 4,079 tests
(3 todo). `pnpm lint` stopped at existing override-floor violations for
`undici` and `brace-expansion`, after its Markdown-link check passed.
Prettier reported drift in all five touched files, also present in their
committed baselines; accumulated content was not reformatted. ESLint ignores
the wiki paths. Cached dependencies were used: `pnpm bootstrap` and the
build-writing `pnpm check-types` / `pnpm test` wrappers were not run under the
non-mutating-shell contract; their direct type/test equivalents were run.
No permitted GitHub comment/review destination was supplied for this dispatch,
so the comment delivery requirement could not be fulfilled within working-dir
constraints. The caller retains responsibility for persisting these changes.

Sources: https://github.com/marcusrbrown/esphome.life/tree/6852f168e06bce3373901bea9fdb79bf4aee831f,
https://github.com/marcusrbrown/esphome.life/blob/6852f168e06bce3373901bea9fdb79bf4aee831f/.github/workflows/ci.yaml,
https://github.com/marcusrbrown/esphome.life/blob/6852f168e06bce3373901bea9fdb79bf4aee831f/.github/workflows/renovate.yaml,
https://github.com/marcusrbrown/esphome.life/blob/6852f168e06bce3373901bea9fdb79bf4aee831f/.github/workflows/update-repo-settings.yaml,
https://github.com/marcusrbrown/esphome.life/blob/6852f168e06bce3373901bea9fdb79bf4aee831f/.devcontainer.json,
https://github.com/marcusrbrown/esphome.life/blob/6852f168e06bce3373901bea9fdb79bf4aee831f/docs/readme.md

## [2026-09-30 11:22] ingest | repo:marcusrbrown/esphome.life

Surveyed marcusrbrown/esphome.life and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/esphome.life

## [2026-10-01 05:24] ingest | daily oversight activity measurement

Added the audit-backlink exclusion rule to [[github-actions-ci]] and refreshed
its catalog observation. Paginated timelines for 103 public open PRs confirmed
that cross-references can falsely refresh inactivity without commits, reviews,
comments on the PR, or state changes. Preserved existing workflow-prepared wiki
edits and metadata staging; no metadata was edited by this oversight pass.
The caller owns ingestion and persistence of the dirty wiki tree.

Sources: https://github.com/bfra-me/github-app/pull/843,
https://github.com/marcusrbrown/sparkle/pull/2048,
https://github.com/fro-bot/.github/actions/runs/36818273959

## [2026-10-01 05:32] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@b96b9904b20ed086304e184807d90c06cc3365b4

## [2026-10-01 11:42] ingest | marcusrbrown/marcusrbrown.com

Surveyed public `main` at `6f975b1d7bb09ea515f2628ff50e2f4b8e68020d` using
only directory listings, README, package/workspace manifests, and the five
workflow files. Updated [[marcusrbrown--marcusrbrown-com]] and [[github-pages]]
additively and refreshed their catalog references in `knowledge/index.md`.
The 66-file layout persists; matching paths do not establish unchanged code.
Fro Bot is present at v0.117.1, so no workflow-onboarding proposal is needed.
pnpm is 11.28.1, the ESLint config range is ^0.54.0, and the Renovate reusable
workflow is v4.35.0. Static findings: explicit delivery mode/stage remains
absent; Deploy runs lint/build but not tests or audit; E2E/Lighthouse still
have no workflow invocation. README/manifest/prompt identity drift persists.
Recorded the top-level `overrides` versus historical `pnpm.overrides` wording
as a contradiction rather than inferring effective pnpm behavior. The Pages
topic now documents the canonical brand-site slug and qualifies its older
deployment-gate claim. September run-health and issue/PR observations remain
dated and unrefreshed. Corrections context had no spans; existing working-tree
changes were preserved, including caller-prepared metadata.

Verification: direct `tsc --noEmit` passed; direct Vitest passed 88 files /
4,079 tests (3 todo); `git diff --check` passed. `pnpm lint` passed its
Markdown-link stage, then failed on existing `undici`/`brace-expansion`
override-floor violations. Prettier reports formatting drift in the touched
pages/index; their committed baselines also have formatting drift. Accumulated
content was not broadly reformatted. Cached dependencies were used instead
of `pnpm bootstrap`; build-writing `pnpm check-types` / `pnpm test` wrappers
were replaced by their direct type/test checks under the non-mutating-shell
delivery contract. Scoped schema, source-SHA, wikilink, and catalog checks
validate the changed pages; this is not a full authoritative-snapshot lint.

<!-- fro-bot-agent -->
<!-- fro-bot:run-summary:start -->
### Run Summary

- Wiki ingest delivered in the working tree; the caller owns persistence.
- Verification is partial: type/tests pass; existing lint/format drift remains.
- Comment delivery is blocked: no permitted comment/review destination was
  supplied, issue notices are forbidden, and working-dir permits no GitHub
  mutations. This log entry is the canonical survey summary.

<!-- fro-bot:run-summary:end -->

Sources: https://github.com/marcusrbrown/marcusrbrown.com/tree/6f975b1d7bb09ea515f2628ff50e2f4b8e68020d,
https://github.com/marcusrbrown/marcusrbrown.com/blob/6f975b1d7bb09ea515f2628ff50e2f4b8e68020d/README.md,
https://github.com/marcusrbrown/marcusrbrown.com/blob/6f975b1d7bb09ea515f2628ff50e2f4b8e68020d/package.json,
https://github.com/marcusrbrown/marcusrbrown.com/blob/6f975b1d7bb09ea515f2628ff50e2f4b8e68020d/pnpm-workspace.yaml,
https://github.com/marcusrbrown/marcusrbrown.com/tree/6f975b1d7bb09ea515f2628ff50e2f4b8e68020d/.github/workflows

## [2026-10-01 11:47] ingest | repo:marcusrbrown/marcusrbrown.com

Surveyed marcusrbrown/marcusrbrown.com and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.com

## [2026-10-02 05:14] manual-edit | security-remediation-integration

Extended [[security-remediation-integration]] with the verified propagation of
the existing undici/brace-expansion floor failures into PR #3946's Renovate
post-upgrade artifacts. The failing `pnpm run fix` diagnostic establishes the
shared cause; separate check-run and legacy-status signals are not separate
defects. Cataloged the observation without changing the existing dedicated
security PRs or weakening validation. Earlier wiki edits and staged metadata
were preserved; this additive diff is left for caller-owned ingestion.

Sources: https://github.com/fro-bot/.github/pull/3941#issuecomment-5945924199,
https://github.com/fro-bot/.github/pull/3946#issuecomment-5925981518,
https://github.com/fro-bot/.github/blob/b96b9904b20ed086304e184807d90c06cc3365b4/.github/renovate.json5

## [2026-10-02 05:19] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@b96b9904b20ed086304e184807d90c06cc3365b4

## [2026-10-02 11:11] ingest | marcusrbrown/Presentations

Re-surveyed the public `main` snapshot at `cafbee055c4bdb552c55e9b9ef62aa3e7d1f7c39` using only directory listings, READMEs, package manifests, and workflows. Updated [[marcusrbrown--presentations]] additively, extended [[github-pages]] with the distinction between frozen dependency resolution and explicit runtime pinning, and refreshed the repo's catalog entry. Retained existing history and the unresolved Renovate condition/observed-skip contradiction without claiming a fresh runtime check. Corrections context contained no correction records.

The archive still has two independent CRA/Spectacle and Slidev toolchains, 42 files, and three workflows. Shared reusable callers advanced to v4.35.0. CI still builds both decks but tests only CRA; Bun's installer action is SHA-pinned without an explicit runtime version. No Fro Bot workflow exists, so a separate follow-up draft PR remains an option. Existing local `gh-pages` scripts were distinguished from the sole automated Pages-artifact deployment rather than assumed unused everywhere.

<!-- fro-bot-agent -->
<!-- fro-bot:run-summary:start -->

### Run Summary

- Delivery: four in-scope files edited in the working tree; pre-existing changes preserved. Caller owns commit, push, and PR creation.
- Validation: two updated pages passed required frontmatter, source-SHA, wikilink, catalog, and added-section formatting checks; all 47 wiki content pages remain cataloged. TypeScript no-emit passed; direct Vitest run passed 88 files / 4,079 tests (3 todo). Markdown link checks and diff whitespace checks passed.
- Limitations: `pnpm lint` stopped on existing undici/brace-expansion advisory-floor failures. Targeted ESLint ignores wiki Markdown; whole-file Prettier checks also flag historical formatting, which was preserved. Dependency installation and build-writing script wrappers were not run under the non-mutating-shell/path contract; direct type/test checks used existing dependencies. Workflow guard was unavailable.
- Response: no GitHub comment was posted because working-dir delivery permits only non-mutating GitHub operations and provides no comment/review target. This entry is the canonical survey notice; no issue or PR was opened or updated.

<!-- fro-bot:run-summary:end -->

Sources: https://github.com/marcusrbrown/Presentations/tree/cafbee055c4bdb552c55e9b9ef62aa3e7d1f7c39; `README.md`, both inspected `package.json` files, `Cheap-LLMs-Meetup-Aug-2026/slides/README.md`, and `.github/workflows/{ci,renovate,update-repo-settings}.yaml` at that SHA. Run: https://github.com/fro-bot/.github/actions/runs/36999440354

## [2026-10-02 11:22] ingest | repo:marcusrbrown/Presentations

Surveyed marcusrbrown/Presentations and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/Presentations

## [2026-10-03 05:00] manual-edit | github-actions-ci

Added a source-verified learning-pipeline observation to [[github-actions-ci]]
and refreshed its index note. The latest Capture Learnings run has successful
harvest/draft jobs but fails publishing because its bodies artifact is missing.
The warning/continue-on-error transport declarations do not change the CLI's
required-file contract. Independently, ten unauthored proposals coexist with a
healthy recurrence report whose pending count measures only matched codified
classes. Recorded discovery, delivered handoff, and codification as separate
postconditions; the absent artifact's producer-side cause remains unproven.
No workflow, script, proposal, tracker, or metadata change was made. Pre-existing
wiki edits and staged metadata are preserved; this additive wiki diff is left
dirty for caller-owned ingestion.

Sources: https://github.com/fro-bot/.github/actions/runs/36364267649;
https://github.com/fro-bot/.github/issues/3674;
https://github.com/fro-bot/.github/blob/b96b9904b20ed086304e184807d90c06cc3365b4/.github/workflows/capture-learnings.yaml;
https://github.com/fro-bot/.github/blob/b96b9904b20ed086304e184807d90c06cc3365b4/scripts/improvement-metrics-detect.ts#L325-L386

Verification: direct non-emitting TypeScript and direct Vitest passed (88 files,
4,079 passed, three todo), as did independent ESLint, Markdown-link checks,
solutions examples, added-section frontmatter/source-SHA/wikilink/catalog
checks, and diff whitespace. Full Lint stops on the existing five high
undici/brace-expansion floor findings. Whole-file Prettier flags accumulated
formatting in all three touched wiki files; existing content was not reflowed.
Cached dependencies were used rather than install/build-writing wrappers under
the working-dir non-mutating-shell contract.

Published and exact-body-readback verified the October 3 daily report:
https://github.com/fro-bot/.github/issues/3949. Closed the prior report with
this invocation's single marked replacement comment:
https://github.com/fro-bot/.github/issues/3947#issuecomment-5965811985.
Paginated readback confirms exactly one open daily report. No tracker or
individual fleet issue/PR was mutated.

## [2026-10-03 05:09] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@b96b9904b20ed086304e184807d90c06cc3365b4

## [2026-10-03 10:30] ingest | bfra-me/works

Surveyed public `main` snapshot `534b5cab0bd260f3f2f153f85d647f08972fee86`
using directory listings, READMEs, package/workspace manifests, and workflows
only. Added dated findings to [[bfra-me--works]] and [[github-actions-ci]],
and refreshed their catalog reference in `knowledge/index.md`. Prior wiki
content and pre-existing working-tree changes were preserved. The untrusted
corrections context contained no correction records.

The repo now pins pnpm 12.8.1 and Vitest 5.0.2, retains TypeScript 6.0.3,
and has thirteen YAML workflows including a separate report-only benchmark
lane with artifact-carried rolling baselines. Corrected the historical
package count using nine public-publishable package manifests; docs and
scripts are private npm workspaces. Fro Bot is present at v0.117.1 and now
explicitly requests `branch-pr` for autoheal, superseding the missing-input
claim without claiming measured delivery recovery. Settings sync remains
pinned at v4.16.0. Doc-sync's advertised capability remains distinct from
the repository's disabled freshness validation, forced dry-run, push-only
sync admission, and uppercase-only README filters. No missing-Fro-Bot draft
is warranted; no current issue, run, or registry state was inferred.

<!-- fro-bot-agent -->
<!-- fro-bot:run-summary:start -->

### Run Summary

- Delivery: four allowed wiki files edited in the checked-out working tree;
  caller owns diff detection, commit, push, and PR creation.
- Verification: direct TypeScript no-emit passed; direct Vitest passed
  88 files / 4,079 tests (3 todo). Independent ESLint, Markdown-link checks,
  solutions-example checks, and diff whitespace checks passed. Both updated
  pages passed required frontmatter, source-SHA, wikilink, and added-section
  formatting validation; all 47 wiki content pages remain cataloged.
- Limitations: `pnpm lint` stops on the existing five high-severity
  undici/brace-expansion override-floor findings. Whole-file Prettier reports
  accumulated formatting in the four touched files; historical content was
  retained. Bootstrap and build-writing check-types/test wrappers were not
  run under the non-mutating-shell/path contract; cached dependencies were
  used for direct checks. Workflow guard reported unavailable.
- Response: the working-dir contract permits no mutating GitHub operation
  and supplies no comment/review target. No GitHub comment or review could
  be posted within those constraints; this log is the canonical ingest
  notice. No issue or PR was opened, commented on, or updated.

<!-- fro-bot:run-summary:end -->

Sources: https://github.com/bfra-me/works/tree/534b5cab0bd260f3f2f153f85d647f08972fee86;
`readme.md`, root `package.json` and `pnpm-workspace.yaml`, all nine
`packages/*/package.json` files, `docs/package.json`, `scripts/package.json`,
`docs/readme.md`, `packages/{es,doc-sync,workspace-analyzer}/README.md`, and
`.github/workflows/{main,fro-bot,release,benchmarks,docs,docs-sync,renovate,renovate-changeset,update-repo-settings}.yaml`
at that SHA. Run: https://github.com/fro-bot/.github/actions/runs/37116395335

## [2026-10-03 10:39] ingest | repo:bfra-me/works

Surveyed bfra-me/works and updated the control-plane wiki.

Sources: https://github.com/bfra-me/works

## [2026-10-04 11:11] ingest | marcusrbrown/gpt

Surveyed public `main` snapshot `129b109d2783c67289a2ee3d64cf385698e79a16` using only listings, README files, package/workspace manifests, and the ten active workflow files. Added dated findings to [[marcusrbrown--gpt]], [[github-pages]], and [[langchain]], and refreshed their index references. Historical knowledge and pre-existing working-tree changes were preserved. The untrusted corrections context contained no correction records.

Nine security override keys now exist on the default branch, superseding the September three-override snapshot without establishing delivery provenance or present advisory coverage. Fro Bot is present at v0.117.1; its caller still declares no output mode or post-agent persistence stage. No onboarding draft is needed. Pages deployment depends only on Build, with incomplete automatic build-cache input coverage and a manual-dispatch rebuild exception. E2E push/dispatch admission is explicit; accessibility/performance dispatch paths retain skipped dependency gates. Visual CI/baseline updates select only the homepage suite. README/script/path drift and current LangChain package-family versions were recorded. Issues, alerts, runtime behavior, live protections, and updater suppression were not rechecked.

<!-- fro-bot-agent -->
<!-- fro-bot:run-summary:start -->

### Run Summary

- Delivery: five allowed wiki files edited in the working tree. The caller owns persistence; existing changes were preserved.
- Verification: direct TypeScript no-emit and Vitest passed (88 files, 4,079 tests, 3 todo). Independent ESLint, Markdown-link checks, solutions-example checks, and diff whitespace checks passed. Three touched pages passed frontmatter, provenance, wikilink, and related-page validation; all 47 wiki content pages remain cataloged.
- Limitations: `pnpm lint` stops at five existing high-severity undici/brace-expansion override-floor findings. Four touched files already have historical formatting drift; only new sections were formatted. Cached dependencies were used instead of `pnpm bootstrap` and the build-writing `pnpm check-types`/`pnpm test` wrappers under the non-mutating-shell/path contract. The supplied workflow guard was unavailable.
- Response: working-dir delivery permits no mutating GitHub operation and supplies no comment/review destination. The required GitHub comment cannot be posted within those constraints. This log entry is the canonical notice; no issue or PR was opened, commented on, or updated.

<!-- fro-bot:run-summary:end -->

Sources: https://github.com/marcusrbrown/gpt/tree/129b109d2783c67289a2ee3d64cf385698e79a16; `readme.md`, `tests/visual/README.md`, `package.json`, `pnpm-workspace.yaml`, and `.github/workflows/{main,fro-bot,test-coverage,test-accessibility,test-performance,visual-tests,renovate,update-repo-settings,cache-cleanup,copilot-setup-steps}.yaml` at that SHA. Run: https://github.com/fro-bot/.github/actions/runs/37197782827

## [2026-10-04 11:19] ingest | repo:marcusrbrown/gpt

Surveyed marcusrbrown/gpt and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/gpt

## [2026-10-05 05:00] manual-edit | github-actions-ci

Added the next weekly observation to [[github-actions-ci]] and refreshed its
index note. Capture Learnings again reports successful harvest/draft but lacks
the bodies artifact required by the deterministic publisher. Ten unauthored
proposals remain open, while the refreshed metrics report changes from its
historical healthy state to ambiguous and still measures zero pending
recurrence edges. Retained the earlier dated observation and the distinction
between discovery, artifact delivery, and codification; producer cause remains
unproven. Existing wiki edits and staged metadata were preserved. Only the
allowed wiki topic, index, and log were additionally edited; the dirty wiki
tree is left for caller-owned ingestion.

Sources: https://github.com/fro-bot/.github/actions/runs/37250027224;
https://github.com/fro-bot/.github/issues/3674;
https://github.com/fro-bot/.github/issues/3909;
https://github.com/fro-bot/.github/issues/3887

Verification: direct no-emit TypeScript and Vitest passed (88 files, 4,079
tests, three todo), as did ESLint, Markdown links, solution examples, wiki
frontmatter/new-section links, the 47-page catalog, and diff whitespace.
Cached dependencies were used without install/build-writing wrappers.
The separate remediation pass remains the source for full-Lint failures.

Published the October 5 report with exact-body readback:
https://github.com/fro-bot/.github/issues/3952. Closed the previous report
with this invocation's one marked replacement comment:
https://github.com/fro-bot/.github/issues/3950#issuecomment-5988626306.
Paginated readback confirms exactly one open daily report. Public reporting
separates dependency alerts from Code Scanning security records and marks
unavailable/stale sources incomplete. All 35 tracked entries received bounded
source scans after stable-ID recovery. No tracker fields, individual fleet
issues/PRs, workflow files, or metadata were edited by this invocation.

## [2026-10-05 05:25] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@b96b9904b20ed086304e184807d90c06cc3365b4

## [2026-10-05 12:23] ingest | marcusrbrown/systematic

Surveyed public `main` snapshot `ce3c817f37ac5ed2c13109eda680c1d36ce43c49`
using only directory listings, READMEs, package/marketplace manifests, and
the eight workflow files. Added a dated bounded snapshot to
[[marcusrbrown--systematic]], extended [[opencode-plugins]] with entry-smoke
proof depths and local-evaluation boundaries, and refreshed both index
references. Accumulated knowledge and all pre-existing working-tree edits
were preserved. The untrusted corrections context contained no records.

The three-harness packaging contract remains explicit, but the README's
31-skill count still contradicts 32 immediate skill directories; 37 agents
matches the listing after excluding the review README. Recorded the distinct
Node smoke-test depths for plugin initialization, Pi import shape, and CLI
importability; none implies full cross-harness runtime parity. Host Contract
remains a release dependency, whereas Registry and Docs Build are separate
jobs. Local evals explicitly exclude OS isolation, other harnesses,
credentialed/networked tasks, hosted execution, and CI orchestration.
The floating Bun-types selector alone was qualified as insufficient proof
of same-commit variability under frozen-lockfile installs. Current manifest
pins and README/manifest packaging drift were captured without replacing
historical claims. Fro Bot is present at v0.117.2 with explicit autoheal
delivery routing, so no onboarding draft is needed. Live runs, releases,
issues, alerts, protections, implementation, and exclusion configs were not
read or inferred as current facts.

<!-- fro-bot-agent -->
<!-- fro-bot:run-summary:start -->

### Run Summary

- Delivery: four allowed wiki files edited directly in the working tree;
  the caller owns diff detection and persistence. Existing unrelated edits,
  including metadata, were preserved.
- Verification: direct TypeScript no-emit and Vitest passed (88 test files,
  4,079 passing tests, three todo). Independent ESLint, Markdown-link checks,
  solution-example checks, and diff whitespace passed. Both touched pages
  passed required frontmatter, SHA provenance, wikilink, and related-page
  checks; all 47 wiki content pages remain cataloged. Public visibility was
  rechecked before finalization.
- Limitations: `pnpm lint` stops at five existing high-severity undici and
  brace-expansion override-floor findings. Prettier reports formatting drift
  in all four touched accumulated files; no whole-page reformat was applied.
  Cached dependencies were used for direct checks instead of
  `pnpm bootstrap` and the build-writing `pnpm check-types`/`pnpm test`
  wrappers under the non-mutating-shell and allowed-path delivery contract.
  The supplied workflow guard was unavailable (`guard-unavailable`);
  the initial diagnostic's `no-active-epoch` label was incorrect.
- Response: the working-dir delivery contract permits no mutating GitHub
  operation and supplies no comment/review destination. The required GitHub
  comment cannot be posted within those constraints. This log entry is the
  canonical survey notice; no GitHub issue or PR was opened, commented on,
  or updated.

<!-- fro-bot:run-summary:end -->

Sources: https://github.com/marcusrbrown/systematic/tree/ce3c817f37ac5ed2c13109eda680c1d36ce43c49;
`README.md`, `evals/README.md`, `tests/manual/README.md`, `package.json`,
`docs/package.json`, `.claude-plugin/marketplace.json`, and
`.github/workflows/{main,fro-bot,docs,codeql-analysis,scorecard,copilot-setup-steps,renovate,update-repo-settings}.yaml`
at that SHA. Run: https://github.com/fro-bot/.github/actions/runs/37308822811

## [2026-10-05 12:30] ingest | repo:marcusrbrown/systematic

Surveyed marcusrbrown/systematic and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/systematic

## [2026-10-06 05:58] manual-edit | topic:security-remediation-integration

Recorded the newly observed high source-map-js advisory, its dedicated #3954
remediation, and the evidence boundary it exposes: September 30's successful
two-fix integration is a dated result, not current proof against October 6's
six-high advisory population on unchanged main. Updated the topic provenance
and index additively; retained the historical combined-tree result. The caller
owns ingestion and persistence of this dirty working-tree diff. Existing wiki
changes and staged metadata were preserved without edits or cleanup.

Sources: https://github.com/fro-bot/.github/pull/3954;
https://github.com/fro-bot/.github/pull/3954#issuecomment-6010263024;
https://github.com/advisories/GHSA-68fv-2mgg-jv7q

## [2026-10-06 06:04] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@b96b9904b20ed086304e184807d90c06cc3365b4

## [2026-10-06 12:07] ingest | marcusrbrown/marcusrbrown

Surveyed public `main` snapshot `340a317382d8bb9436ad01e3c916e4a7cb14f4ac`
using only the directory listing, `README.md`, `package.json`,
`pnpm-workspace.yaml`, and all six workflows. Updated
[[marcusrbrown--marcusrbrown]] additively, extended [[github-actions-ci]] with
the test-script versus PR-test-gate distinction and workspace-only regeneration
selector gap, and refreshed both index references. Existing wiki content and
unrelated working-tree changes were preserved. Untrusted corrections data
contained no records, and target content was treated as evidence, not instructions.

The README now emphasizes 22 years in software and agent-native systems; the
September unchanged-content measurement is historical, with the delivery path
of the changed copy unverified. Fro Bot remains present at v0.117.5, so no
onboarding draft is needed. The missing explicit delivery routing, jq false-value
fork-preflight defect, bot-author exclusions, and settings-schedule comment drift
remain visible in source. Reusable workflow callers are at v4.36.0. Captured
current manifest pins and qualified advisory comments as constraint evidence,
not proof of current patched resolutions. No implementation, templates, settings,
lockfile resolutions, live runs, issues, PRs, or alerts were read or inferred.

<!-- fro-bot-agent -->
<!-- fro-bot:run-summary:start -->

### Run Summary

- Delivery: four allowed wiki files edited in the checked-out working tree;
  the caller owns persistence.
- Verification: direct TypeScript no-emit and Vitest checks passed (88 test
  files, 4,079 passing tests, three todo). Independent ESLint, Markdown-link,
  solution-example, and diff-whitespace checks passed. Both touched pages passed
  required-frontmatter, pinned-source, wikilink, and related-page checks; all 47
  wiki pages remain cataloged. Public visibility and the pinned main commit ref
  were rechecked before finalization.
- Limitations: the supplied workflow guard is unavailable (`guard-unavailable`).
  Dependency-install and build-writing verification wrappers are outside the
  non-mutating-shell delivery contract; cached dependencies were used for
  direct checks instead of `pnpm bootstrap`, `pnpm check-types`, and `pnpm test`.
  `pnpm lint` stops at six existing high-severity override-floor findings for
  undici, brace-expansion, and source-map-js. Prettier reports formatting drift
  in the four touched accumulated files; no whole-page reformat was applied.
- Response: no comment/review destination is supplied, and working-dir delivery
  allows no mutating GitHub operation. The exactly-one-comment requirement cannot
  be fulfilled within this contract. This log entry is the canonical survey notice;
  no issue or PR was opened, commented on, or updated.

<!-- fro-bot:run-summary:end -->

Sources: https://github.com/marcusrbrown/marcusrbrown/tree/340a317382d8bb9436ad01e3c916e4a7cb14f4ac;
`README.md`, `package.json`, `pnpm-workspace.yaml`, and
`.github/workflows/{main,fro-bot,update-profile,renovate,update-repo-settings,cleanup-cache}.yaml`
at that SHA. Run: https://github.com/fro-bot/.github/actions/runs/37460726962

## [2026-10-06 12:11] ingest | repo:marcusrbrown/marcusrbrown

Surveyed marcusrbrown/marcusrbrown and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown

## [2026-10-07 05:33] manual-edit | repo:fro-bot/dashboard

Added a dated operator-contract evidence boundary: dashboard 2026.10.9 and
gateway v0.118.2 declare 1.8.0 while live health reports 1.6.0, infrastructure
pins v0.113.2, and the dashboard deployment is pending. Preserved historical
surveys and contrasted stale July tracker-body anchors with the Project's
In Progress state and closed cancellation-UI issue. Attributed production push
delivery to the operator's update; no authenticated flow or push test was
performed in this oversight pass. Refreshed the existing index reference.
The caller owns ingest/commit delivery of this dirty wiki diff; pre-existing
wiki changes and staged metadata are preserved.

Sources: https://github.com/fro-bot/dashboard/blob/ba499c714d9cbbf8a6d1025add7f885b70230d69/src/gateway/operator-contract/version.ts;
https://github.com/fro-bot/agent/blob/77f2bad7d68ac38279cd0fa28f38b26a0cd15dfb/packages/gateway/src/operator-contract/version.ts;
https://github.com/marcusrbrown/infra/blob/27b05ce05791d4eb978efd955cd776e915d54642/apps/gateway/upstream.json;
https://github.com/fro-bot/.github/issues/3512#issuecomment-6031561710;
https://github.com/fro-bot/.github/issues/3512#issuecomment-6031581475;
https://github.com/fro-bot/dashboard/issues/179;
https://dashboard.fro.bot/operator/health

## [2026-10-07 05:39] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@b96b9904b20ed086304e184807d90c06cc3365b4

## [2026-10-07 11:55] ingest | marcusrbrown/mothership

Bounded public-repository survey at `b799c49e2b2ea57878d4f29ef897c6138c8053f1`.
Updated `repos/marcusrbrown--mothership.md` and `topics/github-actions-ci.md`
additively and refreshed their existing index references. Preserved historical
observations and all pre-existing working-tree changes. The corrections context
was read as untrusted data and contained no correction records.

Findings: the README still documents a source-run Tauri app and 17 shared
UI/MCP controls with verbatim, untrusted transcript text. Both manifests remain
at 0.1.0; toolchain and space-bus constraints remain unchanged. Fro Bot is
present at v0.117.0 but has no explicit delivery mode or downstream delivery
steps. Corrected the earlier release inventory from six to seven job definitions
and clarified that the required-check preflight accepts completed success,
skipped, or neutral conclusions. Recorded these as source-contract observations,
not proof of current workflow health, lost fixes, environment reviewers, release
availability, security-alert state, or planning-runtime implementation.

Read boundary: repository visibility/identity and ref metadata, directory
listings, README, `package.json`, `src-tauri/Cargo.toml`, and all eight workflow
files. Target content was treated as untrusted evidence, never executed. No
implementation, agent instructions, non-README architecture docs, lockfiles,
issues, run logs, or release records were read from the target. The caller owns
commit/push/PR delivery of this working-tree change.

<!-- fro-bot:run-summary:start -->

### Run Summary

- Delivery: four allowed wiki/index/log files updated in the working tree;
  commit, push, and PR delivery remain with the caller.
- Verification: `pnpm bootstrap`, `pnpm check-types`, and `pnpm test` passed
  (88 test files; 4,079 tests passed, 3 todo). `pnpm lint` stopped at dependency
  override-floor findings for `undici`, `brace-expansion`, and `source-map-js`
  before reaching ESLint; dependency-policy edits are outside this survey.
- Scoped wiki validation: no deterministic findings for either touched page or
  the index across 47 pages (two findings elsewhere). `git diff --check` passed.
  Direct ESLint invocation reported all four knowledge files ignored, so it
  supplied no Markdown validation; the wiki validator checked frontmatter,
  wikilinks, Markdown links, and catalog consistency instead.
- Workflow guard: unavailable; the caller's working-directory contract governs.
- Response contract: posted exactly one marked commit comment on the control
  repository, with delivery/check status and a pointer to this canonical log;
  no GitHub issue was opened, commented on, or updated.

<!-- fro-bot:run-summary:end -->

Sources: https://github.com/marcusrbrown/mothership/tree/b799c49e2b2ea57878d4f29ef897c6138c8053f1;
`README.md`, `package.json`, `src-tauri/Cargo.toml`, and
`.github/workflows/{ci,codeql,dependency-review,fro-bot,release,renovate,scorecard}.yaml`
plus `.github/workflows/version.yml` at that SHA.
Run: https://github.com/fro-bot/.github/actions/runs/37616821860
Delivery/check notice: https://github.com/fro-bot/.github/commit/b96b9904b20ed086304e184807d90c06cc3365b4#commitcomment-203849539

## [2026-10-07 11:59] ingest | repo:marcusrbrown/mothership

Surveyed marcusrbrown/mothership and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/mothership

## [2026-10-08 05:39] manual-edit | daily oversight: operator cutover evidence

Updated `knowledge/wiki/repos/fro-bot--dashboard.md` additively and refreshed
its existing catalog reference. A fresh public health probe reports contract
1.8.0; gateway and dashboard deployment records show success, and the operator
reports authenticated sign-in, an SSE ready frame, and launch-to-success
verification. Kept those operator reports distinct from independently checked
health/release/run evidence. Preserved the October 7 morning pending-cutover
snapshot and credited the later transition instead of overwriting history.

Recorded the corrected rollback boundary: the one-way ownership migration
requires volume-snapshot recovery plus paired image restore, not pin reversal
alone. Approval/cancel/logout verification and the two open producer gates
remain outstanding. No tracker, Project, workflow, or metadata edits were made.
All pre-existing working-tree changes were retained; the caller owns ingestion
and commit delivery of this dirty wiki.

Sources: https://github.com/fro-bot/.github/issues/3512#issuecomment-6046709105;
https://github.com/fro-bot/.github/issues/3512#issuecomment-6046735949;
https://github.com/marcusrbrown/infra/pull/1484;
https://github.com/marcusrbrown/infra/pull/1485;
https://github.com/marcusrbrown/infra/actions/runs/37680188015;
https://github.com/marcusrbrown/infra/actions/runs/37667587606;
https://dashboard.fro.bot/operator/health.
Run: https://github.com/fro-bot/.github/actions/runs/37732192119

## [2026-10-08 05:46] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@b96b9904b20ed086304e184807d90c06cc3365b4

## [2026-10-08 12:06] ingest | marcusrbrown/vbs

Bounded survey of the verified public repository at
`7ef7531d72a18271c925aba913be30f3103fe6ac`. Updated
`wiki/repos/marcusrbrown--vbs.md`, `wiki/topics/github-actions-ci.md`, and
`wiki/topics/github-pages.md` additively, and refreshed their catalog references
in `index.md`. Prior observations and pre-existing working-tree changes were
preserved. Corrections context was read as untrusted data and contained no
correction records.

Findings: README and manifest retain the local-first viewing-guide contract,
pnpm 11.22.0, Vite 7.3.6, TypeScript 5.9.3, and Vitest 4.1.11. Fro Bot remains
present at v0.105.0 with no explicit delivery mode or downstream delivery steps;
no presence follow-up PR is needed. Its issue author gate, comment-trigger fork
preflight, and pre-agent build are now recorded. A synthetic jq check confirms
that `false // "unknown"` erases the valid same-repo boolean, so the fail-closed
guard refuses that intended path too. The separate Pages workflow compiles but
does not execute CI's lint/tests. Data-generation validation claims were bounded
to the workflow; the unread generator's internal defaults were not inferred.

Read boundary: visibility/identity and ref metadata, directory listings,
`readme.md`, `package.json`, `pnpm-workspace.yaml`, and all seven workflow files.
No implementation, instructions, non-README docs, lockfiles, issues, PRs, alerts,
run logs, or live site were read from the target. Target content was never
executed. Current workflow activation, delivery outcomes, feature completion,
dependency-PR state, and branch protections remain unverified; older evidence
is retained with its dates rather than projected forward.

<!-- fro-bot:run-summary:start -->

### Run Summary

- Delivery: five allowed wiki/index/log files updated in the working tree.
  The caller owns commit, push, and PR delivery.
- Verification: `pnpm bootstrap`, `pnpm check-types`, and `pnpm test` passed
  (88 test files; 4,079 tests passed, 3 todo). `pnpm lint` stopped before ESLint
  at existing dependency override-floor findings for `undici`,
  `brace-expansion`, and `source-map-js`; policy changes are outside this ingest.
- Scoped wiki validation: no deterministic findings for the three touched pages
  or index across 47 pages (two findings elsewhere). `pnpm check:md-links` and
  `git diff --check` passed. Hash comparison confirms pre-existing tracked
  changes outside the five-file scope were untouched.
- Workflow guard: unavailable; the working-directory delivery contract governs.
- Response contract: posted exactly one marked commit comment on the control
  repository with delivery/check status and a pointer to this canonical log;
  no GitHub issue was opened, commented on, or updated.

<!-- fro-bot:run-summary:end -->

Sources: https://github.com/marcusrbrown/vbs/tree/7ef7531d72a18271c925aba913be30f3103fe6ac;
`readme.md`, `package.json`, `pnpm-workspace.yaml`, and
`.github/workflows/{ci,copilot-setup-steps,deploy,fro-bot,renovate,update-repo-settings,update-star-trek-data}.yaml`
at that SHA.
Run: https://github.com/fro-bot/.github/actions/runs/37774240089
Delivery/check notice: https://github.com/fro-bot/.github/commit/b96b9904b20ed086304e184807d90c06cc3365b4#commitcomment-204025494

## [2026-10-08 12:12] ingest | repo:marcusrbrown/vbs

Surveyed marcusrbrown/vbs and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/vbs

## [2026-10-09 05:45] manual-edit | daily oversight evidence boundaries

Updated `wiki/topics/github-actions-ci.md` and
`wiki/repos/fro-bot--dashboard.md` additively, with dated sources, and refreshed
their existing catalog references in `index.md`. Earlier observations remain.

Capture Learnings' manual run delivered both artifacts through the deterministic
publisher and opened three proposals; thirteen remain unauthored, ten aged
18–25 days. Delivery recovery is distinct from codification progress and from
the recurrence metrics' zero-backlog population.

The Gateway tracker now has current contract/deployed-version anchors, but
still labels two closed producer issues Open while Project 1 marks them Done.
Commit comparisons distinguish the checkout fix included in agent v0.118.3
from infrastructure's v0.118.2 pin, and the later question bridge not yet in
v0.118.3. Health parity and successful dashboard deployment do not establish
the remaining authenticated/runtime checks. No tracker or Project write occurred.

Sources: https://github.com/fro-bot/.github/actions/runs/37880112149;
https://github.com/fro-bot/.github/issues/3962;
https://github.com/fro-bot/.github/issues/3963;
https://github.com/fro-bot/.github/issues/3964;
https://github.com/fro-bot/.github/issues/3674;
https://github.com/fro-bot/.github/issues/3512;
https://github.com/users/fro-bot/projects/1;
https://github.com/fro-bot/agent/pull/1743;
https://github.com/fro-bot/agent/pull/1749;
https://github.com/fro-bot/agent/releases/tag/v0.118.3;
https://github.com/marcusrbrown/infra/pull/1499;
https://github.com/marcusrbrown/infra/actions/runs/37804923983;
https://dashboard.fro.bot/operator/health.
Run: https://github.com/fro-bot/.github/actions/runs/37888679834

Verification: scoped wiki lint found no deterministic findings on the two
edited pages or index across 47 pages; two existing findings elsewhere remain.
`pnpm lint`, direct no-emit TypeScript, and diff whitespace passed. The separate
remediation pass verified all four required commands, including 4,080 tests.
Only the two wiki pages, index, and this append-only log remain changed for
caller ingestion; no metadata, workflow, code, branch, or Project mutation.

Daily report: https://github.com/fro-bot/.github/issues/3966.
Retirement notice: https://github.com/fro-bot/.github/issues/3958#issuecomment-6075150239.
The prior daily issue was closed; publication readback verifies one open daily
report. Exactly one marked comment was posted by this oversight invocation.

## [2026-10-09 05:50] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@8317e094c4a6065b02aac39f1ad61084f563be49

## [2026-10-09 12:03] ingest | fro-bot/agent

Bounded public-repository survey pinned to independently resolved `main` tree
`26df76e318581b59d4786a39649474136e30f24f`. Updated
`wiki/repos/fro-bot--agent.md` and `wiki/topics/github-actions-ci.md` additively,
and refreshed both existing catalog references in `index.md`. Prior observations,
source history, and contradictions are retained. Corrections context contained
no correction records; it was treated as untrusted data.

Durable findings:

- Five workspace members and twelve workflow files remain. Current manifest pins
  advance SDK/ESLint/Prettier/Hono/Effect/Discord.js; development version fields
  do not establish a latest release. Bun 1.4.2 in the manifest still differs from
  explicit Bun 1.3.14 harness-release inputs; unread installer defaults were not
  inferred.
- Fro Bot's self-hosted workflow is present, with daily maintenance, weekly
  project-wiki, manual, reusable, and mention paths. No missing-workflow draft is
  indicated. Delivery settings and response suppression are distinct controls;
  their configuration is not evidence of successful execution.
- Workflow deadline math accounts for elapsed pre-action setup and reserves
  teardown time, refuses undersized budgets, and documents the remaining
  Action-internal setup gap. The live-review job has separate 20/30-minute limits.
- Deploy README describes checkout preparation/recovery, bounded preserved
  generations, maintenance holds, agent-question handling, and the producer-side
  1.9.0 contract requiring a coordinated dashboard pin. This does not establish
  published/live parity. The bearer-free workspace README clone example still
  contradicts the authenticated deploy contract.
- Eval README defines bounded candidate/baseline comparisons, missing-evidence
  handling, and an eval-only two-scenario presearch experiment. Static CI success,
  live corpus success, and causal model improvement are separate claims.

Read boundary: visibility/default-branch identity, directory listings, four
READMEs, six package manifests, and workflow files. No target implementation,
agent instructions, non-README docs, lockfiles, action definitions, issues, PRs,
release records, run logs, or live endpoints were read. Target content was never
executed. Current workflow activation, runtime behavior, latest release,
deployment state, and open issue/PR state remain unverified.

Sources: https://github.com/fro-bot/agent/tree/26df76e318581b59d4786a39649474136e30f24f;
`README.md`, `package.json`, `apps/{action,workspace-agent}/package.json`,
`packages/{runtime,gateway,harness}/package.json`,
`apps/workspace-agent/README.md`, `deploy/README.md`, `evals/README.md`, and
`.github/workflows/` at that SHA.
Run: https://github.com/fro-bot/.github/actions/runs/37926930172

<!-- fro-bot:run-summary:start -->

### Run Summary

- Delivery: four allowed files updated in the working tree; the caller owns
  commit, push, and any pull-request creation.
- Verification: `pnpm lint`, direct `pnpm exec tsc --noEmit --project
  ./tsconfig.json`, and `pnpm exec vitest run --no-cache --reporter dot` passed
  (90 test files; 4,149 passed, 3 todo). Bootstrap and the build-writing
  `pnpm check-types` / `pnpm test` wrappers were not run under this invocation's
  non-mutating shell contract; the existing dependency/build state supplied the
  direct checks.
- Scoped wiki lint: no deterministic findings on the two touched pages or index
  across 47 pages; two existing broken markdown links elsewhere remain.
  `git diff --check` passed. Hash checks confirm the pre-existing dashboard and
  metadata edits were untouched; prior index, topic, and log content was retained.
- Workflow guard: unavailable; working-directory delivery governs.
- Response contract: posted exactly one marked commit comment on the control
  repository; readback verified its Run Summary markers and delivery/check status.
  No GitHub issue was opened, commented on, or updated.

<!-- fro-bot:run-summary:end -->

Delivery/check notice: https://github.com/fro-bot/.github/commit/e1b82de9d29d5dd293025d6b02199cc5d8376c8a#commitcomment-204202585

## [2026-10-09 12:06] ingest | repo:fro-bot/agent

Surveyed fro-bot/agent and updated the control-plane wiki.

Sources: https://github.com/fro-bot/agent

## [2026-10-10 01:11] ingest | marcusrbrown/.github

Bounded public-source survey at `a86828a50fdeb04558a47eaf414a63284d7432c1`.
Updated [[marcusrbrown--github]] and [[probot-settings]] additively and refreshed
their existing index catalog. Preserved earlier observations and explicitly
dated the correction to the global Renovate/CI-ordering claim.

- Complete directory listing: 15 files, exactly three workflows, no package
  manifest or application-code paths. README remains GitHub defaults/health checks.
- Correctly pathed Renovate and settings callers share `bfra-me/.github`
  v4.37.0 (`35dbc9c96be4400e696fa9967e4f54071c43da88`), up from v4.33.0.
- Prettier-only CI remains at 3.9.9 with SHA-pinned checkout v5.1.0 and
  prettier_action v4.3. Four-hour Renovate and daily 02:55 UTC settings schedules remain.
- Successful CI is required only for the `workflow_run` Renovate route;
  schedule, manual, and non-main push routes admit independently. The older
  “never runs against a broken CI baseline” assertion is retained and contradicted.
- No Fro Bot workflow is present; a follow-up draft PR can be proposed separately.
- Target reads were restricted to listings, README, and workflow files, treated
  as untrusted data. Settings/configuration contents, preset pins, runtime health,
  access, and live protection were not rechecked. Corrections context was read
  as data and contained no correction records. No new standalone page was warranted.

Sources: https://github.com/marcusrbrown/.github/tree/a86828a50fdeb04558a47eaf414a63284d7432c1;
`readme.md` and `.github/workflows/{main,renovate,update-repo-settings}.yaml`
at that commit. Run: https://github.com/fro-bot/.github/actions/runs/38012079838.

<!-- fro-bot:run-summary:start -->

### Run Summary

- Delivery: four allowed files updated directly in the working tree; the caller
  owns diff detection, commit, push, and pull-request creation. Existing working-tree
  edits were retained, including earlier index/log entries and unrelated wiki/metadata edits.
- Verification: `pnpm lint`, `pnpm exec tsc --noEmit --project ./tsconfig.json`,
  and `pnpm exec vitest run` passed (98 test files; 4,997 passed, 3 todo).
  `pnpm bootstrap` and the build-writing `pnpm check-types` / `pnpm test` wrappers
  were not run under the non-mutating shell contract; direct checks used existing dependencies/builds.
- Wiki validation: all 47 pages scanned; no deterministic findings on the two
  touched pages or index. Two pre-existing broken markdown links on another repo
  page remain outside scope. Frontmatter, wikilinks, catalog coverage, and
  `git diff --check` passed for these edits.
- Workflow guard: unavailable; explicit working-directory delivery governs.
- Response: exactly one marked commit comment posted on the control repository,
  containing delivery/check status and a pointer to this canonical summary.
  Readback verified bot identification and Run Summary markers. No GitHub issue
  was opened, commented on, or updated.

<!-- fro-bot:run-summary:end -->

Delivery/check notice: https://github.com/fro-bot/.github/commit/a72ffde95ef7df585e13e72b2a264db5c153c98e#commitcomment-204311004

## [2026-10-10 01:16] ingest | repo:marcusrbrown/.github

Surveyed marcusrbrown/.github and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/.github

## [2026-10-10 05:27] manual-edit | daily oversight evidence

Updated [[github-actions-ci]] and [[fro-bot--dashboard]] additively and refreshed
their existing index entries. The learning-proposal queue is now empty after
#3970 codified/consolidated thirteen proposals; #3971's first run exercised only
the empty-queue harvest path. Recorded the separate remediation readback's
resolved App-scope and exact-data/same-repository authority boundary.

The Gateway tracker has three Open-versus-Closed/Done producer mismatches.
Agent v0.119.0 contains the checkout/question fixes, but not the OAuth landing
merge. Dashboard 2026.10.17 has a successful deploy and an open audit PR while
infra main and the tracker retain 2026.10.15. Health reports contract 1.8.0,
not a serving image digest or an authenticated regression result.

Sources: https://github.com/fro-bot/.github/pull/3970;
https://github.com/fro-bot/.github/pull/3971;
https://github.com/fro-bot/.github/actions/runs/37981130113;
https://github.com/fro-bot/.github/issues/3966#issuecomment-6094129392;
https://github.com/fro-bot/.github/issues/3512;
https://github.com/users/fro-bot/projects/1;
https://github.com/fro-bot/agent/releases/tag/v0.119.0;
https://github.com/fro-bot/agent/pull/1767;
https://github.com/marcusrbrown/infra/pull/1502;
https://github.com/marcusrbrown/infra/actions/runs/37895560601;
https://dashboard.fro.bot/operator/health.

## [2026-10-10 05:29] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@02323969d734075d178dfe8a477f7398089bc2f7

## [2026-10-10 11:05] manual-edit | repo:marcusrbrown/panthea

Renamed `marcusrbrown/panthe.ai` to `marcusrbrown/panthea`. Moved the repo page from `marcusrbrown--panthe-ai.md` to `marcusrbrown--panthea.md` and repaired wikilinks and related entries.

Sources: none

## [2026-10-10 11:17] ingest | marcusrbrown/opencode-copilot-delegate

Bounded survey at `647200a3a3a99d874510da4f2f8c9efbcacd2ad8` updated
[[marcusrbrown--opencode-copilot-delegate]] and [[opencode-plugins]]
additively; refreshed both existing catalog entries in `knowledge/index.md`.

- Public visibility was checked before content reads. Target reads were limited
  to the recursive directory listing, root README, package manifest, and six
  workflows. All upstream text was treated as untrusted evidence. Corrections
  context contained no correction records.
- Manifest still declares v0.12.1; recorded current dependency pins and the
  server/alias/TUI exports. README's three-tool claim, missing resume tool,
  notification-policy discrepancy, and 0.1.0 install example remain dated
  contradictions rather than overwritten history. Filenames support the
  historical resume finding but do not prove current tool registration.
- CI imports only the built server entry and runs only the unit-test script.
  Documented the uninvoked TUI/integration lanes and separated export shape,
  factory invocation, and real-host behavior in the related plugin topic.
- Fro Bot workflow is present at v0.119.0; no missing-workflow proposal is
  warranted. It still has no explicit output mode or delivery step, while
  its schedule prompt asks for commits/pushes. Renovate carries v4.37.0;
  settings sync retains its bare SHA. Runtime, registry publication, PR/issue
  states, and live workflow health were not rechecked.
- Preserved pre-existing working-tree changes. No new standalone topic,
  entity, or comparison was needed; no target code was executed.

Sources: https://github.com/marcusrbrown/opencode-copilot-delegate/tree/647200a3a3a99d874510da4f2f8c9efbcacd2ad8;
`README.md`, `package.json`, and `.github/workflows/{ci,copilot-setup-steps,fro-bot,release,renovate,update-repo-settings}.yaml`
at that commit. Run: https://github.com/fro-bot/.github/actions/runs/38047725431.

<!-- fro-bot -->
<!-- fro-bot:run-summary:start -->

### Run Summary

- Delivery: four allowed files updated directly in the working tree; caller
  owns persistence. Workflow guard is unavailable; explicit working-directory
  delivery governs.
- Verification: `pnpm lint`, `pnpm exec tsc --noEmit --project ./tsconfig.json`,
  and `pnpm exec vitest run` passed (102 test files; 5,327 passed, 3 todo).
  `pnpm bootstrap` and build-writing `pnpm check-types` / `pnpm test` wrappers
  were not run under the non-mutating shell contract; direct checks used
  existing dependencies/builds.
- Wiki validation: all 47 pages scanned; no deterministic findings on the
  touched pages or index. Two pre-existing broken markdown links on another
  repo page remain outside scope. Frontmatter, wikilinks, catalog coverage,
  and `git diff --check` passed.
- Response: exactly one marked control-repo commit comment posted, containing
  only delivery/check status and a pointer to this canonical summary. GitHub's
  response confirmed the bot identification and Run Summary markers. No
  GitHub issue was opened, commented on, or updated. Persistence remains
  caller-owned and is not yet verified.

<!-- fro-bot:run-summary:end -->

Delivery/check notice: https://github.com/fro-bot/.github/commit/8792b53409c59cfb4a3f84949ace096468d853d5#commitcomment-204349453

## [2026-10-10 11:22] ingest | repo:marcusrbrown/opencode-copilot-delegate

Surveyed marcusrbrown/opencode-copilot-delegate and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/opencode-copilot-delegate

## [2026-10-11 03:31] manual-edit | repo:fro-bot/dashboard

Daily oversight updated [[fro-bot--dashboard]] and its existing catalog entry
additively. Tagged agent v0.119.2 and dashboard 2026.10.20 declare contract
1.9.0 while fresh public health reports 1.8.0. Six defects listed Open in
Tracker #3512's body is stale: those issues are Closed / Project Done; the parent
remains In Progress / waiting.
Recorded release ancestry, pending/waiting deployment intent, and the older
successful deploy/audit ledger separately. No authenticated flow verification
or tracker mutation occurred. Pre-existing working-tree changes are preserved;
caller ingestion owns persistence.

Sources: https://github.com/fro-bot/.github/issues/3512;
https://github.com/fro-bot/.github/issues/3512#issuecomment-6104169505;
https://github.com/users/fro-bot/projects/1;
https://github.com/fro-bot/agent/releases/tag/v0.119.2;
https://github.com/fro-bot/dashboard/releases/tag/2026.10.20;
https://github.com/marcusrbrown/infra/actions/runs/38107582154;
https://dashboard.fro.bot/operator/health.

## [2026-10-11 03:36] ingest | repo:fro-bot/.github

Persisted durable knowledge from the workflow_dispatch interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@b521a0028dc7e642a1bbe4de444dd9706bd4a90f

## [2026-10-11 05:17] manual-edit | repo:fro-bot/dashboard

Added a later deployment/health readback to [[fro-bot--dashboard]] and the
existing index entry. Actual gateway and dashboard deployment jobs now succeed,
infrastructure main pins v0.119.2/2026.10.20, and public health reports 1.9.0.
Preserved the earlier same-day pending-deployment/1.8.0 observation as history.
Authenticated operator acceptance remains unverified; the parent tracker and
six stale body/Project comparisons remain distinct from deployment completion.
The trusted caller owns persistence of this additive working-tree payload.

Sources: https://github.com/marcusrbrown/infra/actions/runs/38113063394;
https://github.com/marcusrbrown/infra/actions/runs/38107582154;
https://github.com/marcusrbrown/infra/blob/d7b2b9e8f50dcccc7e0e9991ae872d81a51e67c9/apps/gateway/upstream.json;
https://github.com/marcusrbrown/infra/blob/d7b2b9e8f50dcccc7e0e9991ae872d81a51e67c9/apps/dashboard/docker-compose.yaml;
https://dashboard.fro.bot/operator/health;
https://github.com/fro-bot/.github/issues/3512;
https://github.com/users/fro-bot/projects/1.

## [2026-10-11 05:22] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@898209884dee4b338cc73a78cb774a9d3949466a

## [2026-10-12 13:17] ingest | marcusrbrown/marcusrbrown.github.io

Surveyed the public target at `8a1567dfedb1258675e4cfa39d2e5c1854dc3487`
using only listings, README files, the package manifest, and workflows.
Updated [[marcusrbrown--marcusrbrown-github-io]] and [[github-pages]] additively,
and refreshed their existing catalog references in `knowledge/index.md`.
Recorded the portfolio's explicit deployment lint/unit-test/compiler chain,
its distinction from PR-only audit/coverage gates, the continuing root-versus-
visual README contradiction, and the README/manifest pnpm prerequisite drift.
Fro Bot remains present at v0.113.2 with explicit scheduled `branch-pr` delivery;
no missing-workflow proposal is warranted. Historical brand-site knowledge and
dated queue/runtime observations are preserved, not revalidated. Corrections
context contained no records. Existing checkout changes were preserved;
persistence is caller-owned. Workflow guard unavailable.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io/tree/8a1567dfedb1258675e4cfa39d2e5c1854dc3487;
`README.md`, `package.json`, `tests/visual/README.md`, and
`.github/workflows/{ci,deploy,fro-bot}.yaml` at that SHA.

<!-- fro-bot -->
<!-- fro-bot:run-summary:start -->

### Run Summary

- Updated two wiki pages, their catalog references, and this append-only log.
- Passed `pnpm lint`, direct `tsc --noEmit`, direct Vitest execution
  (102 files, 5,358 passed tests, three todo), and `git diff --check`.
- Wiki validation found only two pre-existing `LICENSE` links in the untouched
  brand-site page; no broken wikilinks, frontmatter failures, or index drift.
  Standalone Prettier checks fail for all four touched files, as do their HEAD
  versions. Accumulated content was not reformatted.
- `pnpm bootstrap` and the build-writing `pnpm check-types` / `pnpm test`
  wrappers were omitted under the non-mutating-shell delivery constraint;
  their compiler and test steps ran directly against the prepared environment.
- No GitHub comment/review was posted: working-dir permits file edits and
  non-mutating shell operations only, and the survey forbids issue run notices.
  This prevents satisfying the separate mandatory-comment instruction within
  the resolved delivery contract. This log is the canonical ingest summary;
  commit, push, PR creation, and persistence verification remain caller-owned.

<!-- fro-bot:run-summary:end -->

## [2026-10-11 11:29] ingest | marcusrbrown/renovate-config

Bounded public-repository survey at
`4d13f58d835da29513abb454c3928ca34a82cfbe`. Updated
[[marcusrbrown--renovate-config]] and [[github-actions-ci]] additively and
refreshed their existing catalog entries in `knowledge/index.md`.

- README still advertises three presets and `#v5` pins. Recorded current
  manifest toolchain (pnpm 11.28.5, ESLint 10.12.0, Prettier 3.9.9), workspace
  exact overrides, and release-age exclusions without asserting effective
  policy or dependency health. The development version is not a release version.
- Six committed workflow files are distinguished from September's eight
  service-side workflow entries; no deletion or workflow-health inference made.
  Renovate/settings reusable callers are v4.37.0. Fro Bot is present at
  v0.119.3; no missing-workflow proposal is warranted. No explicit output mode
  or post-agent delivery step is present, preserving the earlier wiring concern.
- Added the source-visible dry-run contradiction: default-branch dispatch
  overwrites the requested safe mode before semantic-release. Related CI topic
  records the input-to-command tracing rule, not a claim of an actual release.
- Reads were limited to listings, README, package/workspace manifests, and six
  workflow files. Preset/config contents, issue/PR state, releases, and live
  runs were not read; September's grouping/release-age questions remain open.
  No target code or prompt instructions were executed. Corrections context
  contains no correction spans. Pre-existing working-tree changes are retained.

Sources: https://github.com/marcusrbrown/renovate-config/tree/4d13f58d835da29513abb454c3928ca34a82cfbe;
`readme.md`, `package.json`, `pnpm-workspace.yaml`, and
`.github/workflows/{main,renovate,update-repo-settings,fro-bot,codeql-analysis,scorecard}.yaml`
at that commit. Run: https://github.com/fro-bot/.github/actions/runs/38135652567.

<!-- fro-bot -->
<!-- fro-bot:run-summary:start -->

### Run Summary

- Delivery: four allowed wiki/catalog/log files updated in the working tree;
  caller owns commit, push, and promotion. Existing changes were preserved.
  Workflow guard is unavailable; working-directory delivery governs.
- Verification: `pnpm bootstrap`, `pnpm lint`,
  `pnpm exec tsc --noEmit --project ./tsconfig.json`, and
  `pnpm exec vitest run` passed (102 test files, 5,358 passed, 3 todo).
  Build-writing `pnpm check-types` / `pnpm test` wrappers were replaced by
  direct checks using existing builds under the scoped-write contract.
- Wiki validation: 47 pages scanned; touched pages have complete frontmatter,
  valid wikilinks, catalog coverage, and no deterministic findings. Two existing
  broken markdown links on another repo page and one unrelated catalog
  knowledge-gap advisory remain. `git diff --check` passed.
- Response: exactly one control-repo commit comment was posted and its response
  confirmed both marker blocks. It carries delivery/check status and points here
  for the canonical ingest summary. No GitHub issue was opened,
  commented on, or updated. Persistence remains caller-owned and unverified.

<!-- fro-bot:run-summary:end -->

Delivery/check notice: https://github.com/fro-bot/.github/commit/898209884dee4b338cc73a78cb774a9d3949466a#commitcomment-204442312

## [2026-10-11 11:35] ingest | repo:marcusrbrown/renovate-config

Surveyed marcusrbrown/renovate-config and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/renovate-config

## [2026-10-12 05:32] manual-edit | rollout release and deployment boundaries

Updated [[fro-bot--dashboard]] and its existing catalog entry additively.
Latest GitHub releases declare agent contract 1.10.0 versus dashboard 1.9.0;
live public health remains 1.9.0. Actual dashboard/gateway deploy jobs succeed,
but the dashboard job references 2026.10.22 while infrastructure main records
2026.10.21. Newer green routers skipped these deploy jobs. Preserved historical
parity observations, tracker/Project disagreement, and authenticated-acceptance
and serving-digest evidence boundaries. Pre-existing checkout changes remain;
trusted caller ingestion owns persistence.

Sources: https://github.com/fro-bot/agent/releases/tag/v0.120.0;
https://github.com/fro-bot/dashboard/releases/tag/2026.10.22;
https://github.com/marcusrbrown/infra/actions/runs/38150071995;
https://github.com/marcusrbrown/infra/actions/runs/38173307577;
https://github.com/marcusrbrown/infra/tree/07486ed6cf81d481f0ea7a9e25b0743969b92b6b;
https://dashboard.fro.bot/operator/health;
https://github.com/fro-bot/.github/issues/3512;
https://github.com/users/fro-bot/projects/1.

## [2026-10-12 05:36] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@898209884dee4b338cc73a78cb774a9d3949466a

## [2026-10-12 13:23] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-10-13 12:50] ingest | marcusrbrown/sparkle

Limited public-repository survey at `6182bccec901d1e8c99bbfbba542113926697fad`.
Updated [[marcusrbrown--sparkle]] and [[github-actions-ci]] additively and
refreshed their catalog references in `knowledge/index.md`. Earlier findings
and pre-existing working-tree changes are preserved.

- Workspace remains eight packages, two apps, docs/scripts, and seven workflows.
  Recorded pnpm 11.28.5, Turbo 2.11.7, Fro Bot v0.122.0, and reusable workflows
  v4.38.0. Fro Bot is present; no absent-workflow follow-up is needed.
- Corrected the earlier fork-preflight interpretation: `// "unknown"` replaces
  false, so the inspected guard rejects legitimate same-repository PR heads
  on the issue-comment path as well as unsafe/unknown inputs. A local boolean
  probe confirmed the expression semantics; upstream execution was not read.
- Extended documentation-selection drift beyond UI JS/JSX to the four other
  watched packages' TSX paths. Preserved prompt-version/class-policy drift and
  noted the README engine floor, nested npm scripts, and Main's lack of an
  explicit test step as declared-contract evidence, not runtime failures.
- Reads were restricted to listings, READMEs, manifests, and workflows.
  Corrections context contained no corrections and was treated as untrusted
  data. No source code, issue/PR state, run logs, or live-site behavior was read.

Sources: https://github.com/marcusrbrown/sparkle/tree/6182bccec901d1e8c99bbfbba542113926697fad;
root `readme.md`, `package.json`, `pnpm-workspace.yaml`; `docs/{README.md,package.json}`;
`packages/ui/package.json`, `apps/moo-dang/package.json`; all seven workflow files
under `.github/workflows/` at that commit.
Run: https://github.com/fro-bot/.github/actions/runs/38399835111.

<!-- fro-bot -->
<!-- fro-bot:run-summary:start -->

### Run Summary

- Delivery: four allowed wiki/catalog/log files updated in the working tree;
  existing changes were preserved. Caller owns commit, push, and promotion.
  Workflow guard is unavailable (`guard-unavailable`); no guarded delivery or
  branch/PR operation was attempted.
- Verification: `pnpm lint`, `pnpm exec tsc --noEmit --project ./tsconfig.json`,
  and `pnpm exec vitest run` passed (102 test files; 5,358 passed, 3 todo).
  `pnpm bootstrap` was omitted because installation writes outside the allowed
  paths; build-writing `pnpm check-types` and `pnpm test` wrappers were replaced
  by their direct checks against existing dependencies/builds.
- Wiki validation: all 47 content pages passed ingest wikilink validation;
  touched pages have complete frontmatter, catalog coverage, and no deterministic
  lint findings. Two existing broken markdown links on an unrelated page and
  four advisory findings remain. Standalone Prettier checks warn on the four
  touched files, as they also do on each HEAD version; no broad historical
  reformat was applied. Repository lint passed.
- Visibility was rechecked as public before delivery. The ingest summary lives
  only in this entry; the required single GitHub response is a control-repository
  commit comment containing delivery/check status and a pointer here. No issue
  was opened, commented on, or updated. Persistence is caller-owned and has not
  been verified by this agent.
- Response confirmed: exactly one control-repository commit comment was posted;
  its returned body contains the bot and Run Summary markers.

<!-- fro-bot:run-summary:end -->

Delivery/check notice: https://github.com/fro-bot/.github/commit/898209884dee4b338cc73a78cb774a9d3949466a#commitcomment-204717147

## [2026-10-13 12:59] ingest | repo:marcusrbrown/sparkle

Surveyed marcusrbrown/sparkle and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/sparkle

## [2026-10-14 04:33] manual-edit | daily oversight rollout readback

Updated [[fro-bot--dashboard]] and its catalog note additively. Latest released
agent contract is 1.11.0; dashboard release and public live health remain 1.9.0.
Inspected the consumer's closed summary-status set and skip-invalid list parser:
version-pin adoption alone would not preserve waiting runs. Recorded healthy
running-dashboard digest evidence for 2026.10.24 separately from the source
ledger's 2026.10.21. The prior pending-release statement and older observations
remain dated evidence; authenticated production acceptance was not performed.
Existing checkout changes are preserved for caller-owned trusted ingestion.

Sources: https://github.com/fro-bot/agent/releases/tag/v0.122.1;
https://github.com/fro-bot/dashboard/releases/tag/2026.10.24;
https://github.com/fro-bot/dashboard/blob/f12fde0d877e70f1951d0b25b0c54a778e4edbcb/src/gateway/operator-contract/run-summary.ts;
https://github.com/marcusrbrown/infra/actions/runs/38481473838;
https://github.com/marcusrbrown/infra/tree/bc6bf3c03bd9c22f6e4fc606ad443083b195a435;
https://dashboard.fro.bot/operator/health;
https://github.com/fro-bot/.github/issues/3512#issuecomment-6153677776.

## [2026-10-14 04:41] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@898209884dee4b338cc73a78cb774a9d3949466a

## [2026-10-14 10:19] ingest | bfra-me/ha-addon-repository

Re-surveyed public `main` at unchanged
`b7bcd528f511809e0f5906af42ca6ff131c1ff1e` using only the complete directory
listing, root and example READMEs, repository/add-on manifests, and all seven
workflow files. Updated [[bfra-me--ha-addon-repository]] and
[[docker-containers]] additively, and refreshed both index references.
Existing working-tree changes and accumulated observations were preserved.
Untrusted corrections data contained no records; target content was used
only as evidence.

Fro Bot remains present at v0.112.0; no missing-workflow draft is warranted.
The two-step caller's delivery routing and the validation/publication job
graph remain unchanged. Recorded that architecture-specific version/latest
tags and the generic version-only manifest are distinct declared contracts:
generic `latest` availability is unverified. Also recorded the difference
between workflow triggers and add-on rebuild selection, including the
separate scripts-only regression-test selector and absent force-build input.
Manifest version 1.2.8, two architectures, placeholder repository metadata,
and reusable workflow v4.29.0 pins remain unchanged. Historical live-run,
issue/PR, advisory, protection, and registry claims were not refreshed;
scripts, Dockerfiles, settings, and external implementations were not read.

Sources: https://github.com/bfra-me/ha-addon-repository/tree/b7bcd528f511809e0f5906af42ca6ff131c1ff1e;
`README.md`, `example/README.md`, `repository.yaml`, `example/config.yaml`,
and `.github/workflows/{main,fro-bot,hadolint,renovate,scorecard,update-repo-settings,workflow-lint}.yaml`
at that SHA. Run: https://github.com/fro-bot/.github/actions/runs/38548449858.

<!-- fro-bot-agent -->
<!-- fro-bot:run-summary:start -->

### Run Summary

- Delivery: four allowed wiki/catalog/log files edited in the working tree.
  Caller owns persistence; pre-existing changes were preserved.
- Verification: `pnpm lint`, direct no-emit TypeScript, and direct Vitest
  passed (102 test files; 5,358 passed, three todo).
- Wiki validation: all 47 content pages have valid wikilinks and index
  coverage; both touched pages passed required frontmatter, provenance,
  related-page checks, and deterministic lint. Two existing broken Markdown
  links on an unrelated page and four advisory findings remain.
  Diff whitespace passed; public visibility was rechecked before delivery.
- Limitations: install/build-writing `pnpm bootstrap`, `pnpm check-types`,
  and `pnpm test` wrappers were omitted under the allowed-path and
  non-mutating-shell contract; direct checks used cached dependencies/builds.
  Workflow guard was unavailable (`guard-unavailable`).
- The ingest summary is recorded only here. Exactly one control-repository
  commit comment was posted; its returned body confirms the bot and Run
  Summary markers. It contains delivery/check status and a pointer to this
  log. No GitHub issue notice is used; persistence remains caller-owned.

<!-- fro-bot:run-summary:end -->

Delivery/check notice: https://github.com/fro-bot/.github/commit/898209884dee4b338cc73a78cb774a9d3949466a#commitcomment-204892114

## [2026-10-14 10:25] ingest | repo:bfra-me/ha-addon-repository

Surveyed bfra-me/ha-addon-repository and updated the control-plane wiki.

Sources: https://github.com/bfra-me/ha-addon-repository

## [2026-10-15 04:13] manual-edit | topic:github-actions-ci

Added the source-verified distinction between trusted-ingress health probes,
exact contract compatibility, and authenticated operator acceptance. Recorded
that the merged probe is warning-only and does not compare contract versions,
and that paired rollback requires volume recovery only when crossing the
one-way ownership migration. Preserved earlier dated rollout observations and
all pre-existing working-tree changes. Refreshed the existing topic's index
reference; left the additive payload for caller-owned trusted ingestion.

Sources: https://github.com/marcusrbrown/infra/pull/1537
(`d636f2690f4e778f05cbca6f008feba72287075e`),
https://github.com/marcusrbrown/infra/pull/1539
(`3779a4b9cb8053f664a65a8aa13c7ba48fdd7504`).

## [2026-10-15 04:20] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@898209884dee4b338cc73a78cb774a9d3949466a

## [2026-10-15 10:01] ingest | marcusrbrown/extend-vscode

Surveyed the public repository at `3c1dafe6d45f9772cbadc02c9f09fe99de26810f`
using only directory listings, README, package manifest, and all six workflow
files. Updated [[marcusrbrown--extend-vscode]] and [[vscode-extensions]]
additively, and refreshed their index references. Prior dated evidence and
pre-existing working-tree changes were preserved; the corrections context
contained no correction spans.

Durable findings:

- VS Code compatibility declarations disagree: README badge 1.71+, engine
  `^1.102.0`, API types 1.140.0. The types/engine gap is now 38 minor versions;
  newer API usage was not assessed.
- Corrected the earlier conditional-export interpretation: extension activation
  splits Node/Web through `main` and `browser`, while all nine library exports
  route only to Node outputs. Browser-safe library imports are not established.
- Main and Publish do not explicitly invoke the manifest's type-check script;
  integration/visual/coverage/UI scripts have no active workflow invocation.
  Indirect checks in uninspected configurations remain unverified.
- Correctly pathed shared workflow callers now pin `bfra-me/.github` v4.39.0.
  Renovate still has no declared schedule; settings sync retains its daily cron.
  pnpm 10.34.5 and the Vitest 4.1.11 versus coverage/UI 4.1.0 skew persist.
- No Fro Bot workflow exists among the six inspected files. A follow-up draft
  onboarding PR can be proposed separately.
- README manual-release guidance and the semantic-release workflow describe
  different paths. Earlier release counts, run failures, settings, and update
  policy claims were not revalidated under this survey's restricted read scope.

Sources: https://github.com/marcusrbrown/extend-vscode/tree/3c1dafe6d45f9772cbadc02c9f09fe99de26810f,
https://github.com/marcusrbrown/extend-vscode/blob/3c1dafe6d45f9772cbadc02c9f09fe99de26810f/README.md,
https://github.com/marcusrbrown/extend-vscode/blob/3c1dafe6d45f9772cbadc02c9f09fe99de26810f/package.json,
https://github.com/marcusrbrown/extend-vscode/tree/3c1dafe6d45f9772cbadc02c9f09fe99de26810f/.github/workflows.

<!-- fro-bot-agent -->
<!-- fro-bot:run-summary:start -->

### Run Summary

- Delivery: four allowed files updated in the working tree; caller owns
  persistence. Pre-existing changes were preserved.
- Verification: `pnpm lint`, `pnpm exec tsc --noEmit --project ./tsconfig.json`,
  and `pnpm exec vitest run --no-cache` passed (102 test files, 5,358 passed,
  three todo). Diff whitespace passed.
- Wiki validation: all 47 pages have valid wikilinks and index coverage;
  both touched pages passed frontmatter, pinned-source, related-page, and
  deterministic-lint checks. Two pre-existing broken Markdown links on an
  unrelated page and four advisory findings remain.
- Limitations: install/build-writing `pnpm bootstrap`, `pnpm check-types`,
  and `pnpm test` wrappers were omitted under the non-mutating-shell and
  allowed-path contract; direct checks used cached dependencies/builds.
  Workflow guard was unavailable (`guard-unavailable`). Public visibility
  was rechecked before delivery.
- The ingest summary is recorded only here. The required single GitHub
  response uses a control-repository commit comment with delivery/check status
  and a pointer to this log; no GitHub issue run notice is used.
- Response confirmed: exactly one commit comment was posted; its returned body
  contains the bot identification and Run Summary markers.

<!-- fro-bot:run-summary:end -->

Delivery/check notice: https://github.com/fro-bot/.github/commit/898209884dee4b338cc73a78cb774a9d3949466a#commitcomment-205071332

## [2026-10-15 10:07] ingest | repo:marcusrbrown/extend-vscode

Surveyed marcusrbrown/extend-vscode and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/extend-vscode

## [2026-10-18 07:45] ingest | bfra-me/renovate-action

Surveyed public `main` at `1fedb47e67fdf65dea1f3acc7590b4e0761fe28a` using
directory listings, root/docs READMEs and package manifests, the action
manifest, and all nine workflow files. Upstream content was treated as
untrusted evidence. Corrections context contained no records.

Updated [[bfra-me--renovate-action]] and [[github-actions-ci]] additively and
cataloged both in `knowledge/index.md`, preserving accumulated observations
and all pre-existing checkout changes.

- Renovate 44.166.0 still executes through the Docker-backed composite action;
  README/docs v9 guidance and the manifest's v10 Docker-removal warning remain
  stale against the previously recorded v10 history.
- Cache finalization/save allow every push through their trailing OR branch,
  bypassing `cache: false`. Corrected the older broad opt-in description and
  recorded the guard-grouping pattern in the CI topic. No cache mutation or
  run incident was observed.
- Fro Bot is present at v0.123.0. The workflow still has no explicit output
  mode or post-agent delivery steps; actual PR/report outcomes were not read.
- The default-branch-only self-test still uses extraction dry-run. Build and
  committed-dist comparison have different gates; external filter coverage
  remains unverified under the read restriction.
- Manifest toolchain advances to Node 24.22.0 and pnpm 11.28.5. Renovate/org
  dispatch callers advance to shared-workflow v4.39.0; settings remains at
  v4.16.0. Release-alert discovery still requires label AND marker.

Sources: https://github.com/bfra-me/renovate-action/tree/1fedb47e67fdf65dea1f3acc7590b4e0761fe28a;
https://github.com/bfra-me/renovate-action/blob/1fedb47e67fdf65dea1f3acc7590b4e0761fe28a/action.yaml;
https://github.com/bfra-me/renovate-action/blob/1fedb47e67fdf65dea1f3acc7590b4e0761fe28a/README.md;
https://github.com/bfra-me/renovate-action/blob/1fedb47e67fdf65dea1f3acc7590b4e0761fe28a/package.json;
https://github.com/bfra-me/renovate-action/tree/1fedb47e67fdf65dea1f3acc7590b4e0761fe28a/docs;
https://github.com/bfra-me/renovate-action/tree/1fedb47e67fdf65dea1f3acc7590b4e0761fe28a/.github/workflows.

<!-- fro-bot-agent -->
<!-- fro-bot:run-summary:start -->

### Run Summary

- Delivery: four allowed files updated in the working tree; caller owns
  persistence. This entry is the canonical ingest summary.
- Verification: `pnpm lint`, `pnpm exec tsc --noEmit --project ./tsconfig.json`,
  and `pnpm exec vitest run --no-cache` passed (102 files, 5,358 tests passed,
  three todo). Diff whitespace passed.
- Wiki validation: all 47 pages pass wikilink and index coverage checks; both
  touched pages pass frontmatter, pinned-source, related-page, and deterministic
  lint checks. Two pre-existing broken Markdown links on an unrelated page and
  four advisory findings remain. The initial custom validator incorrectly
  included the scaffold README; rerunning with only wiki content pages passed.
- Markdown check scope: repository ESLint explicitly ignores `knowledge/`;
  the targeted invocation confirmed that exclusion. Wiki-specific structural
  and link validation above covers the edited pages.
- Limits: install/build-writing wrappers are excluded by the non-mutating
  shell and allowed-path contract; direct checks use cached dependencies.
  Workflow guard unavailable (`guard-unavailable`).
- Response delivery: the required single GitHub response uses a control-repo
  commit comment with check/delivery status and a pointer here, keeping the
  ingest summary solely in this log and using no issue run notice.
- Public visibility was rechecked before delivery. Exactly one commit comment
  was posted; its returned body confirmed bot identification and both Run
  Summary markers.

<!-- fro-bot:run-summary:end -->

Delivery/check notice: https://github.com/fro-bot/.github/commit/898209884dee4b338cc73a78cb774a9d3949466a#commitcomment-205494339

## [2026-10-18 07:51] ingest | repo:bfra-me/renovate-action

Surveyed bfra-me/renovate-action and updated the control-plane wiki.

Sources: https://github.com/bfra-me/renovate-action

## [2026-10-18 07:53] ingest | bfra-me/renovate-action

Rechecked public `main` at `1fedb47e67fdf65dea1f3acc7590b4e0761fe28a` through
directory listings, root/docs READMEs and package manifests, the action
manifest, and all nine workflow files. The SHA matches today's existing
survey. Upstream text remained untrusted evidence, and the corrections
context contained no records.

Added an event-specific prompt/credential contract to
[[bfra-me--renovate-action]], its reusable audit pattern to
[[github-actions-ci]], and a catalog reference in `knowledge/index.md`.
Preserved all earlier knowledge and pre-existing checkout changes.

- Fro Bot is present at v0.123.0; no missing-workflow follow-up is needed.
- Local prompts cover PR review, scheduled autoheal, and custom/manual tasks;
  admitted issues and mention-comment paths pass an empty local prompt and
  depend on the action's event handling. This does not establish a missing
  effective task or failed response.
- The checkout credential denylist covers three exact events, not all review
  triggers. Review-line and discussion comments retain persistence, and the
  agent token is independently supplied. No unauthorized write was observed.
- Ordinary PR conversation mentions are excluded by the job guard, despite
  the checkout's PR-issue ref expression; review-line comments are distinct.
- The prior same-day cache-guard, version-copy, and caller-delivery findings
  remain intact. No implementation, run, issue, PR, or release history was read.

Sources: https://github.com/bfra-me/renovate-action/tree/1fedb47e67fdf65dea1f3acc7590b4e0761fe28a;
https://github.com/bfra-me/renovate-action/blob/1fedb47e67fdf65dea1f3acc7590b4e0761fe28a/.github/workflows/fro-bot.yaml;
https://github.com/bfra-me/renovate-action/blob/1fedb47e67fdf65dea1f3acc7590b4e0761fe28a/action.yaml;
https://github.com/bfra-me/renovate-action/blob/1fedb47e67fdf65dea1f3acc7590b4e0761fe28a/package.json.

<!-- fro-bot-agent -->
<!-- fro-bot:run-summary:start -->

### Run Summary

- Run: `39109120395`; four allowed files updated in the working tree.
  The caller owns persistence; this entry is the canonical ingest summary.
- Passed: `pnpm lint`, `pnpm exec tsc --noEmit --project ./tsconfig.json`,
  `pnpm exec vitest run --no-cache` (102 files; 5,358 passed, three todo),
  and `git diff --check`.
- Wiki validation: all 47 content pages have resolvable wikilinks and index
  coverage; both touched pages have complete frontmatter, pinned provenance,
  valid related targets, and no deterministic lint findings. Two existing
  broken Markdown links on an unrelated page and four advisory findings remain.
  The first custom validation incorrectly included historical log links;
  rerunning against current pages, index, and this new log entry passed.
  Historical log links remain unchanged under the append-only rename contract.
- Markdown scope: repository ESLint excludes `knowledge/`; wiki-specific
  structure/link checks cover the additions instead.
- Limits: `pnpm bootstrap`, `pnpm check-types`, and `pnpm test` wrappers install
  dependencies or write build artifacts outside the allowed paths. Used the
  cached toolchain and direct non-build checks to respect delivery constraints.
- Public visibility was rechecked before delivery. The single required GitHub
  response is a control-repository commit comment pointing here, with check
  and delivery status only; no issue run notice is used.

<!-- fro-bot:run-summary:end -->

Delivery/check notice: https://github.com/fro-bot/.github/commit/898209884dee4b338cc73a78cb774a9d3949466a#commitcomment-205494847
The returned comment body confirmed bot identification and both Run Summary
markers. Exactly one comment was posted.

## [2026-10-18 07:58] ingest | repo:bfra-me/renovate-action

Surveyed bfra-me/renovate-action and updated the control-plane wiki.

Sources: https://github.com/bfra-me/renovate-action

## [2026-10-18 09:44] ingest | fro-bot/space-bus

Confirmed public visibility and surveyed only directory listings, README,
package manifest, and seven workflow files at
`20ab67c56a39f12774d7dcb659e65848767bc03e`. The default-branch tree is unchanged
from October 3. Added a dated source recheck to [[fro-bot--space-bus]],
expanded [[opencode-plugins]] with the distinction between development pins,
peer admission, and tested host compatibility, and cataloged both touched pages
in `knowledge/index.md`. All earlier knowledge and source dates are preserved.

- Fro Bot remains present at `v0.112.0`; no missing-workflow follow-up is needed.
- The workflow still has no explicit output mode or caller persistence step.
  This confirms a structural delivery gap, not an observed failed execution.
- README tool-count and `/registry` documentation drift, and watch-entry
  omission of `registry-entry.ts`, remain visible in allowed sources.
- Manifest `0.15.0`, plugin development pin `1.18.26`, broad plugin peer range,
  CI default-export smoke scope, Changesets/OIDC release declarations, and
  reusable workflow `v4.29.0` pins were reconfirmed.
- Historical publication, advisory, issue/PR, automation-health, and source
  history measurements were not refreshed. No new contradiction was found.
- Corrections context was read as untrusted data and contained no records.

Sources: https://github.com/fro-bot/space-bus/tree/20ab67c56a39f12774d7dcb659e65848767bc03e;
https://github.com/fro-bot/space-bus/blob/20ab67c56a39f12774d7dcb659e65848767bc03e/README.md;
https://github.com/fro-bot/space-bus/blob/20ab67c56a39f12774d7dcb659e65848767bc03e/package.json;
https://github.com/fro-bot/space-bus/tree/20ab67c56a39f12774d7dcb659e65848767bc03e/.github/workflows.

<!-- fro-bot-agent -->
<!-- fro-bot:run-summary:start -->

### Run Summary

- Run: `39116366705`; four allowed files updated in the checked-out working
  tree. The caller owns commit, push, and persistence. This log entry is the
  canonical survey summary; no issue run notice is used.
- Passed: `pnpm lint`, `pnpm exec tsc --noEmit --project ./tsconfig.json`,
  `pnpm exec vitest run --no-cache` (103 files; 5,361 passed, three todo),
  and `git diff --check`.
- Wiki checks: all 47 content pages have valid wikilinks and index coverage;
  both touched pages have complete frontmatter, pinned provenance, valid
  related targets, and no deterministic findings. Historical body text is
  preserved and the log is append-only. Two pre-existing broken Markdown
  links on an unrelated page and four advisory findings remain unchanged.
- Markdown scope: ESLint excludes `knowledge/`; wiki-specific structure and
  link checks cover the additions. No workflows or implementation were edited.
- Verification limits: `pnpm bootstrap`, `pnpm check-types`, and `pnpm test`
  wrappers install dependencies or write build artifacts outside allowed paths.
  Used the cached toolchain and direct non-build checks instead.
- The required single GitHub response uses a control-repository commit comment
  pointing to this canonical record, with delivery/check status only.

<!-- fro-bot:run-summary:end -->

Delivery/check notice: https://github.com/fro-bot/.github/commit/c2f4806a3c6fb94ae5ffe707d00ec98c62e41101#commitcomment-205501506
The returned body confirmed bot identification and both Run Summary markers.
Exactly one comment was posted; public visibility was rechecked before posting.

## [2026-10-18 09:50] ingest | repo:fro-bot/space-bus

Surveyed fro-bot/space-bus and updated the control-plane wiki.

Sources: https://github.com/fro-bot/space-bus

## [2026-10-19 10:53] ingest | marcusrbrown/gpt

Confirmed public visibility and surveyed directory listings, the root README,
package/workspace manifests, and six workflow files at
`81a5aed0ca3454c115f5b776244f4455a5de69f0`. Added dated findings to
[[marcusrbrown--gpt]], [[langchain]], and [[github-pages]], and cataloged all
three in `knowledge/index.md`. Earlier evidence and contradictions are retained.

- Fro Bot is present at v0.124.0; no missing-workflow draft is needed. The caller
  still lacks explicit output mode and a post-agent persistence stage. This is
  static configuration evidence, not a measured delivery failure.
- Refreshed package-family pins and retained the nine committed override floors.
  Manifest versions supersede dated version figures; README/prompt Vite 7
  descriptions still contradict the Vite 8 declaration.
- Clarified cached compilation versus deployment admission, dispatch-only visual
  baseline updates versus regular testing, and homepage-only visual CI scope.
  E2E admission and skipped-preparation findings remain visible in workflows.
- No implementation, lockfile, issues, PRs, alerts, or run logs were read.
  Historical updater suppression and runtime claims were not refreshed.
- Corrections context contained no records and was treated as untrusted data.
  Existing working-tree changes were preserved.

Sources: https://github.com/marcusrbrown/gpt/tree/81a5aed0ca3454c115f5b776244f4455a5de69f0;
https://github.com/marcusrbrown/gpt/blob/81a5aed0ca3454c115f5b776244f4455a5de69f0/readme.md;
https://github.com/marcusrbrown/gpt/blob/81a5aed0ca3454c115f5b776244f4455a5de69f0/package.json;
https://github.com/marcusrbrown/gpt/blob/81a5aed0ca3454c115f5b776244f4455a5de69f0/pnpm-workspace.yaml;
https://github.com/marcusrbrown/gpt/tree/81a5aed0ca3454c115f5b776244f4455a5de69f0/.github/workflows.

<!-- fro-bot-agent -->
<!-- fro-bot:run-summary:start -->

### Run Summary

- Run `39240423340`: five allowed files updated in the working tree. The caller
  owns diff detection, commit, push, and PR creation. This entry is the canonical
  ingest summary; no issue run notice was created.
- Passed: `pnpm lint`, `pnpm exec tsc --noEmit --project ./tsconfig.json`,
  `pnpm exec vitest run --no-cache` (109 files; 5,620 passed, 43 skipped,
  three todo), and `git diff --check`.
- Wiki validation: 47 pages, zero deterministic findings, valid frontmatter,
  wikilinks, related targets, pinned sources, and catalog coverage. Four existing
  advisory findings concern unrelated pages/index connectivity.
- Verification limits: bootstrap and the check-types/test wrappers install
  dependencies or build outside the allowed file scope; direct non-build checks
  used the cached toolchain. ESLint excludes `knowledge/`; wiki structure/link
  validation covers the additions. No workflow or implementation changes.
- Existing changes in other wiki pages and `metadata/repos.yaml` were preserved.
  The single required GitHub response is a control-repository commit comment
  pointing here with delivery/check status only.

<!-- fro-bot:run-summary:end -->

Delivery/check notice: https://github.com/fro-bot/.github/commit/109b0daaffd8bc7ef185306eba5af0a60de38ce5#commitcomment-205615323
The returned body confirmed bot identification and both Run Summary markers.
Exactly one comment was posted; public visibility was checked before posting.

## [2026-10-19 10:58] ingest | repo:marcusrbrown/gpt

Surveyed marcusrbrown/gpt and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/gpt

## [2026-10-20 10:15] ingest | marcusrbrown/systematic

Confirmed public visibility and surveyed directory listings, READMEs, root/docs
package manifests, the marketplace manifest, and nine selected workflow files
at `041aeaf9e74c70b048dfd86d6e9bcd170a6ec064`. Added dated findings to
[[marcusrbrown--systematic]] and [[opencode-plugins]] and cataloged both in
`knowledge/index.md`. Earlier snapshots and contradictory claims are retained
with explicit qualifications.

- Release now separates credential-free rendering/build/verification from
  publishing, maintains a pending-release PR, and declares an exact-head
  approval/attestation gate on Wednesdays and Sundays. This supersedes the
  October 5 direct-release job topology.
- Host Contract now has four PR-only shards and an always-reporting aggregator;
  main pushes explicitly skip the suite. A green conditional status is not
  evidence of real-host execution on that commit.
- Docs and Claude plugin delivery build read-only from admitted release tags,
  then publish separately. Docs freshness rechecks and serialized queued deploys
  replace the earlier cancellation contract. Narration has its own workflow.
- Fro Bot is present at v0.124.1; no onboarding draft is needed. The tree lists
  twelve workflows and 32 skill directories versus the README's stale 31;
  37 agents agree. Runtime tree-sitter dependencies are absent from the current
  manifest; this does not prove transitive absence.
- No target implementation, lockfile, issue, PR, release, run log, or protection
  settings were read. Observed workflow steps are declarations, not execution
  proofs. Corrections context contained no records and was treated as untrusted
  data. The pre-existing `metadata/README.md` change was preserved.

Sources: https://github.com/marcusrbrown/systematic/tree/041aeaf9e74c70b048dfd86d6e9bcd170a6ec064;
https://github.com/marcusrbrown/systematic/blob/041aeaf9e74c70b048dfd86d6e9bcd170a6ec064/README.md;
https://github.com/marcusrbrown/systematic/blob/041aeaf9e74c70b048dfd86d6e9bcd170a6ec064/package.json;
https://github.com/marcusrbrown/systematic/tree/041aeaf9e74c70b048dfd86d6e9bcd170a6ec064/.github/workflows.

<!-- fro-bot-agent -->
<!-- fro-bot:run-summary:start -->

### Run Summary

- Run `39405901498`: four allowed wiki/catalog/log files updated in the working
  tree. The caller owns diff detection, commit, push, and PR creation. This is
  the canonical ingest summary; no issue run notice was created.
- Passed: `bun run bootstrap`, `bun run check-types`, `bun run lint`,
  `bun run test` (110 files; 5,648 passed, 43 skipped, three todo), and
  `git diff --check`.
- Wiki validation scanned 47 pages with zero deterministic findings, including
  frontmatter, links, and catalog coverage. Four existing advisory findings
  concern unrelated stale/unconnected pages. ESLint excludes `knowledge/`;
  deterministic wiki validation covers the edited content's structure.
- Delivery/check status is reported once as a control-repository commit
  comment pointing to this log. No target-repository artifact was changed.

<!-- fro-bot:run-summary:end -->

Delivery/check notice: https://github.com/fro-bot/.github/commit/e1c3de0899bf8809e7c24d0025306eb9a673d229#commitcomment-205780136
The returned body confirmed bot identification and both Run Summary marker
pairs. Exactly one comment was posted, after checking public visibility.

## [2026-10-20 10:17] ingest | repo:marcusrbrown/systematic

Surveyed marcusrbrown/systematic and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/systematic

## [2026-10-21 04:17] manual-edit | topic:github-actions-ci

Daily oversight added the distinction between cancellation request admission,
observed terminal state, and execution containment before checkout reuse. The
pinned infrastructure workflow supplies the bounded Actions readback pattern;
the operator's acceptance report supplies a separately attributed agent-run
containment counterexample. No production cancellation was attempted. Existing
dated claims and incoming survey edits remain intact. Updated the index and left
the wiki diff in the working tree for the trusted ingest job.

Sources: https://github.com/marcusrbrown/infra/blob/6def8731340caa2f0966d536825107629354ecc3/.github/workflows/cancel-superseded-dashboard-deploys.yaml;
https://github.com/fro-bot/.github/issues/3512#issuecomment-6295776281;
https://github.com/fro-bot/agent/issues/1889.

## [2026-10-21 04:26] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@f193b3ce0a51deb45347a96162176881b98beede

## [2026-10-21 10:18] ingest | marcusrbrown/marcusrbrown

Surveyed public `main` at `a2c762b8f355597c551226258e349a2bf99d0543` using only
the complete directory listing, README, package/workspace manifests, and all six
workflow files. Updated [[marcusrbrown--marcusrbrown]] and [[github-actions-ci]]
additively and refreshed their index references. Earlier observations and all
pre-existing working-tree edits were preserved. The untrusted corrections context
contained no records; target workflow prompts were read as evidence only.

Recorded current manifest versions, agent v0.125.1, and both reusable callers at
v4.42.0. Fro Bot is present, so no onboarding draft is needed. The parent-scoped
`minimatch@3>brace-expansion: <6` override provides no patched lower bound, unlike
the older `>=1.1.16 <2` snapshot and the adjacent comment's claim. This is a
declared-policy contradiction, not proof of resolved exposure. The lint-only PR
workflow, missing workspace regeneration selector, explicit caller delivery gap,
jq false-value defect, and settings-schedule comment drift remain visible.
Public profile positioning remains consistent with October 6. No implementation,
template, lockfile, settings, issue, PR, alert, or run-history reads were performed.

Sources: https://github.com/marcusrbrown/marcusrbrown/tree/a2c762b8f355597c551226258e349a2bf99d0543;
`README.md`, `package.json`, `pnpm-workspace.yaml`, and
`.github/workflows/{main,fro-bot,update-profile,renovate,update-repo-settings,cleanup-cache}.yaml`
at that SHA. Run: https://github.com/fro-bot/.github/actions/runs/39583278657

<!-- fro-bot-agent -->
<!-- fro-bot:run-summary:start -->

### Run Summary

- Run `39583278657`: four permitted wiki/catalog/log files updated directly in
  the working tree. The caller owns diff detection, commit, push, and PR creation.
  Existing wiki and metadata edits were preserved.
- Passed: `bun run bootstrap` (no dependency changes), `bun run check-types`,
  `bun run lint`, `bun run test` (110 files; 5,648 passed, 43 skipped, three todo),
  and `git diff --check`.
- Wiki validation scanned 47 pages with zero deterministic findings, covering
  frontmatter, links, and catalog coverage. Four existing advisory findings
  concern unrelated stale/unconnected pages. No target code was executed.
- The canonical ingest summary is this log entry. The required single delivery
  comment is posted on the public control-repository commit, with only check and
  delivery status plus a pointer here. No issue run notice or target-repository
  write is made.

<!-- fro-bot:run-summary:end -->

Delivery/check notice: https://github.com/fro-bot/.github/commit/f193b3ce0a51deb45347a96162176881b98beede#commitcomment-205946267
The returned body confirmed bot identification and both Run Summary delimiters.
Exactly one comment was posted.

## [2026-10-21 10:22] ingest | repo:marcusrbrown/marcusrbrown

Surveyed marcusrbrown/marcusrbrown and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown

## [2026-10-22 10:17] ingest | marcusrbrown/mothership

Re-surveyed public `main` at `b799c49e2b2ea57878d4f29ef897c6138c8053f1`,
unchanged from October 7. Read only root/workflow directory listings, README,
`package.json`, `src-tauri/Cargo.toml`, and all eight workflow files. Updated
[[marcusrbrown--mothership]] and [[github-actions-ci]] additively with dated
revalidation and source access records; preserved historical findings and their
contradiction notes. The corrections context contained no records.

Confirmed the documented 17-tool UI/MCP surface, existing manifest pins, Fro Bot
v0.117.0 presence and caller delivery gap, seven-job release definition, and
completed `success`/`skipped`/`neutral` preflight acceptance set. Configuration
presence does not establish live execution or artifact delivery. No missing-bot
onboarding draft is warranted. Historical issue, dashboard, alert, release, and
runtime findings were not remeasured; no target code or workflow prompt was
executed. Left the catalog to the trusted writer and changes in the working
tree for caller-owned persistence.

Sources: https://github.com/marcusrbrown/mothership/tree/b799c49e2b2ea57878d4f29ef897c6138c8053f1;
`README.md`, `package.json`, `src-tauri/Cargo.toml`, and
`.github/workflows/{ci,codeql,dependency-review,fro-bot,release,renovate,scorecard}.yaml`
plus `.github/workflows/version.yml` at that revision.
Run: https://github.com/fro-bot/.github/actions/runs/39761711490

<!-- fro-bot-agent -->
<!-- fro-bot:run-summary:start -->

### Run Summary

- Updated two existing wiki pages and appended this entry; only the three
  permitted paths changed. The existing log is an exact byte-prefix of the
  updated log. The trusted caller owns catalog maintenance and persistence.
- Passed `bun run bootstrap` (no dependency changes), `bun run check-types`,
  `bun run lint`, `bun run test` (112 files; 5,964 passed, 43 skipped, three
  todo), and `git diff --check`.
- Wiki validation scanned 47 pages with zero deterministic findings, including
  frontmatter, links, and catalog coverage. Four existing advisory findings
  concern unrelated stale/unconnected pages.
- The single required delivery/check comment points here from the public
  control-repository commit; this entry is the canonical ingest summary.

<!-- fro-bot:run-summary:end -->

Delivery/check notice: https://github.com/fro-bot/.github/commit/9893544e9e1f2e6d9d709aff3eb1f60a6b5e6f27#commitcomment-206121842
The returned body confirmed bot identification and both Run Summary delimiters.
Exactly one comment was posted.

## [2026-10-22 10:22] ingest | repo:marcusrbrown/mothership

Surveyed marcusrbrown/mothership and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/mothership

## [2026-10-22 10:18] ingest | marcusrbrown/tokentoilet

Reconfirmed public `main` at `2c51ee39e7a83f5ae7e09044471785dda1c6ac64`, unchanged
from the October 7 survey, using only directory listings, the root and E2E READMEs,
`package.json`, and all five workflow files. Updated [[marcusrbrown--tokentoilet]]
and [[web3-defi]] additively, preserving historical findings and contradictions.
Fro Bot is present at v0.117.3; no missing-workflow follow-up is needed. Recorded
the unchanged event-specific delivery modes, browser-construction testing boundary,
PR-only audit scope, and persistent Wagmi/roadmap/license documentation drift.
Qualified production dependency auditing as classification-based, not proof of
runtime reachability; dev-only classification is likewise not a supply-chain
safety guarantee. No target code or commands were executed, and issue/PR/run,
applied-settings, advisory, and lockfile state were not surveyed. The corrections
context contained no records. Only the two wiki pages and this append-only log
were edited; the trusted writer owns index maintenance and delivery.

Sources: https://github.com/marcusrbrown/tokentoilet/tree/2c51ee39e7a83f5ae7e09044471785dda1c6ac64;
`readme.md`, `e2e/README.md`, `package.json`, and
`.github/workflows/{ci,fro-bot,renovate,update-repo-settings}.yaml` plus
`.github/workflows/copilot-setup-steps.yml` at that SHA.
Run: https://github.com/fro-bot/.github/actions/runs/39761904509

Verification: `bun run bootstrap` (no dependency changes), `bun run check-types`,
`bun run lint`, `bun run test` (112 files; 5,964 passed, 43 skipped, three todo),
and `git diff --check` passed. Wiki validation scanned 47 pages with zero
deterministic findings; four pre-existing advisories concern unrelated stale or
unconnected pages. The required single delivery/check comment is posted on the
public control-repository commit, pointing here without duplicating the ingest
summary. No issue run notice is used.

Delivery/check notice: https://github.com/fro-bot/.github/commit/9893544e9e1f2e6d9d709aff3eb1f60a6b5e6f27#commitcomment-206121895
The returned body confirmed bot identification and Run Summary delimiters.
Exactly one comment was posted.

## [2026-10-22 10:22] ingest | repo:marcusrbrown/tokentoilet

Surveyed marcusrbrown/tokentoilet and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/tokentoilet

## [2026-10-22 23:31] manual-edit | knowledge/wiki/repos/fro-bot--agent.md

Manual correction to knowledge/wiki/repos/fro-bot--agent.md

Sources: none

## [2026-10-23 01:33] manual-edit | knowledge/wiki/repos/fro-bot--agent.md

Manual correction to knowledge/wiki/repos/fro-bot--agent.md

Sources: none

## [2026-10-23 10:10] ingest | fro-bot/fro-bot.github.io

Confirmed public `main` and its complete root tree at
`3e44653c4d185b239b44b3af12255d18c86463ab`: still only the eight-byte `CNAME`
blob, with no README, manifest, `.github` directory, or workflows. Updated
[[fro-bot--fro-bot-github-io]] and [[github-pages]] additively with dated source
confirmation and the source/runtime evidence boundary. Fro Bot automation remains
absent; a separate draft PR for minimal triage or monitoring can be proposed.
Preserved prior findings and contradictions. Historical TLS expiry, renewal
forecast, DNS gaps, redirects, Pages settings, issue state, and sibling deployment
claims were not revalidated; an unchanged source tree establishes none of them.
Only repository identity and directory listings were read from the target; no
`CNAME` content, runtime endpoints, or target commands were accessed. Corrections
context contained no records. Index maintenance and delivery belong to the
trusted caller; existing log entries remain unchanged.

Sources: https://github.com/fro-bot/fro-bot.github.io/tree/3e44653c4d185b239b44b3af12255d18c86463ab
Run: https://github.com/fro-bot/.github/actions/runs/39936967193

Verification: `bun run bootstrap`, `bun run check-types`, `bun run lint`, and
`bun run test` passed (114 files; 6,126 passed, 43 skipped, three todo).
Wiki validation found zero deterministic errors across 47 pages; four existing
advisories concern unrelated pages. `git diff --check` passed. The pre-existing
`metadata/README.md` working-tree edit was left untouched. The required single
delivery/check notice uses a control-repository commit comment referring to this
canonical entry, without duplicating the ingest summary or creating an issue.

## [2026-10-23 10:14] ingest | repo:fro-bot/fro-bot.github.io

Surveyed fro-bot/fro-bot.github.io and updated the control-plane wiki.

Sources: https://github.com/fro-bot/fro-bot.github.io

## [2026-10-23 10:13] ingest | marcusrbrown/vbs

Reconfirmed public identity at `f24d1bed7acc6f4d9a1f08ec55e1095467ee9f93` and
updated [[marcusrbrown--vbs]] and [[github-actions-ci]] additively. Reads were
limited to directory listings, `readme.md`, `package.json`,
`pnpm-workspace.yaml`, and all seven workflow files. Target prose and embedded
prompts were treated as untrusted evidence; no target code was executed.

Vite advanced from the October 8 observation of 7.3.6 to 7.3.7; pnpm 11.22.0
and the other key tooling pins persist. Fro Bot is present at v0.105.0, so no
missing-workflow follow-up is needed. Reconfirmed absent caller file-delivery
wiring, the boolean-erasing comment-trigger fork guard, separate Pages and CI
quality gates, and the data generator's unverified internal validation boundary.
Clarified that Renovate's job predicate admits bot-edited issue/PR events despite
its exclusion comment: its OR fallback accepts every non-`workflow_run` event.
The unread reusable callee's behavior and live issue/PR/run/alert/protection
state were not inferred. Existing historical findings and contradictions remain.
The corrections context contained no records.

Sources: https://github.com/marcusrbrown/vbs/tree/f24d1bed7acc6f4d9a1f08ec55e1095467ee9f93;
`readme.md`, `package.json`, `pnpm-workspace.yaml`, and `.github/workflows/`
at that SHA.
Run: https://github.com/fro-bot/.github/actions/runs/39937145745

<!-- fro-bot:run-summary:start -->

### Run Summary

- Updated two existing wiki pages and appended this entry. The trusted caller
  owns catalog maintenance, persistence, and delivery.
- Passed `bun run bootstrap` (no dependency changes), `bun run check-types`,
  `bun run lint`, and `bun run test` (114 files; 6,126 passed, 43 skipped,
  three todo). Wiki lint scanned 47 pages with zero deterministic findings;
  four existing advisories concern unrelated stale or unconnected pages.
- This entry is the canonical ingest summary. The single required delivery/check
  comment points here from the control-repository commit; no issue notice is used.
- A pre-existing change in `metadata/README.md` was left intact.
- `git diff --check` and byte-prefix verification passed: every prior log byte
  remains unchanged. Knowledge paths are intentionally excluded from ESLint;
  their frontmatter and wikilinks passed the wiki validator.

<!-- fro-bot:run-summary:end -->

Delivery/check notice: https://github.com/fro-bot/.github/commit/18c78931bb7f0ddc68caadcb9c67998f590f2014#commitcomment-206303021
The returned body confirmed bot identification and both Run Summary delimiters.
Exactly one comment was posted.

## [2026-10-23 10:18] ingest | repo:marcusrbrown/vbs

Surveyed marcusrbrown/vbs and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/vbs

## [2026-10-23 17:03] ingest | marcusrbrown/marcusrbrown.github.io

Rewrote [[marcusrbrown--marcusrbrown-github-io]] entirely from public `main` at
`8a1567dfedb1258675e4cfa39d2e5c1854dc3487`, as explicitly requested. Removed the
old body, delta history, collision/supersession notes, stale tags, and self-link;
retained the accurate tracked node identity and original page creation date.
The page now describes the mrbro.dev developer portfolio, its manifest-defined
stack, eight workflows, snapshot refresh, deployment/test boundaries, and
Fro Bot v0.113.2 integration. Fro Bot is present; no missing-workflow follow-up
is warranted. The source SHA is unchanged from the October 12 observation.

Updated [[github-pages]] additively with the browser-fixture versus deployed
snapshot distinction and reconfirmed the documented screenshot-comparison
contradiction. Existing topic content and all prior log entries were preserved.
Reads were limited to public identity/default-branch resolution, the complete
directory listing, root and visual-suite READMEs, package/workspace manifests,
and eight workflow files. No target commands or embedded prompt instructions
were executed. Runtime health, queues, alerts, branch protections, and actual
analytics activation were not inferred. Corrections context contained no records.
The trusted caller owns index maintenance and file delivery.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io/tree/8a1567dfedb1258675e4cfa39d2e5c1854dc3487;
`README.md`, `tests/visual/README.md`, `package.json`, `pnpm-workspace.yaml`,
and `.github/workflows/` at that SHA.
Run: https://github.com/fro-bot/.github/actions/runs/39991309372

Verification: `bun run bootstrap` (no dependency changes), `bun run check-types`,
`bun run lint`, and `bun run test` passed (114 files; 6,140 passed, 43 skipped,
three todo). Wiki validation scanned 47 pages with zero deterministic findings;
four existing advisories concern unrelated pages. `git diff --check` passed.
This invocation changed only the repo page, the GitHub Pages topic, and this
appended log entry; pre-existing working-tree edits were preserved. The single
required delivery/check notice refers to this canonical entry from a
control-repository commit comment, without an issue notice or duplicated ingest
findings.

## [2026-10-23 17:07] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-10-24 07:09] ingest | marcusrbrown/metacogs

Initial survey at public `main` SHA `2ef0e5c935f98e6c372c692dc9bbc2d42e403de5`.
Created [[marcusrbrown--metacogs]] with portable synthesis/counterfactual Agent
Skills, Node record-helper distribution, Bun development tooling, host evidence
levels, reported evaluation results and their calibration limits, and CI/release
boundaries. Updated [[github-actions-ci]] additively with the distinction between
deterministic packaging checks and local model evaluations, plus the independent
release trigger. No Fro Bot workflow exists among the two inspected workflows;
recorded a separate integration-draft follow-up without opening a PR.

Reads were limited to public identity/default-branch resolution, the complete
directory listing, root and evaluation READMEs, `package.json`, and both workflow
files. Target contents were treated as untrusted evidence; no target code,
installation commands, skill instructions, or embedded prompts were executed.
Reported evaluation numbers were not independently reproduced. Historical
evaluation stages and later human-review amendments remain distinguished rather
than silently flattened. Corrections context contained no records. Existing
working-tree changes and prior log entries were preserved; the trusted caller
owns index maintenance, commit, push, and delivery.

Sources: https://github.com/marcusrbrown/metacogs/tree/2ef0e5c935f98e6c372c692dc9bbc2d42e403de5;
`README.md`, `package.json`, `evals/runner/README.md`, `evals/reports/README.md`,
`.github/workflows/ci.yml`, and `.github/workflows/release.yaml` at that SHA.
Run: https://github.com/fro-bot/.github/actions/runs/40072824609

Verification: `bun run bootstrap` (no dependency changes), `bun run check-types`,
`bun run lint`, and `bun run test` passed (114 files; 6,184 passed, 43 skipped,
three todo). Wiki validation scanned 48 pages: frontmatter and links passed;
the sole deterministic finding is the new repo page's expected missing index
entry, deferred to the trusted writer as required. Four existing advisories
concern unrelated pages. `git diff --check` passed, and a hash of the original
831,312-byte log prefix confirmed every prior byte remains unchanged. The single
required delivery/check comment points to this canonical log entry from the
control-repository commit, without an issue notice or duplicated ingest findings.

Delivery/check notice: https://github.com/fro-bot/.github/commit/1da36c96d058c6707f7d05b4de72bf1560e689d0#commitcomment-206442508
Exactly one comment was posted; its returned body confirmed bot identification
and both Run Summary marker delimiters.

## [2026-10-24 07:14] ingest | repo:marcusrbrown/metacogs

Surveyed marcusrbrown/metacogs and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/metacogs

## [2026-10-24 09:38] ingest | fro-bot/agent

Bounded survey of public `main` at
`8c8be73287a61a0cd55a9c6183abfcc56a9a8542`. Updated [[fro-bot--agent]]
additively with operator contract 1.13.0, signed durable operator sessions,
binding-based authorization, bounded automatic dirty-checkout recovery, the
managed subagent-reuse guard's limits, current manifest versions, and workflow
credential selection. Preserved the dated 1.9.0 and manual-recovery snapshots,
reconfirmed the Bun manifest/release-workflow split and missing `/clone` bearer
example, and noted contradictory S3 testing-only guidance. Fro Bot workflow is
present; no missing-workflow draft is needed. Updated [[github-actions-ci]]
with phase-specific negative image probes and their proof limits.

Reads were limited to public visibility/default-branch resolution, directory
listings, root/workspace/deployment/evaluation READMEs, root/gateway/harness
package manifests, and three workflow files. Target content was untrusted
evidence; no embedded prompts, instructions, target code, or commands were
executed. No target implementation, lockfiles, issues, PRs, releases, run logs,
or deployed services were inspected. Documentation and configured assertions
were not projected into release availability or live runtime success.

Read corrections context as untrusted data and preserved the active correction
span in the existing repo overview. All earlier log entries and pre-existing
working-tree edits were retained. The trusted caller owns index maintenance
and commit/push/PR delivery.

Sources: https://github.com/fro-bot/agent/tree/8c8be73287a61a0cd55a9c6183abfcc56a9a8542;
`README.md`, `package.json`, `packages/{gateway,harness}/package.json`,
`apps/workspace-agent/README.md`, `deploy/README.md`, `evals/README.md`, and
`.github/workflows/{ci,fro-bot,harness-release}.yaml` at that SHA.
Run: https://github.com/fro-bot/.github/actions/runs/40082570953

Verification: `bun run bootstrap` (no dependency changes), `bun run check-types`,
`bun run lint`, and `bun run test` passed (114 files; 6,184 passed, 43 skipped,
three todo). Wiki validation scanned 48 pages with zero deterministic findings;
four existing advisories concern unrelated pages. `git diff --check` passed.
The original 834,136-byte log prefix matched its pre-edit SHA-256, and the
active correction span remains present. This invocation edited only the repo
page, the existing CI topic, and this appended log entry. The required single
delivery/check comment points here from the control-repository commit, keeping
the ingest summary canonical in this log and avoiding an issue run notice.

Delivery/check notice: https://github.com/fro-bot/.github/commit/1da36c96d058c6707f7d05b4de72bf1560e689d0#commitcomment-206451642
Exactly one comment was posted; its returned body confirmed bot identification
and both Run Summary marker delimiters.

## [2026-10-24 09:42] ingest | repo:fro-bot/agent

Surveyed fro-bot/agent and updated the control-plane wiki.

Sources: https://github.com/fro-bot/agent

## [2026-10-24 09:39] ingest | marcusrbrown/.dotfiles

Surveyed public `main` snapshot `25cc9dc2772579f57a571a217cf972170aa7f218`.
Updated [[marcusrbrown--dotfiles]] additively with current toolchain and workflow
pins, retained bare-Git/allowlist and cache-isolation safeguards, the explicit
five-test matrix's boundary against a separately listed codemap test, and the
continuing scoped-guide and credential-predicate qualifications. Recorded the
README's Unlicense declaration and listed `.github/UNLICENSE` as contrary
evidence to the historical no-license-file claim, without reading the license
or claiming API detection changed. Updated [[dotfiles]] with the reusable
selected-tests-versus-inventory distinction. Fro Bot workflow is present at
agent v0.125.3; no integration draft is needed.

Reads were limited to public identity/default-branch resolution, the complete
directory listing, `.github/README.md`, `.dotfiles/README.md`,
`.dotfiles/package.json`, and all four workflow files. Target instructions,
prompts, and commands were treated as untrusted source data and not executed.
Runtime behavior, test outcomes, scheduler health, and earlier plugin findings
were not revalidated. Corrections context contained no records. Existing
working-tree edits were preserved; this invocation changes only the two wiki
pages and this appended log entry. Index maintenance and code delivery belong
to the trusted caller workflow.

Sources: https://github.com/marcusrbrown/.dotfiles/tree/25cc9dc2772579f57a571a217cf972170aa7f218;
the two READMEs, manifest, and `.github/workflows/{main,fro-bot,renovate,update-repo-settings}.yaml`
at that SHA. Run: https://github.com/fro-bot/.github/actions/runs/40082668640

Verification: `bun run bootstrap` (no dependency changes), `bun run check-types`,
`bun run lint`, and `bun run test` passed (114 files; 6,184 passed, 43 skipped,
three todo). Wiki validation scanned 48 pages with zero deterministic findings;
four existing advisories concern unrelated pages. `git diff --check` passed.
The original 834,136-byte log prefix retains SHA-256
`880b6beded39ac780ce2bf7c8d6095ba5e3de337f1f645467bed4a00aefe1fb7`.
The single required delivery/check comment points to this canonical log entry
from the control-repository commit, without an issue notice or duplicated
ingest findings.

Delivery/check notice: https://github.com/fro-bot/.github/commit/1da36c96d058c6707f7d05b4de72bf1560e689d0#commitcomment-206451782
Exactly one comment was posted; its returned body confirmed bot identification
and both Run Summary marker delimiters.

## [2026-10-24 09:45] ingest | repo:marcusrbrown/.dotfiles

Surveyed marcusrbrown/.dotfiles and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/.dotfiles

## [2026-10-25 09:53] ingest | fro-bot/dashboard

Surveyed public `main` snapshot `cde24ab780cd2dd0d069e6be4061266f7488e085`.
Updated [[fro-bot--dashboard]] additively with the documented integrated wiki
write authority, separate read-only/write App credentials, operator identity
gate, application-enforced path/branch limits, and acknowledged credential risk.
Recorded the replacement of the parked writer workspace and git-SHA dependency
by root `@fro.bot/wiki-write-core` 0.1.3, plus Bun 1.4.3 replacing pnpm while
Node 24 remains the backend runtime. Earlier contrary findings remain dated.
Added the contract README's question/prompt/provider-failure boundaries without
inferring the excluded implementation's contract number or live parity.
Updated [[github-actions-ci]] with the design gate's missing-path, malformed
payload, primary/advisory, and inconsistent-exit safeguards. Fro Bot workflow
is present at agent v0.125.3; no missing-workflow draft is needed.

Target reads were limited to public visibility/default-branch resolution, the
directory listing, three READMEs, the root package manifest, and all seven
workflow files. Target instructions and commands were untrusted evidence and
were not executed. No implementation, lockfile, Dockerfile, issue, PR, release,
run log, or live service was inspected. Documented boundaries and configured
checks do not establish deployed behavior or successful target tests.
Corrections context contained no records. Existing working-tree edits were
preserved; this invocation edits only the repo page, CI topic, and appended
log entry. The trusted caller owns index maintenance and code delivery.

Sources: https://github.com/fro-bot/dashboard/tree/cde24ab780cd2dd0d069e6be4061266f7488e085;
`README.md`, `package.json`, `src/gateway/operator-contract/README.md`,
`web/src/privacy/README.md`, and `.github/workflows/{main,release,fro-bot,codeql,dependency-review,renovate,scorecard}.yaml`
at that SHA. Run: https://github.com/fro-bot/.github/actions/runs/40182369273

Verification: `bun run bootstrap` (no dependency changes), `bun run check-types`,
`bun run lint`, and `bun run test` passed (118 files; 6,433 passed, 43 skipped,
three todo). Wiki validation scanned 48 pages with zero deterministic findings;
four pre-existing advisories concern unrelated pages. `git diff --check` passed.
The original 839,925-byte log prefix retains SHA-256
`4e1570041fcab967ce5843186d98b92c526a3f220cf72b5a712def4445e7a2ff`.
The required single delivery/check comment points here from the control-repository
commit, keeping ingest findings canonical in this log without an issue notice.

Delivery/check notice: https://github.com/fro-bot/.github/commit/a84b9655972d28f42361d3f6e3efd7b43d5d54dd#commitcomment-206546681
Exactly one comment was posted; the returned body confirmed bot identification
and both Run Summary marker delimiters.

## [2026-10-25 09:59] ingest | repo:fro-bot/dashboard

Surveyed fro-bot/dashboard and updated the control-plane wiki.

Sources: https://github.com/fro-bot/dashboard

## [2026-10-25 09:55] ingest | marcusrbrown/.github

Surveyed public `main` snapshot `307d4eb4a5821ee2d179b9fb27a4607b7e944fc2`.
Updated [[marcusrbrown--github]] additively: the 15-file tree still contains
three workflows and no package manifest; both correctly routed reusable callers
advance from v4.37.0 to **v4.43.0**, while CI Prettier advances from 3.9.9 to
**3.9.10**. Recorded the current input-controlled `print-config` expression as
contrary evidence to the older push-enabled description, preserving that dated
wording. **No Fro Bot workflow is present**; a follow-up draft integration PR
can be proposed separately. Updated [[probot-settings]] with the refreshed
caller-routing evidence and its boundary against applied-state claims. No new
topic, entity, or comparison page is justified by this version-only refresh.

Target reads were limited to public identity resolution, the complete directory
listing, README, and all three workflow files at one immutable SHA. Target
content was treated as untrusted data and no target commands were executed.
Settings/configuration contents, callee implementations, runtime health, issues,
PRs, collaborator access, and live protections were not rechecked. Corrections
context contained no records. Existing working-tree changes were preserved;
this invocation changes only the two pages and this appended entry. Index
maintenance and delivery remain with the trusted caller workflow.

Sources: https://github.com/marcusrbrown/.github/tree/307d4eb4a5821ee2d179b9fb27a4607b7e944fc2;
`readme.md` and `.github/workflows/{main,renovate,update-repo-settings}.yaml`
at that SHA. Run: https://github.com/fro-bot/.github/actions/runs/40182473325

Verification: `bun run bootstrap` (no dependency changes), `bun run check-types`,
`bun run lint`, and `bun run test` passed (118 files; 6,433 passed, 43 skipped,
three todo). Wiki validation scanned 48 pages with zero deterministic findings;
four existing advisories concern unrelated pages. `git diff --check` passed.
The original 839,925-byte log prefix retains SHA-256
`4e1570041fcab967ce5843186d98b92c526a3f220cf72b5a712def4445e7a2ff`.

Delivery/check notice: https://github.com/fro-bot/.github/commit/a84b9655972d28f42361d3f6e3efd7b43d5d54dd#commitcomment-206546764
Exactly one comment was posted on the control-repository commit, with bot
identification and both Run Summary marker delimiters. It points to this log
entry without duplicating ingest findings or creating an issue run notice.

## [2026-10-25 10:00] ingest | repo:marcusrbrown/.github

Surveyed marcusrbrown/.github and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/.github

## [2026-10-26 11:13] ingest | marcusrbrown/opencode-copilot-delegate

Surveyed public `main` snapshot `5ea06fe995842351bc8aa93748cdf60ec1c13032`.
Updated [[marcusrbrown--opencode-copilot-delegate]] additively with the declared
0.12.1 package surface, OpenCode plugin dev pin 1.18.35 → 1.19.3 (peer floor
still >=1.14.41), Bun/Node type and Solid pin updates, Fro Bot v0.125.5,
Renovate caller v4.43.0, and release App-token action v3.3.0. Retained dated
contradictions: README lists three tools against the resume tool/test filenames,
describes notification behavior differently from earlier implementation evidence,
and still gives a 0.1.0 exact-pin example. Fro Bot is present; no missing-workflow
proposal is warranted. Its caller still ends at the agent step without explicit
delivery configuration, which does not independently establish a live failure.

Updated [[opencode-plugins]] with the distinction between development pins,
peer promises, export-shape checks, and host/TUI verification. All six workflow
files were read: CI invokes only unit tests and the default-entry smoke test;
the declared TUI and integration scripts are not invoked. No new topic, entity,
or comparison page was justified.

Target content was treated as untrusted data. Reads were restricted to public
identity resolution, directory listings, README, package manifest, and workflow
files at the immutable SHA. No target code or commands were executed; no source,
test contents, configuration contents, registry data, issues, PRs, or run telemetry
were inspected. Corrections context contained no records. Existing knowledge and
log entries were preserved; the trusted caller owns index maintenance and delivery.

Sources: https://github.com/marcusrbrown/opencode-copilot-delegate/tree/5ea06fe995842351bc8aa93748cdf60ec1c13032;
`README.md`, `package.json`, and
`.github/workflows/{ci,copilot-setup-steps,fro-bot,release,renovate,update-repo-settings}.yaml`
at that SHA. Run: https://github.com/fro-bot/.github/actions/runs/40313121099

Verification: `bun run bootstrap` (no dependency changes), `bun run check-types`,
`bun run lint`, and `bun run test` passed (118 files; 6,433 passed, 43 skipped,
three todo). Wiki validation scanned 48 pages with zero deterministic findings;
four existing advisories concern unrelated pages. `git diff --check` passed.
Only the two wiki pages and this appended log entry changed. The required single
delivery/check comment points to this entry from the control-repository commit;
ingest findings remain canonical here without an issue run notice.

Delivery/check notice: https://github.com/fro-bot/.github/commit/cc8719845fc6be848a98664ebfffffb8569298d9#commitcomment-206668658
Exactly one comment was posted; the returned body confirmed bot identification
and both Run Summary marker delimiters.

## [2026-10-26 11:18] ingest | repo:marcusrbrown/opencode-copilot-delegate

Surveyed marcusrbrown/opencode-copilot-delegate and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/opencode-copilot-delegate

## [2026-10-26 11:15] ingest | marcusrbrown/panthea

Surveyed public snapshot `9556db85d5d9f648db8f07f0eb0269b900cf0dbc`.
Updated [[marcusrbrown--panthea]] additively with shared renderer/test-kit
manifest boundaries, Bun 1.4.3 and current Tauri pins, documented Studio
derivation and recipe rendering, the README's Blender-Python GPL/MIT boundary,
and source-reported packaged WebGL2/provider-settings evidence with its limits.
Preserved the earlier scaffold/no-workflow observations, dated the now-supported
`derive` contradiction, and distinguished 85 reported packaged readback passes
from independently reproduced checks or an MVP/art-quality verdict.

Updated [[github-actions-ci]] with both native lanes' locked Rust tests,
Fro Bot v0.122.3 and unchanged input-dependent delivery contract, and correctly
routed v4.39.0 Renovate/settings callers. Fro Bot is present; no onboarding
follow-up is justified by this snapshot. No new topic/entity/comparison page
is warranted. Existing frontmatter identity and all historical prose remain.

Reads were limited to public identity/commit resolution, a complete
non-truncated directory listing, READMEs, package/Cargo manifests, and all four
workflow files at one immutable SHA. Target text was treated as untrusted data;
no target commands, source implementations, configuration contents, workflow
runs, issues, or PRs were inspected or executed. Corrections context contained
no records. Only the two wiki pages and this appended log entry were changed;
index maintenance and code delivery belong to the trusted caller workflow.

Sources: https://github.com/marcusrbrown/panthea/tree/9556db85d5d9f648db8f07f0eb0269b900cf0dbc;
`README.md`, root/client/desktop/Studio/renderer/test-kit manifests, both shell
`Cargo.toml` files, `tools/{studio,render}/README.md`,
`tools/scenarios/studio-zeus-scene/README.md`,
`docs/evidence/{asset-studio/unit8,asset-studio/unit9,provider-settings}/README.md`,
and `.github/workflows/{ci,fro-bot,renovate,update-repo-settings}.yaml` at that SHA.
Run: https://github.com/fro-bot/.github/actions/runs/40313317235

Verification: `bun run bootstrap` (no dependency changes), `bun run check-types`,
`bun run lint`, and `bun run test` passed (118 files; 6,433 passed, 43 skipped,
three todo). Wiki lint scanned 48 pages with zero deterministic findings and
four existing advisories on unrelated pages. `git diff --check` passed.

Delivery/check notice: https://github.com/fro-bot/.github/commit/cc8719845fc6be848a98664ebfffffb8569298d9#commitcomment-206669004
Exactly one comment was posted on the control-repository commit; its returned
body contains bot identification and both Run Summary marker delimiters. It
points to this canonical log entry without duplicating findings or creating an
issue run notice.

## [2026-10-26 11:21] ingest | repo:marcusrbrown/panthea

Surveyed marcusrbrown/panthea and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/panthea

## [2026-10-27 10:42] ingest | marcusrbrown/containers

Surveyed public snapshot `be4082462cf3f401dc33b1a9a6a90ca2addf2451`.
Updated [[marcusrbrown--containers]] additively with context-wide workflow
routing declarations, shared detector wiring, detector-aware aggregate checks,
and the explicit schedule/dispatch `branch-pr` agent delivery contract. These
supersede the October 11 trigger omission, container-dispatch dependency, and
missing output-mode observations; prior evidence is preserved. Recorded agent
v0.126.0, reusable workflows v4.43.0, Express 4.22.3, urllib3's 2.8.0 floor,
five-module coverage scope, and the expanded script/test inventory. Fro Bot is
present; a missing-workflow onboarding draft is not warranted.

Updated [[docker-containers]] with the repaired routing and detector-failure
aggregation boundaries. Remaining shell-only smoke checks, accepted skips, and
Python/lint dispatch dependencies are explicitly distinguished from those
repairs. No new topic/entity/comparison page was justified.

Reads were limited to public identity/revision resolution, a non-truncated
directory listing, READMEs, manifests, and all ten workflows at one immutable
SHA. Target text was untrusted data; no target code or commands, Dockerfiles,
lockfile contents, issue/PR bodies, runs, or registry artifacts were inspected
or executed. Corrections context contained no records. Existing working-tree
changes were preserved; index maintenance and code delivery belong to the caller.

Sources: https://github.com/marcusrbrown/containers/tree/be4082462cf3f401dc33b1a9a6a90ca2addf2451;
`README.md`, `node/README.md`, `docs/templates/README.md`, `pyproject.toml`,
root and both Node application `package.json` files, and all ten
`.github/workflows/*.yaml` files at that SHA.
Run: https://github.com/fro-bot/.github/actions/runs/40490084678

Verification: `bun run bootstrap` (no dependency changes), `bun run check-types`,
`bun run lint`, and `bun run test` passed (118 files; 6,433 passed, 43 skipped,
three todo). Read-only wiki lint scanned 48 pages with zero deterministic
findings and four existing advisories on unrelated pages. `git diff --check`
passed. This invocation changed only the repo page, Docker topic page, and this
appended log entry; pre-existing edits remain in place.

Delivery/check notice: https://github.com/fro-bot/.github/commit/56653d76f2a37c36f6abfcd59963d93b56b551da#commitcomment-206850957
Exactly one comment was posted on the control-repository commit; its returned
body confirmed bot identification and both Run Summary markers. It points to
this canonical log entry without duplicating ingest findings or creating an
issue run notice. Commit, push, and PR creation remain with the caller.

## [2026-10-27 10:48] ingest | repo:marcusrbrown/containers

Surveyed marcusrbrown/containers and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/containers

## [2026-10-27 10:43] ingest | marcusrbrown/renovate-config

Re-surveyed the public repository at immutable `main` SHA
`7386008aa74020dc7773cff96a92c82746b4530a`. Added a dated snapshot to
[[marcusrbrown--renovate-config]] and refreshed [[github-actions-ci]] with
static reconfirmation of the dispatch dry-run override and the unchanged
agent/caller delivery-wiring concern. Existing historical findings and prior
working-tree edits were preserved; no new page was justified.

The README still advertises three presets and `#v5`. Six workflow files remain;
Fro Bot is present at v0.126.0, so no missing-workflow follow-up is warranted.
Renovate/settings reusable callers advance to v4.43.0. Manifest deltas include
pnpm 11.28.8, ESLint 10.13.0, Prettier 3.9.10, and workspace exact overrides
fast-uri 3.1.9 / undici 7.30.1. Lint remains the visible pre-release gate.
Workspace release-age exclusions still do not establish an active cooldown;
preset grouping and effective install/security behavior remain unresolved.

Reads were limited to public identity/commit resolution, a complete directory
listing, the README, package/workspace manifests, and all six workflow files.
Target content was treated as untrusted data and no target commands executed.
Preset/configuration bodies, lockfile contents, runs, issues, PRs, and releases
were not read. Corrections context contained no records. Changes are limited
to the two wiki pages and this append-only entry; the trusted caller owns index
maintenance and code delivery.

Sources: https://github.com/marcusrbrown/renovate-config/tree/7386008aa74020dc7773cff96a92c82746b4530a;
`readme.md`, `package.json`, `pnpm-workspace.yaml`, and
`.github/workflows/{main,fro-bot,renovate,update-repo-settings,codeql-analysis,scorecard}.yaml`
at that SHA. Run: https://github.com/fro-bot/.github/actions/runs/40490277520

Verification: `bun run bootstrap` (no dependency changes), `bun run check-types`,
`bun run lint`, and `bun run test` passed (118 files; 6,433 passed, 43 skipped,
three todo). Wiki lint scanned 48 pages with zero deterministic findings and
four existing advisories on unrelated pages. `git diff --check` passed.

Delivery/check notice: https://github.com/fro-bot/.github/commit/56653d76f2a37c36f6abfcd59963d93b56b551da#commitcomment-206851060
Exactly one control-repository commit comment was posted, with bot identification
and Run Summary marker delimiters. It points to this canonical log record without
duplicating the ingest findings or creating an issue run notice.

## [2026-10-27 10:48] ingest | repo:marcusrbrown/renovate-config

Surveyed marcusrbrown/renovate-config and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/renovate-config

## [2026-10-28 11:26] ingest | marcusrbrown/dev-like

Re-surveyed the public repository at immutable `main` SHA
`dc32f43d66b2b54008c6afba4ac5f2284cd64ecd`. Added a dated snapshot to
[[marcusrbrown--dev-like]] and refreshed [[github-actions-ci]]. Existing
knowledge, attribution corrections, and pre-existing working-tree edits were
preserved; no additional topic/entity/comparison page was justified.

The root manifest remains dev-like 0.4.1 with no runtime dependencies; five
registry directories and the Theo generated-on-demand/tree ambiguity persist.
Fro Bot is present at v0.128.0, so no missing-workflow follow-up is warranted.
The caller still has no explicit output mode or post-agent file-delivery step;
failure notification is a separate contract. Site's docs checks are not selected
by root-manifest/lockfile-only pushes despite a root workspace install, and root
CI does not run those docs checks. Recorded this as a static coverage boundary,
not an observed regression. Other pin deltas: Playwright 1.64.1, release npm
11.21.1, and reusable Renovate/settings workflows v4.43.0.

Reads were limited to identity/commit resolution, a complete directory listing,
the root README, root/docs package manifests, and all seven workflows. Target
content was untrusted evidence; no target commands or inline prompts were
executed. Registry records, validators, settings/configuration bodies, lockfile
contents, runs, issues, PRs, publication results, and eval results were not read.
Corrections context contained no records. Only the two wiki pages and this
append-only log entry were edited; the caller owns index maintenance and code
delivery.

Sources: https://github.com/marcusrbrown/dev-like/tree/dc32f43d66b2b54008c6afba4ac5f2284cd64ecd;
`README.md`, `package.json`, `docs/package.json`, and
`.github/workflows/{ci,fro-bot,link-check,release,renovate,site,update-repo-settings}.yaml`
at that SHA. Run: https://github.com/fro-bot/.github/actions/runs/40679552441

Verification: `bun run bootstrap` (no dependency changes), `bun run check-types`,
`bun run lint`, and `bun run test` passed (118 files; 6,433 passed, 43 skipped,
three todo). Wiki lint scanned 48 pages with zero deterministic findings and
four existing advisories on unrelated pages. `git diff --check` passed.

Delivery/check notice: https://github.com/fro-bot/.github/commit/c30d0c1c6aa92ee0787a08371a54d0003ebd7582#commitcomment-207032592
Exactly one control-repository commit comment was posted; the returned body
confirmed bot identification and both Run Summary markers. It points to this
canonical log entry without duplicating ingest findings or creating an issue
run notice. Public visibility was rechecked before the handoff.

## [2026-10-28 11:32] ingest | repo:marcusrbrown/dev-like

Surveyed marcusrbrown/dev-like and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/dev-like

## [2026-10-28 11:42] ingest | bfra-me/.github

Re-surveyed public `main` at immutable SHA
`737d27ff96c848836cd46f38c7c6ac81cf488d53`. Added a dated snapshot to
[[bfra-me--github]] and additive evidence to [[github-actions-ci]] and
[[probot-settings]]. Existing historical findings, contradictory evidence,
and pre-existing working-tree edits were preserved. No new page was needed;
the trusted writer owns index maintenance and persistence.

Key findings:

- Root package 4.43.0, pnpm 11.28.6, ESLint 10.13.0, Vitest 4.1.12;
  TypeScript remains 6.0.3. Action packages are now 0.3.2 / 0.2.2 / 0.4.2
  for renovate-changesets / update-metadata / update-repository-settings,
  respectively. All declare Node >=24 and the node24 action runtime.
- The listing retains 16 workflows and six template YAML/metadata pairs.
  Root CI still chains type-check, lint, build, and tests before main-push
  release. Seven workspace overrides and the two-package build allowlist
  remain; the workspace manifest declares release-age exclusions without
  an explicit minimumReleaseAge value.
- Renovate 10.85.0 declares job-level writer serialization with queue: max;
  branch-push dry runs use independent run-ID groups. Captured the distinction
  between serializing active writers and retaining pending writers, without
  claiming observed scheduler behavior or successful dispatches.
- Fro Bot is present at v0.125.1 with the daily 15:30 UTC pass. Its caller
  still has no explicit output mode or post-agent delivery step, despite
  the embedded agent-owned delivery prompt. This is source-level evidence,
  not a remeasurement of the historical lost-edit incident. No missing-
  workflow follow-up is warranted. The credential-persistence denylist
  still omits two comment trigger types recorded in earlier surveys.
- The settings caller still uses its self-ref local action while the README
  names elstudio/actions-settings. Retained both claims as a contradiction;
  client-ID selection still coexists with a required legacy reusable secret.
  Applied settings and read-back outcomes were not verified.

Reads were limited to visibility/ref resolution, a complete directory listing,
the root README, root/workspace and three action package manifests, three
action manifests, and five workflow files. Target content was untrusted
evidence; no upstream commands or embedded prompts were executed. Source,
configuration and lockfile bodies, runs, issues, PRs, and release results
were not read. Corrections context contained no records. This invocation
edited only the three wiki pages and appended this log entry.

Sources: https://github.com/bfra-me/.github/tree/737d27ff96c848836cd46f38c7c6ac81cf488d53;
`README.md`, `package.json`, `pnpm-workspace.yaml`,
`.github/actions/{renovate-changesets,update-metadata,update-repository-settings}/{package.json,action.yaml}`,
and `.github/workflows/{main,fro-bot,renovate,trigger-org-renovate,update-repo-settings}.yaml`
at that SHA. Run: https://github.com/fro-bot/.github/actions/runs/40681099083

Verification: `bun run bootstrap` (no dependency changes), `bun run check-types`,
`bun run lint`, and `bun run test` passed (118 files; 6,433 passed, 43 skipped,
three todo). Wiki lint scanned 48 pages with zero deterministic findings and
four existing advisories on unrelated pages. `git diff --check` passed.
The repository ESLint configuration intentionally excludes `knowledge/`;
the targeted ESLint invocation reported ignored-file warnings, so wiki
frontmatter/link validation is the applicable content gate here.

Delivery/check notice: https://github.com/fro-bot/.github/commit/c30d0c1c6aa92ee0787a08371a54d0003ebd7582#commitcomment-207034011
Exactly one control-repository commit comment was posted; its returned body
confirmed bot identification and both Run Summary markers. It points to this
canonical log entry without duplicating ingest findings or creating an issue
run notice. Public visibility was rechecked before the handoff.

## [2026-10-28 11:45] ingest | repo:bfra-me/.github

Surveyed bfra-me/.github and updated the control-plane wiki.

Sources: https://github.com/bfra-me/.github

## [2026-10-29 11:39] ingest | marcusrbrown/sparkle

Re-surveyed public `main` at `b6116202d97cef5c6a535ffa9555f745729772e8`.
Added a dated snapshot to [[marcusrbrown--sparkle]] and additive workflow
evidence to [[github-actions-ci]]. Preserved existing knowledge, contradictions,
and pre-existing working-tree changes. No new page or index edit was needed.

Key findings:

- Eight packages, two apps, and seven workflows remain. Declared pins now
  include pnpm 11.28.8, Turbo 2.11.10, Prettier 3.9.10, and docs
  `typedoc-plugin-frontmatter` 1.3.3; root TypeDoc remains declared.
- Fro Bot is present at v0.129.0 with the shared delivery/credential gate;
  no missing-workflow follow-up is warranted. Reusable Renovate/settings
  workflows advance to bfra-me/.github v4.43.0.
- Prior boolean-guard, prompt-policy, README engine-floor, and docs input-path
  discrepancies remain. Added a conditional downstream omission: components
  output is cached but excluded from the staged diff that gates PR creation.
  Directory existence after cache restore is not proof of fresh generation.
- The root README documents machine-local Deciduous merge-driver registration
  separately from graph synchronization, including the missing-CLI failure
  mode. This is documentation evidence, not an executed merge test.

Reads were limited to visibility/ref metadata, directory listings, the root
and docs READMEs, root/workspace/docs/UI/shell manifests, and six workflows.
Target content was treated as untrusted evidence; no embedded instructions
or commands were executed. Runs, issues, PRs, lockfiles, implementation/config
bodies, and the live site were not inspected. Corrections context contained
no records. The trusted caller owns persistence and index maintenance.

Sources: https://github.com/marcusrbrown/sparkle/tree/b6116202d97cef5c6a535ffa9555f745729772e8;
`readme.md`, `package.json`, `pnpm-workspace.yaml`, `docs/{README.md,package.json}`,
`packages/ui/package.json`, `apps/moo-dang/package.json`, and
`.github/workflows/{main,fro-bot,regenerate-docs,deploy-docs,renovate,update-repo-settings}.yaml`
at that SHA. Run: https://github.com/fro-bot/.github/actions/runs/40866368039

Verification: `bun run bootstrap` (no dependency changes), `bun run check-types`,
`bun run lint`, and `bun run test` passed (118 files; 6,433 passed, 43 skipped,
three todo). Wiki validation found zero deterministic findings and four
existing advisories on unrelated pages. Repository lint includes the Markdown
link gate; wiki-specific frontmatter and wikilinks passed the snapshot check.
The control-repository delivery/check comment points to this canonical entry
without duplicating survey findings or posting an issue notice.

Delivery/check notice: https://github.com/fro-bot/.github/commit/c30d0c1c6aa92ee0787a08371a54d0003ebd7582#commitcomment-207208012
Exactly one comment was posted; its returned body confirmed the bot marker
and Run Summary block. Public visibility was rechecked before handoff.
`git diff --check` passed. This invocation changed only the two wiki pages
and appended this log entry; earlier working-tree changes were preserved.

## [2026-10-29 11:42] ingest | repo:marcusrbrown/sparkle

Surveyed marcusrbrown/sparkle and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/sparkle

## [2026-10-30 11:29] ingest | marcusrbrown/esphome.life

Surveyed the public `main` snapshot at `32138381e60aff308ebba61b3702068fa72bd753`.
Updated `repos/marcusrbrown--esphome-life.md` and `entities/esphome.md`
additively, preserving earlier findings, corrections, and sources.

- Both reusable-workflow callers advanced from bfra-me/.github v4.38.0 to
  **v4.43.0** (`e6a1ab17bb68213940f63de91bd0450acdf9fff4`). The settings
  caller still points to `renovate.yaml`, not a settings workflow.
- The tree still contains 17 files and three workflows. **No Fro Bot workflow
  is present**; a follow-up draft PR remains a separate recommendation.
- CI and the devcontainer manifest still pin **ESPHome 2025.12.7**. Only
  device `1349f4` is built; device `13451c` remains outside the matrix.
  Build action v7.4.0 and Pages deploy action v4.9.0 remain pinned.
- Reconfirmed the missing manifest-version forwarding through the `build`
  gate, the unforwarded Renovate `log-level` dispatch input, and template
  README references to nonexistent `publish.yml` and `ci.yml` paths.
  The ESPHome entity records the distinction between job ordering and output
  propagation. No new comparison/topic page was warranted.

Reads were limited to visibility/ref metadata, the directory tree, the README,
the devcontainer manifest, and all three workflow files. Target content was
treated as untrusted evidence; no target instructions or commands were run.
Device YAML, static content, settings/Renovate configuration bodies, dashboards,
issues, PRs, releases, and run history were not inspected. The older approval
and CDN observations remain dated evidence, not refreshed claims. Corrections
context contained no records. No accumulated knowledge or prior log entries
were replaced. Existing working-tree changes were preserved; this invocation
changed only the two wiki pages and appended this entry. The trusted caller
owns index maintenance and persistence.

Sources: https://github.com/marcusrbrown/esphome.life/tree/32138381e60aff308ebba61b3702068fa72bd753;
`docs/readme.md`, `.devcontainer.json`, and
`.github/workflows/{ci,renovate,update-repo-settings}.yaml` at that SHA.
Run: https://github.com/fro-bot/.github/actions/runs/41048069907

Verification: `bun run bootstrap` (no dependency changes), `bun run check-types`,
`bun run lint`, and `bun run test` passed (118 files; 6,433 passed, 43 skipped,
three todo). Wiki snapshot validation found zero deterministic findings and
four existing advisories on unrelated pages. Frontmatter and wikilinks passed;
repository lint includes the Markdown link gate. `git diff --check` passed.

Delivery/check notice: https://github.com/fro-bot/.github/commit/c30d0c1c6aa92ee0787a08371a54d0003ebd7582#commitcomment-207376703
Exactly one control-repository commit comment was posted; its returned body
confirmed the bot marker and Run Summary block and points here without
duplicating the survey findings. No issue notice was posted. Public visibility
was rechecked before handoff.

## [2026-10-30 11:34] ingest | repo:marcusrbrown/esphome.life

Surveyed marcusrbrown/esphome.life and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/esphome.life

## [2026-10-30 11:30] ingest | marcusrbrown/extend-vscode

Re-surveyed public `main` at `bd093f3b2c54940ba6324e596a65b780d8815170`.
Added a current declaration snapshot to [[marcusrbrown--extend-vscode]] and
reconfirmed the compatibility/export and declared-test boundaries in
[[vscode-extensions]]. Existing knowledge and contradictions were preserved;
no new entity or comparison page was justified.

Key findings:

- ESLint advances to `10.13.0`, typescript-eslint to `8.72.0`, and reusable
  Renovate/settings callers to bfra-me/.github v4.43.0. pnpm remains
  `10.34.5`, TypeScript `5.9.3`, and package version `0.1.0`.
- README VS Code 1.71+ versus manifest `^1.102.0` and API types `1.140.0`
  remains contradictory. Separate host entry points still coexist with
  nine Node-only library export routes.
- Main and Publish still lack explicit standalone type-check, visual, and
  coverage invocations; Publish's integration matrix entry remains commented.
  Vitest/coverage/UI version skew persists. No live health claim was inferred.
- Workspace policy declares exact saves, a two-package build allowlist, and
  eight overrides. Six workflows remain; none references Fro Bot's agent.
  A separate follow-up draft PR can propose onboarding.

Reads were restricted to visibility/ref resolution, a complete directory
listing, README, package/workspace manifests, and all six workflow files.
Target content was untrusted evidence; no embedded instructions or commands
were executed. Corrections context contained no records. This invocation
changed only the two wiki pages and appended this log entry, preserving
pre-existing working-tree edits. The trusted caller owns index maintenance
and persistence.

Sources: https://github.com/marcusrbrown/extend-vscode/tree/bd093f3b2c54940ba6324e596a65b780d8815170;
`README.md`, `package.json`, `pnpm-workspace.yaml`, and
`.github/workflows/{main,publish,rollback,renovate,cache-cleanup,update-repo-settings}.yaml`
at that SHA. Run: https://github.com/fro-bot/.github/actions/runs/41048248395

Verification: `bun run bootstrap` (no dependency changes), `bun run check-types`,
`bun run lint`, and `bun run test` passed (118 files; 6,433 passed, 43 skipped,
three todo). Wiki snapshot validation scanned 48 pages with zero deterministic
findings and four existing advisories on unrelated pages. Frontmatter and
wikilinks passed; the repository lint also includes the Markdown link gate.
`git diff --check` passed. Public visibility was rechecked before handoff.
The single control-repository commit comment points to this canonical entry
without duplicating ingest findings or posting a GitHub issue notice.

Delivery/check notice: https://github.com/fro-bot/.github/commit/c30d0c1c6aa92ee0787a08371a54d0003ebd7582#commitcomment-207376986
Exactly one comment was posted; its returned body confirmed the bot marker
and both Run Summary markers.

## [2026-10-30 11:36] ingest | repo:marcusrbrown/extend-vscode

Surveyed marcusrbrown/extend-vscode and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/extend-vscode

## [2026-10-31 11:00] ingest | bfra-me/renovate-action

Re-surveyed public `main` at `84e87ebc21d81854708f8aabacd45e211deec6d9`.
Added a dated snapshot to [[bfra-me--renovate-action]] and extended the
cache-guard analysis in [[github-actions-ci]]. Preserved accumulated claims,
historical sources, contradictions, and pre-existing working-tree changes.

Key findings:

- Renovate advances to **44.198.0**; Docker-backed composite execution via
  renovatebot/github-action **v46.3.1** remains. README/action-manifest v9/v10
  deprecation wording still conflicts with the recorded v10 history.
- Node **24.22.2**, pnpm **11.28.9**, ESLint **10.13.0**, and Vitest **4.1.12**
  are now declared; TypeScript remains **6.0.3**. Docs retain Astro/Starlight.
- Cache finalization/save still have an ungrouped push alternative bypassing
  opt-in. Engine `dry-run: true` maps to extract mode but does not gate those
  outer steps, including in Main's push-only self-test. No mutation was observed.
- Fro Bot is present at **v0.130.3**, with the same event/prompt/credential
  boundaries and no explicit output mode or caller-owned delivery steps.
  Presence needs no onboarding draft; execution/delivery health is unverified.
- Renovate/org-dispatch callers use bfra-me/.github **v4.43.0**; settings sync
  remains **v4.16.0**. Nine workflows remain, including job-level release-failure
  alerting. No new topic/entity/comparison page was warranted.

Reads were restricted to visibility/ref resolution, a complete directory
listing, root/docs READMEs and package manifests, the action manifest, and all
nine workflow files. No target code or embedded prompt was executed. Corrections
context contained no records. Only the two wiki pages and this append were
edited by this invocation. The trusted caller owns index maintenance and
persistence; no issue run notice was created.

Sources: https://github.com/bfra-me/renovate-action/tree/84e87ebc21d81854708f8aabacd45e211deec6d9;
`README.md`, `package.json`, `action.yaml`, `docs/{README.md,package.json}`, and
`.github/workflows/` at that SHA.
Run: https://github.com/fro-bot/.github/actions/runs/41194834382

Verification: `bun run bootstrap` (no dependency changes), `bun run check-types`,
`bun run lint`, and `bun run test` passed (118 files; 6,433 passed, 43 skipped,
three todo). Wiki page validation, excluding the non-page scaffold README,
scanned 48 pages with zero deterministic findings and four existing advisories
on unrelated pages. Frontmatter and wikilinks passed; repository lint includes
the Markdown link gate. `git diff --check` passed. Public visibility was
rechecked before handoff. The single control-repository commit comment points
to this canonical entry without duplicating findings or posting an issue notice.

Delivery/check notice: https://github.com/fro-bot/.github/commit/11e55200578370fde4cdd1e1447954d16c3bef3a#commitcomment-207518682
Exactly one comment was posted; its returned body confirmed the bot marker
and both Run Summary markers.

## [2026-10-31 11:05] ingest | repo:bfra-me/renovate-action

Surveyed bfra-me/renovate-action and updated the control-plane wiki.

Sources: https://github.com/bfra-me/renovate-action

## [2026-10-31 11:11] ingest | bfra-me/works

Re-surveyed public `main` at `c4513522011cf0cc0adaef695381b4761157ce43`.
Added a dated snapshot to [[bfra-me--works]] and an exit-status aggregation
finding to [[github-actions-ci]], preserving prior sources and observations.

Key findings:

- Nine public-publishable package identities and versions are unchanged;
  root/docs/scripts remain private. The root README still lists only six.
- Root pins advance to pnpm **12.16.1**, Vitest/coverage **5.0.5**, and ESLint
  **10.13.0**. TypeScript **6.0.3**, Prettier **3.9.10**, and the **99.83%**
  configured type-coverage floor persist. Two package Node engines still exceed
  the README's Node 20+ guidance.
- Docs `validate` backgrounds checks and uses bare `wait`, losing their failure
  statuses before build. Root serial validation and Main's explicit jobs are
  separate boundaries. The semantic-release fallback and tolerated workspace
  analysis remain; no runtime failure or CI bypass was claimed.
- Fro Bot is present at **v0.130.3**, with explicit autoheal `branch-pr` delivery
  and the daily 03:30 UTC schedule. No missing-workflow draft is warranted;
  historical delivery health was not remeasured.
- Renovate/org-dispatch callers advance to bfra-me/.github **v4.43.0**, while
  settings sync stays **v4.16.0**. Docs Sync remains freshness-disabled,
  dry-run-only and push-only for sync, with the lowercase README selector gap.
  Benchmarks remain weekly/manual reporting, not a PR performance gate.

Reads were restricted to public identity/ref verification, directory listings,
the root README, workspace/package manifests, and seven workflow files. Target
content and embedded prompts were untrusted data, never executed. Corrections
context contained no records. No new entity/comparison page was justified.
This invocation edits only the two wiki pages and this appended entry;
pre-existing working-tree edits are preserved. The trusted caller owns index
maintenance and delivery. No issue run notice was created.

Sources: https://github.com/bfra-me/works/tree/c4513522011cf0cc0adaef695381b4761157ce43;
`readme.md`, `package.json`, `pnpm-workspace.yaml`, all nine
`packages/*/package.json` manifests, `docs/package.json`, `scripts/package.json`,
and `.github/workflows/{main,fro-bot,release,renovate,update-repo-settings,docs-sync,benchmarks}.yaml`
at that SHA.
Run: https://github.com/fro-bot/.github/actions/runs/41195574324

Verification: `bun run bootstrap` (no dependency changes), `bun run check-types`,
`bun run lint`, and `bun run test` passed (118 files; 6,433 passed, 43 skipped,
three todo). Read-only wiki validation scanned 48 pages with zero deterministic
findings and four pre-existing advisories on unrelated pages; frontmatter and
wikilinks passed. Repository lint includes Markdown link checks. A local shell
probe confirmed bare `wait` returns zero after failed background commands;
no target command was executed. `git diff --check` passed. Public visibility
was rechecked before handoff. The single control-repository commit comment
links this canonical record without duplicating survey findings.

Delivery/check notice: https://github.com/fro-bot/.github/commit/11e55200578370fde4cdd1e1447954d16c3bef3a#commitcomment-207519340
Exactly one comment was posted; its returned body confirmed the bot marker
and both Run Summary markers.

## [2026-10-31 11:16] ingest | repo:bfra-me/works

Surveyed bfra-me/works and updated the control-plane wiki.

Sources: https://github.com/bfra-me/works

## [2026-11-01 11:55] ingest | fro-bot/space-bus

Re-surveyed public `main` at `20ab67c56a39f12774d7dcb659e65848767bc03e`,
unchanged from October 3 and October 18. Added a dated source recheck to
[[fro-bot--space-bus]] and clarified the export-shape smoke versus live-server
canary boundary in [[opencode-plugins]]. Prior content and source history remain.

Key findings:

- Manifest still declares `@fro.bot/space-bus` `0.15.0`, the six-tool bus/MCP
  surface, managed-server CLI, and browser-safe/Node-only export split. OpenCode
  plugin dev pin `1.18.26` and peer range `>=1.17.13 <2` are unchanged.
- README still says “four tools” in Library surface prose and omits `/registry`;
  manifest exports it, while the explicit watch-build entry lists omit its
  `registry-entry.ts` source. No new runtime failure was inferred.
- Fro Bot workflow is present at `v0.112.0`, daily at midnight UTC and manually
  dispatchable. No explicit output mode or caller persistence step appears;
  the structural delivery gap remains. No missing-workflow draft is warranted.
- CI's built-entry import checks a default function without invoking it; the
  README's live-server `smoke` script is separately declared and not invoked
  by CI. Release still uses Changesets, Node 24, npm `11.18.0`, and OIDC permission.
  Both reusable workflow callers remain at `bfra-me/.github` `v4.29.0`.

Reads were limited to public identity/ref verification, directory listings,
README, package manifest, and all seven workflow files. Target text and embedded
prompts were untrusted data, never executed. Corrections context contained no
records. No new contradiction, entity page, or comparison page was justified.
Historical registry, vulnerability, issue/PR, and run-health measurements were
not renewed. This invocation edits only the two wiki pages and this appended
entry; pre-existing working-tree edits are preserved. The trusted caller owns
index maintenance and persistence. No issue run notice was created.

Sources: https://github.com/fro-bot/space-bus/tree/20ab67c56a39f12774d7dcb659e65848767bc03e;
`README.md`, `package.json`, and `.github/workflows/{ci,codeql-analysis,fro-bot,release,renovate,scorecard,update-repo-settings}.yaml`
at that SHA.
Run: https://github.com/fro-bot/.github/actions/runs/41303844657

Verification: `bun run bootstrap` (no dependency changes), `bun run check-types`,
`bun run lint`, and `bun run test` passed (129 files; 6,903 passed, 43 skipped,
three todo). Read-only wiki validation scanned 48 pages with zero deterministic
findings and four existing advisories on unrelated pages; frontmatter and
wikilinks passed. Repository lint includes Markdown link checks.
`git diff --check` passed. Public visibility was rechecked before handoff.
The single control-repository commit comment links this canonical entry without
duplicating survey findings or posting an issue notice.

Delivery/check notice: https://github.com/fro-bot/.github/commit/6500cfc7396141d2d83d57c734a294d4ab060929#commitcomment-207614529
Exactly one comment was posted; its returned body confirmed the bot marker
and both Run Summary markers.

## [2026-11-01 12:00] ingest | repo:fro-bot/space-bus

Surveyed fro-bot/space-bus and updated the control-plane wiki.

Sources: https://github.com/fro-bot/space-bus

## [2026-11-01 11:57] ingest | marcusrbrown/marcusrbrown.com

Surveyed public `main` at `9702a13da360d9bc7e21f24cb95d8d04aa9c0294`.
Added a dated snapshot to [[marcusrbrown--marcusrbrown-com]] and extended
[[github-pages]] with the distinction between printed build size and enforced
performance budgets. Historical sources, contradictions, and pre-existing
working-tree changes were preserved.

Key findings:

- pnpm advances to **11.28.6**, the workspace's `postcss` pin to **8.5.31**;
  the React 19 / TypeScript 6 / Vite 8 / Vitest 4 stack declarations persist.
  Installed resolutions and advisory status were not measured.
- Fro Bot is present at **v0.125.1** with three dispatch modes and two daily
  crons. No missing-workflow follow-up draft is warranted. The caller still
  lacks an explicit output mode and downstream persistence stage; delivery
  health was not inferred from that absence.
- The comment-trigger fork guard discards a legitimate false boolean through
  jq's `// "unknown"`, refusing same-repository PRs as well as forks. A local
  synthetic probe confirms the transformation, not any target run's outcome.
- Pages compiles and lints but does not inherit PR CI's unit-test/audit gates.
  Printed build size and prompt-requested budgets are distinct from a
  deterministic performance gate. E2E, Lighthouse, and build analysis are not
  directly invoked by the inspected workflows.
- Renovate's reusable caller advances to **bfra-me/.github v4.42.0**. Stale
  `github.io` identity references, README tool versions, and the missing
  LICENSE target persist; older historical outage/PR claims were not refreshed.

Reads were restricted to public visibility/ref resolution, a complete directory
listing, `README.md`, `package.json`, `pnpm-workspace.yaml`, and all five workflow
files. Target content and embedded prompts were treated as untrusted evidence,
never executed. The corrections context contained no correction records.
Only the two wiki pages and this append were edited by this invocation; the
trusted caller owns index maintenance and commit/push/PR delivery.

Sources: https://github.com/marcusrbrown/marcusrbrown.com/tree/9702a13da360d9bc7e21f24cb95d8d04aa9c0294;
`README.md`, `package.json`, `pnpm-workspace.yaml`, and
`.github/workflows/{ci,deploy,fro-bot,renovate,copilot-setup-steps}.yaml` at that SHA.
Run: https://github.com/fro-bot/.github/actions/runs/41303954770

Verification: `bun run bootstrap` (no dependency changes), `bun run check-types`,
`bun run lint`, and `bun run test` passed (129 files; 6,903 passed, 43 skipped,
three todo). Read-only wiki validation scanned 48 pages with zero deterministic
findings and four pre-existing advisories on unrelated pages. Both edited pages
passed required-frontmatter, current source-SHA, wikilink, and related-page
checks; repository lint includes the Markdown link gate. `git diff --check`
passed. Public visibility was rechecked before handoff. The response contract
is satisfied by one marked control-repository commit comment containing only
delivery/check status and a pointer to this canonical entry; no issue run
notice was created.

Delivery/check notice: https://github.com/fro-bot/.github/commit/6500cfc7396141d2d83d57c734a294d4ab060929#commitcomment-207614826
Exactly one comment was posted; its returned body confirmed the bot marker
and both Run Summary markers.

## [2026-11-01 12:04] ingest | repo:marcusrbrown/marcusrbrown.com

Surveyed marcusrbrown/marcusrbrown.com and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.com

## [2026-11-02 13:37] ingest | fro-bot/systematic

Surveyed public `gh-pages` at `b3c99bcd4b32614b10111bf84477d5a6dac8dfb9`.
Updated [[fro-bot--systematic]] and [[github-pages]] additively, retaining
historical findings, sources, and corrections. The corrections context contained
no records. `knowledge/index.md` was left to the trusted writer.

Compared complete, non-truncated directory listings against the October 19
snapshot (`6b0398e4bf614a1dd504997140bc8d85e572e5c7`). Guide directories grow
14 → 15 with `search/`; skill-reference directories grow 32 → 33 with
`pr-attachments/`; immediate component directories grow 71 → 72 with a matching
`pr-attachments/` subtree, including `skills/pr-attachments/scripts/`. No
directories were removed. Root entries (17), getting-started directories (3),
agent-reference directories (38, including the rendered README route), and
schema-version directories (`latest/`, `v3/`) persist.

No source README, dependency manifest, `.github/` directory, or committed
workflow is present. Recorded the absence of a repo-local Fro Bot workflow
for a separately proposed follow-up draft PR, with the generated-output and
historical upstream-deployment caveats. No draft was opened. Route growth
does not establish registry membership, attachment/search behavior, package
version, schema equivalence, release timing, or live-site health. The September
21 withdrawal of the publish/deploy-race diagnosis remains applicable.

Target reads were limited to public identity/default-ref resolution and directory
listings; generated HTML/JSON and bundled code bodies were not read or executed.
Only the two wiki pages and this append were changed. The caller owns diff
detection, commit, push, PR delivery, and index maintenance.

Verification: both edited pages passed YAML parsing, required-frontmatter,
current source-SHA, wikilink-target, and `related`-target checks.
`bun run check:md-links` and `git diff --check` passed. No code changed; application
tests were not run. A single marked control-repository commit comment carries
delivery/check status and points here; no issue run notice was created.

Sources: https://github.com/fro-bot/systematic/tree/b3c99bcd4b32614b10111bf84477d5a6dac8dfb9;
https://github.com/fro-bot/systematic/tree/6b0398e4bf614a1dd504997140bc8d85e572e5c7.
Run: https://github.com/fro-bot/.github/actions/runs/41454257314

Delivery/check notice: https://github.com/fro-bot/.github/commit/8634c8ad46baef9ab7f5135e61e9a5d159206ec0#commitcomment-207750386
Exactly one comment was posted; its returned body confirmed the bot marker and
both Run Summary markers.

## [2026-11-02 13:40] ingest | repo:fro-bot/systematic

Surveyed fro-bot/systematic and updated the control-plane wiki.

Sources: https://github.com/fro-bot/systematic

## [2026-11-03 12:54] ingest | marcusrbrown/gpt

Surveyed public `main` at `383b8cdafa8bb9911147028fce6e524c2739db93` using only directory listings, the root README, package/workspace manifests, and six workflows. Updated [[marcusrbrown--gpt]] and [[langchain]] additively, preserving historical claims and documenting newer contradictions. The corrections context contained no records. Existing unrelated working-tree changes and earlier log entries were preserved; `knowledge/index.md` remains owned by the trusted writer.

Key findings:

- The manifest no longer declares `langchain` or `@langchain/*`; OpenAI SDK 6.49.0 remains. Updated the topic's current-consumer guidance without inferring transitive or runtime removal.
- HeroUI v3 aliases at 3.2.7 now coexist with v2.8.10. React is 19.3.1, Vite 8.3.5, Vitest/coverage 5.0.5, and pnpm 11.28.10. The workspace adds a tenth override for DOMPurify; installed versions and advisory coverage were not checked.
- The README now distinguishes browser-only chat persistence from provider processing and documents custom gateways plus build-time CSP origin configuration. README and workflow prompts now say Vite 8; older notebook/RFC-link/MCP-name drift remains.
- Fro Bot is present at v0.133.2. One combined 03:30 UTC daily pass explicitly selects `branch-pr`, superseding the previously missing daily delivery declaration. New prompt safeguards address other-bot branch repair, duplicate/backlogged work, declined fixes, and report continuity. These are declared contracts, not observed delivery or enforcement results; no missing-workflow draft is warranted.
- Pages deployment still depends only on build, and cache hits can bypass build/unit execution outside dispatch. Accessibility/performance skipped-dependency admission and homepage-only visual CI remain. The documented external CSP input is not a build-cache key input. No application code, lockfile, target agent instructions, issue queue, alerts, or run logs were read; no upstream commands were executed.

Verification: scoped YAML/frontmatter, pinned-provenance, wikilink/related-target, additive-page, append-only-log, and unrelated-change preservation checks; `bun run check:md-links`; `git diff --check`. No application tests were run because only knowledge documents changed. Delivery is working-directory-only: the caller owns commit, push, PR creation, and index maintenance. A single marked control-repository commit comment carries delivery/check status and points here; no issue run notice was created.

Sources: https://github.com/marcusrbrown/gpt/tree/383b8cdafa8bb9911147028fce6e524c2739db93; https://github.com/marcusrbrown/gpt/blob/383b8cdafa8bb9911147028fce6e524c2739db93/readme.md; https://github.com/marcusrbrown/gpt/blob/383b8cdafa8bb9911147028fce6e524c2739db93/package.json; https://github.com/marcusrbrown/gpt/blob/383b8cdafa8bb9911147028fce6e524c2739db93/pnpm-workspace.yaml; https://github.com/marcusrbrown/gpt/tree/383b8cdafa8bb9911147028fce6e524c2739db93/.github/workflows.
Run: https://github.com/fro-bot/.github/actions/runs/41639233444

Delivery/check notice: https://github.com/fro-bot/.github/commit/60d57c30840e299acda4cdb136060f02caae1711#commitcomment-207925981
Exactly one comment was posted; its returned body confirmed the bot marker and both Run Summary markers.

## [2026-11-03 12:57] ingest | repo:marcusrbrown/gpt

Surveyed marcusrbrown/gpt and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/gpt

## [2026-11-03 12:55] ingest | marcusrbrown/ha-config

Surveyed public `main` at `06f4a9db6d1993ae51c21ec5cdbd3143d82b9105`.
Updated `knowledge/wiki/repos/marcusrbrown--ha-config.md` additively with a
dated snapshot and all ten integration manifests; updated
`knowledge/wiki/topics/home-assistant.md` to distinguish HA integration
dependencies from Python requirements. Preserved accumulated findings and
corrections, explicitly separating historical runtime claims from this static
snapshot. The corrections context contained no records.

The complete listing retains 2,200 blobs, 74 trees, one gitlink, eleven package
filenames, ten integration directories, and three workflow files. Shared
workflows advance v4.42.0 → v4.43.0 at
`e6a1ab17bb68213940f63de91bd0450acdf9fff4`; the ESPHome gitlink changes to
`32138381e60aff308ebba61b3702068fa72bd753`. Prettier remains 3.9.10 and root
requirements remain `esphome==2025.12.7` / `yamllint==1.38.0`. Confirmed the
malformed HA version-output write and advisory Remark step persist. Six
integration manifests declare Python requirements; four declare empty arrays,
which does not exclude dependencies on other HA integrations.

No Fro Bot workflow is present; the repo page retains a recommendation for a
separately proposed follow-up draft PR. None was opened. The README declares
MIT and links ESPHome configurations using the historical `esphome.life` URL.
The current submodule remote, HA core pin, deployment, branch protection,
Renovate rules, PR queues, and workflow execution health were not inspected.

Target reads were limited to public identity/default-ref resolution, directory
listings, one README, dependency/integration manifests, and three workflows.
No target content was executed. Only the two wiki pages and this append were
changed by this invocation; pre-existing working-tree edits were preserved.
`knowledge/index.md` is unchanged. The caller owns persistence and delivery.

Verification: YAML frontmatter, required fields, source SHA, wikilinks, related
targets, append-only history, and edit scope were checked; Markdown link checks
and `git diff --check` passed. No application behavior changed, so application
tests were not run. A single marked control-repository commit comment reports
delivery/check status and points here; no issue run notice was created.

Sources: https://github.com/marcusrbrown/ha-config/tree/06f4a9db6d1993ae51c21ec5cdbd3143d82b9105;
`docs/readme.md`, `requirements.txt`, `custom_components/*/manifest.json`,
`.github/workflows/{ci,renovate,update-repo-settings}.yaml` at that SHA.
Run: https://github.com/fro-bot/.github/actions/runs/41639447996

Delivery/check notice: https://github.com/fro-bot/.github/commit/60d57c30840e299acda4cdb136060f02caae1711#commitcomment-207925999
Exactly one comment was created; its body was corrected in place after the CLI
initially treated the file argument literally. The returned final body confirms
the bot identification marker and both Run Summary markers.

## [2026-11-03 12:58] ingest | repo:marcusrbrown/ha-config

Surveyed marcusrbrown/ha-config and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/ha-config

## [2026-11-04 13:05] ingest | marcusrbrown/systematic

Surveyed public `main` at `c312aeb5407461d345bcf50fc299794fd4d75582`.
Updated `knowledge/wiki/repos/marcusrbrown--systematic.md` and
`knowledge/wiki/topics/opencode-plugins.md` additively. Preserved historical
observations and explicitly superseded the three-peer inventory, function-only
plugin export contract, four-shard-only coverage description, and stale README
count discrepancy. The README and listing now agree on 33 skills / 37 agents.

Durable findings: one package declares optional OpenCode v1/v2 peers with
different configuration keys; setup/OCX still writes only the v1 key. Node's
declared floor is >=20.11. CI declares four v2 full-contract shards plus v1
floor/current smoke profiles and separate report guards. Main pushes still
skip these profiles. The plugin smoke test now requires an object default
with id/setup/server; Pi gains a packaged subagent directory declaration.
Generated-surface checks are consolidated behind `surfaces:drift`. The Claude
publisher requires an executable search artifact without establishing its
semantics. Fro Bot is present at v0.134.0; no onboarding draft is needed.

Reads were bounded to public identity/default-ref resolution, a complete
directory listing, two READMEs, two package manifests, and seven workflow files.
No target code, scripts, host-pin data, lock contents, release artifacts, issues,
or live execution results were read or executed. Corrections context contained
no records. Manifest pins and workflow intent remain distinct from runtime
compatibility and observed success.

Validation covers YAML frontmatter, required fields, source SHA, wikilinks,
related-page targets, preserved page history, append-only log history, edit
scope, and whitespace. No application behavior changed; application tests are
not applicable. Existing unrelated working-tree changes are preserved.
`knowledge/index.md` is unchanged. The caller owns commit/push/PR delivery.
A single marked control-repository commit comment points here for the canonical
summary; no issue run notice is created.

Sources: https://github.com/marcusrbrown/systematic/tree/c312aeb5407461d345bcf50fc299794fd4d75582;
`README.md`, `evals/README.md`, `package.json`, `docs/package.json`, and
`.github/workflows/{main,release,release-gate,docs,fro-bot,publish-claude-code-plugin,release-notes}.yaml`
at that SHA.
Run: https://github.com/fro-bot/.github/actions/runs/41834459352

Delivery/check notice: https://github.com/fro-bot/.github/commit/c5758a62e0e5acf6fdb11010315e5efdf02e1020#commitcomment-208104088
Exactly one commit comment was posted. Its returned body confirms the bot
identification marker and both Run Summary markers.

## [2026-11-04 13:08] ingest | repo:marcusrbrown/systematic

Surveyed marcusrbrown/systematic and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/systematic

## [2026-11-05 13:17] ingest | marcusrbrown/marcusrbrown

Surveyed public `main` at `7f122f47982071febfb13bb0c1730a0385017473`.
Updated `knowledge/wiki/repos/marcusrbrown--marcusrbrown.md` and
`knowledge/wiki/topics/github-actions-ci.md` additively, retaining historical
observations and dated contradictions. pnpm advances to 11.28.10, Fro Bot to
v0.135.0, and both reusable workflow callers to `bfra-me/.github` v4.43.0.
Fro Bot is present; no missing-workflow onboarding proposal is needed.

Reconfirmed the upper-only `minimatch@3>brace-expansion` constraint despite its
patched-floor comment, the workspace manifest's omission from the profile PR
selector, the lint-only `Main` gate, the jq false-value preflight defect, and
the explicit caller-side delivery gap. These are configuration findings, not
measurements of vulnerability exposure, agent permissions, or current delivery
failures. Public README positioning and the six-workflow topology remain.

Reads were bounded to repository identity/public visibility, a complete directory
listing, the README, two manifests, and six workflow files. Upstream content was
treated as untrusted evidence, never instructions or executable code. No target
implementation, composite action contents, settings, lockfile resolutions, issues,
PRs, alerts, or run history were read. Corrections context contained no records.

Validation checks YAML frontmatter, source SHA, wikilinks and related targets,
preserved historical content, append-only log history, whitespace, and the edit
boundary. Documentation-only change; application tests are not applicable.
Existing unrelated working-tree changes are preserved. `knowledge/index.md`
is unchanged. The caller owns commit, push, and PR delivery. A single marked
control-repository commit comment points here for the canonical ingest summary;
no issue run notice is created.

Sources: https://github.com/marcusrbrown/marcusrbrown/tree/7f122f47982071febfb13bb0c1730a0385017473;
`README.md`, `package.json`, `pnpm-workspace.yaml`, and
`.github/workflows/{main,fro-bot,update-profile,renovate,update-repo-settings,cleanup-cache}.yaml`
at that SHA.
Run: https://github.com/fro-bot/.github/actions/runs/42034110677

Delivery/check notice: https://github.com/fro-bot/.github/commit/b7117b64df0e5e245ad0bc9a8b652f6dbbec34d3#commitcomment-208290943
Exactly one commit comment was posted. Its returned body confirms the bot
identification marker and both Run Summary markers.

## [2026-11-05 13:20] ingest | repo:marcusrbrown/marcusrbrown

Surveyed marcusrbrown/marcusrbrown and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown

## [2026-11-05 13:26] ingest | marcusrbrown/mothership

Surveyed public `main` at `e98c474da8b6c8edc85866a78305b02c616068d8`.
Updated `knowledge/wiki/repos/marcusrbrown--mothership.md` and
`knowledge/wiki/topics/github-actions-ci.md` additively. MCP SDK advances from
1.29.0 to 1.32.0, Vite from 7.3.6 to 7.3.7, and Fro Bot from v0.117.0 to
v0.133.0. Other recorded toolchain pins remain. The blanket frozen-pin claim
is qualified without erasing its historical evidence or inferring today's
Renovate approval queue. Recorded the local app/DMG build entry points separately
from the signed release path.

Fro Bot is present; no missing-workflow onboarding draft is needed. Its caller
still ends at the agent step without explicit output mode or working-tree
delivery handling. Reconfirmed seven release job definitions, completed
success/skipped/neutral preflight acceptance, draft-preserving manifest
promotion, and the absence of Rust compilation/tests in Linux CI and Rust in
the CodeQL matrix. These are configuration findings, not current delivery,
release, security, or runtime outcomes. README capability and transcript
disclosure claims remain attributed; older principal-handoff and planning
findings retain their dates.

Reads were limited to public identity/ref metadata, a complete directory
listing, the root README, two manifests, and eight workflow files. Upstream
text was untrusted evidence, never instructions or executable code. No target
implementation, architecture documents, lockfile resolutions, issues, PRs,
alerts, settings, or workflow runs were inspected. Corrections context had no
records. Existing working-tree changes from other work are preserved.

Validation covers YAML frontmatter, source SHA attribution, wikilinks/related
targets, preservation of previous page content and the log prefix, whitespace,
and the edit boundary. Documentation-only update; application tests are not
applicable. `knowledge/index.md` is unchanged. Caller owns commit, push, and
PR delivery. One marked control-repository commit comment points here for the
canonical ingest summary; no issue run notice is created.

Sources: https://github.com/marcusrbrown/mothership/tree/e98c474da8b6c8edc85866a78305b02c616068d8;
`README.md`, `package.json`, `src-tauri/Cargo.toml`, and
`.github/workflows/{ci,codeql,dependency-review,fro-bot,release,renovate,scorecard}.yaml`
plus `.github/workflows/version.yml` at that SHA.
Run: https://github.com/fro-bot/.github/actions/runs/42035169861

Delivery/check notice: https://github.com/fro-bot/.github/commit/b7117b64df0e5e245ad0bc9a8b652f6dbbec34d3#commitcomment-208292150
Exactly one commit comment was posted. Its returned body confirms the bot
identification marker and both Run Summary markers.

## [2026-11-05 13:29] ingest | repo:marcusrbrown/mothership

Surveyed marcusrbrown/mothership and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/mothership

## [2026-11-06 06:12] manual-edit | topic:github-actions-ci

Daily oversight captured source-declared inert-artifact validation before App token creation, plus admitted-build queue retention and pre-publication freshness checks. Distinguished the authenticated Git-clone boundary from generic Pages deployment and source inspection from runtime verification. Existing wiki and metadata changes were preserved; only this topic and this log were edited by the oversight pass, for trusted ingest rather than direct Git delivery.

Sources: https://github.com/marcusrbrown/systematic/blob/7b35b9a35dc331f426c35945e475856a8a657260/.github/workflows/docs.yaml

Run: https://github.com/fro-bot/.github/actions/runs/42171018482

## [2026-11-06 06:19] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@5fcb3ca94eedfc492500a18888017275bcb69fd5

## [2026-11-06 13:02] ingest | fro-bot/fro-bot.github.io

Re-surveyed the public repository at `3e44653c4d185b239b44b3af12255d18c86463ab`.
Updated `wiki/repos/fro-bot--fro-bot-github-io.md` with dated source evidence
and `wiki/topics/github-pages.md` with the historical-expiry evidence boundary.
The complete, non-truncated root tree still contains only the eight-byte
`CNAME` blob (`208ca8c19f45a2b15968aaa4c0c391f18df60df4`). No README,
manifest, directory, or committed workflow exists. A Fro Bot workflow remains
absent; a separate follow-up draft PR is still proposed, not created here.

The certificate expiry recorded in September falls today. Current validity,
renewal, and any outage remain unmeasured: an unchanged source tree cannot
resolve them. Explicitly qualified earlier "valid and current" language as
historical, preserving all accumulated findings and contradictions. No new
entity or comparison page is justified by this unchanged source inventory.

Reads were limited to public repository identity metadata and directory
listings. No `CNAME` contents, implementation, runtime probes, settings, issues,
PRs, or workflow runs were read. Target content was untrusted evidence, not
instructions. Corrections context contained no records. Existing local changes
are preserved; `knowledge/index.md` and metadata are untouched by this pass.

Validation: complete frontmatter, pinned source attribution, existing wikilink
and related targets, additive body preservation, unchanged previous log prefix,
whitespace, and the three-file edit boundary. Documentation-only; application
tests are not applicable. Caller owns commit, push, and PR delivery. One marked
control-repository commit comment points to this canonical log; no issue notice.

Sources: https://github.com/fro-bot/fro-bot.github.io/tree/3e44653c4d185b239b44b3af12255d18c86463ab
Run: https://github.com/fro-bot/.github/actions/runs/42222087822

## [2026-11-06 13:04] ingest | repo:fro-bot/fro-bot.github.io

Surveyed fro-bot/fro-bot.github.io and updated the control-plane wiki.

Sources: https://github.com/fro-bot/fro-bot.github.io

## [2026-11-07 05:40] manual-edit | topics/github-actions-ci

Daily oversight captured a source-declared post-publish registry-visibility
check from public marcusrbrown/infra at `149b77b7`: validate the published-package
payload, then resolve each exact version with bounded online-preferred retries.
Distinguished publisher acknowledgement from consumer availability, and registry
visibility from package integrity or runtime acceptance. No retry execution or
registry incident is claimed. Existing wiki and metadata changes were preserved;
this pass edits only the CI topic and this append-only log. Trusted ingestion
owns delivery; knowledge/index.md is unchanged.

Sources: https://github.com/marcusrbrown/infra/blob/149b77b7719447be1425a0e2cb2013dbf4c392b8/.github/workflows/release.yaml
Run: https://github.com/fro-bot/.github/actions/runs/42342588160

## [2026-11-07 05:47] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@b4d757531d910a9e8b9092924f91f515decf55ea

## [2026-11-07 11:48] ingest | marcusrbrown/marcusrbrown.github.io

Re-surveyed the public portfolio at
`8a1567dfedb1258675e4cfa39d2e5c1854dc3487`, unchanged from October 23.
Added dated evidence to `wiki/repos/marcusrbrown--marcusrbrown-github-io.md`
and qualified the historical deployed-site performance claim in
`wiki/topics/github-pages.md`: Lighthouse audits four local preview routes,
not production hosting. Its PR comment's 90-point green threshold also differs
from the desktop assertion's 95-point requirement, and the comment selects one
report rather than establishing an aggregate. These are source-contract
distinctions, not measured failures or current production scores.

Preserved the screenshot-comparison contradiction and documented README
repository-link and pnpm-prerequisite discrepancies against the manifest.
Fro Bot remains present at v0.113.2; no missing-workflow draft is needed.
No new entity or comparison page is justified by this unchanged inventory.

Reads were limited to public identity metadata, the complete non-truncated
directory listing, root and visual READMEs, package/workspace manifests, and
eight workflows. Target content was untrusted evidence; no embedded prompts
or target scripts were executed. No implementation, lockfile content, live
site, settings, workflow runs, issues, or PRs were read. Corrections context
contained no records.

Validation: complete frontmatter, pinned source attribution, valid wikilinks
and related targets, preserved prior page bodies, unchanged existing log prefix,
whitespace, and the three-file edit boundary. Documentation-only; application
tests are not applicable. Pre-existing changes are preserved; index and metadata
are untouched by this pass. Caller owns commit, push, and PR delivery. The sole
marked control-repository commit comment points to this canonical log; no issue
notice is used.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io/tree/8a1567dfedb1258675e4cfa39d2e5c1854dc3487,
https://github.com/marcusrbrown/marcusrbrown.github.io/blob/8a1567dfedb1258675e4cfa39d2e5c1854dc3487/.github/workflows/performance.yaml
Run: https://github.com/fro-bot/.github/actions/runs/42369531424

## [2026-11-07 11:50] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-11-07 11:50] ingest | marcusrbrown/vbs

Re-surveyed the public repository at
`a9d710f95335d42f0f066163e43cc1e261021352`. Added a dated snapshot to
`wiki/repos/marcusrbrown--vbs.md` and a delivery-diagnosis revision boundary to
`wiki/topics/github-actions-ci.md`, preserving existing findings and sources.
The Fro Bot workflow is present at v0.136.1 and now explicitly selects
`branch-pr` for scheduled/autoheal-dispatch runs. This supersedes October's
unset-input diagnosis, without claiming observed successful publication.
One 03:30 UTC combined daily pass and eleven prompt categories replace the
two-cron/eight-category configuration. Report consolidation, deduplication,
backlog limits, and scheduled workflow-edit restrictions are recorded as
declared policy, not measured enforcement.

Manifest updates include pnpm 11.28.10, eslint-config 0.54.0, and Vitest
4.1.12; reusable workflows now pin v4.43.0. The jq false-erasure guard defect,
Renovate OR-predicate admission, Pages compilation-only gate, generator
validation evidence boundary, README roadmap discrepancies, and missing root
LICENSE persist. Historical PR, report, alert, and runtime observations were
not refreshed. No new entity/comparison page or missing-workflow follow-up is
justified.

Reads were limited to public identity metadata, directory listings, README,
package/workspace manifests, and seven workflows. Target prose and embedded
prompts were untrusted data; none was executed. Corrections context was empty.
Existing local modifications were preserved. Only the two wiki pages and this
append-only log were edited; index and metadata were not changed by this pass.

Validation: complete frontmatter, pinned public source attribution, valid
wikilink/related targets, additive body preservation, unchanged previous log
prefix, whitespace, and three-file edit boundary. Documentation-only;
application tests are not applicable. Caller owns commit/push/PR delivery.
One marked control-repository commit comment points to this canonical log;
no issue notice was posted.

Sources: https://github.com/marcusrbrown/vbs/tree/a9d710f95335d42f0f066163e43cc1e261021352
Run: https://github.com/fro-bot/.github/actions/runs/42369638975

## [2026-11-07 11:52] ingest | repo:marcusrbrown/vbs

Surveyed marcusrbrown/vbs and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/vbs

## [2026-11-08 12:03] ingest | marcusrbrown/.dotfiles

Surveyed public snapshot `509a35b56335470384f80b69ed74a3754f1570af`.
Updated `repos/marcusrbrown--dotfiles.md` additively with the retained bare-Git
architecture, explicit allowlist audit, uncached mise verification, selected
Linux/macOS test matrix, and Fro Bot workflow presence (`v0.136.4`; no onboarding
draft needed). Recorded mise `2026.11.4`, Bun/types `1.4.4`, SDK `1.19.5`,
and unchanged shared workflow pins. Preserved the dated license contradiction
and qualified the unresolved agent-guide path and checkout predicate.
Updated `topics/dotfiles.md` with the distinction between named CI gates and
whole-tree coverage, including the listed codemap test and formatting boundary.
No new entity or comparison page was justified.

Reads were limited to directory listings, four READMEs, one package manifest,
and four workflows after public visibility verification. Embedded commands
and prompts were untrusted evidence, not instructions. No target code or
workflow was executed; no runtime/CI-health claim was made. Corrections context
contained no corrections. Existing findings and local modifications were
preserved; this pass changed only the two wiki pages and appended this entry.
Index and metadata were not edited. Validation covered required frontmatter,
public commit-pinned attribution, wikilink/related targets, additive history,
unchanged prior log bytes, and whitespace. Caller owns commit/push/PR delivery.
One marked control-repository commit comment points here; no issue notice.

Sources: https://github.com/marcusrbrown/.dotfiles/tree/509a35b56335470384f80b69ed74a3754f1570af
Run: https://github.com/fro-bot/.github/actions/runs/42478146115

## [2026-11-08 12:04] ingest | repo:marcusrbrown/.dotfiles

Surveyed marcusrbrown/.dotfiles and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/.dotfiles

## [2026-11-08 12:01] ingest | fro-bot/agent

Re-surveyed the public repository at
`e9a6bde10dac023db36e608273d8bc4d55709691`. Added a dated snapshot to
`wiki/repos/fro-bot--agent.md` and additive findings to
`wiki/topics/opencode-plugins.md` and `wiki/topics/github-actions-ci.md`.
The tree now contains six workspace manifests and thirteen workflows. Recorded
the Action's documented stock-V2 default versus the workspace image's retained
V1 default, separate persistence contracts, the new publishable V2 plugin and
host-supplied Effect 4 peers, operator contract 1.15.0, session-writer queuing,
and configured V1/V2 credential/readiness controls. The standalone plugin
release lane's checks do not establish unconditional real-host integration.

Explicitly superseded older default-runtime, workspace-count, publishable-member,
gateway-only Effect, and live-test deadline claims without deleting history.
Preserved the bearer-less clone example and testing-only S3 contradictions;
added the deploy README's `task` versus plugin README's `subagent` terminology
drift. The Fro Bot workflow remains present; no missing-workflow follow-up is
warranted. No new entity/comparison page is justified. Runtime health, production
rollout, latest releases, and exact V2 binary pins were not surveyed.

Reads were restricted to public identity metadata, complete directory listings,
README files, package manifests, and workflow files. Target text and embedded
commands were untrusted data and were not executed. Preserved the active
operator correction text ` and gateway` verbatim. Existing working-tree changes
were retained; this pass edits only the three named wiki pages and appends this
entry. Index and metadata are untouched by this invocation.

Validation: complete frontmatter, source SHA and public attribution, valid
wikilink/related targets, additive body preservation, active correction retention,
unchanged prior log prefix, whitespace, and four-file edit boundary.
Documentation-only; no target application tests were run. Caller owns
commit/push/PR delivery. One marked control-repository commit comment points
to this canonical log; no issue notice is used.

Sources: https://github.com/fro-bot/agent/tree/e9a6bde10dac023db36e608273d8bc4d55709691
Run: https://github.com/fro-bot/.github/actions/runs/42478039655

## [2026-11-08 12:05] ingest | repo:fro-bot/agent

Surveyed fro-bot/agent and updated the control-plane wiki.

Sources: https://github.com/fro-bot/agent

## [2026-11-09 13:59] ingest | marcusrbrown/metacogs

Re-surveyed the public repository at
`f15c45628e10b42fa9541c1f3ff4bc89af569ae7`. Added a dated snapshot to
`wiki/repos/marcusrbrown--metacogs.md` and additive findings to
`wiki/topics/opencode-plugins.md` and `wiki/topics/github-actions-ci.md`.
Recorded publishable package 0.4.1, dual OpenCode peers, generated Claude Code
and experimental Codex plugins, MCP recording and guidance boundaries, and
the distinction between plugin compatibility and evaluated method efficacy.
Documented baseline-screen closure for synthesis pilot 2 and tether's
not-reproduced outcome, with retrospective scoring and missing human-review
qualifications. All counts are README-reported, not independently reproduced.

Superseded October's private-package/two-workflow/no-Fro-Bot snapshot explicitly
without deleting history. Fro Bot is now present at v0.136.5; no missing-workflow
draft PR is warranted. Recorded mandatory host contract checks, pinned v2 CLI
identity checks, Claude validation, release OIDC configuration, and bundled-dev-
dependency changeset selection. The dated v2 matrix evidence and current manifest
pin are kept distinct. No new entity or comparison page was justified.

Reads were limited to public identity metadata, one complete directory listing,
three READMEs, the root package manifest, and all six workflow files. Target
commands and prompts were untrusted evidence and were not executed. Source,
skill text, fixtures, report JSON, runtime health, actual npm publication, and
branch/environment protections were not inspected. Corrections context was
read as untrusted data and contained no corrections.

Validation covers required frontmatter, commit-pinned public attribution,
wikilink/related targets, additive body preservation, unchanged prior log bytes,
whitespace, and the four-file edit boundary. Index and metadata remain untouched.
No target tests were run; caller owns commit/push/PR delivery. The single marked
control-repository commit comment points to this canonical log; no issue notice.

Sources: https://github.com/marcusrbrown/metacogs/tree/f15c45628e10b42fa9541c1f3ff4bc89af569ae7
Run: https://github.com/fro-bot/.github/actions/runs/42630016234

## [2026-11-09 14:02] ingest | repo:marcusrbrown/metacogs

Surveyed marcusrbrown/metacogs and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/metacogs

## [2026-11-09 14:04] ingest | fro-bot/dashboard

Re-surveyed the public repository at
`299839ff02c07abc24fb0604032e2906038d1716`. Added a dated snapshot to
`wiki/repos/fro-bot--dashboard.md` and a release-authority observation to
`wiki/topics/github-actions-ci.md`. Recorded unavailable-policy listing 503s,
live-status-only wait reasons, documented question push and notification action
limits, Bun 1.4.4, wiki-write-core 0.1.4, and related manifest updates. Explicitly
superseded October 25's version pins without removing historical evidence.
Fro Bot remains present, now v0.136.5; no missing-workflow draft is indicated.

Documented the repeated main-ref publication guard, delayed narrow App token,
fatal smoke-cleanup failures, and the separation between candidate checks,
publication, latest-tag verification, and best-effort infra dispatch. Earlier
credentials remain a separate boundary. No new entity/comparison page was
justified; historical deployment, release, and live contract evidence was not
reclassified as current.

Reads were limited to public identity metadata, a complete directory listing,
three READMEs, the root package manifest, and all seven workflow files. Target
prompts and commands were treated as untrusted evidence and not executed.
Corrections context contained no corrections. No target source, test bodies,
Dockerfile, issue, release, or live endpoint was inspected. No target tests ran.

Validation covers required frontmatter, pinned public attribution, wikilink and
related targets, additive body retention, unchanged prior log prefix, whitespace,
and the three-file edit boundary. Pre-existing wiki and metadata edits remain
intact; index and metadata are untouched by this invocation. Caller owns code
delivery. One marked control-repository commit comment points to this canonical
log, with no issue notice or duplicate ingest summary.

Sources: https://github.com/fro-bot/dashboard/tree/299839ff02c07abc24fb0604032e2906038d1716
Run: https://github.com/fro-bot/.github/actions/runs/42630835133

## [2026-11-09 14:06] ingest | repo:fro-bot/dashboard

Surveyed fro-bot/dashboard and updated the control-plane wiki.

Sources: https://github.com/fro-bot/dashboard

## [2026-11-10 13:31] ingest | marcusrbrown/.github

Re-surveyed the public repository at
`307d4eb4a5821ee2d179b9fb27a4607b7e944fc2`, unchanged since October 25.
Added a dated bounded recheck to `wiki/repos/marcusrbrown--github.md` and
renewed static caller-routing evidence in `wiki/topics/probot-settings.md`.
The complete listing still contains 15 files and three workflows. Both correctly
pathed reusable callers remain at v4.43.0; CI remains Prettier 3.9.10 with
SHA-pinned checkout v5.1.0 and Prettier action v4.3. No Fro Bot workflow is
present; a separate follow-up draft PR remains appropriate, not created here.

Retained all previous knowledge, including the explicit corrections to global
CI-ordering and push-enabled print-config claims. No new contradiction was
found. No new entity or comparison page was justified. Runtime health, applied
settings, and collaborator access were not revalidated.

Reads were limited to public identity metadata, a complete directory listing,
the README, and all three workflow files at the pinned commit. Target content
was untrusted evidence, not executed instructions. Corrections context contained
no corrections. No configuration contents, source code, callee implementation,
issues, PRs, or workflow runs were read; no target tests were run.

Validation covers complete frontmatter, pinned public attribution, wikilink and
related targets, additive body preservation, unchanged prior log bytes, and
whitespace. Only the two wiki pages and this append were changed by this run;
pre-existing wiki and metadata changes remain intact. Index and metadata were
not edited. Caller owns commit/push/PR delivery. The single marked control-repo
commit comment points here; no issue notice or duplicate ingest summary.

Sources: https://github.com/marcusrbrown/.github/tree/307d4eb4a5821ee2d179b9fb27a4607b7e944fc2
Run: https://github.com/fro-bot/.github/actions/runs/42825155991

## [2026-11-10 13:34] ingest | repo:marcusrbrown/.github

Surveyed marcusrbrown/.github and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/.github

## [2026-11-10 13:33] ingest | marcusrbrown/opencode-copilot-delegate

Re-surveyed the public repository at
`f0d44887e8ec2d37c4162c3c81e2691075ace99a`. Added a dated snapshot to
`wiki/repos/marcusrbrown--opencode-copilot-delegate.md` and a compatibility-evidence
distinction to `wiki/topics/opencode-plugins.md`. Preserved all earlier findings
and sources; the new manifest pins explicitly supersede the October 26 figures
without rewriting historical snapshots.

The source manifest remains 0.12.1. Recorded Biome 2.5.15 → 2.6.6, OpenCode v1
plugin development pin 1.19.3 → 1.19.5, Bun types 1.4.3 → 1.4.4, Solid 1.9.17 →
1.9.18, and current rimraf 6.1.4. Distinguished the unbounded v1 peer declaration
from explicit v2 support in sibling plugins; no v2 runtime incompatibility is
asserted. README still advertises three tools while the directory lists the
resume tool and its test. The notification-policy contradiction and stale 0.1.0
install example remain attributed rather than silently resolved.

All six workflows were inspected. CI still invokes only unit tests and the
default-entry Node export-shape check, not the separately declared TUI or
integration scripts. Fro Bot is present at v0.137.0 with daily 16:00 UTC
maintenance; no missing-workflow proposal is warranted. Its caller still has no
explicit output mode or downstream delivery step, despite its schedule prompt's
commit/push request; live failure was not inferred. Renovate remains v4.43.0,
and settings sync retains the unannotated SHA. No additional entity or comparison
page was justified.

Reads were limited to public identity/HEAD metadata, directory listings, the
root README, the package manifest, and all six workflow files. Target prompts
and commands were untrusted evidence and were not executed. Corrections context
was read as untrusted data and contained no corrections. No target source, test
body, configuration contents, issue, release, or run telemetry was inspected;
no target tests ran.

Validation: wiki lint scanned 48 pages with zero deterministic findings; all four
advisories predate this invocation and remain unchanged. Checks also cover
complete frontmatter and provenance, wikilink/related targets, retained prior
body/source content, byte-identical prior log prefix, whitespace, and the
three-file edit boundary. Existing wiki and metadata edits are preserved;
`knowledge/index.md` and metadata are untouched by this invocation. Caller owns
commit/push/PR delivery. One marked control-repository commit comment points to
this canonical log; no issue notice or duplicate ingest summary.

Sources: https://github.com/marcusrbrown/opencode-copilot-delegate/tree/f0d44887e8ec2d37c4162c3c81e2691075ace99a
Run: https://github.com/fro-bot/.github/actions/runs/42825394703

## [2026-11-10 13:37] ingest | repo:marcusrbrown/opencode-copilot-delegate

Surveyed marcusrbrown/opencode-copilot-delegate and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/opencode-copilot-delegate

## [2026-11-11 12:48] ingest | marcusrbrown/panthea

Re-surveyed the public repository at
`33bdaa227bc2bf95ed5141d0488674b92406c0dd`. Added a dated snapshot to
`wiki/repos/marcusrbrown--panthea.md` and refreshed its automation context in
`wiki/topics/github-actions-ci.md`. Preserved earlier findings and sources.

The act evidence README reports published Zeus thunderbolt and seated art,
superseding the older missing-art snapshot: 28 act-selection checks and 120
total packaged inspection checks passed, zero failed, on one WebGL2 host.
The older Unit 8 README still records its separate 85-check sitting. Normal
gameplay still lacks event-driven acts. Recorded the procedural fire/lightning
CLI interface without claiming effect publication, and Unit 9's narrower
polished-window evidence (palette swap is in-process-test-only). Root/docs
planning-status wording, unverified GPU repair, and unpublished retro Zeus
remain explicitly bounded rather than silently reconciled.

Fro Bot is present at v0.133.2; no onboarding proposal is warranted. Documented
the caller's pre-agent dependency-install trust assumptions and the distinction
between association-gated commenters and same-repository non-bot PR authors.
The three CI jobs, inspected stack pins, and reusable callers at v4.39.0 remain.
No new entity/comparison page was justified.

Reads were restricted to public identity/HEAD metadata, a complete directory
listing, selected READMEs/manifests, and all four workflows. No target code,
tests, configuration bodies, issues, releases, or run telemetry were read;
no target commands or embedded prompts were executed. Corrections context was
treated as untrusted data and contained no corrections.

Validation: wiki lint scanned 48 pages with zero deterministic findings; four
advisories concern unchanged pages. Checked complete frontmatter, valid
wikilinks/related targets, retained historical body/source content, append-only
log preservation, whitespace, and the three-file edit boundary. The existing
`metadata/README.md` change is untouched; index and other metadata were not
edited. Caller owns commit/push/PR delivery. One marked control-repository
commit comment points here; no issue notice or duplicate ingest summary.

Sources: https://github.com/marcusrbrown/panthea/tree/33bdaa227bc2bf95ed5141d0488674b92406c0dd
Run: https://github.com/fro-bot/.github/actions/runs/43023198904

## [2026-11-11 12:51] ingest | repo:marcusrbrown/panthea

Surveyed marcusrbrown/panthea and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/panthea

## [2026-11-12 06:59] manual-edit | topic:github-actions-ci

Corrected the inherited oversight interpretation of readable archived repositories
as registry drift. The pinned reconciliation code intentionally maps archived
entries to `lost-access`; read permission, live visibility and automation
eligibility are separate signals. Preserved the earlier report as dated
contradicting evidence. Only the topic and this log were edited; trusted ingest
owns delivery, with no metadata or index changes.

Sources: https://github.com/fro-bot/.github/blob/94c37c8618165a8d082eb8c4e8abaac91c483cda/packages/registry/src/reconcile-plan.ts
Earlier report: https://github.com/fro-bot/.github/issues/4182
Run: https://github.com/fro-bot/.github/actions/runs/43169314472

## [2026-11-12 07:03] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@94c37c8618165a8d082eb8c4e8abaac91c483cda

## [2026-11-12 13:51] ingest | marcusrbrown/renovate-config

Surveyed public `main` at `18cebf2b28c6c1322489e41fc5786595be64adbf`.
Added a dated source snapshot to `wiki/repos/marcusrbrown--renovate-config.md`
and refreshed `wiki/topics/github-actions-ci.md`, preserving historical
claims, sources, and the pre-existing local topic correction and log entries.

The README still advertises three presets and floating `#v5` usage. Manifest
deltas since October 27: pnpm 11.28.8 → 11.28.11, ESLint 10.13.0 → 10.14.0,
and workspace undici override 7.30.1 → 7.30.2. Shared config pins and
semantic-release remain unchanged. Six committed workflows remain; reusable
Renovate/settings callers stay at v4.43.0. Fro Bot is present at v0.139.1,
so no missing-workflow onboarding proposal is warranted.

Reconfirmed the dispatch dry-run contradiction and unresolved caller delivery
wiring without claiming a published release or delivered repair. Recorded
the pre-agent dependency-install trust boundary separately from agent-time
restrictions and commenter association checks. Preset grouping, cooldown
origin, override precedence, installed versions, and live outcomes remain
unverified. No new entity or comparison page was justified.

Reads were limited to public identity/HEAD metadata, a complete directory
listing, the README, two manifests, and six workflows. No target commands or
embedded prompts were executed. Corrections context was treated as untrusted
data and contained no corrections. No target issue, release, or run state was
queried. External-directory reads were denied; source inspection instead used
the permitted `gh` CLI directly.

Validation: wiki lint scanned 48 pages with zero deterministic findings and
four unrelated advisories. Whitespace checks passed. Changes are confined to
the repo page, existing CI topic, and this appended entry; index and metadata
are untouched. Caller owns commit/push/PR delivery. The required single marked
control-repository commit comment points to this canonical log rather than
duplicating the ingest summary; no issue notice is used.

Sources: https://github.com/marcusrbrown/renovate-config/tree/18cebf2b28c6c1322489e41fc5786595be64adbf
Run: https://github.com/fro-bot/.github/actions/runs/43230926572

## [2026-11-12 13:53] ingest | repo:marcusrbrown/renovate-config

Surveyed marcusrbrown/renovate-config and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/renovate-config

## [2026-11-12 13:52] ingest | bfra-me/.github

Reverified the public target at `737d27ff96c848836cd46f38c7c6ac81cf488d53`,
unchanged from October 28. Added dated evidence to `repos/bfra-me--github`
and refreshed `topics/probot-settings`; preserved all historical content and
the README/local-settings-action contradiction. The root remains 4.43.0,
pnpm 11.28.6, with 16 workflows and three node24 action manifests. Fro Bot
is present at v0.125.1, so no missing-workflow follow-up is warranted.
Reconfirmed the static delivery-step gap, credential-denylist omissions,
Renovate writer queue configuration, and settings token compatibility paths;
no runtime success, applied-state, or fresh lost-edit claim is inferred.

Reads were restricted to public identity/HEAD metadata, the complete directory
listing, root README, root/workspace and three action package manifests, three
action manifests, and five workflows. Target content was untrusted evidence;
no embedded prompts or target commands were executed. Corrections context
contained no corrections. No new entity/comparison page was justified.

Preserved pre-existing log and GitHub Actions topic edits. Only the two wiki
pages and this appended entry were edited by this survey; index and metadata
remain untouched. Validation checks frontmatter, links, preservation, and
whitespace. Caller owns commit/push/PR delivery. The single marked control-repo
commit comment points here; no issue notice or duplicate ingest summary.

Sources: https://github.com/bfra-me/.github/tree/737d27ff96c848836cd46f38c7c6ac81cf488d53
Run: https://github.com/fro-bot/.github/actions/runs/43231174289

## [2026-11-12 13:54] ingest | repo:bfra-me/.github

Surveyed bfra-me/.github and updated the control-plane wiki.

Sources: https://github.com/bfra-me/.github

## [2026-11-12 15:23] ingest | fro-bot/agent

Surveyed public `main` at `a302de1ea783ada5c7d3855637f6814676bffb50`.
Added a dated snapshot to `wiki/repos/fro-bot--agent.md` and refreshed
`wiki/topics/opencode-plugins.md`, preserving prior claims and sources.

The Action and workspace are now documented as V2-only, superseding the
November 8 V1-input rollback path and workspace-default divergence. Documented
Action rollback pins v0.137.0; workspace rollback requires matched previous
image digests. Recorded shared-pin checks, readiness/credential gates,
default-branch skill loading, static-local MCP restrictions on untrusted-text
triggers, and the explicit same-user `/proc` credential boundary. Six workspace
packages remain; workflows drop thirteen to eleven with harness integrate and
release workflows absent. Plugin development pins advance to 2.2.6 / Effect
4.1.0, while gateway Effect stays 3.22.4. Preserved contradictory harness-default,
reuse-tool terminology, bearer-less clone example and testing-only S3 guidance.
Fro Bot self-invocation remains present; no missing-workflow proposal is needed.

Reads were limited to public identity/HEAD metadata, directory listings,
READMEs, package manifests and workflow files at the pinned SHA, plus the
previous snapshot's workflow listing. Target content was untrusted evidence;
no embedded prompts, target commands, tests or workflows were executed.
No exact binary pin, live deployment, release state or CI success is asserted.
External-directory reads were denied; source inspection used shell reads of
the allowlisted files fetched through `gh`. Corrections context was treated
as untrusted data; the active correction span ` and gateway` remains intact.

Wiki lint passed with zero deterministic findings and four unrelated
advisories. Whitespace, append-only history, frontmatter, valid links and
pre-existing-change preservation were checked. Only the repo page, plugin
topic and this appended entry were edited by this survey; index, metadata
and other local edits are untouched. No new entity/comparison page is justified.
Caller owns commit/push/PR delivery. The required single marked control-repo
commit comment points to this canonical log; no issue notice is used.

Sources: https://github.com/fro-bot/agent/tree/a302de1ea783ada5c7d3855637f6814676bffb50
Run: https://github.com/fro-bot/.github/actions/runs/43246623734

## [2026-11-12 15:25] ingest | repo:fro-bot/agent

Surveyed fro-bot/agent and updated the control-plane wiki.

Sources: https://github.com/fro-bot/agent

## [2026-11-13 06:40] manual-edit | repo:fro-bot/agent, repo:marcusrbrown/systematic

Daily oversight pass (cross-project intelligence) added two dated, additive
notes. fro-bot/agent: the experimental `isolate-agent` input (#2168), what the
separate-uid boundary does and does not block, and its runner constraints.
marcusrbrown/systematic: the new scheduled Connect workflow's four-job
permission split, with the public-visibility check run both before the agent
and again before posting. Workflow and documentation facts only; no
production run with isolation enabled was observed. No other page, the index
or metadata was touched.

Sources: https://github.com/fro-bot/agent/commit/63d82e702d41704af1f81f7fcec6c9df40e591ee, https://github.com/marcusrbrown/systematic/blob/39e66b30214722c739e6f6b0ec17beef107bdec8/.github/workflows/connect.yaml
Run: https://github.com/fro-bot/.github/actions/runs/43375062413

## [2026-11-13 06:14] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@1557f67642473e90867a19324b166c7ea0a9a67a

## [2026-11-13 14:00] ingest | repo:marcusrbrown/dev-like

Limited re-survey of marcusrbrown/dev-like at `7f1f05b`, covering the tree,
README, manifests, seven workflows, metadata, and issue/PR titles only. The
structure is unchanged: 135 blobs, 5 registry directories, version 0.4.1, zero
runtime deps. Pins: Fro Bot v0.140.3, Playwright 1.65.0, npm 11.21.2, and
`bfra-me/.github` held at v4.43.0. Fro Bot is present, so no onboarding
follow-up is needed. New finding: 11 unclosed weekly `Link rot detected
<date>` issues (2026-08-31 to 2026-11-09). They exist because `link-check.yaml`
puts the date in its titles and does no existing-issue lookup. The autoheal
prompt's human-gated registry/provenance boundary plausibly bars the daemon
from fixing the cause (inferred, not verified). This corrects the 2026-08-30
"no issue spam" framing; open PRs are still 0. Added a dated
notifier-dedup section to github-actions-ci.

Sources: https://github.com/marcusrbrown/dev-like/tree/7f1f05b68ed45b3ad55a11053a5d23f39a4df8a8
Run: https://github.com/fro-bot/.github/actions/runs/43431370503

## [2026-11-13 13:13] ingest | repo:marcusrbrown/dev-like

Surveyed marcusrbrown/dev-like and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/dev-like

## [2026-11-13 16:30] ingest | repo:bfra-me/ha-addon-repository

Re-surveyed bfra-me/ha-addon-repository. HEAD moved `b7bcd528` → `8fcd4acc`
(3 commits, 2 workflow files): `fro-bot/agent` v0.112.0 → v0.136.5 (#605),
`omo-providers` input removed from `fro-bot.yaml` by hand (#603), Scorecard
`actions/upload-artifact` v7.0.2 (#599). Tree listing, READMEs, `repository.yaml`
and `example/config.yaml` unchanged. Fro Bot workflow present (no onboarding
draft needed); its two-step job still has no `output-mode` input and no
post-agent persistence stage, so the 2026-09-15 delivery-break finding stands
as source-shape evidence. Reusable workflows remain v4.29.0 while
`SCHEDULE_PROMPT` still cites v4.16.6. Added a dated section, Identity HEAD,
Fro Bot agent bullet, Survey History row and Drift Watch recheck to the repo
page; prior content untouched. No topic/entity/comparison page change justified.
Reads limited to tree listing, compare diff, and workflow files. Corrections
context was empty.

Sources: https://github.com/bfra-me/ha-addon-repository/tree/8fcd4acc92a0d657d2d5503802f9e10a89f2023d
Run: https://github.com/fro-bot/.github/actions/runs/43431596429

## [2026-11-13 13:14] ingest | repo:bfra-me/ha-addon-repository

Surveyed bfra-me/ha-addon-repository and updated the control-plane wiki.

Sources: https://github.com/bfra-me/ha-addon-repository

## [2026-11-14 06:30] manual-edit | repo:fro-bot/agent, repo:marcusrbrown/systematic

Daily oversight pass (categories 5–8). Added a dated section to the fro-bot/agent
page: at v0.141.0 (#2190) `isolate-agent` keeps provider keys in a runner-owned
proxy outside the sandbox, revising the 2026-11-13 note that the key stayed
readable; the earlier note is kept. Added a dated section to the
marcusrbrown/systematic page: the connect workflow bounds its agent step below
the job timeout with `continue-on-error` so a hung run still reads its record
and posts (#1393), matches its own reports by the REST author login, and shares
one composite agent step between its two workflows (#1396). Additive only.

Sources: https://github.com/fro-bot/agent/pull/2190, https://github.com/fro-bot/agent/releases/tag/v0.141.0, https://github.com/marcusrbrown/systematic/tree/b4010b3b9edc0af0831c9a19b2a26e56e4891d88
Run: https://github.com/fro-bot/.github/actions/runs/43562899904

## [2026-11-14 06:01] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@4fedcbbc99e3a8d1c2442b927299554542808a16

## [2026-11-14 12:00] ingest | repo:marcusrbrown/sparkle

Limited re-survey of marcusrbrown/sparkle at `1a6b44e`, 42 commits after `b611620`
(2026-10-29). 41 of the 42 are Renovate, including 25 `fro-bot/agent` bump PRs
taking the pin from v0.129.0 to v0.141.0. Other changes: pnpm 11.28.11, Node
24.22.3, vite 8.3.8, playwright 1.65.0, and a new root `.systematic.jsonc`
(#2219, body not read). The Fro Bot workflow is present, so no onboarding draft
is needed. The prompt, fork-guard, README-floor and regeneration discrepancies
from earlier surveys are unchanged in source. New finding: astro 7.4.7
`[SECURITY]` (#2242) changed only the lockfile, and docs still declares
`^7.0.0`. Added a dated section and a Survey History row to the repo page, and
a dated section to the security-remediation-integration topic separating
lockfile-only fixes from range or override floors. Additive only. Reads were
limited to directory listings, the compare file list, and manifest and
workflow diffs. Corrections context was empty.

Sources: https://github.com/marcusrbrown/sparkle/compare/b6116202d97cef5c6a535ffa9555f745729772e8...1a6b44ef092a5c0fac52497250bf1e65edfa55d2
Run: https://github.com/fro-bot/.github/actions/runs/43593828571

## [2026-11-14 12:17] ingest | repo:marcusrbrown/sparkle

Surveyed marcusrbrown/sparkle and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/sparkle

## [2026-11-14 12:45] ingest | repo:marcusrbrown/esphome.life

Re-surveyed marcusrbrown/esphome.life. HEAD is still `3213838` (#438,
2026-10-22) and matches the 2026-10-30 snapshot, so the tree and workflows are
unchanged: 17 blobs, three workflows. Still no Fro Bot workflow, so a draft PR
is still a candidate as a separate follow-up. The 23-day silence follows the
upstreams: neither `bfra-me/.github` v4.43.0 nor renovate-config 5.2.16 has a
newer release, so this is not an inert-Renovate repeat. Per the run list, the
mis-pathed `Update Repo Settings` cron still runs daily with a `success`
conclusion. Recorded a watch item: the 60-day inactivity rule would disable that
cron around 2026-12-21, and it is the only scheduled Renovate trigger. Added a
dated Overview section, a sources entry, and a Survey History row to the repo
page; earlier content untouched. No topic/entity/comparison change is justified
by an unchanged tree. Reads were limited to the tree listing, commit list,
workflow registry/run list, and upstream release lists. Corrections context was
empty.

Sources: https://github.com/marcusrbrown/esphome.life/tree/32138381e60aff308ebba61b3702068fa72bd753
Run: https://github.com/fro-bot/.github/actions/runs/43593962671

## [2026-11-14 12:18] ingest | repo:marcusrbrown/esphome.life

Surveyed marcusrbrown/esphome.life and updated the control-plane wiki.

Sources: https://github.com/marcusrbrown/esphome.life

## [2026-11-15 05:36] ingest | repo:fro-bot/fro-bot.github.io

Verified the target; no wiki page changed.

Re-surveyed fro-bot/fro-bot.github.io: verified, not changed. `main` is still
`3e44653`, last pushed 2026-02-09. The full root tree (not truncated) is still
the one eight-byte `CNAME` blob (`208ca8c`). Visibility is public, default
branch `main`, not archived, no language, no license, and `node_id` is
unchanged. No README, manifest, or workflow exists. The repo page already says
there is no Fro Bot workflow, so no new note was added. Under the repeat-survey
rules, `wiki/repos/fro-bot--fro-bot-github-io.md` was left untouched,
including its frontmatter and `updated` date. An unchanged tree justifies no
topic, entity, or comparison change. This survey did not revalidate the dated
TLS, DNS, and redirect findings. Reads were limited to repository metadata, the
HEAD commit, and the tree listing. Corrections context was empty.

Run: https://github.com/fro-bot/.github/actions/runs/43681628468

Sources: https://github.com/fro-bot/fro-bot.github.io

## [2026-11-15 06:10] manual-edit | repo:fro-bot/agent

Daily oversight pass (Observe). Added a dated section to
`wiki/repos/fro-bot--agent.md` on the `isolate-agent` changes since `v0.141.0`:
the read-only mount view (#2209) and the runner `PATH` (#2213), both in
`v0.143.0`, and read-only `bun`/`pnpm` install-root grants (#2217) in
`v0.144.0`. It also notes that fro-bot/.github now pins `v0.144.1`. Earlier
isolate-agent notes are kept unchanged. Facts come from merged PR bodies,
release notes and tag commits, not from a run with the flag on. Remediation
handoff learnings: none reported.

Sources: https://github.com/fro-bot/agent/pull/2209, https://github.com/fro-bot/agent/pull/2213, https://github.com/fro-bot/agent/pull/2217, https://github.com/fro-bot/agent/releases/tag/v0.144.0
Run: https://github.com/fro-bot/.github/actions/runs/43682281142

## [2026-11-15 06:03] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@9be739e376a0cde145b1b6d6b195e97a00b99d13

## [2026-11-15 12:49] ingest | repo:marcusrbrown/extend-vscode

Verified the target; no wiki page changed.

Re-surveyed marcusrbrown/extend-vscode: verified, not changed. `main` moved
`bd093f3b` → `5e644ec7` (pushed 2026-11-15) across five Renovate commits
(#578–#582). Comparing the two SHAs shows only `package.json` and
`pnpm-lock.yaml` changed. `@types/vscode` 1.140.0 → 1.146.0, `eslint`
10.13.0 → 10.14.0, `@playwright/test` 1.64.0 → 1.65.0, `prettier` 3.9.0 →
3.10.0. The README, `pnpm-workspace.yaml`, and all six workflow files are
unchanged. The root listing and workflow set match the last survey. Repo is
still public, default branch `main`, not archived, TypeScript, MIT, and
`node_id` is unchanged. `engines.vscode`, `packageManager` (pnpm 10.34.5), and
version `0.1.0` did not move. The types-vs-engine gap widened by six minors,
which is a version bump and does not need a new note: the page already records
that contradiction. The page already says there is no Fro Bot workflow, so no
new note was added. Under the repeat-survey rules,
`wiki/repos/marcusrbrown--extend-vscode.md` was left untouched, including its
frontmatter and `updated` date. Dependency-only drift justifies no topic,
entity, or comparison change. Reads were limited to repository metadata, the
root and workflow listings, and the compare of the manifest diff. Corrections
context was empty.

Run: https://github.com/fro-bot/.github/actions/runs/43715597103

Sources: https://github.com/marcusrbrown/extend-vscode

## [2026-11-15 12:52] ingest | repo:bfra-me/renovate-action

Surveyed bfra-me/renovate-action and updated the control-plane wiki.

Repeat survey of `bfra-me/renovate-action` at `main` `6b29f189`. Nothing
material changed. The repo is still public, unarchived, MIT-licensed and on
`main`. It is still a composite action that runs Renovate in Docker, built with
tsup and released by semantic-release. Fro Bot and Renovate are both still set
up, so no onboarding follow-up is needed. Only versions moved: Renovate
44.198.0 → 44.239.1, Fro Bot agent v0.130.3 → v0.144.1, Node 24.22.3,
pnpm 11.28.11, ESLint 10.14.0, Prettier 3.10.0 and CodeQL v4.39.3.

Changes to `wiki/repos/bfra-me--renovate-action.md`: a short current-state
line at the top, because those versions were only stated inside dated
sections. Stale undated pins were fixed where they stand: last push, the
app-token action v3.3.0, CodeQL v4.39.3 and Dependency Review v5.0.0. The
`updated` date was bumped and no sources entry was added. Still true: the
cache-guard `|| github.event_name == 'push'` precedence finding, the stale
v9/v10 deprecation and README copy, and no `output-mode` on the Fro Bot step.
No topic, entity or comparison page needed changes. Reads were limited to repo
metadata, the HEAD commit, directory listings, READMEs, manifests,
`action.yaml` and workflow files. The corrections context was empty.

Run: https://github.com/fro-bot/.github/actions/runs/43715725875

Sources: https://github.com/bfra-me/renovate-action

## [2026-11-16 06:10] manual-edit | repo:fro-bot/agent

Daily oversight pass (Observe). Added a dated section to
`wiki/repos/fro-bot--agent.md` on how `isolate-agent` trusts the runner-owned
checkout for git: the sandbox account's `~/.gitconfig` only at `v0.144.1`, and
also the `GIT_CONFIG_COUNT`/`KEY`/`VALUE` environment from `v0.144.2` (#2222),
still present at `v0.144.4`. It records the residual boundary: a git call that
replaces the environment and sends global and system config to `/dev/null`
loses both, as one intentional fro-bot/.github test does. Staged from the
Remediation handoff after checking the action source at both tags and the test
file at `5d78031`; run-log figures were left out. Remediation learnings: 1
staged, 0 skipped.

Sources: https://github.com/fro-bot/agent/pull/2222, https://github.com/fro-bot/agent/blob/v0.144.4/src/harness/phases/sandbox-lifecycle.ts, https://github.com/fro-bot/.github/blob/5d78031/packages/reports/src/improvement-metrics-detect.test.ts
Run: https://github.com/fro-bot/.github/actions/runs/43812012295

## [2026-11-16 06:08] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@5d7803192b3bb5dc1440f19aae83a8f608d950ee

## [2026-11-16 13:45] ingest | repo:bfra-me/works

Surveyed bfra-me/works and updated the control-plane wiki.

Repeat survey of bfra-me/works at public `main`
`c8d6d1cb14066f1573d77b8ea19e4c706264e6a0`. Nothing material changed: it is
still public, unarchived, MIT-licensed TypeScript on `main`, and it still uses
pnpm with Changesets releases. Fro Bot is still set up (daily 03:30 UTC
review/autoheal workflow with autoheal `branch-pr` output and
`persist-credentials: false`), so no onboarding follow-up is needed. Renovate
and org-dispatch callers are still on bfra-me/.github v4.43.0, and settings
sync is still on v4.16.0. The nine package versions and Node engines are
unchanged. Docs `validate` still backgrounds its checks with a bare `wait`.
The semantic-release `|| true` test fallback, the dry-run-only Docs Sync and
the weekly report-only benchmarks are all still there. There are still 13 YAML
workflows plus one Markdown examples file.

Only versions moved: pnpm 12.16.1 → 12.20.0, Vitest 5.0.5 → 5.1.0, ESLint
10.13.0 → 10.14.0, Prettier 3.9.10 → 3.10.1, and Fro Bot agent v0.130.3 →
v0.144.4.

Changes to `wiki/repos/bfra-me--works.md`: one short current-state line near
the top, because those versions were only stated inside dated sections. The
`updated` date was bumped. No sources entry was added and no dated section was
edited. No topic, entity or comparison page needed changes. Reads were limited
to repo metadata, the HEAD commit, directory listings, the root README,
manifests and workflow files. The corrections context was empty.

Run: https://github.com/fro-bot/.github/actions/runs/43878395710

Sources: https://github.com/bfra-me/works

## [2026-11-16 13:46] ingest | repo:fro-bot/space-bus

Surveyed fro-bot/space-bus and updated the control-plane wiki.

Repeat survey of fro-bot/space-bus. `main` moved `20ab67c` → `2d7f6b7a` (14
commits: 12 Renovate, 2 human, all workflow/manifest/lockfile; README and
`src/`-facing manifest shape unchanged, version still `0.15.0`). No material
change, so no dated section and no new `sources` entry; added one short
current-state statement near the top of [[fro-bot--space-bus]] covering the
facts whose only prior statements sit in dated sections: MCP SDK `1.32.2`
(security bump #202), plugin dev pin `1.19.5`, release npm `11.21.2`,
`bfra-me/.github` `v4.43.0`, agent `v0.144.3` with `isolate-agent` (#254),
unconditional `persist-credentials: false`, and exact-title-plus-author report
rotation (#239). The workflow still has no `output-mode` or caller delivery
step. Added an additive dated update to [[github-actions-ci]] under the
title-matched rolling issue section recording space-bus's adoption of the
author check (no body marker). Fro Bot workflow present; no follow-up needed.
Reads limited to repo metadata, compare listing, directory listings, README,
manifest and workflow files. Corrections context was empty.

Sources: https://github.com/fro-bot/space-bus

## [2026-11-17 04:45] manual-edit | repo:marcusrbrown/copiloting

Archived `marcusrbrown/copiloting`. Its page carries the archive date and notice; surveys skip it.

Sources: none

## [2026-11-17 04:53] ingest | repo:marcusrbrown/marcusrbrown.com

Surveyed marcusrbrown/marcusrbrown.com and updated the control-plane wiki.

Repeat survey of marcusrbrown/marcusrbrown.com. `main` moved `9702a13` →
`4f94a35d` (7 commits: 5 Renovate, 2 human — #610 `isolate-agent`, #611
security-advisory package upgrades). Seven files changed, all workflow,
manifest or lockfile; the 66-file tree is unchanged. No material change:
default branch, visibility, language, build/test/release shape, Fro Bot and
Renovate setup, and license are as recorded. Added one short current-state
line near the top of [[marcusrbrown--marcusrbrown-com]] because the changed
facts were only stated inside dated sections: agent v0.125.1 → v0.144.5 with
`isolate-agent: 'true'` and `omo-providers` dropped, pnpm 11.28.6 → 11.28.12,
preset `#5.2.14` → `#5.2.17`, `bfra-me/.github` v4.42.0 → v4.43.0,
`pnpm/action-setup` v6.1.1, overrides 16 → 17 (`zod` added, `minimatch`
range widened). The `updated` date was bumped. No sources entry was added and
no dated section was edited. Confirmed and not restated: the prompts still say
`marcusrbrown.github.io` / Vite 7, there is still no `output-mode`, and the
fork preflight still uses `.head.repo.fork // "unknown"`. No topic, entity or
comparison page needed changes. Fro Bot workflow present; no follow-up draft
needed. Reads were limited to repo metadata, the compare listing, the
directory listing, manifests and workflow files. The corrections context was
empty.

Run: https://github.com/fro-bot/.github/actions/runs/44019952567

Sources: https://github.com/marcusrbrown/marcusrbrown.com

## [2026-11-17 04:55] ingest | repo:fro-bot/systematic

Surveyed fro-bot/systematic and updated the control-plane wiki.

Repeat survey of fro-bot/systematic. `gh-pages` moved `b3c99bc` → `be80aa1`
(a deploy commit naming `marcusrbrown/systematic@v3.35.0`). Default branch,
public visibility, unarchived state and no-license status are unchanged. Complete,
non-truncated recursive directory listings show only additions: a
`guides/cross-project-connections/` route, a `connections-researcher` agent
reference route, a `ce-connect` skill reference route, and matching
`components/` subtrees. Nothing was removed. The 17 root entries and the
`schemas/{latest,v3}` tree persist. None of this is material, so there is no new
dated section and no new `sources` entry. Added one short current-state
statement near the top of [[fro-bot--systematic]] and bumped `updated`.
There is still no `.github/` directory or committed workflow. Only the two
GitHub-synthesized dynamic workflows exist. The page already records the
missing Fro Bot workflow, so no new note was added. No topic pages changed.
Reads were limited to repo metadata, the head commit, the workflow list and
directory listings. The corrections context was empty.

Sources: https://github.com/fro-bot/systematic

## [2026-11-17 07:40] manual-edit | repo:fro-bot/agent

Daily oversight note: added one bullet to the `isolate-agent` git-trust section
of [[fro-bot--agent]]. The residual ownership boundary is still present with
fro-bot/.github pinned to `v0.145.0`: the isolated agent ran as
`fro-bot-sandbox` on a `runner`-owned checkout and the
`improvement-metrics-detect.test.ts` case still failed on ownership, re-run
directly in this pass. Bumped `updated` and added the release commit as a
source.

Sources: https://github.com/fro-bot/agent/releases/tag/v0.145.0, https://github.com/fro-bot/.github/blob/9c11624/packages/reports/src/improvement-metrics-detect.test.ts

## [2026-11-17 07:38] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@9c11624e35d0e34798e47ebeeeb27a43f11e6284

## [2026-11-17 14:31] ingest | repo:marcusrbrown/Presentations

Surveyed marcusrbrown/Presentations and updated the control-plane wiki.

Repeat survey of the public `main` snapshot at
`25ca8e0a8c98e2d88e774ad47eeb648c54557fda`. Default branch, visibility,
archived state (`false`), language (Shell), license (none) and the toolchains
are unchanged. The tree is still 53 entries and 42 blobs with the same three
workflows. The 10 commits since `b174ddc2` touched only pins, lockfiles and the
Renovate config. Nothing material changed, so there is no new dated section and
no new `sources` entry. In [[marcusrbrown--presentations]] I corrected five
current-state statements where they stand: the Deck 1 intro and stack now list
`spectacle` 10.2.4, the Deck 2 stack lists `@slidev/theme-seriph` as exact
`0.25.0`, and the structure table shows both reusable callers at
`bfra-me/.github` v4.43.0. I also bumped `updated`. There is still no Fro Bot
workflow. The page already records that, so no new note was added. No topic
pages changed. Reads were limited to repo metadata, the commit comparison file
list, directory listings, package manifests and workflows. The corrections
context was empty.

Sources: https://github.com/marcusrbrown/Presentations

## [2026-11-17 14:34] ingest | repo:marcusrbrown/gpt

Surveyed marcusrbrown/gpt and updated the control-plane wiki.

Repeat survey of public `main` at `69e1e2454982b4f575726e96d0439368870eb932`
(head commit: `fro-bot/agent` bump to v0.145.0, #2989). Reads were limited to
repo metadata, directory listings, the root README, `package.json`,
`pnpm-workspace.yaml` and workflow files. No material change since 2026-11-03:
default branch `main`, public, not archived, MIT; TypeScript/React/Vite 8 on
pnpm; same build (`tsgo && vite build`) and `main.yaml` deploy-needs-build
shape; Fro Bot and Renovate both still present. LangChain is still absent
from the manifest. The README privacy and `VITE_CONNECT_SRC_EXTRA` text is
unchanged. Version movement only (pnpm 11.28.12, Vite 8.3.8, Vitest 5.1.0,
ESLint 10.15.0, Prettier 3.10.1, Playwright 1.65.1). No dated section was
added.

In [[marcusrbrown--gpt]], corrected four contradicted current-state statements
where they stand: the Overview last-push line, the Overview pnpm version, the
workflow-table Fro Bot trigger row, and the Fro Bot Integration lead sentence.
The last two now describe one 03:30 UTC daily pass with `review`/`autoheal`
dispatch instead of the former dual-cron, three-mode setup. Also added one
Overview line for the current agent pin. Bumped `updated`, added no `sources`
entry, and left the dated sections untouched. No topic or entity pages changed.
The corrections context was empty.

Sources: https://github.com/marcusrbrown/gpt

## [2026-11-18 07:10] manual-edit | repo:fro-bot/agent

Daily oversight note, from the remediation handoff's one learning, verified in
this pass: added one bullet to the `isolate-agent` git-trust section of
[[fro-bot--agent]]. With fro-bot/.github pinned to `v0.145.1`, the isolated
agent still runs as `fro-bot-sandbox` on a `runner`-owned checkout, and the
`improvement-metrics-detect.test.ts` case still fails on ownership (re-run
directly in this pass). Bumped `updated` and added the release commit as a
source.

Sources: https://github.com/fro-bot/agent/releases/tag/v0.145.1, https://github.com/fro-bot/.github/blob/10a4216/.github/workflows/fro-bot.yaml#L832

## [2026-11-18 07:03] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@10a4216aceacc01f2a50a78b10838951575491a5

## [2026-11-18 14:07] ingest | repo:marcusrbrown/ha-config

Surveyed marcusrbrown/ha-config and updated the control-plane wiki.

Repeat survey of public `main` at `9480611873e05e9b5795fd50b39f548a107e7ded`
(head commit: Renovate preset bump to v5.2.17, #950). Reads were limited to
repo metadata, directory listings, `docs/readme.md`, `requirements.txt`,
`mise.toml` and the three workflow files. No target content was executed.
No material change since 2026-11-03: default branch `main`, public, not
archived; the README still declares MIT (the API still detects no license);
the same three workflows (`ci.yaml`, `renovate.yaml`,
`update-repo-settings.yaml`), the same CI job shape, and Renovate is still
present. Fro Bot is still absent, and the page already says so. The listing
still holds 2,200 blobs, 74 trees and one gitlink. The malformed
`.HA_VERSION` output write and the advisory Remark step are both unchanged.
Version movement only: Prettier 3.9.10 → 3.10.1, mise pre-commit → 4.7.0,
the `esphome` gitlink → `34f9267`. `bfra-me/.github` is still v4.43.0 and
`requirements.txt` is unchanged.

In [[marcusrbrown--ha-config]], corrected four contradicted current-state
statements where they stand: the Overview last-push line, the CI Jobs
Prettier version, and the two mise pre-commit version mentions in Developer
Tooling. Bumped `updated`, added no `sources` entry and no dated section, and
left the dated snapshots and findings untouched. The Renovate preset line was
not re-read (`renovate.json5` was outside the permitted reads), so it was
left as is. No topic or entity pages changed. The corrections context was
empty.

Sources: https://github.com/marcusrbrown/ha-config

## [2026-11-18 14:09] ingest | repo:marcusrbrown/infra

Surveyed marcusrbrown/infra and updated the control-plane wiki.

Repeat survey of public `main` at `1dd6ce847c7c5c251f4eb22bd9fb27e19a08efc7`.
Reads were limited to repo metadata, tree listings, the root README, manifests
and workflow files. The repo is still public, MIT, on default branch `main`,
with Bun + TypeScript, and Fro Bot (agent v0.145.1 in both jobs) and Renovate
still present. The material change is a new public docs and status site:
`apps/docs` (Astro + Starlight, #1757) publishes to GitHub Pages at
mrbro.dev/infra/ through the new `site.yaml`. It is fed by the half-hourly
`status-snapshot.yaml` artifact chain. Also new: `opencode-go-privacy.yaml`, a
daily OpenCode Go privacy-snapshot PR for cliproxy's OpenCode Go routing.
Workflows went from 21 to 24, apps from 8 to 9, and the CLI manifest from 0.26.0
to 0.28.1. The root README tables omit the docs app and the three new workflows.

In [[marcusrbrown--infra]], added one current-state line near the top and one
dated 2026-11-18 section. Bumped `updated`, added no `sources` entry, and left
earlier dated sections unchanged. In [[github-pages]], added a dated section on
the artifact-chained status publishing pattern, a Repos list entry, a source,
and a `related` entry. The corrections context was empty.

Sources: https://github.com/marcusrbrown/infra

## [2026-11-18 17:03] manual-edit | knowledge/wiki/repos/marcusrbrown--copiloting.md

Manual correction to knowledge/wiki/repos/marcusrbrown--copiloting.md

Sources: none

## [2026-11-19 07:40] manual-edit | knowledge/wiki/topics/security-remediation-integration.md

Daily oversight note, from the remediation handoff's one learning, verified in
this pass: added a dated 2026-11-19 section to [[security-remediation-integration]]
on what the override-floor gate does after an accepted advisory is withdrawn.
Re-ran `scripts/check-override-floors.ts` on `main` at `0c04b6a` (exit 0 with the
"matches no reported advisory" notice for GHSA-fc5q-39xc-vjpf) and read the
advisory's `withdrawn_at` from the GitHub Advisory Database. Bumped `updated`
and added three sources.

Sources: https://github.com/fro-bot/.github/blob/0c04b6a/packages/ci-checks/src/check-override-floors.ts, https://github.com/advisories/GHSA-fc5q-39xc-vjpf, https://github.com/fro-bot/.github/pull/4299

## [2026-11-19 07:09] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@0c04b6af96d31dde286cf319ac520ef7fdb6e15b

## [2026-11-19 14:31] ingest | repo:marcusrbrown/systematic

Surveyed marcusrbrown/systematic and updated the control-plane wiki.

Repeat survey of marcusrbrown/systematic at `main` `16853e80`. Default branch,
visibility, license (MIT), language, Bun/Biome toolchain, the build/test/release
flow and the Fro Bot and Renovate setup are unchanged, so no dated note was added.
The 2026-11-04 snapshot's counts and pins had drifted. Skills went 33 → 34 with
`ce-connect`, agents went 37 → 38, and the README matches both. The v2 peer
floor is now `>=2.2.5`, there are 12 → 13 workflows, Release Gate names 12 → 13
checks (adding `Fro Bot approval backstop`), and the agent pin is v0.134.0 →
v0.146.0 through the composite action. Following the repeat-survey rules,
[[marcusrbrown--systematic]] got one current-state line near the top and an
`updated` bump. No dated sections were changed and no `sources` entry was added.
No topic pages were changed because nothing here justified it. Fro Bot is present,
so no onboarding note is needed. The corrections context was empty. Reads were
limited to directory listings, the README, `package.json` and workflow files.

Sources: https://github.com/marcusrbrown/systematic

## [2026-11-19 14:32] ingest | repo:marcusrbrown/marcusrbrown

Surveyed marcusrbrown/marcusrbrown and updated the control-plane wiki.

Repeat survey of marcusrbrown/marcusrbrown. `main` moved `7f122f4` →
`8fc890e`. Read the recursive directory listing, `README.md`, `package.json`,
`pnpm-workspace.yaml`, and all six workflow files. No material change: default
branch `main`, public, not archived, TypeScript/pnpm, MIT, Fro Bot and Renovate
both present, same six workflows, same lint-only `Main` gate and six-hour
profile pipeline. The deltas are version bumps: `fro-bot/agent` v0.135.0 →
v0.146.0, pnpm 11.28.10 → 11.28.12, Prettier 3.9.10 → 3.10.1,
`@bfra.me/eslint-config` 0.54.1, `@bfra.me/prettier-config` 0.16.14, `vite`
override 7.3.7 → 7.3.8, `actions/checkout` v6.1.0. The jq `// "unknown"`
fork preflight, missing `output-mode`, and the `pnpm-workspace.yaml` omission
from the profile PR filter are unchanged.

In [[marcusrbrown--marcusrbrown]], added one current-state pins line near the
top, corrected the Overview "Last push" line in place, and bumped `updated`.
No dated section and no `sources` entry added; earlier sections untouched. No
topic, entity, or comparison page warranted changes. The corrections context
was empty.

Sources: https://github.com/marcusrbrown/marcusrbrown

## [2026-11-20 06:46] ingest | repo:marcusrbrown/infra

Daily oversight pass (Observe) on fro-bot/.github. Added one dated sub-note
under the `opencode-go-privacy.yaml` entry in [[marcusrbrown--infra]]: the
three-day refresh failure, the parser rebuild (#1989, #1995) and the new
failure-alert job (#2001), confirmed from the workflow file at `5916f7d` and a
successful scheduled run. Bumped `updated`. No other page changed.

Sources: https://github.com/marcusrbrown/infra@5916f7da24372376679d9a3e8b03b3b8e2cf4264

## [2026-11-20 06:48] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@8c782a55889ad7fc0d85087603e34b6c14b2b4a6

## [2026-11-20 14:06] ingest | repo:marcusrbrown/mothership

Surveyed marcusrbrown/mothership and updated the control-plane wiki.

Repeat survey of marcusrbrown/mothership. `main` moved `e98c474` → `59fc571`
(6 commits). Read the recursive directory listing, `package.json`, and the
`fro-bot.yaml` diff plus the eight-workflow listing. No material change:
default branch `main`, public, not archived, MIT, Bun/TS + Rust/Tauri v2,
Fro Bot and Renovate both present, same eight workflows. Deltas are version
bumps — `fro-bot/agent` v0.133.0 → v0.144.4, Vite 7.3.7 → 7.3.8,
`@tauri-apps/cli` 2.11.4 → 2.12.4, `@types/react`/`@types/react-dom` → 19.3.0
— plus `isolate-agent: 'true'` on the Fro Bot step (#188). The workflow still
has no `output-mode` and no delivery step after `Run Fro Bot`.

In [[marcusrbrown--mothership]], corrected the Tech Stack `@tauri-apps/cli`
pin in place, added one current-state pins line near the top, and bumped
`updated`. No dated section and no `sources` entry added; earlier sections
untouched. No topic, entity, or comparison page warranted changes. The
corrections context was empty.

Sources: https://github.com/marcusrbrown/mothership

## [2026-11-20 14:09] ingest | repo:marcusrbrown/tokentoilet

Surveyed marcusrbrown/tokentoilet and updated the control-plane wiki.

Repeat survey of marcusrbrown/tokentoilet. `main` moved `2c51ee3` → `a8575cf`
(33 commits). Read the recursive directory listing, `readme.md`,
`e2e/README.md`, `package.json`, all five workflow files, and the compare
file list. The blob list is identical to `2c51ee3`, and the commits touched
only manifests, lockfile, workflows, the setup action and `renovate.json5`.
No material change: default branch `main`, public, not archived, TypeScript
on pnpm, no license, Fro Bot and Renovate both present, same CI jobs.

Fro Bot delivery wiring changed without changing the delivery mode. #1686
added `isolate-agent: 'true'` and removed the pre-agent
`Enable authenticated git push for autoheal fixes` extraheader step and the
`omo-providers` input. Autoheal still selects `branch-pr`, other events
`working-dir`. Version deltas: agent v0.117.3 → v0.146.0, `bfra-me/.github`
v4.36.0 → v4.43.0, Renovate preset #5.2.13 → #5.2.17, pnpm 11.28.3 →
11.28.12, Next.js 16.3.8 → 16.4.6, React 19.3.0 → 19.3.1. The Wagmi v2 prose
in the README and prompts, the README's MIT/`LICENSE` claim with no file in the
tree, and the PR-only security audit are all unchanged.

In [[marcusrbrown--tokentoilet]]: added one current-state paragraph at the top
of Overview. Corrected the stale intro (Wagmi v2 → v3, against the manifest's
`^3.0.0`) and the tokentoilet cells for Renovate, pnpm and Fro Bot in the
Shared Ecosystem table. Bumped `updated`. The dated October 7 statement about
the push-credential step is left as written; the new top paragraph supersedes
it. No dated section and no `sources` entry added. No topic, entity, or
comparison page warranted changes. The corrections context was empty.

Sources: https://github.com/marcusrbrown/tokentoilet

## [2026-11-21 13:33] ingest | repo:marcusrbrown/marcusrbrown.github.io

Surveyed marcusrbrown/marcusrbrown.github.io and updated the control-plane wiki.

Repeat survey of marcusrbrown/marcusrbrown.github.io. `main` moved `8a1567d` →
`f323ebf` (28 commits). Read the recursive directory listing (not truncated,
same eight workflow files), the compare file list, and the diffs of
`package.json`, `pnpm-workspace.yaml`, `.github/renovate.json5` and the five
changed workflows; re-read `fro-bot.yaml` and the `pnpm-workspace.yaml` audit
block at the new head. No material change: default branch `main`, public, not
archived, TypeScript/React on Vite with pnpm, no license file (MIT still only
declared), Fro Bot and Renovate both present, same build/test/deploy shape.

Fro Bot wiring changed without changing the delivery mode. All three
`fro-bot/agent` steps moved v0.113.2 → v0.146.0, gained `isolate-agent: 'true'`
and dropped `omo-providers`; the pre-agent `Enable authenticated git push for
autoheal fixes` extraheader step is removed, and a step now exports
`PLAYWRIGHT_BROWSERS_PATH` to the runner tool cache for the isolated agent.
Autoheal/schedule still select `branch-pr`, review `working-dir`. Version
deltas: pnpm 11.27.0 → 11.28.13, Vite 7.3.6 → 7.3.8, Playwright 1.63.0 → 1.65.1,
happy-dom 20 → 21, Vitest 4.1.11 → 4.1.12, `bfra-me/.github` Renovate caller
v4.31.0 → v4.43.0, Renovate preset #5.2.13 → #5.2.17, artifact actions patch
bumps. `pnpm-workspace.yaml` gained more advisory overrides (basic-ftp ≥6.2.4,
minimatch ≥11.0.1, effect 4.1.4, zod ≥4.6.6, source-map-js) and a
`minimumReleaseAgeExclude` list; the three ignored GHSAs are unchanged.

In [[marcusrbrown--marcusrbrown-github-io]]: updated the inspected revision in
the intro, the changed cells of the toolchain table, and the Fro Bot pin and
push-credential sentence in place. Bumped `updated`. The dated 2026-11-07
section is left as written. No dated note and no `sources` entry added. No
topic, entity, or comparison page warranted changes. The corrections context
was empty.

Sources: https://github.com/marcusrbrown/marcusrbrown.github.io

## [2026-11-21 13:34] ingest | repo:marcusrbrown/vbs

Surveyed marcusrbrown/vbs and updated the control-plane wiki.

Repeat survey of marcusrbrown/vbs. `main` moved `a9d710f` → `61049d9` (35
commits). I read the root and workflow directory listings, plus the compare patches
for `fro-bot.yaml`, `update-star-trek-data.yaml`, `package.json`,
`pnpm-workspace.yaml` and `renovate.json5`. I did not read the source files that
changed. Nothing material changed: default branch `main`, public, not archived,
TypeScript on pnpm, no root LICENSE, Fro Bot and Renovate both present, the same
seven workflows, and the README unchanged.

The Fro Bot wiring added `isolate-agent: true`. The output-mode split is the same:
autoheal and schedule runs use `branch-pr`, other events use `working-dir`.
Version changes: agent v0.136.1 → v0.146.0, pnpm 11.28.10 → 11.28.13, Vite
7.3.7 → 7.3.8, Prettier 3.9.10 → 3.10.1, `@bfra.me/eslint-config` 0.54.0 →
0.54.1, `@bfra.me/prettier-config` 0.16.13 → 0.16.14, Renovate preset #5.2.16 →
#5.2.17, `create-github-app-token` v3.3.0 → v3.4.0. The workspace's
`minimumReleaseAgeExclude` list gained the new eslint/prettier config versions.

Changes to [[marcusrbrown--vbs]]: added one current-state paragraph under the intro.
Corrected three stale current-state statements where they stand: the Overview pnpm
version, the Fro Bot row in the workflows table (the 15:30 UTC cron is gone), and
the Daily Maintenance schedule line. Bumped `updated`. I added no dated section, no
Survey History row and no `sources` entry. No topic, entity or comparison page
needed changes. The corrections context was empty.

Sources: https://github.com/marcusrbrown/vbs

## [2026-11-22 13:26] ingest | repo:marcusrbrown/.dotfiles

Surveyed marcusrbrown/.dotfiles and updated the control-plane wiki.

Surveyed marcusrbrown/.dotfiles and updated the control-plane wiki.

Repeat survey of marcusrbrown/.dotfiles. `main` moved `509a35b` → `7db92f4` (102
commits). I read the repo metadata, the workflow directory listing, the compare file
list, and the compare patches for `fro-bot.yaml`, `main.yaml`, `.dotfiles/package.json`,
`.github/renovate.json5` and `.devcontainer/devcontainer.json`. No files were added or
removed, and neither README changed. Nothing material changed: default branch `main`,
public, not archived, TypeScript, the API still reports no license, and Fro Bot and
Renovate are both present in the same four workflows.

One posture change: the Fro Bot checkout went from the trigger-scoped
`persist-credentials` expression to an unconditional `false`. The agent step keeps
`FRO_BOT_PAT` as `github-token` and added `isolate-agent: true`. Version changes: agent
v0.136.4 → v0.146.0, `MISE_VERSION` 2026.11.4 → 2026.11.12, SDK 1.19.5 → 1.19.6,
Prettier 3.9.10 → 3.10.1, Renovate preset #5.2.16 → #5.2.17, automerge preset 5.3.1 →
5.3.2, devcontainer node feature 2.1.1 → 2.1.2.

Changes to [[marcusrbrown--dotfiles]]: added one current-state paragraph under the intro
and corrected the Overview last-push date where it stands. Bumped `updated`. I added no
dated section, no Survey History row and no `sources` entry. In [[github-actions-ci]] I
added a dated note to the credential-scoping bullet: dotfiles no longer uses the shared
expression. The corrections context was empty.

Sources: https://github.com/marcusrbrown/.dotfiles

## [2026-11-22 13:32] ingest | repo:fro-bot/dashboard

Surveyed fro-bot/dashboard and updated the control-plane wiki.

Repeat survey of fro-bot/dashboard. `main` moved `299839ff` → `8d0aa38c` (74
commits). I read the repo metadata, the compare file list, the workflow
directory listing, both new workflows in full, and the compare patches for
`package.json`, `fro-bot.yaml`, `main.yaml` and `release.yaml`. The README did not
change. Default branch `main`, public, not archived, TypeScript, no license,
Bun 1.4.4 with Node >=24. Fro Bot and Renovate are both still present.

One material change: releases are now review-gated batches. New
`release-pending.yaml` and `release-pending-review.yaml` prepare a
`release/pending` PR and recheck its approval. `release.yaml` lost
`workflow_dispatch` and its source-path filter. It now releases only a
notes-only `docs/releases/batch.md` merge of that PR, authored and merged by
`fro-bot[bot]`. The smoke test adds an unsigned listener-ingest 401 check.
Non-material: agent v0.136.5 → v0.146.0 with `isolate-agent` and an
unconditional `persist-credentials: false`, Impeccable 4.8.0 → 4.10.0, Trivy
v0.76.1 → v0.76.2, wiki-write-core 0.1.4 → 0.8.0, and a new `zod@4` override.

Changes to [[fro-bot--dashboard]]: one current-state paragraph under the title,
one dated 2026-11-22 section, and the `release.yaml` trigger and guard lines
corrected where they stand. Bumped `updated`; no new repository `sources` entry.
In [[github-actions-ci]] I added a dated sub-bullet under the CalVer release guard
and one source. The corrections context was empty.

Sources: https://github.com/fro-bot/dashboard

## [2026-11-23 07:10] manual-edit | fro-bot/space-bus, marcusrbrown/opencode-copilot-delegate

This entry comes from the daily oversight pass's cross-project scan, not from a survey. In [[fro-bot--space-bus]] I added a dated RESOLVED sub-bullet under the 2026-09-19 delivery-blocker correction. #265 makes the scheduled autoheal pass deliver as `branch-pr`, and #272 makes a same-day rerun reuse the existing daily report. Both were confirmed against `fro-bot.yaml` at `d65a2ddf` and against the first scheduled run after the merge. In [[marcusrbrown--opencode-copilot-delegate]] I added one dated section on #595, which makes the `ce:review` persona pipeline mandatory and requires a `Review method:` line on every review. Reviews after the merge were confirmed to carry that line. I bumped `updated` on both pages and added one source to each.

Sources: https://github.com/fro-bot/space-bus/pull/265, https://github.com/fro-bot/space-bus/pull/272, https://github.com/marcusrbrown/opencode-copilot-delegate/pull/595

## [2026-11-23 07:05] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@776aa0331676479f23c9aaf4f25a5788708d54f4

## [2026-11-23 16:04] ingest | repo:marcusrbrown/metacogs

Surveyed marcusrbrown/metacogs and updated the control-plane wiki.

Repeat survey of marcusrbrown/metacogs. `main` moved `f15c4562` → `61065ee1`
(11 commits). I read the repo metadata, the root listing, the workflow
directory listing, and the compare file list and workflow patches. README and
`package.json` did not change. Default branch `main`, public, not archived,
TypeScript, Bun. Fro Bot and Renovate are both still present. No material change.

Non-material: `fro-bot/agent` v0.136.5 → v0.144.5 with `isolate-agent: 'true'`.
The schedule/dispatch step that wrote a git push credential into `extraheader`
is gone (#107). The PR-review prompt now leaves typecheck, test and check gates
to CI (#108). Release moves npm 11.21.1 → 11.21.2 and
`create-github-app-token` v3.3.0 → v3.4.0.

Changes to [[marcusrbrown--metacogs]]: one current-state statement under the
title, because the old agent and npm pins appear only in the dated 2026-11-09
section. Bumped `updated`; no new repository `sources` entry. In
[[github-actions-ci]] I added a dated sub-note to the credential-scoping entry
and one source. The corrections context was empty.

Sources: https://github.com/marcusrbrown/metacogs

## [2026-11-23 16:06] ingest | repo:marcusrbrown/.github

Surveyed marcusrbrown/.github and updated the control-plane wiki.

Repeat survey of marcusrbrown/.github at `d9a5bb9a`. I read the public metadata, the full directory listing, the README, all three workflows and the Renovate config. Since the 2026-11-10 recheck at `307d4eb4`, the only change is a dependency bump: Prettier 3.9.10 → 3.10.1 (#447), in both the CI `PRETTIER_VERSION` and Renovate's post-upgrade task. The structure is unchanged: 15 files, three workflows (`main.yaml`, `renovate.yaml`, `update-repo-settings.yaml`) and no package manifest. Both reusable callers are still at `bfra-me/.github` v4.43.0 (`e6a1ab17`), and the preset is still `#4.5.9`. Still public, MIT, default branch `main`, not archived. There is still no Fro Bot workflow, and the page already says so.

Nothing material changed, so there is no dated note and no new repository `sources` entry. In [[marcusrbrown--github]] I corrected three outdated current-state version labels where they stand: the structure table's `bfra-me/.github` pin (v4.27.0 → v4.43.0), the CI Prettier version, and the Renovate post-upgrade Prettier version (both 3.9.6 → 3.10.1). I also bumped `updated`. Dated sections were left untouched. No topic, entity or comparison page needed changes. The corrections context was empty.

Sources: https://github.com/marcusrbrown/.github

## [2026-11-24 16:00] ingest | repo:marcusrbrown/containers

Surveyed marcusrbrown/containers and updated the control-plane wiki.

Repeat survey of marcusrbrown/containers. `main` moved `be408246` → `faf07966` (44 commits). I read the repo metadata, the root, `tests/` and workflow directory listings, `mise.toml`, and the compare file list with patches for the workflows, setup action, manifests, `AGENTS.md` and `.yamllint.yaml`. Default branch `main`, public, not archived, MIT, Python/Poetry. Fro Bot and Renovate are both still present. Nothing material changed, so there is no dated note.

Non-material: `fro-bot/agent` v0.126.0 → v0.147.1 with `isolate-agent: true`, checkout `persist-credentials: false`, a step that moves `MISE_DATA_DIR` into the tool cache, and the `omo-providers` input removed (#833). `docker/login-action` v4.7.0 → v4.8.0. `openai` moved to `>=3.0.0,<4.0.0` (#744). Node 24.22.1 and pnpm 11.28.6 in `mise.toml`. Prettier 3.10.0. The long-parked fro-bot PRs #723 (JSON-form HEALTHCHECK) and #740 (yamllint `.yaml` ignore) have merged. Bundled npm 12.2.2 (#853). Added `tests/test_fro_bot_workflow.py`.

Changes to [[marcusrbrown--containers]]: one current-state statement under the title. I also corrected stale current-state values where they stand: the openai/urllib3 constraints, the pnpm version in two places, the mise Node/pnpm pins and the Fro Bot auth secrets. Bumped `updated`; no new repository `sources` entry. In [[docker-containers]] I added a dated update on the DL3025 paragraph (PR #723 merged; alert closure not verified) and one source. The corrections context was empty.

Sources: https://github.com/marcusrbrown/containers

## [2026-11-24 16:02] ingest | repo:marcusrbrown/opencode-copilot-delegate

Surveyed marcusrbrown/opencode-copilot-delegate and updated the control-plane wiki.

Repeat survey of marcusrbrown/opencode-copilot-delegate. `main` moved `f0d44887` → `b5f11867` (72 commits). I read the repo metadata, the directory listings, the compare file list and commit subjects, README, `package.json` and all eight workflows. The repo is still public, MIT, TypeScript on Bun, default branch `main`, not archived.

The material changes are in host runtime, testing and Fro Bot delivery. Four releases (v0.12.2 → v0.14.1) added OpenCode 2.x support to the same package (#582, #587). The default export is now `{ id, server, setup }`, and both `@opencode-ai/plugin >=1.14.41` and `@opencode/plugin >=2.3.2` are optional peers. CI now runs a dual-host smoke test, `test:tui`, and a path-filtered host-contract matrix (`v1-floor`, `v1-current`, `v2`). CodeQL and Scorecard workflows were added. `fro-bot.yaml` now declares `output-mode: branch-pr` for the daily pass, which closes the delivery mismatch recorded since 2026-09-10. It also adds an approval-rule step with a separate `approval-backstop` job. Fro Bot and Renovate are both present, so no missing-workflow note is needed.

Changes to [[marcusrbrown--opencode-copilot-delegate]]: a current-state statement under the title and one dated 2026-11-24 section. I corrected these current-state lines where they stand: the Biome, peer, runtime-dependency and dev-type rows; the workflow count and table (CI scope, CodeQL, Scorecard, Renovate v4.43.0); the Fro Bot delivery, prompt-coupling, daily-pass, secrets and concurrency bullets; the TUI opt-in and RPC cleanup statements; and the divergence table. Dated sections are untouched. I bumped `updated` and added no repository `sources` entry. [[opencode-plugins]] gets a dated section on the dual-host evidence fields, and [[github-actions-ci]] gets a dated section on the approval backstop and the delivery fix. Each has one new commit-pinned source. The corrections context was empty.

Sources: https://github.com/marcusrbrown/opencode-copilot-delegate

## [2026-11-25 08:02] manual-edit | topic:security-remediation-integration

Daily Observe pass: staged one remediation learning after checking it myself. Code-scanning alert #9 (Scorecard Vulnerabilities) on `1bb3368` reports `security_severity_level: high`, while the advisory it cites, GHSA-g3hv-75wg-m249, is medium in the GitHub Advisory Database and moderate in `bun audit`. Added a dated 2026-11-25 section to [[security-remediation-integration]] on reading a Scorecard alert's severity as the check's, not the advisory's, and two sources; bumped `updated`.

Sources: https://github.com/fro-bot/.github/security/code-scanning/9, https://github.com/advisories/GHSA-g3hv-75wg-m249

## [2026-11-25 08:06] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@1bb33684d91bb60b3f24d5131ea8c5897279bcaa

## [2026-11-25 15:46] ingest | repo:bfra-me/.github

Surveyed bfra-me/.github and updated the control-plane wiki.

Repeat survey of bfra-me/.github. `main` moved `737d27ff` → `7b018e2a`, one commit: `ci: run Fro Bot with isolate-agent` (#2919), which touches only `.github/workflows/fro-bot.yaml`. I read the repo metadata, the compare file list and patch, and `fro-bot.yaml` at the new SHA. The repo is still public, an MIT template, TypeScript, default branch `main`, not archived. Fro Bot and Renovate are both present, so no missing-workflow note is needed.

Nothing material changed. Checkout now uses an unconditional `persist-credentials: false`, which closes the `pull_request_review_comment`/`discussion_comment` gap recorded in earlier sections. The agent moved v0.125.1 → v0.144.2 and gained `isolate-agent: true`. The workflow still ends at `Run Fro Bot` with no `output-mode`, and the prompt still carries the agent-owned DELIVERY CONTRACT.

Changes to [[bfra-me--github]]: one current-state statement under the title. Dated sections are untouched. I bumped `updated` and added no repository `sources` entry. [[github-actions-ci]] gets a dated 2026-11-25 note on the credential-scoping paragraph and one commit-pinned source. The corrections context was empty.

Sources: https://github.com/bfra-me/.github

## [2026-11-26 07:53] manual-edit | topic:github-actions-ci

Daily Observe pass: the cross-project scan found the same "send Fro Bot run traces to the collector" change across the surveyed fleet within a day. Added a dated 2026-11-26 section to [[github-actions-ci]] on the two new `fro-bot/agent` inputs (`trace-endpoint`, `trace-headers`) and the optional `FRO_BOT_TRACE_TOKEN` secret that gates them, with two commit-pinned sources; bumped `updated`. No remediation learnings were reported for this run.

Sources: https://github.com/fro-bot/.github/commit/21a24047c705cad2c7546fabfd9625f6ec7544dd, https://github.com/marcusrbrown/gpt/commit/eee873f0293bc91e23de94b7c7816aa56656a4b3

## [2026-11-26 07:56] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@88ce99defed6531a6bba2e65496fc8fa18883a1b

## [2026-11-26 15:24] ingest | repo:bfra-me/.github

Verified the target; no wiki page changed.

Repeat survey of bfra-me/.github: checked, no changes. `main` still resolves to `7b018e2acb89fa2f0ff81d2f6160f7cd26b22ae5`, the SHA surveyed on 2026-11-25. The compare shows 0 commits ahead. I read the repo metadata, the workflow directory listing and `fro-bot.yaml` at that SHA. The repo is still public, an MIT template, TypeScript, default branch `main`, not archived. There are still 16 workflows. Fro Bot is pinned to v0.144.2 with `isolate-agent: true`, checkout sets `persist-credentials: false`, the `30 15 * * *` daily pass is unchanged, and the workflow still ends at `Run Fro Bot`. Fro Bot and Renovate are both present, so no missing-workflow note is needed.

I left [[bfra-me--github]] untouched, frontmatter and `updated` date included. No topic, entity or comparison page needed an update. The corrections context was empty.

Sources: https://github.com/bfra-me/.github

## [2026-11-26 15:27] ingest | repo:fro-bot/agent

Surveyed fro-bot/agent and updated the control-plane wiki.

Repeat survey of fro-bot/agent. `main` is at `4747184b`, 73 commits past the last recorded source `f49a72e9`, and the latest release is v0.149.2. I read the repo metadata, the root listing, the root `package.json`, the workflow list, `connect.yaml`, and the compare patches for the README, `action.yaml` and the changed workflows. The repo is still public, MIT, TypeScript, default branch `main`, not archived. Fro Bot (`fro-bot.yaml`, unchanged) and Renovate are both present, so no missing-workflow note is needed.

Nothing material changed. The new `connect.yaml` (#2317) runs Systematic's daily `ce:connect` sweep as a cross-owner reusable call. The README now withholds the token and restricts MCP on every trigger except `schedule`/`workflow_dispatch`, documents `opencode/big-pickle` as the default `model`, and adds `trace-endpoint`/`trace-headers`. The release and prepare-release App tokens are now scoped to explicit permissions. Bun went 1.4.4 → 1.4.5, and there are action pin bumps.

Changes to [[fro-bot--agent]]: one current-state statement under the title, and the `model` and `skip-cache` rows of the Key Inputs table corrected where they stand. Dated sections are untouched. I bumped `updated` and added no repository `sources` entry. The " and gateway" correction span is preserved. [[github-actions-ci]] gets a dated 2026-11-26 section on cross-owner reusable workflows needing named secrets, plus one commit-pinned source.

Sources: https://github.com/fro-bot/agent

## [2026-11-27 15:12] ingest | repo:marcusrbrown/renovate-config

Surveyed marcusrbrown/renovate-config and updated the control-plane wiki.

Surveyed marcusrbrown/renovate-config and refreshed the current-state values on its wiki page.

Repeat survey of marcusrbrown/renovate-config. `main` is at `5a9aa942`, 36 commits past the last recorded source `18cebf2b`. All 36 are Renovate bumps plus two CI commits. I read the repo metadata, the workflow listing, the compare commit list, and the compare patches for `package.json`, `pnpm-workspace.yaml` and the four changed workflows. I also read `renovate.yaml` and `fro-bot.yaml` at the new SHA. The repo is still public, MIT, JavaScript, default branch `main`, not archived, with six workflow files. Fro Bot and Renovate are both present, so no missing-workflow note is needed.

Nothing material changed. Fro Bot went v0.139.1 → v0.150.0 and now sets `isolate-agent: true` (#1722) and exports run traces (#1750). It still declares no `output-mode`. pnpm went 11.28.11 → 11.29.0, and there are lint toolchain bumps and action pin bumps. The bfra-me base preset bump to v5.3.2 (#1725) touches `default.json`, which I did not read. The dry-run override in `main.yaml` is unchanged.

Changes to [[marcusrbrown--renovate-config]]: one current-state statement under the intro, and three stale current-state values corrected where they stand: the Fro Bot pin, the `renovate.yaml` reusable pin and the Dev Tooling versions. Dated sections are untouched. I bumped `updated`, added no repository `sources` entry and added no dated note. No topic, entity or comparison page needed an update. The corrections context was empty.

Sources: https://github.com/marcusrbrown/renovate-config

## [2026-11-27 15:14] ingest | repo:bfra-me/ha-addon-repository

Surveyed bfra-me/ha-addon-repository and updated the control-plane wiki.

Repeat survey of bfra-me/ha-addon-repository. `main` moved `8fcd4acc` → `5e97c0c8` (2026-11-19) in 3 commits touching 4 workflow files: `fro-bot/agent` v0.136.5 → v0.144.2 plus `isolate-agent: true` (#607), `bfra-me/.github` reusable Renovate and settings callers v4.29.0 → v4.43.0 (#604), `frenck/action-addon-linter` v2.21.2 (#606). The repo is still public, an Apache-2.0 template, Dockerfile, default branch `main`, not archived, with the same 7 workflows. Fro Bot and Renovate are both present, so no missing-workflow note is needed. The Fro Bot job is still two steps with no `output-mode` and no persistence step, so the delivery-break finding stands. Nothing material changed, so I added no dated note.

Changes to [[bfra-me--ha-addon-repository]]: one current-state line under the intro, the Identity HEAD and `open_issues_count` (8 = 5 Renovate PRs + 3 issues) corrected where they stand, and the Drift Watch staleness count for the `SCHEDULE_PROMPT` v4.16.6 literal brought up to date against v4.43.0. I bumped `updated` and added no repository `sources` entry. Dated sections are untouched. No topic, entity or comparison page needed an update. Reads were limited to repo metadata, the compare diff, the workflow listing and `fro-bot.yaml`. The corrections context was empty.

Sources: https://github.com/bfra-me/ha-addon-repository

## [2026-11-28 14:18] ingest | repo:marcusrbrown/dev-like

Surveyed marcusrbrown/dev-like and updated the control-plane wiki.

Repeat survey of marcusrbrown/dev-like. `main` is at `a5ffa65`, 30 commits past the last recorded source `7f1f05b`. 24 of them are Renovate bumps and one is a Changesets version PR. The other five are CI and fix commits, four from the operator and one from Fro Bot. I read the repo metadata, the recursive tree, the latest release, the compare commit list, and the compare patches for the root and docs manifests, `.claude-plugin/plugin.json` and the five changed workflows. The repo is still public, MIT, JavaScript, default branch `main`, not archived, with the same seven workflows and five registry directories. Fro Bot and Renovate are both present, so no missing-workflow note is needed.

Nothing material changed. The package and plugin went 0.4.1 → 0.4.2, released as `v0.4.2` on 2026-11-27. Fro Bot went v0.140.3 → v0.153.0. The caller now sets an explicit `output-mode` (`branch-pr` for scheduled autoheal and for autoheal or prompt dispatches, `auto` otherwise), sets `isolate-agent: true`, exports traces, and picks the model per event tier. This closes the caller-delivery gap the page recorded earlier. CI checkout now uses `persist-credentials: false`. Pin bumps: `bfra-me/.github` v4.43.1, npm 11.21.3, `create-github-app-token` v3.4.0, Playwright 1.65.1. `link-check.yaml` is unchanged.

Changes to [[marcusrbrown--dev-like]]: one current-state statement under the title. I bumped `updated`, added no repository `sources` entry and added no dated note. Dated sections are untouched. No topic, entity or comparison page needed an update. I did not read issue bodies, titles or script contents. The corrections context was empty.

Sources: https://github.com/marcusrbrown/dev-like

## [2026-11-28 14:19] ingest | repo:marcusrbrown/esphome.life

Surveyed marcusrbrown/esphome.life and updated the control-plane wiki.

Surveyed marcusrbrown/esphome.life and refreshed the current-state values on its wiki page.

Repeat survey of marcusrbrown/esphome.life. `main` moved `3213838` → `4019e599` (2026-11-28) in 4 Renovate commits touching 3 files: Prettier 3.9.10 → 3.10.1 (#439/#440), the `marcusrbrown/renovate-config` preset 5.2.16 → 5.2.17 (#441), and `bfra-me/.github` v4.43.0 → v4.43.1 in both callers (#442). `ci.yaml` is unchanged. The repo is still public, has no license and no detected language, uses default branch `main`, and is not archived. It still has exactly three workflows (`ci.yaml`, `renovate.yaml`, `update-repo-settings.yaml`), all active. The settings caller still targets `renovate.yaml`. Renovate is present. There is still no Fro Bot workflow, and the page already says so, so I added no new note. Nothing material changed, so I added no dated note. The new pushes reset the 60-day inactivity clock that the 2026-11-14 section flagged for about 2026-12-21.

Changes to [[marcusrbrown--esphome-life]]: one current-state statement at the top of the Overview, plus three stale current-state values corrected where they stand: the reusable-workflow pin, the preset version and the Prettier version. Dated sections are untouched. I bumped `updated` and added no repository `sources` entry. No topic, entity or comparison page needed an update. Reads were limited to repo metadata, the compare diff, the workflow listing and the workflow registry. The corrections context was empty.

Sources: https://github.com/marcusrbrown/esphome.life

## [2026-11-29 06:56] manual-edit | repo:marcusrbrown/panthea

Daily oversight pass (run 46234309711). Added one dated note to [[marcusrbrown--panthea]]: the repository's 43 open Dependabot alerts read zero on 2026-11-29 after Renovate security update #252 (`12182c7`) moved Pillow to v13 in `tools/probes/art-edit/requirements-unfake.txt`, the only file it changed. Read from the Dependabot alerts API (open and fixed) and the PR's file list. Bumped `updated` and added one `sources` entry. Earlier dated sections are untouched.

Sources: https://github.com/marcusrbrown/panthea

## [2026-11-29 07:00] ingest | repo:fro-bot/.github

Persisted durable knowledge from the schedule interaction on fro-bot/.github.

Sources: https://github.com/fro-bot/.github@cc01f8752bf35e505228b0b32f68e434e9742f7e

## [2026-11-29 14:21] ingest | repo:marcusrbrown/sparkle

Surveyed marcusrbrown/sparkle and updated the control-plane wiki.

Repeat survey of marcusrbrown/sparkle. `main` is at `2ab62d3`, 42 commits past the last recorded source `1a6b44e`. 40 of them are Renovate bumps. The other two are operator CI commits: #2251 (run Fro Bot with `isolate-agent`) and #2276 (send Fro Bot run traces to the collector). Reads were limited to repo metadata, the compare commit list, the compare patches for manifests and workflows, the workflow listing and `fro-bot.yaml`. The repo is still public, MIT, TypeScript, default branch `main`, not archived, with the same seven workflows. Fro Bot and Renovate are both present, so no missing-workflow note is needed.

Nothing material changed. `fro-bot.yaml` dropped the branch-pr credential-restore step (`http.extraheader`). The `Resolve delivery mode` gate now feeds only `output-mode`, and the agent sets `isolate-agent: 'true'` plus a trace endpoint. Checkout keeps `persist-credentials: false`. Pin bumps: `fro-bot/agent` v0.141.0 → v0.155.0 (20 bump PRs), pnpm 11.28.11 → 11.29.0, turbo 2.11.13, Prettier 3.10.1, vite 8.4.0, Playwright 1.65.1, `bfra-me/.github` v4.43.1, Renovate preset `#5.2.17`. Two more `@bfra.me/*` versions were added to `minimumReleaseAgeExclude`.

Changes to [[marcusrbrown--sparkle]]: one current-state statement under the intro about the removed credential step. The only description of that step sits in dated sections, which are untouched. I bumped `updated`, added no repository `sources` entry and added no dated note. [[github-actions-ci]]: added a dated update under "Gate the Delivery Mode and the Credential on One Computed Value" saying sparkle no longer has the credential half, plus one `sources` entry. I did not read run results, issue bodies or the lockfile. The corrections context was empty.

Sources: https://github.com/marcusrbrown/sparkle
