# `@fro.bot/wiki-write-core` Rules

The only published package in this repository. Rules for `packages/wiki-write-core/`. The root [`AGENTS.md`](../../AGENTS.md) and [`packages/AGENTS.md`](../AGENTS.md) apply as well, except that the private-package layout rules do not.

## Release type

- A merge to `main` that changes this directory publishes the package to npm through `release-wiki-write-core.yaml` and semantic-release. The squash-merge title is the PR title, and its type sets the release.
- A PR here that should not ship (tests, docs other than the README, other files) takes a non-releasing title: `docs:`, `test:`, `chore:`, `refactor:` or `build(dev):`. A `feat:`, `fix:` or `build:` title releases.
- Releases, recovery and the type table are in [`README.md`](README.md#releasing).

## Package check

- `exports` map every subpath to `./src/<name>.ts`, so the package resolves to source in the repository. The release build compiles `dist/`; nothing under `dist/` is committed except `gate-contract.json`, which fro-bot/dashboard fetches from `main`.
- After a change to `src/`, `tsconfig.build.json` or the manifest, run `bun run check:wiki-write-core-package`. When it reports a stale `dist/gate-contract.json`, run `bun run build` and commit that file. The required `Check Wiki Write Core Dist` check fails on a stale one.

## Release tooling

- The release tools install into a scratch prefix, never into `package.json` or the lockfile. Their transitives are deliberately unlocked (`release-wiki-write-core.yaml` says why).
- The publish job runs no repository script. It publishes only the staged artifact whose digest it recomputed and checked; see [Publishing](README.md#publishing) before you touch that path.
