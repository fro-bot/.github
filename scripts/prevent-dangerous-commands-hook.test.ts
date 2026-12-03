import {spawnSync} from 'node:child_process'
import {chmodSync, mkdtempSync, rmSync, writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import process from 'node:process'
import {afterEach, describe, expect, it} from 'vitest'

const hookPath = new URL('../.github/hooks/prevent-dangerous-commands.sh', import.meta.url).pathname
const hasJq = spawnSync('jq', ['--version'], {stdio: 'ignore'}).status === 0

let directory = ''

afterEach(() => {
  if (directory !== '') rmSync(directory, {recursive: true, force: true})
  directory = ''
})

/** Runs the hook with the tool call a Copilot agent would send on stdin. `path` replaces `PATH` when given. */
function runHook(command: string, path?: string): {status: number; stdout: string} {
  const run = spawnSync('bash', [hookPath], {
    input: JSON.stringify({toolName: 'bash', toolArgs: {command}}),
    env: {PATH: path ?? process.env.PATH ?? ''},
    encoding: 'utf8',
    maxBuffer: 16 * 1024 * 1024,
  })
  if (run.error !== undefined) throw run.error
  return {status: run.status ?? 1, stdout: run.stdout}
}

function expectDeny(stdout: string): void {
  expect(JSON.parse(stdout)).toMatchObject({permissionDecision: 'deny'})
}

describe.skipIf(!hasJq)('prevent-dangerous-commands.sh', () => {
  it('denies a dangerous command at the start of more than 1 MiB of input', () => {
    // The match sits at the front of the input, so a matcher that stops at the first hit would
    // close the pipe while the writer still has bytes to send.
    const run = runHook(`rm -rf /x ${'a'.repeat(1024 * 1024 + 4096)}`)

    expect(run.status).toBe(0)
    expectDeny(run.stdout)
  })

  it('allows a clean command with no output', () => {
    const run = runHook('ls -la')

    expect(run).toEqual({status: 0, stdout: ''})
  })

  it('denies when the scan itself fails, instead of reading the failure as no match', () => {
    directory = mkdtempSync(join(tmpdir(), 'hook-grep-'))
    writeFileSync(join(directory, 'grep'), '#!/bin/sh\nexit 2\n')
    chmodSync(join(directory, 'grep'), 0o755)

    // The shimmed `grep` comes first; `jq` and `bash` still resolve from the real PATH.
    const run = runHook('ls -la', `${directory}:${process.env.PATH ?? ''}`)

    expect(run.status).toBe(0)
    expectDeny(run.stdout)
  })
})
