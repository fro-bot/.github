---
type: repo
title: marcusrbrown/voussoir
created: 2026-12-28
updated: 2026-12-28
sources:
  - url: https://github.com/marcusrbrown/voussoir
    sha: fe1d6dab339508c1dce79ece823ee4d22480f24a
    accessed: 2026-12-28
tags:
  - swift
  - macos
  - browser
  - chromium
  - swiftpm
  - apple-silicon
  - pre-release
  - fro-bot
  - renovate
aliases:
  - voussoir
related:
  - marcusrbrown--mothership
  - marcusrbrown--panthea
  - fro-bot--agent
  - bfra-me--github
  - github-actions-ci
node_id: R_kgDOWkNtkg
---

# marcusrbrown/voussoir

Voussoir is a small, open-source, Mac-native browser meant to replace Arc. It is a Swift app on a pinned, prebuilt Chromium framework.

Current state (2026-12-28, `main` at `fe1d6dab`): public, MIT, Swift, default branch `main`, not archived. The repository was created on 2026-12-27 and has no releases. Fro Bot and Renovate are both set up.

## Status and safety

The README calls it early development and not ready for daily use. Development builds use Chromium's mock keychain, so the macOS Keychain does not protect saved cookies and passwords. The README says not to sign in with real accounts or import real logins. PR #5, open at survey time, is titled "keep logins in the Keychain and import them from Arc", so recheck this warning on the next survey.

## What it does

The README lists these as working:

- Spaces, each with its own profile (logins, cookies, extensions), color and icon.
- Favorites, pinned tabs, nested folders, and Today tabs that archive themselves after 12 hours.
- A command bar, split view, and a little window for links opened from other apps, with rules that send links to a space.
- Chrome extensions, Manifest V2 included, and ad blocking with uBlock Origin.
- Import of Arc's spaces, tabs, folders, splits, favorites, link rules and site icons.

Not yet available: logins and history from Arc, Touch ID passkeys, DRM streaming, private windows, automatic updates and the local API.

There are no accounts and no telemetry. On its own, the app contacts GitHub for uBlock Origin (unless ad blocking is off) and the Chromium services that update extensions, certificate lists and Safe Browsing lists.

[[marcusrbrown--mothership]] and [[marcusrbrown--panthea]] are meant to control Voussoir through the planned local API. The README says it is not embedded in them.

## Architecture

`Package.swift` (tools version 6.2, macOS 15 or later) declares no package dependencies and four targets:

| Target | Role |
| --- | --- |
| `VoussoirCore` | Models, importers and decisions. No AppKit and no engine code, so its tests need neither. |
| `CraEngine` | The engine's Objective-C header. The classes are implemented in the prebuilt `Cra Framework`, linked from `vendor/engine`. |
| `Voussoir` | The app executable. Depends on both targets above and defaults to `MainActor` isolation. |
| `VoussoirCoreTests` | Unit tests for `VoussoirCore`. |

The engine is the prebuilt Chromium framework from [Cra](https://github.com/crabrowser/cra) (MIT). The repository keeps the reasons in `docs/decisions/0001-engine.md`, which this survey did not read.

## Building and testing

Building needs an Apple silicon Mac, macOS 15 or later, and Swift 6.2 or later. The Command Line Tools are enough.

- `scripts/build-app.sh [release]` builds `build/Voussoir.app`. The README says the first build downloads the pinned engine and checks its SHA-256.
- `scripts/test.sh` runs the unit tests, after the engine is downloaded.
- `scripts/check-app.sh` drives the built debug app and saves pictures to `build/check`.

App data lives in `~/Library/Application Support/Voussoir`. `VOUSSOIR_DATA_DIR` moves all of it.

## Workflows

- **`ci.yaml`** runs one job, `check`, on `macos-latest` for pull requests and pushes to `main`, and on dispatch. It fetches the engine, runs the tests, builds the debug app and runs the engine check. `vendor/engine` is cached under a key made from the OS, the architecture and the hash of `scripts/engine.env`.
- **`fro-bot.yaml`** pins `fro-bot/agent` v0.173.0 by SHA. See the next section.
- **`renovate.yaml`** and **`update-repo-settings.yaml`** call the reusable workflows in [[bfra-me--github]] at v4.53.0, also pinned by SHA.

There is no release workflow.

## Fro Bot

One job handles reviews, mentions, issues and a daily pass at 03:30 UTC.

- **Linux runner.** The agent runs on `ubuntu-latest` and cannot build or test the app. Both prompts say so and name the macOS `check` job as the evidence. See [[github-actions-ci]].
- **Delivery.** The scheduled pass, and a dispatch without a prompt, use `output-mode: branch-pr`. Everything else uses `auto`.
- **Brokered push.** `brokered-push-extra-paths: Sources,Tests` adds the Swift directories to the paths a comment reply can update. The workflow comment says `.github` and `scripts/` stay out of reach.
- **Engine freshness is report-only.** The daily pass compares the engine pin with newer Cra releases and Chrome stable. It must not change the pin, because a new engine has to be checked on a Mac.
- **Review contract.** The review prompt points to the Invariants section of the target's `AGENTS.md`. The rules it repeats include keeping AppKit and engine code out of `VoussoirCore`, no telemetry, no code from GPL projects, and importers that never write to the source browser.

### Repair allowlist misses the Renovate identity (2026-12-28)

The daily prompt lets the agent repair PR branches written by `marcusrbrown`, a collaborator with write access, `renovate[bot]`, `dependabot[bot]` or `fro-bot`. The three Renovate PRs opened so far (#1, #2 and #8) are all by `mrbro-bot[bot]`, which the list does not name. Read literally, the pass skips a failing Renovate PR and lists it under "Needs Human Attention". Adding `mrbro-bot[bot]` to the prompt would close the gap. No failing Renovate PR was seen, so this comes from the prompt text and not from a run.

## Survey limits

The 2026-12-28 survey read the README, `Package.swift`, the four workflow files, the file listing, and commit, PR and run metadata. It did not read Swift source, scripts, `AGENTS.md`, `docs/`, the Renovate config or `settings.yml`. Feature claims above are the README's and were not tested.
