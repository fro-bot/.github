/**
 * The `scripts/trace-audit-handoff.ts` entrypoint on the goke runner. One read-only root command with no argv checks
 * the file the trace-audit agent wrote, and it runs twice in `fro-bot.yaml`: in the audit job after the agent, before
 * the upload, and in the publish job before the token is minted. Both runs are the same plain `run:` step with env
 * inputs only.
 *
 * Inputs, all from the environment: `TRACE_AUDIT_HANDOFF_FILE`, `TRACE_AUDIT_RUN_URL` and `TRACE_AUDIT_ATTEMPT` are
 * required; `TRACE_AUDIT_CLASSES_FILE` defaults to `trace-classes.json` in the working directory; `GITHUB_TOKEN` is
 * read only when the file names a repository, to confirm that each one is public.
 *
 * It prints `trace-audit-handoff: ok` and exits 0, or prints one `::error::trace-audit-handoff: <code>` line, with
 * ` line <n>` when one line is at fault, and exits 1. Nothing of the file, the token or a repository name reaches
 * either stream.
 */

import {readFileSync, statSync} from 'node:fs'
import {defineCommand, runCliMain, type CliConfig} from '@fro-bot/core/cli'
import {createOctokit, noopLog} from '@fro-bot/core/github'
import {
  MAX_HANDOFF_BYTES,
  parseTraceClasses,
  validateHandoff,
  type HandoffResult,
  type Rejection,
} from './trace-audit-handoff.ts'

export type InputCode = 'missing-input' | 'file-missing'

/** Whether `repository` (`owner/name`) is public, as `token` sees it. A throw or a false both reject the file. */
export type IsPublic = (token: string | undefined, repository: string) => Promise<boolean>

export interface TraceAuditHandoffDeps {
  readonly isPublic?: IsPublic
}

/** Public means the API says so on both fields and answers for the repository that was asked about, not a rename. */
export const isPublicOnGithub: IsPublic = async (token, repository) => {
  const [owner = '', repo = ''] = repository.split('/')
  const client = await createOctokit(token, {
    missingToken: () => new Error('GITHUB_TOKEN is not set'),
    timeoutMs: 15_000,
    // Octokit's default logger prints each failed request with its URL, which would put a repository name in the log.
    log: noopLog(),
  })
  const {data} = await client.rest.repos.get({owner, repo})
  return (
    data.private === false && data.visibility === 'public' && data.full_name.toLowerCase() === repository.toLowerCase()
  )
}

function formatRejection(rejection: Rejection | InputCode): string {
  if (typeof rejection === 'string') return `::error::trace-audit-handoff: ${rejection}\n`
  const where = rejection.line === undefined ? '' : ` line ${rejection.line}`
  return `::error::trace-audit-handoff: ${rejection.code}${where}\n`
}

type Env = Readonly<Record<string, string | undefined>>

/** Reads both files and checks the handoff. Returns what to print and the exit code. */
export async function runTraceAuditHandoff(
  env: Env,
  isPublic: IsPublic = isPublicOnGithub,
): Promise<{readonly exitCode: number; readonly stdout: string; readonly stderr: string}> {
  const failed = (rejection: Rejection | InputCode) => ({exitCode: 1, stdout: '', stderr: formatRejection(rejection)})

  const handoffFile = env.TRACE_AUDIT_HANDOFF_FILE ?? ''
  const runUrl = env.TRACE_AUDIT_RUN_URL ?? ''
  const attempt = env.TRACE_AUDIT_ATTEMPT ?? ''
  if (handoffFile === '' || runUrl === '' || attempt === '') return failed('missing-input')

  const classesFile = env.TRACE_AUDIT_CLASSES_FILE ?? 'trace-classes.json'
  let classesText: string
  try {
    classesText = readFileSync(classesFile, 'utf8')
  } catch {
    return failed({code: 'classes-file'})
  }
  const classes = parseTraceClasses(classesText)
  if (!classes.ok) return failed(classes.rejection)

  let text: string
  try {
    if (statSync(handoffFile).size > MAX_HANDOFF_BYTES) return failed({code: 'size'})
    const bytes = readFileSync(handoffFile)
    // Bytes that are not UTF-8 throw here, and a byte order mark stays in the text as U+FFFD-free U+FEFF: the grammar
    // refuses both as a charset fault, so the code is the same whatever the bytes are.
    text = new TextDecoder('utf-8', {fatal: true, ignoreBOM: true}).decode(bytes)
  } catch (error) {
    return failed(error instanceof TypeError ? {code: 'charset'} : 'file-missing')
  }

  const token = env.GITHUB_TOKEN
  const result: HandoffResult = await validateHandoff(
    text,
    {classes: classes.classes, runUrl, attempt},
    async repository => isPublic(token, repository),
  )
  if (!result.ok) return failed(result.rejection)
  return {exitCode: 0, stdout: 'trace-audit-handoff: ok\n', stderr: ''}
}

/** A function rather than a top-level constant, so every mutant in the config is exercised when a test builds it. */
export function traceAuditHandoffCli(deps: TraceAuditHandoffDeps = {}): CliConfig {
  return {
    name: 'trace-audit-handoff',
    commands: [
      defineCommand({
        readOnly: true,
        action: async context => {
          const result = await runTraceAuditHandoff(context.env, deps.isPublic)
          if (result.stdout !== '') context.stdout(result.stdout)
          if (result.stderr !== '') context.stderr(result.stderr)
          return result.exitCode
        },
      }),
    ],
  }
}

export async function main(): Promise<void> {
  await runCliMain(traceAuditHandoffCli())
}
