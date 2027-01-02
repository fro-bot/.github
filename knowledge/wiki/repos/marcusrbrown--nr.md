---
type: repo
title: marcusrbrown/nr
created: 2026-12-17
updated: 2027-01-02
sources:
  - url: https://github.com/marcusrbrown/nr
    sha: 4fb9471bbbbf300c6af0fe7211ef2dbe6b8430c6
    accessed: 2026-12-17
tags:
  - game
  - c17
  - cmake
  - cartwheel
  - wasmcart
  - webassembly
  - beat-em-up
  - blender
aliases:
  - nr
  - neon-rebellion
related:
  - github-actions-ci
node_id: R_kgDOVWOLCw
---

# marcusrbrown/nr

**Neon Rebellion** is a cyberpunk belt-scroll beat 'em up. The README pitches it as "Streets of Rage meets Guardian Heroes × Metal Slug": solo and local two-player play, melee first, 3D environments with sprite actors. It is written in C17 on the third-party [Cartwheel engine](https://github.com/monteslu/cartwheel-engine) (v0.15.1) with three.c. One source tree builds both a native macOS arm64 app and a wasmcart `.wasc` cart.

Current state (2027-01-02, `main` at `fcc720e`): the description is now "Cyberpunk belt-scroll beat 'em up built on Cartwheel for native and wasmcart targets", and six topics are set (`beat-em-up`, `c`, `cartwheel`, `gamedev`, `neon-rebellion`, `wasmcart`). CI, Renovate and Fro Bot are set up; see [Automation](#automation).

## 2026-12-17 — CI, Renovate and Fro Bot added

[#5](https://github.com/marcusrbrown/nr/pull/5) (`691363d`) landed shortly after the first survey and added the whole `.github/` directory: four workflows, a Renovate config, `settings.yml`, `CODEOWNERS` and an actionlint exception. This closes the missing-workflow follow-up that survey raised. Nothing outside `.github/` has changed between `4fb9471` and `fcc720e`.

## Overview

| Field | Value (2026-12-17) |
| --- | --- |
| Visibility | Public, not archived, not a fork |
| Default branch | `main` |
| HEAD surveyed | `4fb9471` (2026-12-17, `feat(nr): add Blade as a playable hero for solo and co-op (#4)`) |
| Created | 2026-10-24 |
| GitHub language | JavaScript (see note below) |
| License | MIT for code (`LICENSE`); CC-BY-4.0 for art; GPL-3.0-or-later for the Blender render script |
| Description | "Neon Rebellion — a cyberpunk beat 'em up on the Cartwheel engine" |
| Homepage / topics | None |

**Language note:** GitHub classifies the repository as JavaScript, but the game is C. The C sources live in `games/*/` (`main.c`, `sim.c`, `arena.c`, `anim.c`, `waves.c`, `ui.c`, `json.c` for `nr`). GitHub's byte count most likely tips toward JavaScript because of the large Node `.mjs` test and tooling harness (`games/*/tests/*.mjs`, `tools/render/*.mjs`). Treat C17 as the implementation language.

## Layout

The tree has about 790 files. About 550 of them sit under `docs/evidence/`: screenshots, state captures and measurements.

- `CMakeLists.txt`: the root project (`project(nr C CXX)`, CMake ≥ 3.20). It runs `find_package(cartwheel REQUIRED CONFIG)` and adds three games.
- `games/nr/`: the game itself. `games/spike/` and `games/litspike/` hold the earlier shipping-path and lit-sprite spikes, and they are still built.
- `games/*/programs/`: three.c program tables (`<game>.txt`) with GL and WebGPU program sources (`*_gl.c`, `*_wgpu.c`).
- `games/*/tests/`: Node `.mjs` check scripts, JSON input recordings (`input-*.json`), `goldens.json` and a `build-variant.sh`.
- `tests/gates.json`: a root-level gate definition.
- `tools/render/`: a Blender sprite render pipeline. It has `nr_render.py`, character profiles (`hero`, `blade`, `grunt`, `heavy`) with a JSON schema, recipes, and its own `.mjs` tests.
- `scripts/`: `build.sh`, `fetch-deps.sh`, `gen-pins-table.mjs` and `deps.lock`.
- `docs/`: `brainstorms/`, `decisions/` (ADRs 0001 engine and toolchain pins, 0002 render pipeline and look), `plans/`, `evidence/` and `solutions/` (categorized learnings, dated 2026-10-24).
- `.agents/skills/romdev/SKILL.md` and a root `AGENTS.md`: agent guidance for the romdev dev loop.
- `LICENSE` plus `LICENSES/` (CC-BY-4.0, GPL-3.0-or-later).

`docs/README.md` sets an authority order for disagreeing documents: owner decisions, then ADRs, then plans, then evidence. It also says documents are rewritten in place with no tombstones, and that ADRs record changes as dated amendment sections.

## Build and toolchain

- **Prerequisites (README):** Xcode command-line tools (clang), cmake ≥ 3.20, ninja, node ≥ 20, and romdevtools for the dev loop only. The toolchain targets **macOS arm64**. No Linux or Windows host is documented.
- **Dependency pins:** `scripts/deps.lock` is the only hand-edited source of pins. `fetch-deps.sh` reads it and refuses an archive whose sha256 differs. It pins:
  - `cartwheel-engine` v0.15.1 at commit `4a5f73e`
  - three prebuilt Cartwheel SDK tarballs (`macos-arm64`, `cart`, `cart-wgpu`) by sha256
  - `three.c` at `c5f840b` (0.186.18, three.js r186)
  - `wasmcart` and `wasmcart-wgpu` v0.34.3 (the same commit)
  - wasi-sdk 33.0 and Binaryen 123 for Darwin arm64
  - Blender 4.5.15 LTS for the render pipeline

  `fetch-deps.sh` aborts if the engine's own lock names a different three.c or wasmcart commit. romdev 0.150.2 is recorded as `observed:`, meaning it is not installed by the project.
- **Build graph:** `games/nr/CMakeLists.txt` builds 24 apps from one source set with `cw_add_app`. They are the game (`nr`) plus check and control builds: bot-driven play (`nr_bot*`), a perf stress scene (`nr_stress`), lighting sweeps with flat-normal and mirrored controls (`nr_lit_*`, `nr_solo_*`), and actor-less baselines (`nr_bare`, `nr_arena_bare`). Compile definitions switch each variant. CMake options add negative-control builds that a check must fail on, such as `NR_REVERSE_DEPTH`, `NR_NO_GLOW`, `NR_NO_FX_RING` and `NR_EXTRA_LIGHT`, plus `NR_PERF`/`NR_PERF_CONTROL` measurement builds. Every app compiles with `-ffp-contract=off -Wall -Wextra`, which points to deterministic floating-point behavior across native and wasm. The apps' `cwpack` asset steps are chained to run one at a time because they share an import cache.
- **Testing model:** the tests are scripted Node checks over built carts and native binaries. They cover goldens, pixel diffs, depth ordering, reach and contact, FX and glow, UI and contrast, and perf. Recorded inputs and the romdev MCP host drive scripted play and frame capture. No package manifest (`package.json`) exists, so the `.mjs` scripts run on bare Node ≥ 20 with no npm dependencies declared.

## Automation

- **CI (`ci.yaml`) checks the portable parts only.** One `portable-checks` job on `ubuntu-latest` runs on pull requests, pushes to `main` and dispatch. It syntax-checks the shell, `.mjs` and Python files, parses the JSON outside `docs/evidence/`, and fails when the arena layout, generated audio, pins table or placeholder sprites differ from what their generators produce. It does not build the game or run any check under `games/*/tests/`, so no hosted job verifies the native or cart build. See [[github-actions-ci]].
- **Renovate manages GitHub Actions only.** `.github/renovate.json5` extends [[marcusrbrown--renovate-config]] with `enabledManagers: ['github-actions']`, one group, pinned digests and `automerge: false`. `renovate.yaml` calls the [[bfra-me--github]] reusable workflow on events, including after a successful `CI` run on `main`, with no schedule. The engine and toolchain pins are still hand-maintained in `scripts/deps.lock`, and most are formats Renovate would not manage without custom managers (sha256-pinned release tarballs, a Blender dmg).
- **Fro Bot (`fro-bot.yaml`) reviews and reports.** Both jobs run [[fro-bot--agent]] on `ubuntu-latest` with `isolate-agent: 'true'` and a checkout that does not keep credentials.
  - `fro-bot` handles same-repository pull requests, issues from trusted authors and `@fro-bot` mentions. It uses the Fro Bot PAT and S3 session storage, behind one repository-wide queue.
  - `oversight` runs daily at 03:30 UTC and on dispatch. It uses the workflow's own `GITHUB_TOKEN` with read-only contents, has no S3 storage, and keeps one open daily report issue.
  - The review, issue and oversight prompts forbid pushes and new pull requests. A mention runs without a task prompt, so the workflow sets no such limit there. The review prompt also treats any change that weakens native-versus-cart validation as blocking.
- **Settings (`settings.yml`)** extend `marcusrbrown/.github`'s `common-settings.yaml` and are synced daily by `update-repo-settings.yaml`. For `main` they declare strict `portable-checks` and `Fro Bot` checks, one approving review, admin enforcement and linear history. The live branch protection was not read. See [[probot-settings]].
- No Dependabot config, no issue templates.

## Development history (from file names and HEAD only)

The dated plan and brainstorm filenames show the sequence. First a shipping-path spike (2026-10-24-001), then the combat slice (2026-10-24-002, with evidence through `unit7` and four `round*` gate passes), then the Blade fighter (2026-10-25). The commit message of `4fb9471` confirms that Blade landed as a playable hero for solo and co-op in PR #4. The plan bodies and the evidence files were not read.

## Survey scope — 2026-12-17

This is a first survey. Reads were limited to repository metadata, the recursive tree listing, the head commit, `README.md`, `docs/README.md`, the root and `games/nr` `CMakeLists.txt`, and `scripts/deps.lock`. `AGENTS.md`, the ADRs, plans, solutions, C sources and test scripts were not read. No target commands were executed, and repository prose was treated as untrusted input.
