---
date: 2026-11-28
topic: web-apps-domain
---

# A Second Domain: Web Apps, Proposed by Observe

## Summary

Add `web-apps` as a second domain in `program-domains.json`. It holds the six web apps and sites the operator works in. Its brief is the harness-tools standards word for word plus one privacy standard. Nothing starts it: Observe watches the domain and files the program proposal itself once a gap repeats, and the operator approves it with the `program-approved` label.

---

## Problem Frame

The F1 machinery (domain briefs, proposals, part issues, goals, receipts, revisions) shipped and ran one pilot, `harness-parity` on tracker #4357. That pilot was offered by the operator. The path F1 was built for, a domain gap that Observe finds and proposes on its own, has never run live. Nothing exists for it to find, because `harness-tools` is the only domain and its program is already running.

The operator's other repositories drift from the standards the pilot set. Across the six web repositories:

- none routes a dispatched prompt to a branch and pull request: `marcusrbrown.com` sets no `output-mode`, and the other five route only `autoheal` dispatches;
- none selects its model by kind of work;
- their review jobs exclude pull requests opened by the `fro-bot` user;
- `marcusrbrown.github.io` has `.agents/skills/` that no agent step loads, and `sparkle` has no `AGENTS.md`.

These repositories also serve pages to visitors (GitHub Pages at `mrbro.dev`, `mrbro.dev/vbs`, `marcusrbrown.com`, `gpt.mrbro.dev` and `sparkle.mrbro.dev`; `tokentoilet` carries a Vercel config). The operator's telemetry rule applies to what those pages load, and no standard checks it today.

A domain is chosen only from repositories the operator works in. Structural repositories (defaults, presets), build outputs (generated docs), and empty or dormant repositories are tracked by Fro Bot but are not program candidates.

---

## Actors

- A1. **Operator** (`marcusrbrown`): owns `program-domains.json`, approves a proposal with the label, authors Part 0 changes the agents cannot push.
- A2. **Observe**: the daily pass that reports domain gaps and files at most one `program-proposal` issue.
- A3. **Repository agents**: the six repositories' own Fro Bot agents, which accept, decline or counter their part.
- A4. **Rollout tracker**: runs the program once it starts.

---

## Requirements

**Domain**

- R1. `program-domains.json` gains a domain `web-apps` with exactly these members: `marcusrbrown/gpt`, `marcusrbrown/marcusrbrown.github.io`, `marcusrbrown/marcusrbrown.com`, `marcusrbrown/vbs`, `marcusrbrown/sparkle`, `marcusrbrown/tokentoilet`. Each member passes the existing domain checks (one registry row, matching node ID, in no other domain).
- R2. Adding the domain starts nothing. No tracker, goal, part issue or dispatch is created by the change.

**Brief**

- R3. The brief carries the nine `harness-tools` standards word for word, in the same three groups. A test fails if any of the nine differs from the `harness-tools` text.
- R4. The brief adds one privacy standard: analytics and telemetry on the pages a repository serves are opt-in, except self-hosted, cookieless aggregate analytics that meets the operator's exception; no third-party tracker or embed sets cookies or collects data without consent; and a privacy policy is linked wherever any data is collected. The agent inventories the integrations its source and deploy configuration show and fixes the violations they evidence. Behavior the repository does not control (what a third-party frame collects, a hosting provider's settings) is reported as unknown for the operator to verify, never as met.
- R5. The brief carries no exceptions at first. An exception is added only from a repository's counter, as in the pilot.

**Proposal path**

- R6. Observe treats `web-apps` like any listed domain: it reports a brief standard that two or more members miss, and files a proposal only under the existing rules (three consecutive reports, the observation window, one open proposal at a time).
- R7. The operator starts the program only through the label on Observe's proposal, so the start runs through `program-approved.yaml` and the cross-repo-program skill, not an operator dispatch.
- R8. If no proposal for `web-apps` exists 7 days after the domain merges, the operator may start the program by dispatch instead. The plan records that the proposal path did not fire and why, from Observe's reports.

**Part 0**

