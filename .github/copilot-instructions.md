# Copilot Instructions for Fro Bot .github Repository

The guidance for this repository is [`AGENTS.md`](../AGENTS.md) at the repository root. When your tools can read repository files, read it, and read the `AGENTS.md` nearest each file you change: [`.github/workflows/AGENTS.md`](workflows/AGENTS.md), [`packages/AGENTS.md`](../packages/AGENTS.md) or [`packages/wiki-write-core/AGENTS.md`](../packages/wiki-write-core/AGENTS.md).

This file is a short summary for tools that read only this file. Update it in the same change as any rule it repeats.

## Rules that stand on their own

- Use **Bun**: `bun run <script>`, `bunx --no-install <bin>`. Never yarn or pnpm. Never run bare `bun test` or `bun build`: those are Bun built-ins, not the package scripts.
- Run the verification commands in the repository root before you finalize a change that touches files: `bun run bootstrap`, `bun run check-types`, `bun run lint`, `bun run test`. Validate YAML shape and action references in any workflow you touch.
- Tests are Vitest, colocated as `scripts/*.test.ts` and `packages/*/src/*.test.ts`. CI runs `bun run test:fast` as two shards (required checks `Test (1/2)` and `Test (2/2)`) and `bun run test:scaling` as `Test Regex Scaling`; `bun run test` runs everything. A new timing guard keeps the `scaling.test.ts` or `redos-regressions.test.ts` naming.
- Do not run `bun run check:mutation-guards` locally; it takes about 30 minutes. The required `Check Mutation Guards` check runs on every pull request to `main` and runs Stryker only when the PR matches its trigger set.
- Never open a PR or push a commit that touches `knowledge/wiki/**`, `knowledge/index.md`, `knowledge/log.md`, `knowledge/corrections.yaml` or `metadata/*.yaml`: `Check Wiki Authority` fails it unless every commit is by `fro-bot` or `fro-bot[bot]`.
- Never add or expose credentials or secrets. Do not weaken branch protections, required checks or security workflow coverage.
- Keep diffs small and scoped to the request. No `any`, `@ts-ignore` or silent type suppression.

## Platform-Specific Notes

### GitHub Copilot coding agent

- Setup-steps workflow job name must be `copilot-setup-steps`.
- Keep setup-steps deterministic and focused on environment preparation.
- Copilot hooks are configured via `.github/hooks/*.json`.
- MCP and firewall are configured in GitHub repository settings, not via committed repo files.
