/**
 * The values `fro-bot/.github` passes, as the tests' settings and as the policy parsed from them.
 * `scripts/cross-repo-dispatch-workflow.test.ts` checks that the workflows pass the same ones.
 */

import {readDispatchPolicy} from '../src/dispatch-policy.ts'

export const FRO_BOT_POLICY_ENV = {
  CROSS_REPO_DISPATCH_ELIGIBLE_OWNERS: 'fro-bot,marcusrbrown',
  CROSS_REPO_DISPATCH_APPROVER: 'marcusrbrown',
  CROSS_REPO_DISPATCH_STATE_AUTHORS: 'fro-bot,fro-bot[bot]',
  CROSS_REPO_DISPATCH_RECEIPT_AUTHORS: 'fro-bot,fro-bot[bot]',
  CROSS_REPO_DISPATCH_TARGET_WORKFLOW: 'fro-bot.yaml',
  CROSS_REPO_DISPATCH_TARGET_REF: 'main',
  CROSS_REPO_DISPATCH_REPOSITORY_LIST_PATH: 'metadata/repos.yaml',
} as const

export const FRO_BOT_POLICY = readDispatchPolicy(FRO_BOT_POLICY_ENV)
