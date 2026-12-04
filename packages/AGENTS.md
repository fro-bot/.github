# Package and Script Rules

Rules for `packages/` and for the entrypoints in `scripts/`. The root [`AGENTS.md`](../AGENTS.md) applies as well. [`@fro.bot/wiki-write-core`](wiki-write-core/AGENTS.md) is the only published package and has its own rules.

Each package's `README.md` is the source for its modules, CLIs, callers and the rules that bind its callers. Read it before you add or change a module; this file does not repeat it.

## Layout

- Every `@fro-bot/*` package is private (`"private": true`), exports `.ts` source through subpath `exports` (each target an existing `./src/` file, no build step), declares its internal dependencies as `workspace:*`, and has a `README.md` with a Mermaid `C4Component` diagram. `scripts/package-layout.test.ts` enforces this, the real dependency graph (an import must be a declared dependency, no cycles, the root's range for external packages) and the lock entry of each package.
- `@fro-bot/test-kit` is a `devDependency` of the packages whose tests use it. No non-test module imports it.
- The published package is a `workspace:*` production dependency of `knowledge`, `privacy`, `reports`, `status-truth` and `wiki-ops`; a private package never reaches it by a range. `status-truth` depends on `dispatch`, and `dispatch` never imports `status-truth`.
- A new package, module or cross-package edge updates, in the same change: the package `README.md` (module table and diagram), the root `README.md` (the package `flowchart` and the `C4Container` view; maintained by hand, documentation and not a gate) and the Stryker classification below.

## CLIs and entrypoints

- One entrypoint per CLI. `scripts/<name>.ts` is a few lines: it calls `main` from the package's `*-cli` module under an entry guard. Logic goes in the package, not in `scripts/`.
- Only `*-cli.ts` modules (and tests) import `@fro-bot/core/cli`, the goke runner. A library module never does. `wiki-context-expand` and `correction-lifecycle` keep hand-written parsers instead.
- A gate entrypoint uses `import.meta.main`, not the `file://${process.argv[1]}` comparison: a checkout path the URL form escapes (a space, `#`, `%`) would make that guard false, and the script would exit 0 without running. `scripts/check-mutation-guards.ts` and `scripts/wiki-lockfile-gates.ts` do.
- `scripts/` keeps entrypoints, `wiki-lockfile-gates.ts` (a shim; the root `AGENTS.md` says why its logic is not a package), the build and release scripts, the four `@fro.bot/wiki-write-core` wrappers and `scripts/wiki-handoff-sequence.test.ts`. `scripts/knowledge-mcp.ts` is a shim with no static import: it removes `OPENCODE_PASSWORD` and `OPENCODE_CONFIG_CONTENT` from the environment before it imports the server.

## Tests and mutation

- A test that must kill mutants imports the mutated module by relative path. The Stryker sandbox links `node_modules` to the real tree, so a package-name import runs against the un-mutated file and every mutant survives. `packages/ci-checks/src/mutation-guards-config.test.ts` rejects a `mutate` entry whose tests reach it only through an `@fro-bot/` name.
- Keep regexes and other constants whose mutants matter inside functions. A mutant in a module-level constant is covered by no test and survives.
- Shared fakes and helpers (`git-data-fake`, `workflow-step`, `workflow-expression`, `repo-page-move-fixtures`, `spawn-entrypoint`) live in `@fro-bot/test-kit`; tests import them by package name. `@fro-bot/test-kit/spawn-entrypoint` runs an entrypoint in a child process for CLI parity tests.
- Every module of `packages/*/src` and every `scripts/` entrypoint is classified in `stryker.config.json` (`mutate`) or `mutation-guards.json` (`not-mutated`, with a reason); `mutation-guards-config.test.ts` fails on one nobody classified.
- The PR mutation gate runs as three Stryker shards. `mutation-guards.json` holds the shard lists under `shards`: three ordered lists that are an exact partition of `mutate`, and a new `mutate` entry joins exactly one of them. Rebalance from a `mutation-report` as [`packages/ci-checks/README.md`](ci-checks/README.md#sharded-pr-gate) describes. The shard and merge CLIs, their shims and `.github/actions/mutation-shard` are fixed trigger files of the gate (`FIXED_TRIGGER_FILES` in `check-mutation-guards.ts`).
