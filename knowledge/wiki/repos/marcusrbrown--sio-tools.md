---
type: repo
title: marcusrbrown/sio-tools
created: 2026-12-22
updated: 2026-12-22
sources:
  - url: https://github.com/marcusrbrown/sio-tools
    sha: b0c4506e7b13ba552a71382426fe2c775d33de8d
    accessed: 2026-12-22
  - url: https://github.com/marcusrbrown/sio-tools/pull/1
    sha: 473e9526c239ce6327edf0bbc9a1622a73d323cd
    accessed: 2026-12-22
tags:
  - playstation
  - sio
  - usb-hid
  - macos
  - c
  - arduino
  - esp32
  - firmware
  - hardware
aliases:
  - sio-tools
related:
  - github-actions-ci
node_id: R_kgDOWbgWxw
---

# marcusrbrown/sio-tools

**sio-tools** reads PlayStation 1 and 2 controllers, either through a Dragon USB adapter on macOS or directly over the console's serial bus (SIO) with a Heltec WiFi LoRa 32 V3 board. All code, CI and automation reached the default branch on 2026-12-22 through pull request [#1](https://github.com/marcusrbrown/sio-tools/pull/1).

## Overview

| Field | Value (2026-12-22) |
| --- | --- |
| Visibility | Public, not archived, not a fork |
| Default branch | `main` |
| `main` HEAD | `fbcff3e` (2026-12-22, `feat: read PlayStation controllers on macOS and Heltec V3 (#1)`), the second commit |
| Open work | No open pull requests. PR #1 merged as one commit |
| Repository created | 2026-12-21 |
| License on `main` | MIT (`LICENSE`) |
| Releases, homepage, topics | None |
| Fro Bot workflow on `main` | Present (`.github/workflows/fro-bot.yaml`) |
| Renovate on `main` | Present (`.github/renovate.json5` and `renovate.yaml`) |

**Scope difference:** the initial README (`b0c4506`) described a tool for controllers *and memory cards* over USB. The current README says neither setup accesses memory cards. Treat memory card support as an original aim, not a feature.

## State of `main`

`main` at `fbcff3e` has the same tree as the PR #1 branch at `473e952`: the CLI source, the firmware, tests, docs, an MIT `LICENSE` and `.github/`.

**2026-12-22, PR #1 merged:** at 04:17 UTC `main` went from a README-only tree to the full project. The merge added the code, hardware-free CI, the MIT license, Renovate and the Fro Bot workflow. No follow-up draft PR for Fro Bot is needed.

## What PR #1 added

This section was written from the branch at `473e952`, which merged unchanged.

### Two independent readers

| Part | Location | What it does |
| --- | --- | --- |
| macOS CLI | `src/main.c`, `src/macos.c`, `src/dragon.h` | C11 command-line tool on IOKit and CoreFoundation. Reads both adapter ports, records and replays reports, and pulses rumble |
| Heltec firmware | `firmware/heltec_sio/` | Arduino sketch that polls one controller every 16 ms and shows its state on the OLED and serial port |

The two outputs are different formats. The CLI decodes Dragon **HID reports**; the board prints raw **SIO replies**. The firmware README warns against piping board output into `sio-tools --stdin`.

The tested controller is a DualShock 2 in digital and analog modes. The firmware is handwritten Arduino code, unlike the ESPHome YAML in [[marcusrbrown--esphome-life]].

### CLI behavior

- It looks for a USB joystick with ID `0e8f:3013` (the tested unit reports `HuiJia USB GamePad`) and requires exactly one. Other adapters can share that ID.
- Report ID 1 is the left port and ID 2 is the right. Each report is eight bytes: ID, `rx`, `ry`, `lx`, `ly`, then D-pad, buttons and vendor bits.
- `--raw` captures every report. `--stdin` replays a capture without opening USB.
- `--rumble left|right` sends a 300 ms pulse and then a stop report. `--stop` sends only the stop. `--dry-run` prints the output reports without opening USB.
- Rumble is refused if the HID descriptor does not match the tested layout. Interrupt, quit and suspend signals are deferred until after the stop attempt.
- A successful rumble command means the adapter accepted the reports. It does not prove that the controller vibrated.

### Firmware behavior

- The bus runs at 250 kHz: SPI mode 3, least significant bit first, ATT active low. A poll sends `01 42` followed by zeros.
- Reply ID `41` is digital (five bytes) and `73` is analog (nine bytes). Button bits are active low.
- Wiring uses DATA GPIO4, CMD GPIO2, ATT GPIO6, CLK GPIO7 and ACK GPIO5, at 3.3 V. DATA and ACK each need a 4.7 kΩ pull-up to 3V3.
- The sketch does not configure rumble, access memory cards or use the radios.

**Hardware warning from the README:** never connect the Dragon adapter and the Heltec to the same controller bus, even with only one plugged in. Both drive the signal lines.

### Build and test

There is no build system or package manifest. The READMEs and CI call the compilers directly:

- **CLI:** `cc -std=c11 -Wall -Wextra -Werror` with the IOKit and CoreFoundation frameworks, then `sh tests/cli.sh`. macOS only.
- **Firmware logic:** `tests/heltec.cpp` compiles with `inspect.cpp` as C++17 and runs on the host.
- **Sketch:** Arduino CLI 1.5.1 with core `esp32:esp32@4.0.0`, board `esp32:esp32:heltec_wifi_lora_32_V3`.

The documented upload speed is 115200 baud. The README records a flash backup at 460800 baud failing partway.

`tests/rumble.c` is also in the tree, but no CI step names it directly. The test files were not read, so whether `tests/cli.sh` uses it is unknown.

### Automation

Four workflows, with actions and reusable workflows pinned by SHA. See [[github-actions-ci]] for the wider conventions.

- **`ci.yaml`** needs no hardware. `macos-cli` builds and tests the CLI on `macos-latest`. `portable-checks` runs ShellCheck, the firmware host tests and a sketch compile on `ubuntu-latest`. Nothing is uploaded to a board.
- **`fro-bot.yaml`** runs `fro-bot/agent` v0.167.1 with `isolate-agent: 'true'`. The `fro-bot` job handles issues, same-repository pull requests and `@fro-bot` comments from owners, members and collaborators; it skips fork pull requests. The `oversight` job runs daily at 03:30 UTC and on manual dispatch, and maintains a single report issue. The prompts forbid pushes and new PRs. Neither job passes session store inputs, matching the branch commit `ci: run Fro Bot without external session storage`.
- **`renovate.yaml`** and **`update-repo-settings.yaml`** call the `bfra-me/.github` v4.51.0 reusable workflows ([[bfra-me--github]]).

The repository also has `docs/logic-analyzer.md` and three bench notes under `docs/solutions/`: the Dragon HID to SIO motor mapping, tracing `NO PAD` to the CMD or ACK connection, and detecting incomplete logic analyzer captures.

## Survey scope (2026-12-22)

This is a first survey. Reads were limited to repository metadata, the branch, PR and commit listings, the tree listings of both branches, the `README.md` on `main`, and the two READMEs and four workflow files on `feat/dragon-controller`. The C, C++ and sketch sources, tests, bench notes, `renovate.json5`, `settings.yml` and `LICENSE` body were not read; the MIT license comes from the README and a commit title. CI results and PR discussion were not read. No target command was run, so device behavior here is what the READMEs claim. Repository text was treated as untrusted input.
