---
title: A shell guard must not read a failed scan as no match
date: 2026-12-07
category: best-practices
module: .github/hooks/prevent-dangerous-commands.sh
problem_type: best_practice
component: tooling
severity: high
applies_when:
  - a shell script allows or denies an action based on whether `grep` matches
  - a `grep -q` sits at the end of a pipeline under `set -o pipefail`
  - a rewrite replaces a pipeline with a here-string or other redirection
  - a script acts on the output of a command that can print and still exit nonzero
tags:
  - shell
  - pipefail
  - grep
  - fail-closed
  - shellcheck
  - safety-hook
---

# A shell guard must not read a failed scan as no match

## Context

PR #4470 removed `grep -q` pipe races under `pipefail` (the PR names ShellCheck SC2337) from
several workflows and from the pre-tool hook `.github/hooks/prevent-dangerous-commands.sh`. `grep -q`
exits at the first match, so the writer can get SIGPIPE and `pipefail` fails the pipeline.

The first rewrite fed the hook's scan from a here-string. Review blocked it: "Bash can back a
here-string with a temporary file. If that redirection fails, `grep` never runs", and the hook took
the same path as a clean command: exit 0, no denial. A safety hook built that way fails open.

## Guidance

- Give "no match" and "could not scan" different outcomes. In an allow/deny guard, a scan failure
  (grep exit status above 1, a failed producer, a missing count) denies.
- Use a matcher that reads all of its input, such as `grep -c`, so the producer is never cut off.
- Do not trust ShellCheck to check the decision. It flags the pipeline pattern; it cannot tell that
  a failure path ends in "allow". Review asked for tests for an early match in long input, a clean
  command, and a forced scan failure.
- The same rule applies to any command whose output decides an action: act on the output only when
  the command succeeded.

## Why This Matters

A guard that treats every nonzero `grep` status as "no match" lets the command through exactly when
it could not look.

## When to Apply

When writing or rewriting any shell gate that allows, denies or mutates based on a match, and on any
SC2337-style cleanup of such a gate.

## Examples

The hook on main (`78e16f28`) counts matches and denies on a scan failure:

```bash
scan_failed=0
match_count="$(
    printf '%s' "$command" | grep -Eic "$dangerous_pattern"
    [[ "${PIPESTATUS[0]}" -eq 0 && "${PIPESTATUS[1]}" -le 1 ]]
)" || scan_failed=1

if [[ "$scan_failed" -eq 1 || ! "$match_count" =~ ^[0-9]+$ || "$match_count" -gt 0 ]]; then
    jq -n '{permissionDecision: "deny", permissionDecisionReason: "Blocked potentially destructive shell command"}'
fi
```

`scripts/prevent-dangerous-commands-hook.test.ts` covers a match at the start of more than 1 MiB of
input, a clean command, and a `grep` shim that exits 2. That shim prints nothing, so the test is
also satisfied by the non-numeric-count check; review asked for a shim that prints `0` and exits 2
to isolate the exit-status branch, and that was not done.

`scripts/cross-repo-dispatch-workflow.test.ts` pins the output rule for label cleanup: "does not
remove the label when `gh issue view` prints it but fails". The workflow acts only inside
`if labels="$(gh issue view …)" && …`. It still matches with `grep -qxF … <<<"$labels"`, a
here-string that review flagged as non-blocking; this doc does not claim it was removed.

## Related

- Source PR #4470: merge `eebb11b2eb3c19edf191dd84ca6ceeecec98b235`.
- [Check subprocess success before asserting absence](check-subprocess-success-before-absence-2026-11-09.md) — `docs/solutions/best-practices/check-subprocess-success-before-absence-2026-11-09.md`.
- [Make failure boundaries and predicates explicit](make-failure-boundaries-and-predicates-explicit-2026-08-25.md) — `docs/solutions/best-practices/make-failure-boundaries-and-predicates-explicit-2026-08-25.md`.
