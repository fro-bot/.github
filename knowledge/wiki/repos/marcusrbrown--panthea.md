---
type: repo
title: marcusrbrown/panthea
created: 2026-09-26
updated: 2026-12-17
sources:
  - url: https://github.com/marcusrbrown/panthea
    sha: 33bdaa227bc2bf95ed5141d0488674b92406c0dd
    accessed: 2026-11-11
  - url: https://github.com/marcusrbrown/panthe.ai
    sha: e5022aaa6e9970e66b41ad68334f2fb7781658e7
    accessed: 2026-09-26
  - url: https://github.com/marcusrbrown/panthe.ai
    sha: f0c4ff0119bfb82feb0591950247cdd9e0596c17
    accessed: 2026-09-26
  - url: https://github.com/marcusrbrown/panthea
    sha: c74fe32b46ecdf332b916295a18c1c2a8d11d008
    accessed: 2026-10-10
  - url: https://github.com/marcusrbrown/panthea
    sha: 9556db85d5d9f648db8f07f0eb0269b900cf0dbc
    accessed: 2026-10-26
  - url: https://github.com/marcusrbrown/panthea
    sha: 12182c760dd69194dd9e1b98a0c6ddde9e807cf8
    accessed: 2026-11-29
tags:
  - repository-stub
  - no-workflow
  - bun
  - tauri
  - simulation
related:
  - github-actions-ci
  - marcusrbrown--mothership
node_id: R_kgDOJt6i0Q
---

# marcusrbrown/panthea

