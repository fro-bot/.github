/**
 * The values a control plane brings to the dispatcher. Every command-line entry reads all of them from required
 * settings before it creates a client, and no setting has a default. A leaf: it imports nothing from the package.
 */

export interface DispatchPolicy {
  /** Owners whose repositories may be dispatch targets. */
  readonly eligibleOwners: ReadonlySet<string>
  /** The one login whose approval label starts a dispatch. */
  readonly approver: string
  /** Logins whose state markers and checklists count. */
  readonly stateAuthors: ReadonlySet<string>
  /** Logins whose completion receipts count. */
  readonly receiptAuthors: ReadonlySet<string>
  /** The workflow file dispatched in a target repository. */
  readonly targetWorkflow: string
  /** The ref that workflow is dispatched on. */
  readonly targetRef: string
  /** The repository list, relative to the working directory. */
  readonly repositoryListPath: string
}

/** The two author lists, for a reader of a goal's comments. */
export type DispatchAuthors = Pick<DispatchPolicy, 'stateAuthors' | 'receiptAuthors'>

/** What tracking needs: the gate's owners and the two author lists. */
export type TrackPolicy = Pick<DispatchPolicy, 'eligibleOwners' | 'stateAuthors' | 'receiptAuthors'>

/**
 * The policy in `env`. Lists are comma-separated, and spaces around a value or an entry are ignored. A setting that is
 * missing, empty or a list with no entry throws a message that names the setting.
 */
export function readDispatchPolicy(env: Readonly<Record<string, string | undefined>>): DispatchPolicy {
  const missing = (name: string): Error => new Error(`cross-repo-dispatch: ${name} is required`)
  const text = (name: string): string => {
    const value = (env[name] ?? '').trim()
    if (value === '') throw missing(name)
    return value
  }
  const list = (name: string): ReadonlySet<string> => {
    const entries = text(name)
      .split(',')
      .map(entry => entry.trim())
      .filter(entry => entry !== '')
    if (entries.length === 0) throw missing(name)
    return new Set(entries)
  }
  return {
    eligibleOwners: list('CROSS_REPO_DISPATCH_ELIGIBLE_OWNERS'),
    approver: text('CROSS_REPO_DISPATCH_APPROVER'),
    stateAuthors: list('CROSS_REPO_DISPATCH_STATE_AUTHORS'),
    receiptAuthors: list('CROSS_REPO_DISPATCH_RECEIPT_AUTHORS'),
    targetWorkflow: text('CROSS_REPO_DISPATCH_TARGET_WORKFLOW'),
    targetRef: text('CROSS_REPO_DISPATCH_TARGET_REF'),
    repositoryListPath: text('CROSS_REPO_DISPATCH_REPOSITORY_LIST_PATH'),
  }
}