- R9. A member that does not route a dispatched prompt to a branch and pull request needs Part 0 before its parity ask. Today that is all six. Part 0 edits `.github/workflows/`, so the operator authors it. A start from an approved proposal reads each member's routing itself and lists every member that needs Part 0 in the start PR, where the operator checks it. The list never comes from the proposal's text.

---

## Acceptance Examples

- AE1. The domain change merges. No issue, Project or dispatch appears. The next daily report lists `web-apps` gaps (for example, the six repositories that route no dispatched prompt to a pull request).
- AE2. Three consecutive daily reports name the same `web-apps` gap with the affected repositories and evidence, its first-seen date is at least two days old, and no other proposal is open. Observe files one `program-proposal` issue naming the domain and the gap. The operator applies `program-approved`; `program-approved.yaml` dispatches the start; the start run opens the tracker and closes the proposal as started.
- AE3. Seven days pass with no proposal. The operator dispatches the start. Unit results record the missing proposal and the reports' content.
- AE4. A member's agent finds a third-party analytics script on its site. It accepts and removes it in a pull request, or counters with the reason; a counter leads to a revised ask or a brief exception.

---

## Success Criteria

- The proposal path runs live end to end at least once: Observe files the proposal, the label starts the program, and the start closes the proposal (or R8's fallback is recorded with its cause).
- Every member answers its part, and accepted work merges or is recorded as a justified no-op, as in the pilot's Unit 7.
- The operator actions and revisions needed are counted and compared with the pilot.

---

## Scope Boundaries

### Deferred for later

- Other domains: the Fro Bot platform (`fro-bot/agent`, `marcusrbrown/infra`), the personal environment (`.dotfiles`, `containers`, the profile repository) and games and simulation (`panthea`, and `nr` once it is onboarded).
- A web quality bar (build or CI checks, pinned deploy actions).
- Moving Part 0 out of the program.

### Outside this domain

- Structural repositories, build outputs, and empty or dormant repositories, however Fro Bot tracks them.

---

## Key Decisions

- **Observe proposes; the operator does not start.** The pilot proved the program machinery but not the proposal path. A started domain gives Observe nothing to find.
- **Reuse the parity text word for word.** The pilot revised three of these standards after counters (#4363, #4367, #4370). Rewording them again would re-open that work.
- **Privacy is the web-specific standard.** These repositories ship pages to visitors, the telemetry rule is a hard requirement, and it can be checked from source.
- **Membership is by the operator's work, not by description.** An earlier grouping built from one-line descriptions included empty and generated repositories. Members were confirmed by the operator from repository contents and commit history.

---

## Dependencies / Assumptions

- The six members are in `metadata/repos.yaml`, public, onboarded and dispatchable (owner `marcusrbrown`).
- Observe's domain-gap duty reads every domain in `program-domains.json`, not only `harness-tools` (to confirm in planning).
- The harness-parity pilot closes first, so two programs are not run against one operator at once.

---

## Outstanding Questions

### Deferred to Planning

- How the plan measures "the proposal path fired" without counting an operator-prompted proposal.

---

## Results

**2026-12-03, final result, program `web-apps-persist-credentials`, tracker #4442 (Project `fro-bot/3`): all six parts accepted.**

- Start: 2026-12-02, start PR #4447, a Fro Bot-authored replacement of #4443. One standard, the checkout `persist-credentials` standard, selected per program (#4445). Six repositories.
- First batch, goal #4456: `marcusrbrown/gpt#3052`, `marcusrbrown/vbs#889`, `marcusrbrown/sparkle#2299`, all accepted.
- Part 0 in three repositories was authored by the operator after the agents reported they could not push workflow changes from comment runs: `marcusrbrown/marcusrbrown.com#644`, `marcusrbrown/tokentoilet#1791`, `marcusrbrown/marcusrbrown.github.io#591`.
- Parity goals #4458, #4459 and #4460 dispatched into the new `branch-pr` routes: `marcusrbrown/marcusrbrown.github.io#592`, `marcusrbrown/marcusrbrown.com#645`, `marcusrbrown/tokentoilet#1792`.
- Answers: six of six accepted; no declines, no counters. Gates ticked 2026-12-03.
- Defects found and fixed: reusable-workflow caller permissions caused a `startup_failure` (#4452); the Project was created private and not linked to the tracker (#4457).
- Close-out: the `web-apps-persist-credentials` entry leaves `program-trackers.json` and its clause leaves the `fro-bot` job's `if`; the operator closes #4442 once this merges.

**2026-12-03, final result, program `web-apps-fro-bot-pr-review`, tracker #4463 (Project `fro-bot/4`): all six parts accepted.**

- Standard: "The agent reviews pull requests opened by the fro-bot user, which GitHub cannot request a review for." Start: a manual start request ([run 47014842042](https://github.com/fro-bot/.github/actions/runs/47014842042)), start PR #4464. Project 4 was created public with the tracker as its first item, the first live use of #4457.
- No Part 0: every member's prompt-only dispatch already reached `branch-pr`.
- One goal, #4465, for all six; every part accepted with a label and a success receipt: `marcusrbrown/gpt#3054`, `marcusrbrown/vbs#891`, `marcusrbrown/sparkle#2301`, `marcusrbrown/marcusrbrown.github.io#595`, `marcusrbrown/marcusrbrown.com#647`, `marcusrbrown/tokentoilet#1796`. Each already received its own `fro-bot` COMMENT review.
- Gates met 2026-12-03, about 2.5 hours after start.
- Follow-up filed: fro-bot/agent#2499 (a self-authored draft marked ready gets no review).
- Close-out: the `web-apps-fro-bot-pr-review` entry leaves `program-trackers.json` and its clause leaves the `fro-bot` job's `if`; the operator closes #4463 once this merges.

**2026-12-03, final result, program `web-apps-tiered-models`, tracker #4471 (Project `fro-bot/5`): all six parts accepted.**

- Standard: "Each agent step's model is selected by one expression whose tier conditions are mutually exclusive, and each tier falls back to FRO_BOT_MODEL inside its own condition, so an unset tier variable never passes the choice to another tier." Start PR #4472, merged 16:18Z. No Part 0.
- One goal, #4473, approved 16:35Z (dispatch [run 47152462248](https://github.com/fro-bot/.github/actions/runs/47152462248)). All six parts accepted with `part-accepted` and posted receipts between 16:38Z and 16:48Z.
- Merged pull requests: `marcusrbrown/gpt#3058` (20:29Z), `marcusrbrown/vbs#896` (20:31Z), `marcusrbrown/marcusrbrown.github.io#601` (20:59Z), `marcusrbrown/marcusrbrown.com#651` (21:00Z), `marcusrbrown/sparkle#2305` (21:03Z), `marcusrbrown/tokentoilet#1800` (21:33Z).
- Gate ticked agent-verified by tracker [run 47209544927](https://github.com/fro-bot/.github/actions/runs/47209544927), attempt 3; attempts 1 and 2 failed on an expired model-provider credential, which the operator re-authenticated.
- Tier variables, which the standard leaves to each repository: `gpt` and `sparkle` read `FRO_BOT_MODEL_REVIEW`, `FRO_BOT_MODEL_ACT` and `FRO_BOT_MODEL_LIGHT`; `vbs`, `tokentoilet` and `marcusrbrown.github.io` read `FRO_BOT_MODEL_REVIEW`, `FRO_BOT_MODEL_TRIAGE` and `FRO_BOT_MODEL_IMPLEMENTATION`; `marcusrbrown.com` reads `FRO_BOT_MODEL_REVIEW` and `FRO_BOT_MODEL_ACT` only, and its issue events use `FRO_BOT_MODEL` directly. Until the operator creates the variables, the in-condition `FRO_BOT_MODEL` fallback keeps each repository's current model.
- Defect found: the `marcusrbrown.com#651` review run first failed with `isolate-agent is not supported on this runner (view)` (`/dev/shm` read-only in the view probe) and passed on re-run.
- Close-out: the `web-apps-tiered-models` entry leaves `program-trackers.json` and its clause leaves the `fro-bot` job's `if`; the operator closes #4471 once this merges.

---

## Sources

- `docs/brainstorms/2026-11-25-foreman-domain-programs-requirements.md`
- `docs/plans/2026-11-25-001-feat-foreman-domain-programs-plan.md` (Unit 7 results)
- `program-domains.json`
- Tracker #4357
