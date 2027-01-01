---
type: repo
title: fro-bot/systematic
created: 2026-05-07
updated: 2027-01-01
node_id: R_kgDORLx6ew
sources:
  - url: https://github.com/fro-bot/systematic
    sha: 73fa108
    accessed: 2026-05-07
  - url: https://github.com/fro-bot/systematic
    sha: 12cae87
    accessed: 2026-05-22
  - url: https://github.com/fro-bot/systematic
    sha: 33cc55a
    accessed: 2026-06-04
  - url: https://github.com/fro-bot/systematic
    sha: 28400b1
    accessed: 2026-06-14
  - url: https://github.com/fro-bot/systematic
    sha: e75ddeb
    accessed: 2026-06-25
  - url: https://github.com/fro-bot/systematic
    sha: c712560
    accessed: 2026-07-08
  - url: https://github.com/fro-bot/systematic
    sha: 8395976
    accessed: 2026-07-22
  - url: https://github.com/fro-bot/systematic
    sha: 1938bb1
    accessed: 2026-08-06
  - url: https://github.com/fro-bot/systematic
    sha: a40e544
    accessed: 2026-08-21
  - url: https://github.com/fro-bot/systematic
    sha: 8e26a01
    accessed: 2026-09-04
  - url: https://github.com/marcusrbrown/systematic
    sha: 9bceff393c4d14c76b01625b9268d08d37fc4f01
    accessed: 2026-09-05
  - url: https://github.com/fro-bot/fro-bot.github.io
    sha: 3e44653c4d185b239b44b3af12255d18c86463ab
    accessed: 2026-09-09
  - url: https://github.com/fro-bot/systematic
    sha: c5cbd2e
    accessed: 2026-09-19
  - url: https://github.com/fro-bot/systematic
    sha: 88809b5d8fddb8e9bfd4c7eaf0b5307a95100565
    accessed: 2026-10-04
  - url: https://github.com/fro-bot/systematic
    sha: 6b0398e4bf614a1dd504997140bc8d85e572e5c7
    accessed: 2026-10-19
  - url: https://github.com/fro-bot/systematic
    sha: b3c99bcd4b32614b10111bf84477d5a6dac8dfb9
    accessed: 2026-11-02
tags:
  - documentation
  - github-pages
  - astro
  - starlight
  - opencode
  - plugin
  - ocx
  - json-schema
  - renovate
  - semantic-release
  - conventional-commits
related:
  - marcusrbrown--systematic
  - marcusrbrown--dotfiles
  - fro-bot--fro-bot-github-io
  - github-pages
---

# fro-bot/systematic

Documentation deployment target for [[marcusrbrown--systematic]]. Hosts the Starlight/Astro docs site for `@fro.bot/systematic` at **https://fro.bot/systematic/**.

As of 2026-11-17, `gh-pages` is at `be80aa18ede7a1f95ef7bdeb8b8c84f42dd13748` (commit message: deploy from `marcusrbrown/systematic@v3.35.0`). Compared with the 2026-11-02 listing, the only directory changes are additions: `guides/cross-project-connections/`, `reference/agents/connections-researcher/`, `reference/skills/ce-connect/`, and the `components/agent-connections-researcher/` and `components/ce-connect/` subtrees. Nothing was removed.

Current state (2027-01-01, `gh-pages` at `4ba3ed6`, deploy of `v3.48.2`): the OCX registry paths (`index.json`, `.well-known/`, `components/`) are no longer in the deployed tree. 14 root entries remain; the 15 in the 2026-12-17 section below is a miscount, since the post-removal trees it cites also list 14.

## 2026-12-17 — OCX registry paths removed from the deploy

The repository is still public and unarchived, with no license, `HTML` language and the same `node_id`. It still defaults to `gh-pages`, now at
`a29c30a2012d0fc4227ec9797d4282dac82562af` (deploy of `marcusrbrown/systematic@v3.44.0`, 2026-12-16). There are 26 commits since the last surveyed head, `b52d5d6`. All are `fro-bot[bot]` "Deploy docs" commits, two per release, from `v3.40.0` to `v3.44.0`. The two-commits-per-release pattern was already present from `v3.33.1` onward, so it is not new.

