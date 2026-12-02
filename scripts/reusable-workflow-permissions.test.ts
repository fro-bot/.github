/**
 * Contract test for reusable-workflow callers. GitHub fails a caller run at startup (`startup_failure`) when a
 * called workflow's job requests a permission the calling job does not grant. For every job under
 * `.github/workflows/` that runs `uses: ./.github/workflows/<file>`, the caller's effective permissions (the job's
 * own block, else the workflow's) must cover the called workflow's workflow-level block and every job's block.
 */

import {readdirSync, readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {describe, expect, it} from 'vitest'
import {parse} from 'yaml'

type PermissionLevel = 'none' | 'read' | 'write'
type Permissions = Record<string, PermissionLevel>

interface Workflow {
  permissions?: Permissions
  jobs?: Record<string, {uses?: string; permissions?: Permissions}>
}

interface LocalCall {
  readonly file: string
  readonly job: string
  readonly called: string
  readonly granted: Permissions | undefined
}

const WORKFLOWS_DIR = resolve(__dirname, '..', '.github', 'workflows')
const LOCAL_USES = /^\.\/\.github\/workflows\/([^@\s]+)$/
const RANK: Record<PermissionLevel, number> = {none: 0, read: 1, write: 2}

function loadWorkflow(file: string): Workflow {
  return parse(readFileSync(resolve(WORKFLOWS_DIR, file), 'utf8')) as Workflow
}

function requestedBy(workflow: Workflow): Permissions[] {
  const blocks: Permissions[] = []
  if (workflow.permissions !== undefined) blocks.push(workflow.permissions)
  for (const job of Object.values(workflow.jobs ?? {})) {
    if (job.permissions !== undefined) blocks.push(job.permissions)
  }
  return blocks
}

/** Every scope a block asks for that `granted` does not cover. Absent scope = `none`. */
function missingScopes(granted: Permissions, requested: readonly Permissions[]): string[] {
  const missing: string[] = []
  for (const block of requested) {
    for (const [scope, level] of Object.entries(block)) {
      if (RANK[level] > RANK[granted[scope] ?? 'none']) missing.push(`${scope}: ${level}`)
    }
  }
  return missing
}

function localCalls(): LocalCall[] {
  const calls: LocalCall[] = []
  for (const file of readdirSync(WORKFLOWS_DIR).filter(name => /\.ya?ml$/.test(name))) {
    const workflow = loadWorkflow(file)
    for (const [job, definition] of Object.entries(workflow.jobs ?? {})) {
      const match = LOCAL_USES.exec(definition.uses ?? '')
      if (match?.[1] === undefined) continue
      calls.push({file, job, called: match[1], granted: definition.permissions ?? workflow.permissions})
    }
  }
  return calls
}

describe('reusable workflow caller permissions', () => {
  const calls = localCalls()

  it('finds the local reusable-workflow callers', () => {
    expect(calls.map(call => `${call.file}#${call.job}`)).toEqual(
      expect.arrayContaining([
        'apply-branding.yaml#apply-branding',
        'gateway-rollout-tracker.yaml#update-rollout-tracker',
      ]),
    )
  })

  it.each(calls.map(call => [`${call.file}#${call.job}`, call] as const))(
    '%s grants every permission the called workflow requests',
    (_name, call) => {
      expect(call.granted, 'a caller of a local reusable workflow must set permissions').toBeDefined()
      expect(missingScopes(call.granted ?? {}, requestedBy(loadWorkflow(call.called)))).toEqual([])
    },
  )

  describe('missingScopes', () => {
    it('reports a scope the caller does not grant', () => {
      expect(missingScopes({contents: 'read'}, [{contents: 'read', 'pull-requests': 'read'}])).toEqual([
        'pull-requests: read',
      ])
    })

    it('reports a level the caller grants too weakly and accepts write for read', () => {
      expect(missingScopes({contents: 'read'}, [{contents: 'write'}])).toEqual(['contents: write'])
      expect(missingScopes({contents: 'write'}, [{contents: 'read'}])).toEqual([])
    })
  })
})
