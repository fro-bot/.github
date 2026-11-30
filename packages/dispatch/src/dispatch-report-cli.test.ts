import process from 'node:process'
import {runCli} from '@fro-bot/core/cli'
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest'
import {dispatchReportCli, main} from './dispatch-report-cli.ts'

interface Io {
  stdout: (text: string) => void
}

const {mockReport} = vi.hoisted(() => ({
  mockReport: vi.fn<(env: Record<string, string | undefined>, io: Io) => Promise<void>>(),
}))

vi.mock('./dispatch-report.ts', async importOriginal => {
  const real = await importOriginal<typeof import('./dispatch-report.ts')>()
  return {...real, runDispatchReportCli: mockReport}
})

beforeEach(() => {
  mockReport.mockReset().mockImplementation(async (_env, io) => {
    io.stdout('dispatch-report: complete, 2 rows\n')
  })
})

afterEach(() => {
  process.exitCode = undefined
})

describe('the config', () => {
  it('is named for the script and declares one read-only root command with no option or positional', () => {
    const config = dispatchReportCli()

    expect(config.name).toBe('dispatch-report')
    expect(config.errorFormat).toBeUndefined()
    expect(config.commands.map(command => [command.name, command.readOnly])).toEqual([['', true]])
    for (const command of config.commands) {
      expect(command.options).toEqual({})
      expect(command.positionals).toEqual([])
    }
  })

  it('builds a fresh object on every call', () => {
    expect(dispatchReportCli()).not.toBe(dispatchReportCli())
  })
})

describe('the root command', () => {
  it('runs the report with the env of the run and prints its status line', async () => {
    const env = {GITHUB_TOKEN: 'tok', GITHUB_REPOSITORY: 'fro-bot/.github', GITHUB_OUTPUT: '/runner/out'}

    const result = await runCli(dispatchReportCli(), {argv: [], env})

    expect(result).toEqual({exitCode: 0, stdout: 'dispatch-report: complete, 2 rows\n', stderr: ''})
    expect(mockReport).toHaveBeenCalledTimes(1)
    expect(mockReport.mock.calls[0]?.[0]).toBe(env)
  })

  it('prints a thrown error as its message and exits 1', async () => {
    mockReport.mockRejectedValue(new Error('GITHUB_OUTPUT cannot be written'))

    const result = await runCli(dispatchReportCli(), {argv: [], env: {}})

    expect(result).toEqual({exitCode: 1, stdout: '', stderr: 'GITHUB_OUTPUT cannot be written\n'})
  })
})

describe('any argv is a usage error that reads nothing', () => {
  it.each([[['plan']], [['--help']], [['--bogus']], [['x', 'y']]])('%j', async argv => {
    const result = await runCli(dispatchReportCli(), {argv, env: {GITHUB_TOKEN: 'tok'}})

    expect(result.exitCode).toBe(1)
    expect(result.stdout).toBe('')
    expect(result.stderr).not.toBe('')
    expect(mockReport).not.toHaveBeenCalled()
  })
})

describe('main', () => {
  it('runs the CLI against process.argv and sets the exit code', async () => {
    mockReport.mockRejectedValue(new Error('failed'))
    const stderr = vi.spyOn(process.stderr, 'write').mockImplementation(() => true)
    const argv = process.argv
    process.argv = [argv[0] ?? 'node', '/x/dispatch-report.ts']
    try {
      await main()
    } finally {
      process.argv = argv
    }

    expect(process.exitCode).toBe(1)
    expect(mockReport).toHaveBeenCalledTimes(1)
    stderr.mockRestore()
  })
})
