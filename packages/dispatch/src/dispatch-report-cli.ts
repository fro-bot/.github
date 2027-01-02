/**
 * The `scripts/dispatch-report.ts` entrypoint on the goke runner. It takes no argument: it reads the policy settings
 * and this repository's goal issues with `GITHUB_TOKEN`, writes the report as the `rows` output of `$GITHUB_OUTPUT` and prints one status
 * line, so it is read-only. Any argv, `--help` included, is a usage error and reads nothing.
 */

import {defineCommand, runCliMain, type CliConfig} from '@fro-bot/core/cli'
import {runDispatchReportCli} from './dispatch-report.ts'

/** A function rather than a top-level constant, so every mutant in the config is exercised when a test builds it. */
export function dispatchReportCli(): CliConfig {
  return {
    name: 'dispatch-report',
    commands: [
      defineCommand({
        readOnly: true,
        action: async context => {
          await runDispatchReportCli(context.env, {stdout: context.stdout})
        },
      }),
    ],
  }
}

export async function main(): Promise<void> {
  await runCliMain(dispatchReportCli())
}
