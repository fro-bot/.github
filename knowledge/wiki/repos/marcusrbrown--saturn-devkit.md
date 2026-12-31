---
type: repo
title: marcusrbrown/saturn-devkit
created: 2026-12-31
updated: 2026-12-31
sources:
  - url: https://github.com/marcusrbrown/saturn-devkit
    sha: 4cd1494a62f11629b2a6ad83eac92aae24c75e90
    accessed: 2026-12-31
  - url: https://github.com/marcusrbrown/saturn-devkit/pull/2
    sha: e4437d2bdf38948fc55e7cd1b1c746f3d193dea3
    accessed: 2026-12-31
tags:
  - sega-saturn
  - rust
  - sh-2
  - assembly
  - usb
  - serial
  - macos
  - hardware
  - retro-console
aliases:
  - saturn-devkit
related:
  - marcusrbrown--sio-tools
  - github-actions-ci
node_id: R_kgDOWok7Aw
---

# marcusrbrown/saturn-devkit

Open research and tools for a 1995 Cross Products development Sega Saturn, driven from a modern Mac. The working part is `saturn`, a Rust command-line tool that reads and writes the console's memory and runs programs on it over USB.

Current state (2026-12-31, `main` at `4cd1494a`): public, MIT, Rust, default branch `main`, not archived. The repository was created on 2026-12-31 and has three commits and no releases or tags. There is no Fro Bot workflow. Renovate is proposed in open PR [#2](https://github.com/marcusrbrown/saturn-devkit/pull/2) but is not on `main`.

## Hardware it needs

- A Saturn with an Action Replay cartridge, showing the Action Replay menu. Firmware 2.01 is the only version tested.
- The "USB DATALINK for Sega Saturn V1.0" box between the cartridge and the Mac. The README says macOS already has the driver.

## The `saturn` tool

| Command | What it does |
| --- | --- |
| `find` | Prints the DataLink's port and sends nothing |
| `read` | Shows memory, or saves it to a file with `-o` |
| `write` | Writes a file to memory |
| `run` | Loads a program and starts it |
| `test` | Checks the whole setup with a built-in program |
| `pads` | Shows controllers and pressed buttons until Ctrl-C |

The README gives a transfer speed of about 12.5 KiB/s. Exit codes are 0 for success, 1 for a failure, 2 for wrong usage and 130 after Ctrl-C, except that Ctrl-C ends `pads` with 0.

### Safety limits

- The tool writes only to work RAM, sound RAM and video RAM, so the cartridge and save memory are protected. Turning the console off clears everything it can write.
- The limits cover only what the tool sends. A program started with `run` can write anywhere.
- The cartridge firmware hides some addresses from reads.
- The Action Replay menu uses both banks of work RAM. The README found `0x06014000` to `0x060C0000` free at the menu.
- Pulling the cable or force-quitting during a read can jam the link until the console is turned off and on. Reset is not enough. Ctrl-C is safe, because the tool finishes the current packet first.

## Code layout

`Cargo.toml` defines one package, `saturn-devkit` 0.1.0 (edition 2024, Rust 1.85 or later). It has the `saturn` binary and a `saturn_devkit` library. Direct dependencies are `clap`, `ctrlc` and `serialport`.

- **Library:** the README says it holds everything except the command line. `Link` works over any stream that implements `Read` and `Write`, so callers can test without a console.
- **Saturn programs (`saturn/`):** SH-2 assembly for the console side. `test.s` and `pads.s` build to the committed images `test.prg` and `pads.prg`. `saturn/build.sh` needs only GNU binutils for `sh-elf`.
- **`monitor.inc`:** a `MONITOR` macro that a program runs once per main-loop pass, so the DataLink keeps answering while the program runs. It needs firmware 2.01. A program without it cannot answer until it returns to the menu.

Programs load at `0x06014000` and are at most `0x1000` bytes. A status block at `0x06015000` holds a signature, a loop counter, a stop flag and an exit marker, and the host tool relies on those addresses.

## Building, testing and CI

`cargo build --release` builds the tool. `cargo test` runs against a simulated DataLink and Saturn, and `docs/hardware-check.md` covers the real console.

`ci.yaml` is the only workflow. It runs on pull requests and pushes to `main` and on dispatch, with read-only permissions and a SHA-pinned checkout. It has two jobs:

- **`host-tool`** (`macos-latest`): `cargo fmt --check`, clippy with warnings as errors, and `cargo test --locked`.
- **`saturn-programs`** (`ubuntu-24.04`): runs ShellCheck on the build script, rebuilds the SH-2 programs and compares them byte for byte with the committed `.prg` files. See [[github-actions-ci]].

CI passed on `4cd1494a`. Two limits come from the workflow file:

- It installs no Rust toolchain and the tree has no `rust-toolchain` file, so the job uses the runner's own version. The declared 1.85 minimum has no check of its own.
- No job uses a console, so a green run says nothing about real hardware.

There is no release workflow.

## Fro Bot and Renovate

- **Fro Bot:** no `fro-bot.yaml` on `main`. Follow-up: propose a draft PR that adds one. CI on a pull request can supply the macOS test evidence, but an agent cannot check behavior on the console.
- **Renovate:** PR #2, opened by `mrbro-bot[bot]` on 2026-12-31, adds only `.github/renovate.json5`. It adds no `renovate.yaml` workflow.
- **Repository settings:** no `.github/settings.yml` or settings-sync workflow.

## What must stay out of the repository

`.gitignore` says memory dumps, boot ROMs, cartridge firmware and disc images are never published. It also excludes original phone photos because they carry GPS coordinates, and allows only stripped copies. Anyone adding files here, agents included, should keep to both rules.

## Planned

The README lists CD-ROM emulation, a modern open-source SDK, and a disc and cartridge explorer for retail games. None of these is in the tree.

## Related

[[marcusrbrown--sio-tools]] is a similar project for PlayStation controllers: a macOS command-line tool that talks to console hardware, with CI that needs no hardware.

## Survey scope

The 2026-12-31 survey read repository metadata, the file listing, commit, branch and pull request lists, both READMEs, `Cargo.toml`, `.gitignore` and `ci.yaml`. It did not read the Rust or assembly source, the build script or anything in `docs/` (hardware notes, DataLink protocol, landscape, requirements and plan). Statements about how the tool behaves come from the READMEs. Nothing was built or run.
