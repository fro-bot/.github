import {describe, expect, it} from 'vitest'
import {readDispatchPolicy} from './dispatch-policy.ts'

// A different value in every setting, so a field read from the wrong one shows.
const SETTINGS = {
  CROSS_REPO_DISPATCH_ELIGIBLE_OWNERS: 'owner-a,owner-b',
  CROSS_REPO_DISPATCH_APPROVER: 'approver',
  CROSS_REPO_DISPATCH_STATE_AUTHORS: 'state-app[bot]',
  CROSS_REPO_DISPATCH_RECEIPT_AUTHORS: 'receipt-user',
  CROSS_REPO_DISPATCH_TARGET_WORKFLOW: 'agent.yaml',
  CROSS_REPO_DISPATCH_TARGET_REF: 'trunk',
  CROSS_REPO_DISPATCH_REPOSITORY_LIST_PATH: 'lists/repos.yaml',
} as const

const NAMES = Object.keys(SETTINGS)
const LIST_NAMES = [
  'CROSS_REPO_DISPATCH_ELIGIBLE_OWNERS',
  'CROSS_REPO_DISPATCH_STATE_AUTHORS',
  'CROSS_REPO_DISPATCH_RECEIPT_AUTHORS',
] as const

describe('readDispatchPolicy', () => {
  it('reads each field from its own setting', () => {
    expect(readDispatchPolicy(SETTINGS)).toStrictEqual({
      eligibleOwners: new Set(['owner-a', 'owner-b']),
      approver: 'approver',
      stateAuthors: new Set(['state-app[bot]']),
      receiptAuthors: new Set(['receipt-user']),
      targetWorkflow: 'agent.yaml',
      targetRef: 'trunk',
      repositoryListPath: 'lists/repos.yaml',
    })
  })

  it('ignores spaces around a value or a list entry, and empty entries', () => {
    const policy = readDispatchPolicy({
      ...SETTINGS,
      CROSS_REPO_DISPATCH_APPROVER: '  approver ',
      CROSS_REPO_DISPATCH_ELIGIBLE_OWNERS: ' owner-a , ,owner-b,',
    })

    expect(policy.approver).toBe('approver')
    expect(policy.eligibleOwners).toStrictEqual(new Set(['owner-a', 'owner-b']))
  })

  it.each(NAMES.flatMap(name => [undefined, '', '  '].map(value => [name, value] as const)))(
    'throws a message naming %s when it is %j',
    (name, value) => {
      expect(() => readDispatchPolicy({...SETTINGS, [name]: value})).toThrow(
        new Error(`cross-repo-dispatch: ${name} is required`),
      )
    },
  )

  it.each(LIST_NAMES)('throws for %s when it holds separators and no entry', name => {
    expect(() => readDispatchPolicy({...SETTINGS, [name]: ' , ,'})).toThrow(
      new Error(`cross-repo-dispatch: ${name} is required`),
    )
  })

  it('has no default: an empty env throws', () => {
    expect(() => readDispatchPolicy({})).toThrow(/is required$/)
  })
})