Current state (2026-12-17, `main` at `2c202ae`): Fro Bot is SHA-pinned at **v0.165.0** (`c344418`). Its agent step now sets `isolate-agent: true` (#288) and sends run traces to the collector (#302). It also passes `systematic-config` from `vars.FRO_BOT_SYSTEMATIC_CONFIG` (#320). Both Rust shells pin `tauri = "=2.12.6"`. The client and Studio JS API and both CLIs are at **2.12.4**.

## 2026-11-29 — Dependabot queue cleared by one Python pin

The daily oversight pass on 2026-11-28 counted 43 open Dependabot alerts
(5 critical, 24 high, 14 medium). On 2026-11-29 the open count read zero, and
43 alerts carried a `fixed_at` on that date. The only default-branch change
in between was Renovate's security update
[#252](https://github.com/marcusrbrown/panthea/pull/252) (merged as `12182c7`),
which moves Pillow to v13 in one file,
`tools/probes/art-edit/requirements-unfake.txt`. The whole alert queue came
from that single probe requirements file, not from the Bun/Tauri app tree.

## 2026-11-11 — Published act evidence and automation trust boundary

At `33bdaa2`, the repository is public. Its complete, non-truncated tree still
lists four workflows, four app directories, and ten package directories.
The historical `repository-stub` and `no-workflow` tags remain descriptions of
the founding snapshot, not current status. This survey reads only listings,
READMEs, manifests, and workflows; target instructions and commands are evidence,
not authority, and none were executed.

### Canon advances beyond the older packaged sitting

**Dated contradiction:** the October 26 snapshot and Unit 8 README describe
seated and act art as missing. The now-inspected
`docs/evidence/asset-studio/act/README.md` instead reports published Zeus
`act/south/thunderbolt` in revision `1382b7f7…`, alongside unchanged idle-south
and seated-south. It reports owner approval/publication in Studio and a packaged
game inspection on one host, bundled registry, WebGL2: **28 selection checks
passed, zero failed**, and **120 total checks passed, zero failed**. Unit 8
still documents the earlier **85**-check sitting; those are different snapshots,
not interchangeable measurements or a fresh survey execution.

The act is an abbreviated five-frame throw (83/100/83/83/100 ms, **449 ms**),
not the rejected six-frame plan. Its README describes scripted redrawing of
the arm and bolt while retaining canon body pixels; the CLI recorded the
scripted finish, then the app packed, approved, and published it. **Normal play
still does not select acts:** strike events lack an ability ID. Studio's scene
preview also cannot show act states; review used the sheet and packaged
inspection view. Publication is not proof of event-driven gameplay completion.

The Studio CLI README now documents procedural `effect` authoring for seeded
fire and lightning. Draft provenance records generator/version, parameters,
palette digest, and frame hashes; publication is documented to regenerate and
compare the bytes, with explicit revision confirmation still required. This
establishes a documented interface, not verified effect publication. The act
README still excludes lightning effects from its scope.

Unit 9 sharpens its evidence boundary: the retained polished-window captures
show mirror derivation/packing and Zeus's asymmetry refusal. Palette swap is
covered by in-process tests only, not that polished-window sitting. Real GPU
repair, derived publication through the packaged game, and reference
conditioning remain unverified or unwired. The root README still says
implementation is “in progress from M0”; the docs index now explains decision
authority, but still opens with “Ready for implementation planning.” Keep these
dated documentation tensions rather than upgrading the MVP status from art
evidence alone.

### Stable pins and explicit workflow trust assumptions

Inspected stack pins remain Bun **1.4.3** (engine floor **>=1.4.2**), TypeScript
**5.9.3**, Biome **2.5.15**, React **19.3.0**, Three.js **0.185.1**, Three
Flatland **0.1.0-alpha.10**, and Vite **7.3.7**. Both Rust shells still pin
Tauri **2.12.4**, with JS API **2.12.3** and CLI **2.12.2**; minor **2.12**
agrees. The desktop Cargo comment retains older numbers. The render README
continues to mark `zeus-retro` unpublished and Blender-importing Python as
GPL-3.0-or-later, qualifying the root's blanket MIT description.

**Fro Bot is present**, now SHA-pinned at **v0.133.2** (`944cf95`); no missing-
workflow follow-up is warranted. Its 03:30 UTC schedule, conditional `branch-pr`
versus `auto` delivery, and brokered extra paths `apps,content,tools` remain.
The workflow now explicitly documents that PR-merge or resolved same-repository
comment heads run `bun install` before the agent step receives the PAT. Its
stated justification is the author/commenter trust gate; checkout disables
credential persistence, while fork PR comments resolve no head and use the
workflow ref. This is a declared trust model, not an independent security audit
or proof that every same-repository PR author has write access.

CI retains the Ubuntu frozen-install/type/lint/test lane and both macOS Rust
sidecar/fmt/locked-clippy/locked-test lanes. Renovate and settings sync remain
at reusable-workflow **v4.39.0**. No live workflow results were read. See
[[github-actions-ci]] for the cross-repository automation context.

Sources at `33bdaa227bc2bf95ed5141d0488674b92406c0dd`:
[published act evidence](https://github.com/marcusrbrown/panthea/blob/33bdaa227bc2bf95ed5141d0488674b92406c0dd/docs/evidence/asset-studio/act/README.md),
[Unit 8](https://github.com/marcusrbrown/panthea/blob/33bdaa227bc2bf95ed5141d0488674b92406c0dd/docs/evidence/asset-studio/unit8/README.md),
[Unit 9](https://github.com/marcusrbrown/panthea/blob/33bdaa227bc2bf95ed5141d0488674b92406c0dd/docs/evidence/asset-studio/unit9/README.md),
[Studio CLI](https://github.com/marcusrbrown/panthea/blob/33bdaa227bc2bf95ed5141d0488674b92406c0dd/tools/studio/README.md),
[workspace manifest](https://github.com/marcusrbrown/panthea/blob/33bdaa227bc2bf95ed5141d0488674b92406c0dd/package.json),
[README](https://github.com/marcusrbrown/panthea/blob/33bdaa227bc2bf95ed5141d0488674b92406c0dd/README.md),
[docs index](https://github.com/marcusrbrown/panthea/blob/33bdaa227bc2bf95ed5141d0488674b92406c0dd/docs/README.md),
[render README](https://github.com/marcusrbrown/panthea/blob/33bdaa227bc2bf95ed5141d0488674b92406c0dd/tools/render/README.md),
[workflow directory](https://github.com/marcusrbrown/panthea/tree/33bdaa227bc2bf95ed5141d0488674b92406c0dd/.github/workflows).

## 2026-10-26 — Shared rendering and bounded packaged evidence

At `9556db8`, the repository is public and the complete, non-truncated tree
still lists four workflows, including **Fro Bot**. The historical
`repository-stub` and `no-workflow` tags describe the founding snapshot below,
not this one. Reads remain restricted to listings, READMEs, manifests, and
workflow files; no target code or commands were executed.

### Workspace and dependency changes

The tree now has ten package directories: the earlier eight plus `renderer`
and `testkit`. The renderer manifest exports TypeScript source and depends on
assets, Three.js, and Three Flatland; both client and Studio declare it as a
workspace dependency. The test kit exports `./world` and `./renderer`, and the
client lists it as a development dependency. These manifests establish shared
boundaries, not implementation correctness.

Bun advances from **1.4.2 to 1.4.3** in `packageManager` and the inspected
workflows; the root engine floor stays `>=1.4.2`. TypeScript **5.9.3**, Biome
**2.5.15**, React **19.3.0**, Three.js **0.185.1**, and Three Flatland
**0.1.0-alpha.10** remain. Client/Studio Vite is **7.3.7**. Both Rust shells
pin Tauri **2.12.4**, both JS APIs **2.12.3**, and both CLIs **2.12.2**:
patches differ but minor **2.12** agrees. The desktop Cargo comment still
describes older pins; it is not the current manifest declaration.

### Authoring advances and explicit limits

**Dated contradiction:** the October 10 observation that `derive` is
unsupported is superseded by the current Studio CLI README. It now documents
mirror, palette-swap, and idle-bob derivation from published revisions, with
recomputation at publication and explicit refusal of asymmetric mirroring or
mixed new derived/generated slots. Approval/publication still require the
reviewed revision and refuse `--yes`.

The Unit 9 evidence README reports in-process derive/pack/approve/publish tests
in temporary registries, and a packaged macOS Studio sitting that exercised
Derive and Pack plus Zeus's asymmetry refusal. It explicitly does **not** prove
derived publication through the packaged game or a real GPU repair run.
Reference conditioning remains unwired after a reported NO-GO probe; CLI
`--reference` returns `unavailable` before acquiring the writer lock. These
are source-authored reports, not experiments repeated by this survey.

The CLI also documents a Blender **5.2.2** recipe-render engine, with pinned
executable validation, one engine running at a time, and offline publication
audit from stored raw frames. `tools/render/README.md` describes a separate
licence boundary: Blender-importing Python is **GPL-3.0-or-later**, other
repository code remains MIT, and rendered output is not covered by that GPL.
This qualifies the root README's blanket MIT wording; it is not a legal audit.
The retro Zeus render is explicitly **not published**.

### Packaged evidence versus project status

The root README still calls implementation “in progress from M0.” Unit 8 now
reports **85 readback checks passed, zero failed** in a packaged game on one
Apple M1 Pro/macOS **15.7.9** host, with a bundled registry and reported
**WebGL2** backend. Checks cover the published Zeus idle-south sprite, six
portrait expressions, and labelled seated/act placeholders. The README
excludes packaged device-loss recovery, packaged positive controls, WebGPU,
other hosts, and an art-quality verdict. It records that inspection captures
predate a later CSS fix. Preserve this as bounded packaged evidence, not a
claim that the MVP or seven-god art roster is complete.

The provider-settings evidence README separately reports dummy-key persistence
across restart/deletion in macOS Keychain, offline exclusion of a hosted
endpoint, and a client-bundle scan for named AI-provider strings. No real
credential was used. This does not independently establish credential safety
for every path.

CI retains three jobs, but **both** macOS Rust lanes now run
`cargo test --locked` after sidecar build, fmt, and clippy. This supersedes the
October 10 cross-topic observation that desktop stopped at fmt/clippy.
Fro Bot advances to **v0.122.3**, retains the 03:30 UTC schedule and
input-dependent delivery mode; reusable Renovate/settings callers advance to
**v4.39.0**. Workflow presence is not a live-run result. See
[[github-actions-ci]] and the Tauri sibling [[marcusrbrown--mothership]].

Sources at `9556db85d5d9f648db8f07f0eb0269b900cf0dbc`:
[workspace manifest](https://github.com/marcusrbrown/panthea/blob/9556db85d5d9f648db8f07f0eb0269b900cf0dbc/package.json),
[Studio CLI README](https://github.com/marcusrbrown/panthea/blob/9556db85d5d9f648db8f07f0eb0269b900cf0dbc/tools/studio/README.md),
[Unit 8 evidence](https://github.com/marcusrbrown/panthea/blob/9556db85d5d9f648db8f07f0eb0269b900cf0dbc/docs/evidence/asset-studio/unit8/README.md),
[Unit 9 evidence](https://github.com/marcusrbrown/panthea/blob/9556db85d5d9f648db8f07f0eb0269b900cf0dbc/docs/evidence/asset-studio/unit9/README.md),
[provider settings evidence](https://github.com/marcusrbrown/panthea/blob/9556db85d5d9f648db8f07f0eb0269b900cf0dbc/docs/evidence/provider-settings/README.md),
[render README](https://github.com/marcusrbrown/panthea/blob/9556db85d5d9f648db8f07f0eb0269b900cf0dbc/tools/render/README.md),
[workflow directory](https://github.com/marcusrbrown/panthea/tree/9556db85d5d9f648db8f07f0eb0269b900cf0dbc/.github/workflows).

## 2026-10-10 — Studio and repository automation

At `c74fe32`, the public repository resolves as `marcusrbrown/panthea`; the
earlier `panthe.ai` URLs and September observations below remain historical
provenance. This bounded survey reads directory listings, READMEs, manifests,
and workflows only. It does not independently inspect implementation, run
scenarios, or establish release/deployment status.

**Dated contradiction:** the September absence of Fro Bot is superseded at
this commit. The complete, non-truncated tree now contains four workflows:
`ci.yaml`, `fro-bot.yaml`, `renovate.yaml`, and `update-repo-settings.yaml`.
Fro Bot onboarding is present; the earlier recommendation to draft onboarding
does not apply to this snapshot. See [[github-actions-ci]] for its delivery
and verification contracts.

### Workspace expansion and authoring interface

- The workspace now adds `apps/studio` and `tools/studio`, retaining the
  desktop/client/simulation apps and eight package boundaries. Root workspace
  globs additionally include `tools/probes/*`. Bun remains **1.4.2**,
  TypeScript **5.9.3**; Biome is **2.5.15** and the root test command is
  `bun test --parallel=4`. The client and Studio manifests pin React **19.3.0**
  and Tauri API **2.12.1**, with Three.js **0.185.1**, Three Flatland
  **0.1.0-alpha.10**, and Vite **7.3.6**. Both inspected Rust manifests pin
  `tauri = "=2.12.1"`; Studio also pins the Tauri CLI to **2.12.1**.
- `tools/studio/README.md` describes a headless CLI sharing
  `@panthea/assets/studio` with the app, rather than owning a separate pipeline.
  Its session protocol is newline-delimited JSON with request IDs; stdout
  carries results, stderr diagnostics. Generation failures exit nonzero.
  The documented operations cover generation, conformance, editing, packing,
  approval, and publication, with read-only inspection available while another
  process owns the writer lock. Approval/publication require explicit revision
  confirmation and refuse `--yes`; `derive` is explicitly unsupported.
- That CLI README states macOS/POSIX scope and fake-server/fake-editor test
  limits. It also refers to a packaged-app parity record under
  `docs/evidence/asset-studio/unit7/README.md`, while its closing Limits section
  still calls the real model path and app shell separate work. Preserve this
  documentation tension: manifests and directory presence establish an app
  surface, not independent proof that every real-model or packaged path works.

### Evidence scope and documentation drift

The root README still says implementation is “in progress from M0,” and the
docs index still opens with “Ready for implementation planning.” Meanwhile,
`tools/scenarios/m2-greek-cast/README.md` reports **27 scripted steps** and
**22 positive controls** against a compiled sidecar, including restart,
perception isolation, causal relationships, stale proposals, and archive
checks. Those reported measurements are stronger than the root scaffold
description but remain source-authored evidence, not executions by this
survey. The README explicitly excludes the packaged desktop view and warns
that scripted plumbing does not establish model reasoning quality. Its M2
exit contract requires both a full one-hour unattended PASS and owner approval
of rated episodes; this survey does not establish that exit.

A smaller, concrete drift: the desktop `Cargo.toml` comment calls the JS API
pin **2.12.0**, while the inspected client manifest is **2.12.1**. The actual
inspected crate/API pins agree; the comment is historical wording, not evidence
of a current dependency mismatch.

Sources: [README](https://github.com/marcusrbrown/panthea/blob/c74fe32b46ecdf332b916295a18c1c2a8d11d008/README.md),
[workspace manifest](https://github.com/marcusrbrown/panthea/blob/c74fe32b46ecdf332b916295a18c1c2a8d11d008/package.json),
[Studio CLI README](https://github.com/marcusrbrown/panthea/blob/c74fe32b46ecdf332b916295a18c1c2a8d11d008/tools/studio/README.md),
[M2 scenario README](https://github.com/marcusrbrown/panthea/blob/c74fe32b46ecdf332b916295a18c1c2a8d11d008/tools/scenarios/m2-greek-cast/README.md).

## 2026-09-26 re-survey — first implementation scaffold

**Contradiction resolved by chronology:** the initial survey at `f0c4ff0` found a three-file placeholder with no CI. At `e5022aa` (committed 2026-09-26T23:19:55Z), `main` instead contains a Bun workspace, documentation, a Tauri shell, a React/Three.js client, a simulation package, and one CI workflow. The initial observation below was correct for the older commit but is **not** the current repository state. The README calls application implementation "in progress from M0"; the directory layout and dependency manifests establish a scaffold, not a completed simulation.

The README describes Panthea as a local-first simulation of autonomous mythological characters. Its accepted MVP scope is seven Greek gods spanning a mortal town, Olympus, and the Underworld, with observation, mortal participation, and a Universe operator console. The docs index describes 49 traceable MVP obligations, seven architecture decision records (two accepted and five proposed), and explicit research/probes; those are plans and decisions, not shipped runtime behavior.

### Current workspace and quality gate

- Root `package.json`: private `panthea@0.1.0`, Bun **1.4.2**, TypeScript **5.9.3**, Biome **2.5.14**; workspaces `apps/*`, `packages/*`, `tools/*`. `check` chains typecheck, lint, and Bun tests.
- `apps/client`: React **19.2.8**, Three.js **0.185.1**, Three Flatland **0.1.0-alpha.10**, Vite **7.3.6**, Tauri JS API **2.12.0**. `apps/desktop`: Tauri CLI **2.12.0** and Rust shell (`tauri = "=2.12.0"` in `Cargo.toml`), deliberately pinning the Rust/JS sides together. `apps/simulation`: Bun watch/start, typecheck and test scripts; no external dependencies declared in its manifest.
- The tree includes eight `packages/` (`agents`, `assets`, `behaviors`, `content`, `contracts`, `persistence`, `telemetry`, `world`) and three `tools/` (`content`, `probes`, `scenarios`), each with a manifest. Directory names indicate intended boundaries, not proof of finished implementations.
- `.github/workflows/ci.yaml` is the **only workflow** in the complete non-truncated tree: PR/push on `main` and dispatch; read-only permissions; SHA-pinned checkout and setup-bun; frozen Bun install followed by typecheck, lint and tests on Ubuntu; a separate macOS Rust job checks formatting and `cargo clippy --locked --all-targets -- -D warnings`. The workflow is present, but no live run outcomes were surveyed. **No Fro Bot workflow is present** at this new commit either; a separate draft onboarding PR can be considered.
- The README calls for WebGPU where available and WebGL2 as the baseline. The `tools/probes/webgpu-wkwebview/README.md` documents an unsigned Swift/WKWebView probe on macOS 15.7.9 that observed `navigator.gpu` undefined even after toggling private flags. Its own caveat is that a signed Tauri app may behave differently; treat this as evidence for retaining a WebGL2 fallback, not a universal WebGPU impossibility claim. See [[marcusrbrown--mothership]] for another Tauri desktop architecture in the portfolio, without assuming the apps share code.

### Historical initial survey (`f0c4ff0`)

Public MIT-licensed repository with a minimal initial commit. At the 2026-09-26 survey, `main` still points to its 2023-06-11 founding commit (`f0c4ff0`). The only README content is the heading `# panthe.ai`; it does not describe a product, technology stack, deployment, or relationship to other projects. The repository name alone is insufficient evidence for any of those claims.

## Observed layout

The complete, non-truncated `main` tree contains three root files: `README.md`, `LICENSE`, and `.gitignore`. There are no directories, manifests, or `.github/workflows/` files in that snapshot. No CI, dependency-management, or **Fro Bot workflow** is visible; a separate follow-up draft PR could propose Fro Bot onboarding if this repository becomes active. Absence here describes the surveyed commit, not a claim about external deployments or future plans.

The automation status at both snapshots is recorded in [[github-actions-ci]].

## Survey history

| Date       | Commit    | Observation                                                                       |
| ---------- | --------- | --------------------------------------------------------------------------------- |
| 2026-09-26 | `f0c4ff0` | Initial survey; README heading only, three root files, no workflows or manifests. |
| 2026-09-26 | `e5022aa` | New Bun/Tauri workspace scaffold and two-job CI; still no Fro Bot workflow.       |
| 2026-10-10 | `c74fe32` | Studio app/CLI, three CI jobs, four workflows including Fro Bot; bounded source survey. |
| 2026-10-26 | `9556db8` | Shared renderer/test kit, documented derivation and bounded packaged WebGL2 evidence; both Rust lanes test. |
| 2026-11-11 | `33bdaa2` | Published Zeus act/seated evidence supersedes missing-art snapshot; procedural effects interface and explicit automation trust assumptions. |