**Material change.** The deploy for `v3.41.3`
([`86b5b7f`](https://github.com/fro-bot/systematic/tree/86b5b7f7c6fd566e31fc2250961edc22e8d74b49),
2026-12-12T00:44:49Z) is the first commit whose root tree has no `index.json`,
no `.well-known/` and no `components/`. The previous commit,
[`469c0d1`](https://github.com/fro-bot/systematic/tree/469c0d1819b20ec3df40dd4e6c74eed7bd8ff59f)
(`v3.41.2`), still had all three. The same deploy dropped the
`guides/ocx-registry/` route. No other route changed in that commit. Root entries went from 17 to
15 (`index.json` is a file and the other two are directories). So this
repository no longer hosts the OCX component registry that the sections below
describe. It now holds the docs site and the `schemas/{latest,v3}` tree.
The removal arrived in a patch release, not a major.

Between `b52d5d6` and `a29c30a` the listings also show additions:
`guides/native-orchestration/`, `guides/sketcher/`, and agent reference routes
`councillor`, `designer`, `explorer`, `fixer`, `oracle`, `orchestrator` and
`sketcher`. At `a29c30a` there are 46 `reference/agents/` directories,
34 `reference/skills/` directories and 17 `guides/` directories.

Only paths and commit metadata were read. Whether the registry moved to
another host, or was retired upstream, was not checked. That needs a
source-side pass at [[marcusrbrown--systematic]]. Live HTTP status of the old
`/systematic/index.json` URL was not probed. There is still no `.github/`
directory and no committed workflow. Only the two GitHub-synthesized dynamic
workflows (Dependency Graph, pages-build-deployment) exist.

Sources: [current output tree](https://github.com/fro-bot/systematic/tree/a29c30a2012d0fc4227ec9797d4282dac82562af),
[last tree with the registry](https://github.com/fro-bot/systematic/tree/469c0d1819b20ec3df40dd4e6c74eed7bd8ff59f).

## Published route additions, not a measured registry expansion (2026-11-02)

The repository is public and still defaults to `gh-pages`, now at commit
`b3c99bcd4b32614b10111bf84477d5a6dac8dfb9`. Complete, non-truncated
recursive listings of this snapshot and the October 19 baseline establish
the following directory changes:

| Listed subtree | October 19 | November 2 | Observed addition |
| --- | --- | --- | --- |
| `guides/` | 14 | 15 | `search/` |
| `reference/skills/` | 32 | 33 | `pr-attachments/` |
| `components/` immediate directories | 71 | 72 | `pr-attachments/` |

The new component route also contains nested `skills/pr-attachments/scripts/`
directories. No directories were removed anywhere in the compared trees.
The 17 root entries, 3 getting-started directories, and 38 agent-reference
directories (37 named-agent paths plus `readme/`) persist. The schema tree
still exposes only `latest/` and `v3/`. These additions supersede the October
19 route counts, not its conclusion that layout alone cannot establish a
published contract. See [[github-pages]].

Only paths were inspected: neither generated HTML nor bundled skill/script
bodies nor registry/schema JSON was read. A `search/` route does not establish
search semantics, and the `pr-attachments/` paths do not establish attachment
behavior, registry membership, or a current package version. No release date,
live HTTP availability, schema equivalence, or deployment health was measured.
The September 21 withdrawal of the publish/deploy-race diagnosis remains in
force; historical issue and automation states below were not refreshed.

There is still no source README file, dependency manifest, `.github/`
directory, or committed workflow in the surveyed snapshot. In particular,
**no Fro Bot workflow is present on the surveyed default branch**. A separate
follow-up draft PR may be proposed, but should account for this generated
output branch and the historically documented upstream-owned deployment.
Absence here does not establish absence of upstream automation; that upstream
was not surveyed in this pass. The `reference/agents/readme/` directory is a
rendered route, not a README source file.

Sources: [current output tree](https://github.com/fro-bot/systematic/tree/b3c99bcd4b32614b10111bf84477d5a6dac8dfb9),
[October 19 baseline](https://github.com/fro-bot/systematic/tree/6b0398e4bf614a1dd504997140bc8d85e572e5c7).

## Output layout persists across a new snapshot (2026-10-19)

The public repository still defaults to `gh-pages`, now at commit
`6b0398e4bf614a1dd504997140bc8d85e572e5c7`. A complete, non-truncated
recursive directory listing at that commit retains the October 4 layout:
17 root entries, 3 getting-started directories, 14 guide directories,
38 agent-reference directories (37 named agents plus `readme/`),
32 skill-reference directories, and 71 immediate component directories.
The guide and reference directory names also match the October 4 baseline.
The schema tree still lists only `latest/` and `v3/`.

This newer commit with the same directory inventory establishes layout
continuity, not byte-identical content or a frozen published contract.
Generated HTML, registry JSON, schema JSON, and bundled agent/skill bodies
were outside the permitted reads. No current package version, registry record
count, schema fingerprint, live HTTP availability, or release/deploy timing
is inferred. The earlier publish/deploy-race diagnosis remains withdrawn;
the September 21 correction below still applies. See [[github-pages]].

There is no README file, dependency manifest, `.github/` directory, or
committed workflow in this snapshot. In particular, **no Fro Bot workflow
is present on the surveyed default branch**. A separate follow-up draft PR
may be proposed, but must account for this being generated deployment output
and the historically recorded upstream-owned deployment. The upstream workflow
and live Actions state were not rechecked; absence here does not establish
that automation is absent upstream. The `reference/agents/readme/` route is
a directory containing rendered output, not a source README eligible for reading.

Source: [pinned output tree](https://github.com/fro-bot/systematic/tree/6b0398e4bf614a1dd504997140bc8d85e572e5c7).

## Build-output inventory and counting boundary (2026-10-04)

The public repository's default branch remains `gh-pages`, at
`88809b5d8fddb8e9bfd4c7eaf0b5307a95100565`. Its complete recursive directory
listing retains the 17 root entries recorded on 2026-09-19: rendered HTML,
`_astro/`, `pagefind/`, reference and guide trees, `components/`, `schemas/`,
`index.json`, and the OCX discovery directory. No README source, dependency
manifest, `.github/` directory, or committed workflow file is present.
The deployed HTML and generated JSON bodies were not read in this bounded
survey; their presence establishes artifact layout, not current contents or
runtime behavior.

| Listed subtree      | Current layout                                              |
| ------------------- | ----------------------------------------------------------- |
| `getting-started/`   | 3 child directories: configuration, installation, quick-start |
| `guides/`            | 14 child directories, matching the dated 2026-09-19 inventory |
| `reference/agents/`  | 38 child directories: 37 named-agent paths plus `readme/`      |
| `reference/skills/`  | 32 child directories                                        |
| `components/`        | 71 child directories; not a measurement of registry records  |
| `schemas/`           | `latest/` and `v3/`; no other major-version directory         |

**Counting clarification against 2026-09-19.** Re-reading that snapshot's
directory listing at `c5cbd2edd69db3d9c2defe32149ab117d7eafa59` yields the same
38 agent-reference paths, including `readme/` and `systematic-implementer/`.
Thus the earlier "37 agent pages" figure describes named-agent paths after
excluding the README route, not all child directories. Seeing 38 directories
today is not evidence that an agent was added this interval. Likewise, the 71
component directories do not contradict the historical 74 registry records:
rendered routes and typed registry records are different inventories. No
current registry version, component-type count, schema fingerprint, or npm
mirror equality is inferred from these paths. See [[github-pages]] for the
cross-cutting distinction between output layout and published contracts.

The 2026-09-21 withdrawal of the publish/deploy-race diagnosis remains the
applicable correction to older claims below. Neither release timing nor
availability was remeasured here. Historical issue, PR, branch-count, and
dynamic-workflow states also remain dated observations.

Sources: [current output tree](https://github.com/fro-bot/systematic/tree/88809b5d8fddb8e9bfd4c7eaf0b5307a95100565),
[historical agent-reference tree](https://github.com/fro-bot/systematic/tree/c5cbd2edd69db3d9c2defe32149ab117d7eafa59/reference/agents).

> **2026-09-21 correction from the [[marcusrbrown--systematic]] source-side survey (HEAD `f903dc6d`).** Finding (1) below — "the publish → deploy ordering inverted on 2026-09-15" — **is withdrawn as a diagnosis.** The measurement reproduces exactly (18 releases / 18 deploy commits, `+37 s` at `3.18.3`, `−59 s` at `3.18.4`, clean flip, no straddle), but nothing in the producer changed: `.releaserc.yaml` has been **byte-stable since 2026-05-23** with `@semantic-release/npm` still ahead of `@semantic-release/github`; `docs.yaml` is a **separate workflow** triggered by `release: [published]`, never a job in the release workflow, so there is no job graph to parallelize; and every Docs run in **both** regimes is a `release`-event run of ~35–45 s. Differencing each run's own `created_at` against the npm `time` entry shows the GitHub release firing **1.7 s after** npm for `v3.18.3` and **93 s before** it for `v3.18.4` — the offset moved between the publish call and the **registry's own `time` row**, upstream of both repositories.
>
> Consequently: **the "docs site advertises a version npm does not serve" window is withdrawn** (a registry `time` field is not an availability signal), and **the eleven-survey registry ↔ `dist-tags.latest` mirror is still an identity**, not a race — with a ~40 s propagation delay it always had. The rule that catches this class: *a cross-channel lag measures the pipeline only when it exceeds the work the pipeline must do between the channels* — `+34 s` never covered an install, a Playwright install, an Astro build, a clone, and a force-push, so **both** regimes were timing two clocks. Generalized in [[github-pages]] and [[github-actions-ci]].
>
> One structural addition: the deploy step commits only `if ! git diff-index --quiet HEAD --`, so a release with byte-identical rendered output produces **no deploy commit at all**. 1:1 deploy↔release is a contingent observation, not a guarantee — and a single skip shifts an index-paired lag series permanently, which is the *other* way to manufacture a clean sign flip. Findings (2) and (3) below are unaffected; the `disabled_skills`/`disabled_agents` open question resolves benignly (the loader warn-and-ignores retired names per v2.32.0 #534 — see [[marcusrbrown--systematic]] and [[opencode-plugins]]).

## 2026-09-19 survey — the deploy stopped following the publish, and the catalog moved for the first time since July

HEAD `c5cbd2e`, 2026-09-19T02:32:36Z, source `da7165ec`, registry **v3.18.10**. Eleventh full survey. No structural change to the tree — same 17 root entries, still no `.github/`, still one branch, still zero Fro Bot workflows. Three durable findings, one of them a **correction to this page's own measurement**, plus one standing open item resolved.

**(1) The publish → deploy ordering inverted on 2026-09-15, and the sign flip is clean.** This page has recorded a positive publish-to-deploy lag since 2026-06 and pinned it at **31–45 s** on 2026-09-04. It is now **negative**: the `gh-pages` deploy commit lands *before* npm has the version.

| Boundary | Releases | Lag range | Reading |
| -------- | -------- | --------- | ------- |
| `3.15.1` … `3.18.3` (09-04 → 09-14) | 12 | **+31 s … +88 s** | deploy after publish |
| `3.18.4` … `3.18.10` (09-15 → 09-19) | 7 | **−31 s … −118 s** | **deploy before publish** |

Twelve consecutive positive, then seven consecutive negative, with no straddling value — that is a pipeline reordering, not jitter. The variance also widened (a ~57 s spread before, ~87 s after), which is what racing parallel jobs look like versus sequential ones. The docs deploy and the `npm publish` are no longer in a producer/consumer relationship; they are siblings under a common release job.

Two consequences worth carrying forward:

- **For 31–118 s after every release, `fro.bot/systematic/` advertises a version npm does not serve.** `index.json` names `3.18.10` while `dist-tags.latest` is still `3.18.9`. Small window, real hole: an `ocx`/npm consumer that reads the registry and then resolves from npm inside that window gets a 404 for a version the site says exists.
- **The "mirror is provably faithful" invariant this page has checked eleven times is now a race, not an identity.** It still holds at survey time (registry `3.18.10` = npm `latest` `3.18.10`), but only because the survey landed ~4 minutes after the deploy. Generalized rule: *when comparing two artifacts emitted by a parallelized pipeline, a mismatch is only meaningful if it outlives the fan-out window.* A future survey landing inside that window should re-poll before reporting drift.

**(2) Component count moved 73 → 74 — the first catalog change since the v3 major boundary, after 49.9 days flat.** The 74th component is the skill **`ce-review-cleanup`**, and it arrived precisely in **`3.17.0`** (published 2026-09-10T23:38:24Z, deploy `19e228f`): the registry at `3.16.5` still reads 73/31 skills, at `3.17.0` it reads 74/32. Breakdown is now **37 agents / 32 skills / 2 bundles / 2 profiles / 1 plugin**. Six consecutive surveys of "flat at 73" ended on a minor, not a major — so the earlier reading that the catalog only moves at major boundaries was an artifact of the sample, not a rule.

**(3) Correction — the cross-artifact check passed on the wrong enumeration, and the drift it missed was already present on 2026-09-04.** The 2026-09-04 survey introduced a schema-vs-registry check, compared the `agents` map against the registry's `agent` components, found 37 = 37, and concluded "No drift." That check still passes this survey (verified name-for-name, not just by count). But the schema carries **three** component enumerations, and the other two disagree with the catalog:

| Schema enumeration | Entries | Registry says | Stale entries |
| ------------------ | ------- | ------------- | ------------- |
| `properties.agents` (keys) | 74 (37 bare + 37 qualified) | 37 agents | **0** |
| `disabled_agents` (enum) | 102 (51 bare + 51 qualified) | 37 agents | **14 bare + 14 qualified** |
| `disabled_skills` (enum) | 50 | 32 skills | **18** |

The stale names are the **v2-era roster pruned at the 2026-07-22 major**: `proof`, `rclone`, `setup`, `test-xcode`, `changelog`, `dspy-ruby`, `dhh-rails-style`, `gemini-imagegen`, `feature-video`, `orchestrating-swarms`, `every-style-editor`, `andrew-kane-gem-writer`, `claude-permissions-optimizer`, `writing-systematic-skills`, `todo-create`/`todo-resolve`/`todo-triage` (superseded by the single `todos` skill), and `generate_command` — the last spelled with an underscore where the docs and registry used `generate-command`, a tell that the list is a hand-maintained literal rather than a generated one. The agent side retains `security-sentinel`, `performance-oracle`, `schema-drift-detector`, `data-integrity-guardian`, `kieran-rails-reviewer`, `kieran-python-reviewer`, `dhh-rails-reviewer`, `figma-design-sync`, `lint`, and friends — **plus a retired category**: `disabled_agents` qualified keys carry six category prefixes (`design`, `docs`, `document-review`, `research`, `review`, `workflow`) against the live `agents` map's five. `docs/` no longer exists.

Re-read against the 2026-09-04 tree (`8e26a01`, `3.15.0`): `disabled_agents` was **already 102** and `disabled_skills` **49**. So this is not new drift — it was in the file the whole time, one property away from the check that was run. The list is *maintained but never pruned*: `disabled_skills` went 49 → 50 this interval, gaining exactly `ce-review-cleanup`. Somebody appends on every skill addition; nobody removed anything at the major.

Why it matters, and it is sharper than a cosmetic wart: the field's own description says **"Unknown skill names are rejected at parse time."** So the enum *is* the validation boundary. A user who writes `disabled_skills: ["proof"]` gets a green editor, a clean parse, and **no effect and no warning** — the config declares an intent the runtime cannot honor and nothing in the loop says so. That is the same failure shape as the 2026-09-04 `categories` footgun with the polarity flipped: `categories` is too permissive by design (any string validates, overlay silently no-ops), `disabled_skills` is nominally strict but its allowlist outlived the thing it allowlists. **In both cases the schema's verdict and the runtime's behavior disagree, and the user is told everything is fine.** Generalized in [[opencode-plugins]] as *cross-check every enumeration, not one representative enumeration* — surfaces in the same generated file can come from different mechanisms, and only the derived one tracks reality.

Open, falsifiable, for the next source-side pass at [[marcusrbrown--systematic]]: does the loader warn on a retired-but-enumerated name, or silently drop it? If it warns, this is deliberate deprecation tolerance and the schema description is merely incomplete. If it is silent, it is a stale literal.

**Resolved:** the 2026-09-09 open item ("the recorded description does not locate the hosted schema") is closed. The URLs are `https://fro.bot/systematic/schemas/latest/systematic-config.schema.json` and `.../schemas/v3/systematic-config.schema.json`, both HTTP 200 at 59,589 B. The 09-09 probes failed because they guessed `fro.bot/schemas/` and a bare `…/systematic.json`; the path was never `/schemas/v<major>/` at the domain root, it is under the `/systematic/` base. **The page's own prior description of the path was the defect, not the deployment.**

> **2026-09-09 incidental observation from the [[fro-bot--fro-bot-github-io]] domain survey.** Not a survey of this repo — the `fro.bot` holder was surveyed and this deploy target was probed from the network side in passing. Three data points, all unauthenticated HTTP:
>
> - **The site is live and recent.** `https://fro.bot/systematic/` → 200, `last-modified 2026-09-08T04:17:27Z`. The deploy has fired since the 09-05 correction; the release gate keeps working.
> - **The OCX registry reads `version 3.16.5`** (`/systematic/index.json`, 23,900 B; top-level keys `name`/`namespace`/`version`/`author`/`components`) — up from 3.15.0 observed 09-04 and 3.16.1 source-side 09-05.
> - **Components are flat at 73 for a fifth consecutive observation**, across those three version moves. Component count and release cadence are independent measurements on this target; a moving version does not imply a moving surface, and the 09-05 note that the *schema* moved while components did not is consistent with this.
>
> One unresolved item: this page and the index describe a pinned JSON Schema served at `/schemas/v<major>/`. Probes of `fro.bot/schemas/`, `fro.bot/systematic/schemas/`, `fro.bot/systematic/schemas/v3/`, and `…/systematic.json` all returned 404, and `sitemap-0.xml` contains a single `<loc>`. These were **guessed paths**, so this is not a claim that the schema is unpublished — only that the recorded description does not locate it. The next source-side survey should record the exact URL.

> **2026-09-05 correction from the source-side survey of [[marcusrbrown--systematic]].** A direct survey of the upstream repository (HEAD `9bceff39`, v3.16.1) reached three of this page's standing claims. Recorded here rather than edited into the sections below, per the additive rule.
>
> 1. **The 10-day drought ended within hours of the 2026-09-04 survey.** `3.15.1` published 2026-09-04T17:52:51Z, then `3.16.0` at 2026-09-05T08:15:23Z and `3.16.1` at 08:39:16Z. This **confirms** the "compositional, not a fault" diagnosis rather than undermining it — the gate opened as soon as a releasable commit type appeared. The *measure the gate, not the tree* rule stands and is strengthened.
> 2. **The schema fingerprint adopted on 2026-09-04 moved within 24 hours** — the fastest possible validation of adopting it. `38,180 B / 74 definitions / 10 top-level properties / sha256[:16] 0e82797b9f8f43ed` → **`58,954 B / 100 definitions / 12 top-level properties / 1f9b7c48a4b6455c`**. The two new properties are `profile` and `profiles`, from the v3.16.0 named-model-profiles feature. The "components flat at 73 / schema flat" reading was accurate for its interval and is now superseded.
> 3. **The structural probes recorded on 2026-09-04 can no longer be reproduced, and this is an instrument change, not a semantic one.** The generator now wraps top-level objects in `allOf` + `$ref` composition; `properties.agents` and `properties.categories` are `$ref`s into `definitions`, so a shallow read of `additionalProperties` / `propertyNames` / key-count on either returns nothing. The 09-04 findings (`agents` as a closed 74-key enumeration with `additionalProperties: false`; `categories` open-keyed) **may still hold behind the indirection** — the source-side survey does not claim they were removed, only that the probe that measured them now silently returns empty. Any future re-measurement must deref `$ref`/`allOf` before asserting structure. Generalized in [[opencode-plugins]] as *Schema Fingerprints Survive Refactors; Structural Probes Do Not*.
>
> Also corrected upstream: the v3 boundary is **`3.0.0`, published 2026-07-17T02:09:38Z**, not `v3.2.5`/2026-07-22 — the latter was simply the first v3 version this deploy target exposed, which is exactly the limitation of downstream-only observation this page exists to flag.
>
> One claim **held up** on direct inspection: a `workflow` agent category exists (4 agents in `agents/workflow/`) and remains absent from the schema's `categories` enumeration, which is still open-keyed. Users still get no autocomplete or validation on category names.

## Overview

| Attribute       | Value                                                |
| --------------- | ---------------------------------------------------- |
| Created         | 2026-02-09                                           |
| Repo id         | `1153202811` (`node_id` `R_kgDORLx6ew`)              |
| Last push       | 2027-01-01T08:33:40Z (checked 2027-01-01). Earlier: **2026-09-19T02:32:37Z — same day as the 2026-09-19 survey** (prior: 2026-08-25T08:00:31Z, which sat 10 days stale at the 2026-09-04 survey) |
| Default branch  | `gh-pages`                                           |
| Language        | HTML (static build output)                           |
| License         | None specified                                       |
| Stars           | 0 (forks 0) — unchanged 2026-09-19                   |
| Open issues     | 2 (#1, #3); 0 open PRs (unchanged through 2026-09-19 — seventh consecutive survey; #3 now ~12 weeks stale, #1 ~6.3 months) |
| Repo size       | 202,176 KB (2027-01-01)                              |
| Pages URL       | https://fro.bot/systematic/                          |
| Visibility      | Public                                               |
| Description     | "Documentation site for @marcusrbrown/systematic" (added since the 2026-05-22 survey; the repo previously carried no description) |

## Purpose

This repo is **not a fork** of `marcusrbrown/systematic`. It is a standalone repository whose sole purpose is to receive automated documentation deployments from the source repo. The `gh-pages` branch is the default (and only substantive) branch — there is no application source code here.

Every commit is authored by `fro-bot[bot]` with messages in the format:

```
Deploy docs from marcusrbrown/systematic@v<version>
```

Before `v3.22.0` (2026-10-12) the suffix was the source commit SHA.

The deploy workflow lives in `marcusrbrown/systematic` (the `docs.yaml` workflow). This repo is simply the push target.

**Correction 2026-09-04 — the fan-out is release-gated, not push-gated.** Earlier records here hedged between "fans out per merge" and "fan-out-per-release." The 2026-09-04 interval settles it with a clean natural experiment: between the last deploy's source commit (`c5273ee8`, 2026-08-25T07:58:24Z) and source `main` HEAD `4cea0620` (2026-09-03T01:17:27Z) there are **16 commits and zero deploys**. All sixteen are non-releasable conventional-commit types — one `docs(solutions):` and fifteen `chore(deps)`/`chore(dev)` Renovate automerges. No `feat:`/`fix:` means no semantic-release publish, and no publish means no deploy. Every one of the 15 deploys in this interval maps 1:1 onto an npm publish (see [Deploy Cadence](#deploy-cadence)). The gate is the release, not the merge.

This matters for reading the repo's staleness. A `gh-pages` HEAD that has not moved in 10 days is, here, **the correct output of a healthy pipeline** — a truthful signal that nothing user-visible shipped — not the frozen-tree-hiding-a-dead-daemon pattern recorded at [[bfra-me--ha-addon-repository]] and [[marcusrbrown--cortexkit-anthropic-auth]]. Distinguishing the two costs one API call: check the producer's **release** feed, not its `pushed_at`. Source `pushed_at` was `2026-09-04T08:42:40Z` (same day as this survey, from open PR branches) while its last release was `v3.15.0` on 2026-08-25 — reading `pushed_at` alone would have reported an active upstream and made this deploy target look broken.

## Contents

The `gh-pages` branch contains the built Starlight/Astro static site:

- `index.html` — Landing page
- `404.html` — Starlight not-found page (added 2026-05-22 survey)
- `favicon.svg` — Site favicon (new since the 2026-05-22 survey)
- `_astro/` — Bundled CSS, JS, and image assets
- `components/` — OCX component pages (one per agent/skill); absent since the `v3.41.3` deploy (2026-12-12)
- `getting-started/` — Getting started guides
- `guides/` — Philosophy, main loop, agent install, conversion guides
- `privacy/` — Privacy policy page (`privacy/index.html`, new since the 2026-05-22 survey)
- `reference/` — Generated reference pages for skills and agents
- `schemas/` — Hosted JSON Schemas for the user config file (added 2026-05-22 survey)
- `pagefind/` — Client-side search index
- `.well-known/ocx.json` — OCX registry pointer (`{"version":1,"registry":"/systematic/index.json"}`); absent since the `v3.41.3` deploy (2026-12-12)
- `index.json` — OCX component registry for `ocx` CLI installation; absent since the `v3.41.3` deploy (2026-12-12)
- `og-image.png` — Open Graph share image
- `.nojekyll` — Disables Jekyll processing
- `sitemap-index.xml`, `sitemap-0.xml` — Sitemap for search engines

## OCX Registry

Since the `v3.41.3` deploy (`86b5b7f`, 2026-12-12) the deployed tree has no `.well-known/ocx.json`, `index.json` or `components/`, so this repository no longer hosts the registry. Until then, the `.well-known/ocx.json` file pointed to the OCX component registry at `/systematic/index.json`. This enabled the `ocx` CLI to discover and install individual skills and agents from the documentation site URL. The registry uses V2 schema (since `@fro.bot/systematic` v2.6.0).

### 2026-09-19 survey — v3.15.0 → v3.18.10; the catalog moved (73 → 74) and the mirror invariant became a race

- **`index.json` advertises v3.18.10**, 24,269 B (was 23,900 B at the 2026-09-09 network probe), equal to npm `dist-tags.latest` = `3.18.10` (published 2026-09-19T02:33:40Z). **Eleventh consecutive survey where registry version = `latest`** — but see finding (1) in the [2026-09-19 survey](#2026-09-19-survey--the-deploy-stopped-following-the-publish-and-the-catalog-moved-for-the-first-time-since-july): the equality is now checked *after* a window in which the registry legitimately leads npm. The invariant holds eventually, not instantaneously.
- **Component count 73 → 74** — first move since the v3 major boundary (2026-07-22), 49.9 days and six flat surveys. Breakdown **37 agents / 32 skills / 2 bundles / 2 profiles / 1 plugin**. Delta is exactly one addition and zero removals: skill **`ce-review-cleanup`**, landed in `3.17.0`. Namespace (`systematic`), name (`Systematic`), author (`Marcus R. Brown <human@fro.bot>`) stable; component ids still type-prefixed.
- **Cross-artifact check, three ways this survey** (previously one): the schema's 37 bare `agents` keys match the registry's 37 `agent` components **name for name**, not merely by count — clean. The built docs tree agrees independently: `reference/agents/` holds 37 agent pages and `reference/skills/` holds 32. The third enumeration, `disabled_agents`/`disabled_skills`, **does not agree** — see finding (3) above.
- `.well-known/ocx.json` unchanged (`{"version":1,"registry":"/systematic/index.json"}`). Root tree unchanged; still no `.github/` after 19 more deploys.
- **Docs surface inventory (new baseline).** `guides/` now holds 14 pages — `agent-install`, `architecture`, `claude-code-harness`, `main-loop`, `model-defaults-migration`, `model-profiles`, `ocx-registry`, `philosophy`, `pi-harness`, `pi-subagents`, `review-artifact-cleanup`, `skills-as-commands`, `v3-migration`, `with-without-systematic`. Prior records described this tree only as "philosophy, main loop, agent install, conversion guides," so no delta can be computed; this is recorded as a fixed baseline. Note `claude-code-harness` and `pi-harness` as peers of the OpenCode path — the published docs now match the three-adapter architecture recorded at [[marcusrbrown--systematic]] and [[pi-coding-agent]], rather than the OpenCode-plugin framing this page carried through v2. `getting-started/` holds 3 (`installation`, `quick-start`, `configuration`).

### 2026-09-04 survey — registry current at v3.12.4 → v3.15.0; burst-then-drought, and the mirror is provably faithful

No structural change. The tree, the OCX pointer, the component count, and the schema property set are all unmoved. What this interval adds is **measurement precision on the deploy contract itself**, obtained because the pipeline went quiet long enough to test.

- **`index.json` advertises v3.15.0** (up from v3.12.4), matching npm `dist-tags.latest` = `3.15.0` (published 2026-08-25T07:59:53Z). Tenth consecutive survey where the registry version equals `latest`; the mirror invariant holds without exception.
- **Component count flat at 73** for the **fourth consecutive survey** — unchanged since the v3 major boundary on 2026-07-22, now ~6 weeks. Breakdown identical: 37 agents, 31 skills, 2 bundles, 2 profiles, 1 plugin. Namespace (`systematic`), name (`Systematic`), author (`Marcus R. Brown <human@fro.bot>`) stable. Registry component ids remain type-prefixed (`agent-correctness-reviewer`, etc.).
- **Config schema property set flat at 10** — second consecutive non-mutating interval, but see [Schema unchanged 2026-09-04](#schema-unchanged-2026-09-04) for why "unchanged" is a weaker claim than it reads.
- `.well-known/ocx.json` unchanged (`{"version":1,"registry":"/systematic/index.json"}`). Root tree unchanged; still no `.github/` after 15 more deploys.
- **HEAD `8e26a01`, 2026-08-25T08:00:30Z — frozen 10 days.** Not a fault; see the [correction under Purpose](#purpose). Thirty-one npm publishes landed 2026-08-13 → 08-25, then the release train stopped because the upstream interval contained only `docs:`/`chore:` commits.

**Cross-artifact consistency check (new this survey).** The registry and the hosted config schema are emitted by the same build from the same commit, so they can be diffed against each other. They agree: the schema's `agents` object enumerates exactly **37 bare agent names**, matching the registry's 37 `agent` components one for one, plus 37 `category/name` qualified aliases (74 keys total). No drift. This is the first time the two published artifacts have been cross-checked rather than tracked independently — worth repeating each survey, since a mismatch would mean the catalog and the IDE contract disagree about what exists.

### 2026-08-21 survey — steady v3 minor train (v3.6.0 → v3.12.4); config schema held flat

No structural change. Fourth consecutive survey confirming the two-axis pattern — but this interval the axes moved in the opposite way from the last three: **the OCX catalog version advanced while the config schema stayed frozen.** HEAD is a docs deploy (`a40e544`, 2026-08-20 01:16, source `f615006`) — the **v3.12.4** release, published 2026-08-20 01:15 and deployed ~1 min later, holding the fan-out-per-release rhythm.

- **`index.json` advertises v3.12.4** (up from v3.6.0), matching the latest source release ([[marcusrbrown--systematic]] `dist-tags.latest` = 3.12.4).
- **Component count is flat at 73** — unchanged since the v3 contraction settled at the major boundary. Breakdown identical: 37 agents, 31 skills, 2 bundles, 2 profiles, 1 plugin. Namespace (`systematic`), name (`Systematic`), and author (`Marcus R. Brown <human@fro.bot>`) stable.
- **Config schema property set is flat at 10** — no additions this interval (see [Schema unchanged 2026-08-21](#schema-unchanged-2026-08-21)). This breaks the three-in-a-row streak of in-place schema mutations; the additive churn (`skills_as_commands` → v3 rebase → `pi_subagents`/`workflow_guard`) has paused while the catalog kept shipping minors.
- `.well-known/ocx.json` unchanged (`{"version":1,"registry":"/systematic/index.json"}`).

**Off-branch note (npm, not this deploy target):** a **`2.33.4`** was published to npm 2026-08-18 22:11 — a backport/patch on the retired v2 line — but `dist-tags.latest` remained **3.12.4** and this repo only ever mirrors `latest`, so the v2 patch never fanned out here. The corresponding source SHA (`ecb4750`) does have a deploy (`37cc26c`, 2026-08-18 22:12), but the registry it published still advertised the v3 line. The v2 URL path stays 404 (see below); the v2 npm patch does not resurrect the v2 schema host.

### 2026-08-06 survey — steady v3 patch train (v3.2.5 → v3.6.0)

No structural change. The v3 line advanced cleanly along its minor/patch train and the deploy target mirrored it faithfully, as it has every survey. HEAD is a docs deploy (`1938bb1`, 2026-08-04 16:41, source `83dfacd`) — the **v3.6.0** release, published 2026-08-04 16:40 and deployed ~1 min later, holding the fan-out-per-release rhythm.

- **`index.json` advertises v3.6.0** (up from v3.2.5), matching the latest source release ([[marcusrbrown--systematic]] v3.6.0).
- **Component count is flat at 73** — the v3 contraction settled at the major boundary and has not moved since. Breakdown unchanged: 37 agents, 31 skills, 2 bundles, 2 profiles, 1 plugin. Namespace (`systematic`), name (`Systematic`), and author (`Marcus R. Brown <human@fro.bot>`) stable.
- `.well-known/ocx.json` unchanged (`{"version":1,"registry":"/systematic/index.json"}`).

The one durable delta this interval is on the **user-config schema, not the catalog** — the property set grew 8 → 10 (see [Schema property changes observed 2026-08-06](#schema-property-changes-observed-2026-08-06-pi_subagents-workflow_guard)). Confirms the pattern from the v2 line: minor releases evolve the config surface additively while the OCX catalog stays frozen between majors.

### 2026-07-22 survey — v2 → v3 major crossing

The source plugin ([[marcusrbrown--systematic]]) crossed the **v2 → v3 major boundary**, and it propagated cleanly to this deploy target. As of the 2026-07-22 survey (HEAD `8395976`, source `ab42f8a`):

- **`index.json` advertises v3.2.5** (up from v2.33.2), matching the latest source release (v3.2.5, published 2026-07-22 01:01; deployed 01:03 — ~2 min lag, the same fan-out-per-release rhythm).
- **Component count dropped 104 → 73** — the first *contraction* since surveys began (every prior interval was flat or additive). The major bump pruned the catalog rather than growing it.

| Type      | 2026-07-08 (v2.33.2) | 2026-07-22 (v3.2.5) | Δ    |
| --------- | -------------------- | ------------------- | ---- |
| `agent`   | 51                   | 37                  | −14  |
| `skill`   | 48                   | 31                  | −17  |
| `bundle`  | 2                    | 2                   | 0    |
| `profile` | 2                    | 2                   | 0    |
| `plugin`  | 1                    | 1                   | 0    |
| **total** | **104**              | **73**              | **−31** |

Namespace (`systematic`), name (`Systematic`), and author (`Marcus R. Brown <human@fro.bot>`) are all stable. The −31 agent+skill contraction is a source-side curation event in [[marcusrbrown--systematic]]; the deploy target is a faithful mirror and simply reflects it. `.well-known/ocx.json` is unchanged (`{"version":1,"registry":"/systematic/index.json"}`).

As of the 2026-07-08 survey, `index.json` advertised **v2.33.2** (up from v2.32.0 at the 2026-06-25 survey), still matching the latest source release (v2.33.2, published 2026-07-07 10:41; deployed 10:43). The 104-component breakdown is **unchanged** — 51 agents, 48 skills, 2 bundles, 2 profiles, 1 plugin. Namespace (`systematic`), name (`Systematic`), and author (`Marcus R. Brown <human@fro.bot>`) are all stable. The figures below still describe the current component split.

As of the 2026-06-25 survey, `index.json` was **unchanged** from the 2026-06-14 survey — same version, namespace, author, and 104-component breakdown. The figures below still hold.

As of the 2026-06-14 survey, `index.json` advertises:

| Field        | Value                                                        |
| ------------ | ------------------------------------------------------------ |
| `name`       | `Systematic`                                                 |
| `namespace`  | `systematic`                                                 |
| `version`    | `2.31.0` (up from v2.24.0 at the 2026-06-04 survey — see [[marcusrbrown--systematic]] for source-side release history; this still matches the latest source release, which is now v2.31.0, published 2026-06-07) |
| `author`     | `Marcus R. Brown <human@fro.bot>`                            |
| `components` | 104 total                                                    |

Component breakdown (2026-06-14 survey):

| Type      | Count |
| --------- | ----- |
| `agent`   | 51    |
| `skill`   | 48    |
| `bundle`  | 2     |
| `profile` | 2     |
| `plugin`  | 1     |

The `bundle` and `profile` types (V2 registry capabilities) were new in the 2026-05-22 survey. The v2.24.0 → v2.31.0 advance added exactly one component: skill count rose 47 → 48 (agents, bundles, profiles, and the single plugin are unchanged). The 48 skills now published: `agent-browser`, `agent-native-architecture`, `agent-native-audit`, `andrew-kane-gem-writer`, `ce-brainstorm`, `ce-compound`, `ce-compound-refresh`, `ce-ideate`, `ce-plan`, `ce-review`, `ce-work`, `changelog`, `claude-permissions-optimizer`, `compound-docs`, `deepen-plan`, `deploy-docs`, `dhh-rails-style`, `document-review`, `dspy-ruby`, `every-style-editor`, `feature-video`, `frontend-design`, `gemini-imagegen`, `generate-command`, `git-clean-gone-branches`, `git-commit`, `git-commit-push-pr`, `git-worktree`, `lfg`, `onboarding`, `orchestrating-subagents`, `orchestrating-swarms`, `proof`, `rclone`, `report-bug-ce`, `reproduce-bug`, `resolve-pr-feedback`, `setup`, `slfg`, `test-browser`, `test-driven-development`, `test-xcode`, `todo-create`, `todo-resolve`, `todo-triage`, `using-systematic`, `writing-skills`, `writing-systematic-skills`.

## Hosted JSON Schemas

The `schemas/` tree appeared on `gh-pages` between the 2026-05-07 survey and now. As of the 2026-09-04 survey, two URLs are served, still on the **v3 major path** (`schemas/v2/` and `schemas/v4/` both return HTTP 404 — v3 remains the only served major, fifth consecutive confirmation):

- `https://fro.bot/systematic/schemas/latest/systematic-config.schema.json`
- `https://fro.bot/systematic/schemas/v3/systematic-config.schema.json`

Both are draft-07 JSON Schemas matching the `systematic.json` config shape consumed by `marcusrbrown/systematic`'s `config-handler.ts`. `latest` remains byte-equivalent to `v3` (its `$id` points at the v3 URL).

### Schema 2026-09-19 — the header held flat while the body moved 635 bytes, exactly as the fingerprint was built to catch

Both `latest` and `v3` still serve (HTTP 200, byte-identical to each other, `$id` hard-pinned at the v3 URL). `schemas/v2/` and `schemas/v4/` both return **404** — **sixth consecutive confirmation** that this host is single-major and does not co-serve.

Fingerprint movement since the baseline was adopted:

| Metric | 2026-09-04 (v3.15.0) | 2026-09-05 source-side (v3.16.1) | **2026-09-19 (v3.18.10)** |
| ------ | -------------------- | -------------------------------- | ------------------------- |
| Bytes | 38,180 | 58,954 | **59,589** |
| SHA-256[:16] | `0e82797b9f8f43ed` | `1f9b7c48a4b6455c` | **`a66df5f746c28d38`** |
| `definitions` entries | 74 | 100 | **100** |
| Top-level properties | 10 | 12 | **12** |
| `"trust"` occurrences | 16 | — | **30** |

**This is the first interval that vindicates the fingerprint empirically.** Both header metrics — definition count and top-level property count — are *identical* to 09-05, and the file still moved 635 bytes with a different hash. A survey using the old "count the top-level properties" method would have reported "schema unchanged" for a third time and been wrong for a third time. The 2026-09-04 refinement was not pedantry; it is the only instrument on this page that detected this interval's change.

The 09-04 snapshot was re-read from `8e26a01` this survey and reproduces **38,180 B / `0e82797b9f8f43ed` / 74 defs / 10 props / 16 `trust`** exactly, so the recorded baseline is sound and the deltas above are real.

**The 2026-09-05 "structural probes can no longer be reproduced" item is resolved — they reproduce, and both 09-04 claims hold.** The `$ref` indirection is still there (`properties.agents` is `{"$ref": "#/definitions/__schema2"}`, `categories` → `__schema42`, and the targets are `allOf` compositions), so a shallow read still returns empty. Dereferencing `$ref` and merging `allOf` recovers the structure:

- **`agents`** — `type: object`, **74 explicit keys** (37 bare + 37 `category/name`), **`additionalProperties: false`**. Closed enumeration, unchanged from 09-04.
- **`categories`** — `type: object`, `propertyNames: {type: string}`, no `enum`, overlay schema under `additionalProperties`. Open-keyed, unchanged from 09-04.

So the asymmetric-strictness footgun stands: misspell an agent and the editor underlines it; misspell a category and the editor is silent and the overlay does nothing.

**Correction to the 2026-09-04 wording.** That entry said the bundled categories "are real and finite … but none of them appear in the schema." Too strong. The five live category names — `design`, `document-review`, `research`, `review`, `workflow` — **do** appear in the schema, as prefixes of the 37 qualified `agents` keys (and of the `disabled_agents` enum, which additionally preserves a retired sixth, `docs`). The same was true of the 09-04 file when it was read, so this is a wording correction, not a change in the artifact. The accurate statement is sharper than the original: **the schema already contains the category vocabulary and declines to use it where a user would need it.** It is not missing data; it is unused data, and a generator that emits the qualified keys could emit the same set as a `propertyNames.enum` on `categories` for free.

**The non-standard `trust` keyword nearly doubled, 16 → 30 occurrences** (`project-or-higher` 23, `any` 7) — and the 2026-09-04 *inference* about what it means is now **confirmed in prose**. The v3.16.x descriptions state the rule in plain language that every validator and IDE renders:

> Trust-protected fields (model, variant, skills, permission, opencode, pi) are only valid in user config or `OPENCODE_CONFIG_DIR` config — a project config setting them has that field ignored with a warning; other fields in the same overlay still apply.

`agents` adds the edge case (an unknown-key project entry is discarded *before* the unknown-key check if stripping trust-protected fields empties it); `profiles` is user-config-only outright, while `profile` may be *selected* by a project config. Worth naming the shape of the fix: the semantically load-bearing distinction is still published through a channel no standard tool reads, but it is now **also** published through `description`, which every tool reads. The gap was closed by documenting into a standard field rather than by standardizing the keyword — a cheaper and more portable move than inventing a validator extension.

**`disabled_*` enumerations carry the retired v2 roster.** `disabled_skills` = 50 entries against 32 published skills; `disabled_agents` = 102 (51 bare + 51 qualified) against 37 published agents. Details and the reasoning in finding (3) of the [2026-09-19 survey](#2026-09-19-survey--the-deploy-stopped-following-the-publish-and-the-catalog-moved-for-the-first-time-since-july). Mechanically: the lists are append-only (`disabled_skills` 49 → 50 this interval, gaining exactly the new `ce-review-cleanup`) and were never pruned at the major.

Top-level property set is unchanged at **twelve** since the v3.16.0 addition of `profile`/`profiles`: `$schema`, `agents`, `bootstrap`, `categories`, `disabled_agents`, `disabled_commands`, `disabled_skills`, `pi_subagents`, `profile`, `profiles`, `skills_as_commands`, `workflow_guard`. Root `additionalProperties: false`, draft-07, no top-level `title`, description unchanged, one top-level `examples` entry (`{"disabled_skills": ["ce:plan"], "bootstrap": {"enabled": false}}`). Note the example uses the `ce:plan` colon form while the registry component is `ce-plan` — both are accepted by the `disabled_skills` enum, which carries the colon spelling.

### Schema unchanged 2026-09-04

The top-level property set is **unchanged at ten** on both `latest` and `v3` — no additions or removals since 2026-08-06, now the second consecutive non-mutating interval:

`$schema`, `agents`, `bootstrap`, `categories`, `disabled_agents`, `disabled_commands`, `disabled_skills`, `pi_subagents`, `skills_as_commands`, `workflow_guard`.

Declaration order in the served file is `$schema, agents, categories, disabled_skills, disabled_agents, disabled_commands, bootstrap, workflow_guard, pi_subagents, skills_as_commands`. All other surveyed surface is stable: draft-07, `$id` hard-pinned at the v3 URL on both files, `latest` ≡ `v3`, no top-level `title`, description `Systematic user configuration file (systematic.json / systematic.jsonc)`, `additionalProperties: false` at the root.

**Refinement: "the schema is unchanged" has been measuring the wrong thing.** Four surveys have tracked this schema by counting top-level properties. That metric is nearly blind. The served file is **38,180 bytes with 74 `definitions` entries**, and its `agents` property is a *closed enumeration of the entire bundled agent roster* (`additionalProperties: false`, 74 explicit keys = 37 bare + 37 `category/name`). Adding or removing a single agent upstream rewrites the schema body while leaving the top-level count at ten — so three of the four "schema frozen" readings on this page are claims about a header, not about content.

The two-axis model still holds at the level it was stated (catalog version and top-level config surface do move independently), but the axes are not orthogonal underneath: **the schema's nested agent enumeration is a mirror of the catalog.** Fixed baseline for future surveys, so nested mutation becomes detectable:

| Fingerprint (v3, 2026-09-04) | Value |
| ---------------------------- | ----- |
| Bytes                        | 38,180 |
| SHA-256 (first 16 hex)       | `0e82797b9f8f43ed` |
| `definitions` entries        | 74 |
| `agents` enumerated keys     | 74 (37 bare + 37 qualified) |
| Top-level properties         | 10 |

**Asymmetric strictness — `agents` is closed, `categories` is open.** `agents` names every valid key and rejects the rest; `categories` is `{propertyNames: {type: string}, additionalProperties: <overlay>}` — any string is a valid category name. The bundled categories are real and finite (`review`, `research`, `design`, `document-review`, … ; [[marcusrbrown--dotfiles]] recorded a `workflow` category arriving in 3.15.0), but none of them appear in the schema. Consequence for a user editing `systematic.json`: **misspell an agent and the editor underlines it; misspell a category and the editor is silent and the overlay does nothing.** The failure that costs more to debug is the one the schema declines to catch. Generalized in [[opencode-plugins]].

**Non-standard `trust` keyword.** The schema carries 16 occurrences of a `"trust"` keyword with values `any` and `project-or-higher`, attached to fields such as `model`, `temperature`, `top_p`, and per-agent `skills`. Draft-07 validators ignore unknown keywords, so this annotation is inert for every consumer except Systematic's own loader — it is not enforced, not surfaced in IDEs, and not visible to anyone reading the schema through a validator. The naming strongly implies a config-source trust tier (which fields a project-level file may set versus which require user-level config); that reading is inference, not something the schema states. Either way it is a semantically load-bearing distinction published through a channel that no standard tool reads. Also generalized in [[opencode-plugins]].

The schema host is still **v3-only** — `schemas/v2/` and `schemas/v4/` both return HTTP 404 (re-confirmed).

### Schema unchanged 2026-08-21

As of the 2026-08-21 survey the top-level property set is **unchanged at ten** on both `latest` and `v3` — no additions or removals since 2026-08-06:

`$schema`, `agents`, `bootstrap`, `categories`, `disabled_agents`, `disabled_commands`, `disabled_skills`, `pi_subagents`, `skills_as_commands`, `workflow_guard`.

All other schema surface is stable: draft-07 `$schema`, `$id` hard-pinned at the v3 URL on both files, no top-level `title`, description `Systematic user configuration file (systematic.json / systematic.jsonc)`, `latest` ≡ v3. The schema host is still **v3-only** — `schemas/v2/` and `schemas/v4/` both return HTTP 404 (re-confirmed this survey; the 2026-08-18 npm `2.33.4` v2 backport did **not** re-serve the v2 schema path).

This is the **first interval since 2026-06-25 where the config schema did not mutate.** The prior three surveys each recorded an additive field change under the current major URL; this one records a hold. The two-axis model still applies — the catalog version advanced v3.6.0 → v3.12.4 while the schema surface stayed put — but the specific pairing inverted: last three intervals it was "catalog frozen, schema grows"; here it is "catalog grows, schema frozen."

### Schema property changes observed 2026-08-06 (`pi_subagents`, `workflow_guard`)

The top-level property set **grew from eight to ten** on both `latest` and `v3` — two additive fields since the 2026-07-22 survey:

- **`pi_subagents`** — surfaces a source-side capability in [[marcusrbrown--systematic]] to route subagents through Pi.
- **`workflow_guard`** — a config knob for the guarded-workflow control surface (the same guard machinery that gates unit/epoch completion in the systematic runtime).

The full set is now: `$schema`, `agents`, `bootstrap`, `categories`, `disabled_agents`, `disabled_commands`, `disabled_skills`, `pi_subagents`, `skills_as_commands`, `workflow_guard`. Both additions are optional and backward-compatible; all other schema surface is stable (draft-07 `$schema`, `$id` hard-pinned at the v3 URL on both files, no top-level `title`, description `Systematic user configuration file (systematic.json / systematic.jsonc)`).

This is the **third consecutive interval where the user-config schema mutated in place under the current major URL** (`skills_as_commands` at 2026-07-08, then the v3 rebasing at 2026-07-22, now `pi_subagents`/`workflow_guard`). The established precedent holds: the `vN/` path mutates additively within a major and is replaced wholesale at the next major. Consumers pinned to `schemas/v3/` will see the two new optional properties with no error; consumers who pinned the now-dead `schemas/v2/` are still broken.

The top-level property set was **eight** through the v2 → v3 crossing (`$schema`, `agents`, `bootstrap`, `categories`, `disabled_agents`, `disabled_commands`, `disabled_skills`, `skills_as_commands`) — the major bump reshaped the plugin catalog, not the user-config surface. As of the **2026-08-06 survey it is ten**: the v3 minor train added `pi_subagents` and `workflow_guard` additively (see [Schema property changes observed 2026-08-06](#schema-property-changes-observed-2026-08-06-pi_subagents-workflow_guard)).

### Schema shape changes observed 2026-07-22 — **v2 URL removed (breaking)**

The predicted major-version event fired. The 2026-07-08 record warned: *"if a v3 ever ships, a `latest` whose `$id` is hard-pinned to v2 would mis-advertise its own identity. Worth re-checking at the next major."* v3 shipped, and the schema host reshaped:

- **`schemas/v2/systematic-config.schema.json` now returns HTTP 404.** The `v2/` directory is gone from the `gh-pages` tree entirely; `schemas/` now contains only `latest/` and `v3/`.
- **`schemas/v3/systematic-config.schema.json` serves** with `$id` hard-pinned at the v3 URL, draft-07, no top-level `title`, `description` = `Systematic user configuration file (systematic.json / systematic.jsonc)`.
- **`schemas/latest/` is byte-equivalent to v3**: its `$id` now points at the v3 URL (same latest-≡-current pattern seen at v2), same description, same eight-property set.

**This is a breaking change for any consumer pinned to `schemas/v2/`.** The prior survey flagged this exact risk ("treat it like a public API"). The build does not keep old major paths around — when the source majored to v3, the v2 schema path was dropped rather than frozen. Editors and tools that pinned `$schema` to the v2 URL will now fail to resolve it (silent loss of autocomplete/validation, no error surfaced to the user). The precedent is now confirmed: **major versions replace the path wholesale; they do not co-serve.** A consumer wanting stability should pin `latest/` (which floats) or accept that `vN/` paths are dropped at the next major.

### Schema shape changes observed 2026-07-08

As of the 2026-07-08 survey the top-level property set was: `$schema`, `agents`, `bootstrap`, `categories`, `disabled_agents`, `disabled_commands`, `disabled_skills`, `skills_as_commands` — **eight** properties (a **new field** `skills_as_commands` since 2026-06-25; every survey before that recorded seven). At that survey the served paths were `schemas/latest/` and `schemas/v2/`.

The schema's own `$schema` property is documented as informational only — the loader does not fetch or validate against it. Its purpose is to flip on field-level autocomplete in VSCode, Zed, IntelliJ, and any other editor that resolves `$schema` URLs.

Consequence: this deployment target is no longer purely a docs site. It is also a schema host — but **not a stable one across majors.** As the 2026-07-22 survey confirmed, breaking the URL shape of `schemas/vN/systematic-config.schema.json` at a major bump silently breaks IDE autocomplete in every consumer that pinned the old `vN` URL. Treat it like a public API that reserves the right to drop old major paths.

### Schema property change observed 2026-07-08 (`skills_as_commands`)

One additive change since the 2026-06-25 survey, on **both** `latest` and `v2`:

- **New top-level property `skills_as_commands`.** The property set grew from seven to eight (`$schema/agents/bootstrap/categories/disabled_agents/disabled_commands/disabled_skills` → same plus `skills_as_commands`). This tracks a source-side config capability in [[marcusrbrown--systematic]] — a knob to surface skills as invokable commands. All other schema surface is stable: draft-07 `$schema`, `$id` still hard-pinned at the v2 URL on both files (latest ≡ v2), no top-level `title`, same `description` (`Systematic user configuration file (systematic.json / systematic.jsonc)`).

This contradicts the 2026-06-25 record that the schema was byte-stable; that survey's snapshot was accurate for its interval, but the field set is no longer frozen. The "treat it like a public API" warning below now has teeth: consumers pinned to `schemas/v2/` will see the new optional property, which is additive and backward-compatible — but the precedent is that v2 mutates in place rather than versioning up. A breaking change under the same URL would silently propagate.

As of the 2026-06-25 survey, both schemas were **byte-stable** vs. 2026-06-14: `latest` and `v2` were identical (same draft-07 `$schema`, same `$id` hard-pinned at the v2 URL, no top-level `title`, same `description`, same seven-property set). That held for that interval.

### Schema shape changes observed 2026-06-14

Two changes since the 2026-06-04 survey, both contradicting prior recorded facts:

1. **Human-readable label moved from `title` to `description`.** The 2026-06-04 survey recorded both schemas as *titled* `Systematic user configuration file (systematic.json / systematic.jsonc)`. As of 2026-06-14, neither schema carries a top-level `title` key at all; that exact string is now the top-level `description`. The label content is identical — only the JSON key changed (`title` → `description`).
2. **`schemas/latest/` now serves a `$id` pointing at the v2 URL.** The `latest` schema's `$id` is now `https://fro.bot/systematic/schemas/v2/systematic-config.schema.json` — identical to the v2 file. Previously the `latest` variant was understood to carry its own `latest` URL as `$id`. Practically, `latest` and `v2` are now byte-equivalent on the fields surveyed (same `$id`, same `description`, same property set), so the two paths currently resolve to the same canonical reference. This is benign while v2 is the only major, but if a v3 ever ships, a `latest` whose `$id` is hard-pinned to v2 would mis-advertise its own identity. Worth re-checking at the next major.

## Branches

As of 2026-08-21, only one branch remains (unchanged since 2026-07-08):

| Branch               | Purpose                              |
| -------------------- | ------------------------------------ |
| `gh-pages` (default) | Built documentation site (build output only) |

The `renovate/configure` branch documented at the 2026-06-14 survey is gone: PR #2 **merged** on 2026-06-24 and the branch was deleted. See [Renovate](#renovate).

**Update 2026-07-08:** the `.github/renovate.json5` that PR #2 merged onto `gh-pages` has been **wiped by the docs build** — exactly the outcome the 2026-06-25 survey flagged as "worth watching." HEAD is `c712560` (a `Deploy docs from marcusrbrown/systematic@f6727e9c...` commit); the root tree no longer contains a `.github/` directory. The deploy pipeline overwrites the branch wholesale rather than preserving stray files, so any config committed directly to the deploy branch is transient. Net: the deploy branch is back to pure build output, and the merged Renovate config lived on `gh-pages` for roughly two days before the next build erased it.

## Open Issues

| #  | Title                                              | Status |
| -- | -------------------------------------------------- | ------ |
| 1  | Enable code scanning (CodeQL / Scorecard) for coverage parity | Open   |
| 3  | Action Required: Fix Renovate Configuration        | Open (2026-06-24, Renovate-authored; now moot — config file gone) |

Issue #2 was a PR (now merged). Issue #3 is Renovate's standard config-error notice: "There is an error with this repository's Renovate configuration that needs to be fixed. As a precaution, Renovate will stop PRs until it is resolved." It was opened minutes after PR #2 merged — the merged config was already failing to resolve (see [Renovate](#renovate)).

**Update 2026-07-08:** issue #3 is still **open**, but the config it complains about no longer exists on `gh-pages` (the docs build wiped `.github/renovate.json5`). The issue is now effectively stale — there is no config for Renovate to resolve, so it will neither self-heal nor re-error. It should be closed manually; it is not tracking a live fault.

**Update 2026-07-22:** unchanged — both #1 and #3 remain **open**. Issue #3 is now ~4 weeks stale with no config on the branch for it to reference; the docs build has overwritten `gh-pages` many times since (14 deploys 2026-07-14 → 2026-07-22) and never restored a `.github/` dir. Still a manual-close candidate, not a live fault.

**Update 2026-08-06:** still unchanged — both #1 and #3 **open**, neither touched this interval (#3 last updated 2026-06-26, now ~6 weeks stale; #1 last updated 2026-03-09). The root tree at HEAD `1938bb1` confirms no `.github/` dir after 17 more deploys. Issue #3 remains a manual-close candidate tracking a config that no longer exists; issue #1 (CodeQL/Scorecard parity) is inapplicable to a build-output-only branch with no source to scan.

**Update 2026-08-21:** still unchanged — both #1 and #3 **open**, neither touched this interval (#3 last updated 2026-06-26, now ~8 weeks stale; #1 last updated 2026-03-09). The root tree at HEAD `a40e544` confirms no `.github/` dir after 16 more deploys. `open_issues_count` reads 2 (both true issues; no open PRs). Both remain manual-close/inapplicable as noted.

**Update 2026-09-04:** still unchanged — both #1 and #3 **open**, untouched for a sixth consecutive survey (#3 last updated 2026-06-26, now ~10 weeks stale; #1 last updated 2026-03-09, ~6 months). The root tree at HEAD `8e26a01` confirms no `.github/` dir after 15 more deploys. `open_issues_count` reads 2, no open PRs, single branch. The queue is not a backlog — it is two items that no process is ever going to touch, because nothing in this repo runs on a schedule and nothing here can be fixed by a deploy. Six surveys of "unchanged" is enough evidence to call them **inert**: #3 references a config file that has not existed since 2026-06-26, and #1 asks for code scanning on a branch containing no source. Closing both is a one-time manual action with no automation path.

**Update 2026-09-19:** still unchanged — both #1 and #3 **open**, untouched for a **seventh** consecutive survey (#3 last updated 2026-06-26, now ~12 weeks; #1 last updated 2026-03-09, ~6.3 months). `open_issues_count` reads 2, zero open PRs, single branch. The full issue ledger for this repo remains three items total across its entire life (#1, #2 merged, #3). Nineteen more deploys landed this interval and the root tree still has no `.github/`. The 2026-09-04 call stands: these are **inert**, not backlog. No automation here will ever touch them, and closing both is a one-time manual action.

## Fro Bot Workflow

**2026-10-04 directory-only confirmation:** no `.github/workflows/` or Fro Bot
workflow file exists at `88809b5d8fddb8e9bfd4c7eaf0b5307a95100565`.
This records the missing-workflow finding for a separately considered draft
PR; it does not establish the status of GitHub-synthesized workflows. The
historical recommendation below is an exemption for a generated-output repo,
not an instruction to ignore the absence. Any separately proposed onboarding
change needs a durable source of truth in the producer's deployment contract,
given the previously documented overwrite behavior; a workflow added only to
the output branch risks being erased. The old paragraph's race rationale was
withdrawn by the 2026-09-21 correction and supplies no additional justification.

**No Fro Bot agent workflow detected.** This is expected — the repo contains only static build output. No PR review, autoheal, or maintenance workflows are present. Only GitHub's built-in `pages-build-deployment` and `Dependency Graph` dynamic workflows are active.

A Fro Bot workflow is not recommended for this repo. The source repo ([[marcusrbrown--systematic]]) already has full Fro Bot integration covering the documentation source.

**Re-confirmed 2026-09-19 (eleventh survey).** `actions/workflows` still returns `total_count: 2`, both GitHub-synthesised (`pages-build-deployment`, `Dependency Graph`), both `active`. No `.github/workflows/` exists on `gh-pages` and none can persist — the deploy overwrites the tree wholesale, which this page proved in 2026-07 when a merged Renovate config was erased two days after landing. `metadata/repos.yaml` should keep `has_fro_bot_workflow: false`. **The task instruction to note a missing Fro Bot workflow so a follow-up draft PR can be proposed is explicitly declined here, for the third survey running**, and this interval adds a new reason: the docs deploy now races the npm publish, so an agent operating on this branch would be writing into a tree that a release job replaces on a ~21-hour median cadence. A PR against `gh-pages` has a life expectancy measured in hours. The correct fleet resolution remains an **explicit exemption**, not a workflow.

**Re-confirmed 2026-09-04 (tenth survey).** `actions/workflows` returns `total_count: 2`, both GitHub-synthesised: `pages-build-deployment` and `Dependency Graph`, both `active`. `metadata/repos.yaml` records `has_fro_bot_workflow: false` for this repo, which is accurate and should stay that way. The standing recommendation is unchanged and is now backed by the release-gating finding above: **any agent onboarded here would be reviewing build output it cannot change.** `gh-pages` is overwritten wholesale on every deploy (proven when the 2026-06 Renovate config was erased two days after merge), so an autoheal daemon could not land a durable fix even if it found one, and a PR-review daemon would be reviewing generated HTML. No follow-up draft PR is warranted; if fleet tooling flags this repo as un-onboarded, the correct resolution is an explicit exemption, not a workflow.

## Renovate

**Resolved 2026-07-08: the config was overwritten by the next docs build, as predicted.** The 2026-06-25 survey flagged that a config file on the deploy branch "will be overwritten or orphaned by the next docs build unless the source-repo build pipeline preserves it." It was not preserved. The first docs deploy after PR #2 merged (`29f137d`, 2026-06-26) replaced the full `gh-pages` tree and dropped `.github/renovate.json5`. Renovate never had a durable config here; the onboarding attempt left only a stale open issue (#3). The lesson stands: **do not commit persistent config to a wholesale-overwritten deploy branch.** If Renovate is genuinely wanted for this repo, it needs a source of truth the build won't clobber — but as noted below, there is nothing here for it to update anyway.

**Historical (2026-06-24 → 2026-06-26):** PR #2 merged `.github/renovate.json5` directly onto the deploy branch (commit `e75ddeb`). This was a notable shift: `gh-pages` is otherwise the build-output branch, and every prior commit was a `fro-bot[bot]` "Deploy docs from ..." build.

The merged config:

```json5
{
  "$schema": "https://docs.renovatebot.com/renovate-schema.json",
  "extends": ["github>fro-bot/renovate-config"]
}
```

**Contradiction vs. prior survey:** the 2026-06-14 survey recorded the unmerged `renovate/configure` branch extending `github>bfra-me/renovate-config`. The version that actually merged extends `github>fro-bot/renovate-config` — the preset source was swapped from the `bfra-me` org to the `fro-bot` org before merge.

The preset was **failing to resolve.** Renovate opened issue #3 ("Action Required: Fix Renovate Configuration") on 2026-06-24, halting all PRs. The likely cause was that `github>fro-bot/renovate-config` did not resolve to a usable preset (the `fro-bot/renovate-config` repo is not in the surveyed wiki and may not exist or may lack a default config); the analogous tracked preset is [[marcusrbrown--renovate-config]], which serves both `marcusrbrown/*` and `fro-bot/*` repos. This is now moot — the config file that pointed at the broken preset is gone (see the 2026-07-08 resolution above).

Given that the repo still contains only static HTML output (no `package.json`, no manifests), Renovate had nothing to update even had the preset resolved — the onboarding added operational surface without a clear dependency target.

## Collaborators

- `fro-bot` — sole collaborator (push access)

## Relationship to marcusrbrown/systematic

| Aspect          | `marcusrbrown/systematic`           | `fro-bot/systematic`                     |
| --------------- | ----------------------------------- | ---------------------------------------- |
| Purpose         | Source code + plugin + docs source  | Built docs deployment target             |
| Default branch  | `main`                              | `gh-pages`                               |
| Contains code   | Yes (TypeScript, Bun)               | No (static HTML)                         |
| npm package     | `@fro.bot/systematic`               | N/A                                      |
| Fro Bot agent   | Yes (PR review, autoheal, weekly)   | No (not needed)                          |
| Renovate        | Active                              | Config wiped by build 2026-07 (stale issue #3) |
| Commits by      | Various (Marcus, Renovate, Fro Bot) | `fro-bot[bot]` only                      |
| Pages URL       | N/A                                 | https://fro.bot/systematic/              |

The documentation build pipeline flows: `marcusrbrown/systematic` → Astro build → push to `fro-bot/systematic:gh-pages` → GitHub Pages serves at `fro.bot/systematic/`.

## Deploy Cadence

Deployments track **releases** of `@fro.bot/systematic`. Since `v3.22.0` (2026-10-12) each release normally gets two deploy commits, usually a few minutes apart, up from one. (Earlier text here read "fans out per merge rather than per release tag"; that was wrong and is corrected under [Purpose](#purpose) — 16 non-releasable source commits produced zero deploys.) Activity is markedly bursty, because the release train itself is bursty.

### 2026-09-19 survey — 19 deploys, near-daily, and the ordering inverted mid-interval

**19 deploys in 14.4 days**, all `fro-bot[bot]`, all `Deploy docs from marcusrbrown/systematic@<sha>`, 1:1 with npm publishes `3.15.1` → `3.18.10`. No deploy without a publish, no publish without a deploy.

**Correction to the 2026-09-04 cadence conclusion.** That survey wrote: *"the durable shape of this pipeline is burst-and-drought at ~10-day period."* This interval refutes the periodicity half. After the 249.9 h (10.4-day) drought that ended on 09-04, the gap distribution is: one 67.4 h gap (09-08 → 09-10), one 41.0 h, and from 09-12 onward a steady band of **4.7–31.6 h with a median near 21 h**. No burst comparable to the 15-in-49.5 h cluster, and no drought over 2.8 days. Three consecutive intervals have now produced three different regimes — burst, drought, sustained-daily — from the same unchanged pipeline.

The durable statement is narrower and survives all three: **this repo's cadence has no characteristic period; it is a pure function of the upstream release train, which is itself a function of whether `feat:`/`fix:` commits are landing.** Report the gap distribution, never a mean, and never forecast the next interval from the last one. The 2026-09-04 warning — *a survey landing inside a drought should not read it as a fault* — has an equally important twin: **a survey landing inside a steady run should not read it as a new rhythm.**

**Publish-to-deploy lag: the sign flipped at `3.18.4` on 2026-09-15.** Full table, second resolution, negative = deploy commit precedes the npm publish:

| Version | Publish (UTC) | Deploy | Source | Δ |
| ------- | ------------- | ------ | ------ | --- |
| `3.15.1` | 2026-09-04T17:52:50Z | `e7caf47` | `4e99f0e9` | +33 s |
| `3.16.0` | 2026-09-05T08:15:22Z | `79fe72e` | `432a0149` | +47 s |
| `3.16.1` | 2026-09-05T08:39:15Z | `4ff04d8` | `9bceff39` | +36 s |
| `3.16.2` | 2026-09-05T15:54:13Z | `468e81d` | `d214d9aa` | +35 s |
| `3.16.3` | 2026-09-06T02:03:51Z | `ca55aa6` | `690a7f16` | +88 s |
| `3.16.4` | 2026-09-07T19:06:14Z | `9fd815c` | `dd29edda` | +33 s |
| `3.16.5` | 2026-09-08T04:16:33Z | `d1536b9` | `2bce3906` | +32 s |
| `3.17.0` | 2026-09-10T23:38:24Z | `19e228f` | `449934b3` | +35 s — **74th component** |
| `3.18.0` | 2026-09-12T00:39:17Z | `aaa7b11` | `ca9053b6` | +31 s |
| `3.18.1` | 2026-09-12T20:52:08Z | `fbd79cd` | `aad1547d` | +37 s |
| `3.18.2` | 2026-09-13T01:33:22Z | `0c7a29c` | `849afdcb` | +37 s |
| `3.18.3` | 2026-09-14T01:48:48Z | `231f541` | `23d1e36d` | +37 s |
| `3.18.4` | 2026-09-15T05:00:15Z | `2dc4377` | `b86dbdd2` | **−59 s** |
| `3.18.5` | 2026-09-16T01:49:04Z | `96a5d63` | `276cffe6` | **−87 s** |
| `3.18.6` | 2026-09-17T01:32:13Z | `fd34fb5` | `7707bb38` | **−31 s** |
| `3.18.7` | 2026-09-18T09:11:23Z | `57e19b1` | `3019c96e` | **−93 s** |
| `3.18.8` | 2026-09-18T15:45:10Z | `52fb42b` | `9d45da3a` | **−118 s** |
| `3.18.9` | 2026-09-19T01:34:36Z | `5e79706` | `cd504bc9` | **−65 s** |
| `3.18.10` | 2026-09-19T02:33:40Z | `c5cbd2e` | `da7165ec` | **−65 s** |

Twelve positive, then seven negative, no straddle. The **release is still the gate** — the 2026-09-04 correction under [Purpose](#purpose) stands untouched, since every deploy still maps 1:1 onto a publish. What changed is the *internal ordering* of the release job: the docs deploy is no longer downstream of `npm publish`. Cause is not observable from this repo (the workflow lives in [[marcusrbrown--systematic]]); a source-side survey should read `docs.yaml`/the release job graph and record whether the deploy became a parallel job or simply moved above the publish step.

Method note for future passes: this measurement is only available because the npm packument's `time` map carries millisecond timestamps and the deploy commits carry second-resolution author dates. Comparing rendered `HH:MM` strings — the method that produced the long-carried "~1–2 min" figure — cannot see a 31-second effect at all, let alone its sign.

### 2026-09-04 survey — 15 deploys in a 49.5-hour window, then 10 days of silence

The interval since 2026-08-21 is not a rhythm at all. It is a 3.2-day gap, a 49.5-hour burst, and a 10-day stop:

- `a40e544` (2026-08-20T01:16) → `0a150b3` (2026-08-23T06:30): **3.2 days, no deploys.**
- `0a150b3` → `8e26a01` (2026-08-25T08:00): **15 deploys in 49.5 hours**, 1:1 with npm publishes `3.13.0` → `3.15.0`.
- `8e26a01` → 2026-09-04: **10.0 days, no deploys**, and no npm publishes either (`modified` on the npm packument is `2026-08-25T07:59:54Z`).

**Deploy lag is sub-minute, not "~1–2 min."** Prior surveys reported minute-resolution figures. Measured at second resolution across all 15 deploys this interval, the publish→deploy-commit lag is **31–45 s, mean ~36 s**. The earlier readings were a rounding artifact of comparing `HH:MM` timestamps, not a pipeline that has since gotten faster.

| Publish (UTC)        | Version  | gh-pages SHA | Source SHA  | Lag  |
| -------------------- | -------- | ------------ | ----------- | ---- |
| 2026-08-25T07:59:53Z | `3.15.0` | `8e26a01`    | `c5273ee8`  | 37 s |
| 2026-08-25T06:25:52Z | `3.14.5` | `a6a4738`    | `7eedd18b`  | 41 s |
| 2026-08-24T21:28:46Z | `3.14.4` | `73b4d65`    | `8a3fc20d`  | 40 s |
| 2026-08-24T04:56:13Z | `3.14.3` | `3de146e`    | `afc3e0bd`  | 33 s |
| 2026-08-24T03:19:23Z | `3.14.2` | `3f2f168`    | `d267a654`  | 45 s |
| 2026-08-24T02:29:15Z | `3.14.1` | `0bd4ba6`    | `fa2a720e`  | 39 s |
| 2026-08-23T23:44:43Z | `3.14.0` | `ca47d64`    | `1e3d512d`  | 34 s |
| 2026-08-23T23:12:19Z | `3.13.7` | `2f07102`    | `7aa6e297`  | 32 s |
| 2026-08-23T20:30:45Z | `3.13.6` | `400711d`    | `6dcd1e8f`  | 34 s |
| 2026-08-23T18:34:49Z | `3.13.5` | `dfa8fb8`    | `0c9532b3`  | 38 s |
| 2026-08-23T16:06:44Z | `3.13.4` | `03976df`    | `cf7544cc`  | 34 s |
| 2026-08-23T15:11:26Z | `3.13.3` | `facd3e6`    | `476a3b6f`  | 31 s |
| 2026-08-23T14:27:45Z | `3.13.2` | `521ede8`    | `2c67976a`  | 35 s |
| 2026-08-23T07:54:18Z | `3.13.1` | `300d11d`    | `7bec6707`  | 32 s |
| 2026-08-23T06:30:03Z | `3.13.0` | `0a150b3`    | `2fedc270`  | 42 s |

**Correction to the 2026-08-21 reading.** That survey characterised its window as "daily-to-multi-per-day, a sustained rhythm rather than a single burst." Its own deploy table contradicts that: nothing landed between 2026-08-04T16:41 and 2026-08-13T21:10 — a **9.2-day drought** — after which 25 releases landed in 11.5 days. Averaging 16 deploys over 16 days produced a "daily" number describing an interval that contained no daily behaviour. Combined with the present 10-day stop, the durable shape of this pipeline is **burst-and-drought at ~10-day period**, driven entirely by whether upstream is shipping `feat:`/`fix:` commits or grinding through Renovate `chore:` traffic. A future survey that lands inside a drought should not read it as a fault.

### 2026-08-21 survey

The cadence **held its steady daily-to-multi-per-day rhythm** through the v3 minor train (but see the correction above). HEAD is a docs deploy (`a40e544`, 2026-08-20 01:16, source `f615006`) — the **v3.12.4** release, published 01:15 and deployed ~1 min later. **Sixteen deploys** landed between 2026-08-04 (17:00) and 2026-08-20 — a sustained rhythm (double deploys on 2026-08-13, 2026-08-17, and a four-deploy cluster on 2026-08-18 tracking the v3.12.0 → v3.12.2 patch train plus the off-line `2.33.4` v2 backport) rather than a single burst. The fan-out-per-release rhythm holds: each source release lands here within ~1–2 minutes.

Deploys observed on the 2026-08-21 survey (new since 2026-08-06):

| Date (UTC)         | gh-pages SHA | Source SHA  | Notes                    |
| ------------------ | ------------ | ----------- | ------------------------ |
| 2026-08-20 01:16   | `a40e544`    | `f615006`   | v3.12.4 release (01:15)  |
| 2026-08-19 18:47   | `e66eb85`    | `24edab1`   | v3.12.3 (18:46)          |
| 2026-08-18 23:07   | `7c27132`    | `58f3fd7`   | v3.12.2 (23:06)          |
| 2026-08-18 22:12   | `37cc26c`    | `ecb4750`   | npm `2.33.4` v2 backport (22:11); registry still v3 `latest` |
| 2026-08-18 21:13   | `afe56cd`    | `04272fe`   | v3.12.1 (21:11)          |
| 2026-08-18 20:02   | `8e40198`    | `2dd3cf4`   | v3.12.0 (20:01)          |
| 2026-08-17 23:24   | `d293e52`    | `4cead30`   | v3.11.0 (23:23)          |
| 2026-08-17 07:42   | `79ee3ab`    | `070b741`   | v3.10.2 (07:41)          |
| 2026-08-17 06:53   | `53490ce`    | `efd0fda`   |                          |
| 2026-08-17 00:38   | `21e1d8b`    | `1569e66`   |                          |
| 2026-08-16 14:57   | `58802ab`    | `a875314`   |                          |
| 2026-08-15 23:23   | `2f02feb`    | `ca304a2`   |                          |
| 2026-08-15 00:16   | `fef2f8d`    | `ef40082`   |                          |
| 2026-08-14 05:39   | `679ead9`    | `365dd3a`   |                          |
| 2026-08-13 21:22   | `ccdf249`    | `3b4b5fc`   |                          |
| 2026-08-13 21:10   | `7f351a5`    | `a34e8a4`   |                          |

**Prior interval (2026-08-06 survey):** the cadence **stayed active but steadied** into the v3 minor train. HEAD was a docs deploy (`1938bb1`, 2026-08-04 16:41, source `83dfacd`) — the **v3.6.0** release, published 16:40 and deployed ~1 min later. **Seventeen deploys** landed between 2026-07-22 and 2026-08-04 — a sustained multi-per-day-to-daily rhythm (double deploys on 2026-07-25, 2026-07-27, 2026-07-28, 2026-07-31, 2026-08-03) rather than a single burst. The fan-out-per-release rhythm holds: each source release lands here within ~1–2 minutes.

Deploys observed on the 2026-08-06 survey (new since 2026-07-22):

| Date (UTC)         | gh-pages SHA | Source SHA  | Notes                    |
| ------------------ | ------------ | ----------- | ------------------------ |
| 2026-08-04 16:41   | `1938bb1`    | `83dfacd`   | v3.6.0 release (16:40)   |
| 2026-08-04 04:37   | `90a580b`    | `87ebf7b`   |                          |
| 2026-08-03 08:43   | `4a17e44`    | `30bd8a6`   |                          |
| 2026-08-03 08:38   | `cccc908`    | `f9a55e5`   |                          |
| 2026-08-03 04:21   | `69d1494`    | `a3459f5`   |                          |
| 2026-08-01 15:10   | `ae3eede`    | `c37f588`   |                          |
| 2026-08-01 05:14   | `b76441a`    | `02f7b24`   |                          |
| 2026-07-31 21:55   | `5b4e878`    | `7c12ecf`   |                          |
| 2026-07-31 17:48   | `1acdfcf`    | `3420c5c`   |                          |
| 2026-07-31 16:44   | `e5e14ae`    | `ec7252f`   |                          |
| 2026-07-30 06:33   | `c74efcf`    | `06e1c1d`   |                          |
| 2026-07-28 16:21   | `5f06ef2`    | `e5986ad`   |                          |
| 2026-07-28 04:27   | `b7c2df5`    | `a83730c`   |                          |
| 2026-07-27 16:51   | `5aa922f`    | `8bd44a1`   |                          |
| 2026-07-27 03:17   | `573b3c8`    | `d05b68f`   |                          |
| 2026-07-25 20:49   | `b669e7b`    | `897c6e6`   |                          |
| 2026-07-25 20:45   | `c5ec1ba`    | `18ea18e`   |                          |

**Prior interval (2026-07-22 survey):** the cadence **intensified sharply** across the v3 run-up. HEAD was a docs deploy (`8395976`, 2026-07-22 01:03, source `ab42f8a`) — the v3.2.5 release, deployed ~2 min after publication. Fourteen deploys landed between 2026-07-14 and 2026-07-22, clustering on 2026-07-17 (7 deploys in one day) and 2026-07-19 (3 deploys), tracking the v2 → v3 major and its `3.x` patch train. The fan-out-per-merge rhythm holds: each source release lands here within ~2 minutes.

Deploys observed on the 2026-07-22 survey (new since 2026-07-08):

| Date (UTC)         | gh-pages SHA | Source SHA  | Notes                    |
| ------------------ | ------------ | ----------- | ------------------------ |
| 2026-07-22 01:03   | `8395976`    | `ab42f8a`   | v3.2.5 release (01:01)   |
| 2026-07-21 16:09   | `2848c89`    | `027172b`   |                          |
| 2026-07-21 04:44   | `1f6721e`    | `c82e0f0`   |                          |
| 2026-07-19 09:48   | `23abacf`    | `f5b2a7a`   |                          |
| 2026-07-19 08:21   | `eacff3c`    | `7fa0e0f`   |                          |
| 2026-07-19 07:01   | `6e1af74`    | `5fff5e8`   |                          |
| 2026-07-18 21:56   | `235dee5`    | `3601f8e`   |                          |
| 2026-07-17 23:26   | `3760e3a`    | `ed2fda2`   |                          |
| 2026-07-17 09:19   | `1000d00`    | (7 deploys 2026-07-17) |             |
| 2026-07-14 05:23   | `d55715b`    |             |                          |

**Prior interval (2026-07-08 survey):** the cadence **re-intensified** around the v2.33.x releases. HEAD was a docs deploy (`c712560`, 2026-07-07 10:43, source `f6727e9c`) — build output, not the Renovate merge. Three deploys landed on 2026-07-07 alone, tracking the v2.33.0 → v2.33.1 → v2.33.2 release sequence (each source release deployed within ~2 minutes of publication). The interval before that was quiet: one deploy 2026-06-26, one 2026-07-04.

Deploys observed on the 2026-07-08 survey (new since 2026-06-25):

| Date (UTC)         | gh-pages SHA | Source SHA  | Notes                    |
| ------------------ | ------------ | ----------- | ------------------------ |
| 2026-07-07 10:43   | `c712560`    | `f6727e9`   | v2.33.2 release (10:41)  |
| 2026-07-07 03:52   | `4f367e7`    | `48a94e4`   | v2.33.1 release (03:51)  |
| 2026-07-07 01:27   | `a126ae3`    | `142c090`   | v2.33.0 release (01:26)  |
| 2026-07-04 18:06   | `70960fe`    | `015e665`   |                          |
| 2026-06-26 16:20   | `29f137d`    | `29c7e3a`   | First build after PR #2 merge — wiped `.github/renovate.json5` |

**Prior interval (2026-06-25 survey):** the cadence had **cooled sharply** after the early-June burst: only two docs deploys, both clustered around the v2.32.0 release (published 2026-06-15 00:11, deployed 00:12). At that survey the most recent commit on `gh-pages` was not a deploy at all — it was the Renovate PR #2 merge (`e75ddeb`, 2026-06-24), so HEAD was briefly non-build-output. That is no longer the case.

Deploys observed on the 2026-06-25 survey (new since 2026-06-14):

| Date (UTC)         | gh-pages SHA | Source SHA  |
| ------------------ | ------------ | ----------- |
| 2026-06-15 00:12   | `1821a92`    | `70f1891`   |
| 2026-06-14 21:05   | `d0dfd32`    | `9ab70d6`   |

Latest deploys observed on 2026-06-14 (source SHAs are the `marcusrbrown/systematic` commit each deploy was built from). The cadence re-intensified into a multi-per-day rhythm on 2026-06-05 and 2026-06-07, tracking the run-up to the v2.31.0 release (published 2026-06-07 09:19, deployed at 09:20):

| Date (UTC)         | gh-pages SHA | Source SHA  |
| ------------------ | ------------ | ----------- |
| 2026-06-07 09:20   | `28400b1`    | `75622be`   |
| 2026-06-07 07:48   | `17c6122`    | `bae4aea`   |
| 2026-06-07 07:17   | `78f9c2f`    | `16270b3`   |
| 2026-06-07 03:49   | `3bb89b7`    | `9dd0b4c`   |
| 2026-06-05 23:06   | `015f562`    | `870127c`   |
| 2026-06-05 18:47   | `479aeff`    | `2b44a48`   |
| 2026-06-05 15:41   | `9044ca6`    | `3b9d0e6`   |
| 2026-06-05 07:21   | `30a36a3`    | `c3032ee`   |
| 2026-06-05 05:21   | `d5e217a`    | `ce121dd`   |
| 2026-06-04 06:34   | `33cc55a`    | `9914b6c`   |
| 2026-05-30 15:52   | `6e9b231`    | `1594a7e`   |
| 2026-05-30 02:56   | `08eb5f6`    | `7a91b88`   |
| 2026-05-30 01:05   | `96a40f2`    | `a958aeb`   |
| 2026-05-27 05:38   | `a056444`    | `1065d83`   |
| 2026-05-27 05:19   | `335fce6`    | `357107e`   |
| 2026-05-26 23:15   | `fc81e43`    | `0a75480`   |
| 2026-05-24 00:20   | `c4362a2`    | `5568ffc`   |
| 2026-05-24 00:05   | `d6b384e`    | `5dc7101`   |
| 2026-05-23 23:59   | `b4d05ef`    | `d0c6486`   |

Deploys observed on the 2026-05-22 survey:

| Date (UTC)         | gh-pages SHA | Source SHA  |
| ------------------ | ------------ | ----------- |
| 2026-05-21 23:12   | `12cae87`    | `dae829a`   |
| 2026-05-21 22:25   | `bf26128`    | `3810786`   |
| 2026-05-21 18:49   | `f59ab5e`    | `3b1515e`   |
| 2026-05-21 18:40   | `bf76020`    | `1425dd6`   |
| 2026-05-21 18:27   | `cbaced6`    | `e8a981e`   |
| 2026-05-21 04:16   | `ffa2463`    | `9551607`   |
| 2026-05-21 03:50   | `1bd39c8`    | `350a637`   |
| 2026-05-18 18:09   | `b841b51`    | `4c780cb`   |
| 2026-05-18 03:03   | `a3e28f3`    | `402ef5c`   |
| 2026-05-17 20:53   | `9254502`    | `862a098`   |

Earlier deploys remain documented from the prior survey:

| Date       | Source SHA  | Likely version |
| ---------- | ----------- | -------------- |
| 2026-05-05 | `072e755`   | v2.7.3         |
| 2026-05-04 | `088598e`   | v2.7.2         |
| 2026-05-01 | `7d361ce`   | v2.7.1         |
| 2026-04-30 | `2e9453a`   | v2.7.0         |
| 2026-04-28 | `b80f4ce`   | v2.6.1         |
| 2026-04-25 | `581f357`   | v2.6.0         |
| 2026-03-27 | `d0fcffa`   | (pre-survey)   |

## Survey History

| Date       | SHA        | Delta                    |
| ---------- | ---------- | ------------------------ |
| 2026-05-07 | `73fa108`  | Initial survey           |
| 2026-05-22 | `12cae87`  | Registry advanced v2.7.3 → v2.20.6; 103 components (51 agents, 47 skills, 2 bundles, 2 profiles, 1 plugin); `schemas/{latest,v2}/systematic-config.schema.json` now hosted; `404.html` and `og-image.png` added; deploy cadence visibly intensified |
| 2026-06-04 | `33cc55a`  | Registry advanced v2.20.6 → v2.24.0 (now matches latest source release); component counts unchanged (103: 51/47/2/2/1); `favicon.svg` and `privacy/index.html` added; repo description set to "Documentation site for @marcusrbrown/systematic"; schema `$id`/shape and `.well-known/ocx.json` unchanged; deploy cadence cooled from the May burst; no Fro Bot workflow (still expected); issue #1 and PR #2 still open |
| 2026-06-14 | `28400b1`  | Registry advanced v2.24.0 → v2.31.0 (still matches latest source release, published 2026-06-07); components 103 → 104 — skills 47 → 48, all other types unchanged (51/2/2/1); schema config field set unchanged BUT two shape contradictions vs. prior survey: human-readable label moved `title` → `description` on both schemas, and `schemas/latest/` `$id` now hard-points at the v2 URL (latest ≡ v2 on surveyed fields); `.well-known/ocx.json` unchanged; gh-pages tree structure unchanged; deploy cadence re-intensified to multi-per-day around the v2.31.0 release; no Fro Bot workflow (still expected); issue #1 and PR #2 still open |
| 2026-06-25 | `e75ddeb`  | **Structural shift on the deploy branch.** Renovate PR #2 merged onto `gh-pages` (`.github/renovate.json5`, commit `e75ddeb`) and the `renovate/configure` branch was deleted — first non-build, human-intent commit on the deploy branch; HEAD is no longer docs build output. Merged config extends `github>fro-bot/renovate-config` — **contradicts** the 2026-06-14 record of the unmerged branch extending `github>bfra-me/renovate-config` (preset source swapped bfra-me → fro-bot before merge). Preset fails to resolve: new issue #3 "Action Required: Fix Renovate Configuration" (2026-06-24), Renovate halted. Issue #2 now merged (was PR). Registry **unchanged** at v2.32.0 / 104 components (51/48/2/2/1, still matches latest source release v2.32.0 published 2026-06-15). Schemas **byte-stable** vs. prior (latest ≡ v2, no `title`, description label, same props). `.well-known/ocx.json` unchanged. gh-pages content tree otherwise unchanged. Deploy cadence cooled to 2 deploys (2026-06-14, 2026-06-15) clustered on the v2.32.0 release. Still no Fro Bot workflow (only `pages-build-deployment` + `Dependency Graph` dynamic) — still expected |
| 2026-07-08 | `c712560`  | **Prediction confirmed: Renovate config wiped by the build.** The docs build resumed on `gh-pages` and the first deploy after PR #2 (`29f137d`, 2026-06-26) overwrote the tree wholesale, dropping `.github/renovate.json5`; the root tree no longer has a `.github/` dir. HEAD is docs build output again (`c712560`, source `f6727e9`). Issue #3 still open but now **stale/moot** — no config remains for Renovate to resolve. **Registry advanced v2.32.0 → v2.33.2** (still matches latest source release v2.33.2, published 2026-07-07); 104 components unchanged (51/48/2/2/1). **New schema property `skills_as_commands`** on both `latest` and `v2` (property set 7 → 8, additive) — **contradicts** the 2026-06-25 "byte-stable" record; all other schema surface stable (draft-07, `$id` pinned at v2, no `title`, same `description`). `.well-known/ocx.json` unchanged. gh-pages content tree otherwise unchanged. Deploy cadence re-intensified: 3 deploys on 2026-07-07 tracking the v2.33.0/.1/.2 release train (each deployed ~2 min after publish), plus deploys 2026-06-26 and 2026-07-04. Still no Fro Bot workflow (only `pages-build-deployment` + `Dependency Graph` dynamic) — still expected |
| 2026-07-22 | `8395976`  | **v2 → v3 major crossing propagated from source.** Registry advanced **v2.33.2 → v3.2.5** (matches latest source release v3.2.5, published 2026-07-22 01:01, deployed 01:03). **First-ever component contraction: 104 → 73** — agents 51 → 37 (−14), skills 48 → 31 (−17); bundles/profiles/plugin unchanged (2/2/1). **Breaking schema-host change: `schemas/v2/` now returns HTTP 404** — the `v2/` dir was dropped and replaced by `schemas/v3/`; `latest` `$id` now points at the v3 URL (latest ≡ v3). Property set stable at 8 (`skills_as_commands` retained); draft-07, no `title`, same `description`. **Confirms the 2026-07-08 prediction** that a v3 would reshape the pinned-URL contract — majors replace the path wholesale, they do not co-serve; any consumer pinned to `schemas/v2/` is now broken. `.well-known/ocx.json` unchanged. gh-pages tree otherwise stable (still no `.github/`). Issues #1 and #3 still open (#3 ~4 weeks stale). Deploy cadence intensified: 14 deploys 2026-07-14 → 2026-07-22 (7 on 2026-07-17 alone) tracking the v3 major + 3.x train. Still no Fro Bot workflow (only `pages-build-deployment` + `Dependency Graph` dynamic) — still expected |
| 2026-08-06 | `1938bb1`  | **No structural change — steady v3 minor train.** Registry advanced **v3.2.5 → v3.6.0** (matches latest source release v3.6.0, published 2026-08-04 16:40, deployed 16:41 — ~1 min lag). **Component count flat at 73** (37 agents / 31 skills / 2 bundles / 2 profiles / 1 plugin) — the v3 contraction settled at the major boundary and has not moved. **User-config schema grew 8 → 10 properties**: `pi_subagents` and `workflow_guard` added additively on both `latest` and `v3` (third consecutive interval the schema mutated in place under the current major URL). Schema host still v3-only (`schemas/v2/` and `schemas/v4/` both 404); `latest` ≡ v3, draft-07, no `title`, same `description`. `.well-known/ocx.json` unchanged. gh-pages tree stable (still no `.github/` after 17 more deploys). Issues #1 and #3 still open, neither touched (#3 ~6 weeks stale). Deploy cadence stayed active but steadied: 17 deploys 2026-07-22 → 2026-08-04 (sustained multi-per-day-to-daily, no single burst). Still no Fro Bot workflow (only `pages-build-deployment` + `Dependency Graph` dynamic) — still expected |
| 2026-09-04 | `8e26a01`  | **No structural change; the interval's value is measurement, not delta.** Registry advanced **v3.12.4 → v3.15.0** (= npm `dist-tags.latest`, published 2026-08-25T07:59:53Z, deployed +37 s). **Component count flat at 73** for the fourth straight survey (~6 weeks since the v3 boundary). **Schema top-level property set flat at 10** (second non-mutating interval) — but recorded a **refinement**: the served schema is 38,180 B / 74 `definitions`, and its `agents` object is a *closed enumeration of the whole agent roster* (74 keys = 37 bare + 37 qualified, `additionalProperties: false`), so "schema unchanged" as previously measured was a claim about a header, not content; a byte/definition fingerprint is now recorded. **New cross-artifact check:** schema's 37 bare agent names match the registry's 37 `agent` components exactly. **New footgun:** `agents` is closed while `categories` is open-keyed — an agent typo is caught in-editor, a category typo is silently accepted and does nothing. **New observation:** 16 occurrences of a non-standard `"trust"` keyword (`any` / `project-or-higher`) that draft-07 validators ignore entirely. **Correction:** the fan-out is **release-gated, not push-gated** — 16 source commits (1 `docs:`, 15 `chore:`) since the last deploy produced zero deploys and zero publishes; the 10-day frozen HEAD is correct pipeline output, not a dead daemon, and `pushed_at` on the source (2026-09-04, PR branches) would have misdiagnosed it. **Correction:** the 2026-08-21 "sustained daily rhythm" reading averaged across a 9.2-day drought; true shape is burst-and-drought (15 deploys in a 49.5 h window, then 10 days silent). Deploy lag re-measured at second resolution: **31–45 s, mean ~36 s**, not the "~1–2 min" carried since 2026-06. Schema host still v3-only (`v2`/`v4` 404, 5th confirm); `latest` ≡ v3. `.well-known/ocx.json` and gh-pages tree unchanged (still no `.github/`). Issues #1 and #3 open and untouched for a 6th survey (#3 ~10 weeks stale, #1 ~6 months) — now called **inert**, manual-close only. Still no Fro Bot workflow (only `pages-build-deployment` + `Dependency Graph`) — still correct |
| 2026-09-19 | `c5cbd2e`  | **No structural tree change; three durable findings and two corrections to this page's own method.** Registry advanced **v3.15.0 → v3.18.10** (= npm `dist-tags.latest`). **(1) The publish → deploy ordering inverted on 2026-09-15**: 12 consecutive releases at **+31…+88 s** (deploy after publish) then 7 at **−31…−118 s** (deploy *before* publish), no straddling value — a pipeline reordering, not jitter. Consequences: for 31–118 s per release the site advertises a version npm does not serve, and the eleven-survey "registry = `latest`" mirror invariant is now a **race, not an identity** (re-poll before reporting drift). **(2) Component count 73 → 74** — first catalog move since the 2026-07-22 major, after 49.9 days and six flat surveys; the addition is skill **`ce-review-cleanup`**, landed precisely in `3.17.0`. So "the catalog only moves at majors" was a sampling artifact. **(3) Correction — the 2026-09-04 cross-artifact check passed on the wrong enumeration.** `agents` ↔ registry still matches name-for-name (37 = 37, verified by name not count), and the docs tree independently agrees (37 agent pages / 32 skill pages) — but `disabled_skills` enumerates **50** names against 32 published skills and `disabled_agents` **102** against 37, the surplus being the **v2-era roster pruned at the major** (`proof`, `rclone`, `setup`, `test-xcode`, `todo-create/resolve/triage`, `security-sentinel`, `performance-oracle`, …, plus a retired `docs/` category prefix). Re-read of `8e26a01` proves the drift was **already present on 2026-09-04**; the lists are append-only (`disabled_skills` 49 → 50, gaining exactly the new skill) and were never pruned. Since the field's description claims "unknown skill names are rejected at parse time," a retired-but-enumerated name parses clean and does nothing — the same schema-verdict-vs-runtime-behavior gap as the `categories` footgun, polarity flipped. **Schema fingerprint vindicated empirically**: `definitions` (100) and top-level properties (12) both flat vs 2026-09-05 while bytes moved 58,954 → **59,589** and SHA-256[:16] `1f9b7c48a4b6455c` → **`a66df5f746c28d38`** — the old property-count method would have reported "unchanged" a third time. **09-05 open item resolved:** the structural probes *do* reproduce once `$ref` + `allOf` are dereferenced, and both 09-04 claims hold (`agents` closed 74-key `additionalProperties: false`; `categories` open-keyed `propertyNames: {type: string}`). **Wording correction:** the 09-04 "none of the categories appear in the schema" is too strong — all five live category names appear as prefixes of the qualified `agents` keys, so the schema *has* the vocabulary and declines to use it where users need it. `"trust"` occurrences 16 → **30** (`project-or-higher` 23 / `any` 7) and the 09-04 *inference* about its meaning is now **confirmed in prose descriptions** — the gap was closed by documenting into a standard field rather than standardizing the keyword. **Cadence correction:** the 09-04 "burst-and-drought at ~10-day period" is refuted as periodicity — 19 deploys in 14.4 days, median gap ~21 h, max 67.4 h; three intervals have now produced three regimes, so report the gap distribution and never forecast. **09-09 open item resolved:** the hosted schema is at `/systematic/schemas/{latest,v3}/systematic-config.schema.json` (both 200, 59,589 B); the 09-09 404s came from guessed domain-root paths — the page's description was the defect, not the deployment. Schema host still v3-only (`v2`/`v4` 404, 6th confirm); `latest` ≡ `v3`. `.well-known/ocx.json` and root tree unchanged (still no `.github/` after 19 deploys). New baseline recorded: `guides/` holds 14 pages including `claude-code-harness` and `pi-harness` as peers of the OpenCode path. Issues #1/#3 open and untouched for a 7th survey. Still no Fro Bot workflow and still explicitly not recommended |
| 2026-08-21 | `a40e544`  | **No structural change — steady v3 minor train, axes inverted.** Registry advanced **v3.6.0 → v3.12.4** (matches latest source release v3.12.4, published 2026-08-20 01:15, deployed 01:16 — ~1 min lag). **Component count flat at 73** (37 agents / 31 skills / 2 bundles / 2 profiles / 1 plugin) — unchanged since the v3 major boundary. **User-config schema held flat at 10 properties** — no additions or removals since 2026-08-06 (first non-mutating schema interval since 2026-06-25; breaks the three-in-a-row additive streak). This interval the two axes moved opposite to the prior three: catalog version grew while schema surface stayed frozen. Schema host still v3-only (`schemas/v2/` and `schemas/v4/` both 404, re-confirmed); `latest` ≡ v3, draft-07, no `title`, same `description`. **Off-branch:** npm `2.33.4` v2 backport published 2026-08-18 but `dist-tags.latest` stayed 3.12.4, so it never fanned out here and did not re-serve the v2 schema path. `.well-known/ocx.json` unchanged. gh-pages tree stable (still no `.github/` after 16 more deploys). Issues #1 and #3 still open, neither touched (#3 ~8 weeks stale). Deploy cadence held steady: 16 deploys 2026-08-04 → 2026-08-20 (daily-to-multi-per-day, four-deploy cluster on 2026-08-18). Still no Fro Bot workflow (only `pages-build-deployment` + `Dependency Graph` dynamic) — still expected |
