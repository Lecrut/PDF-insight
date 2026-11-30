import { MESSAGES } from '@/constants/messages'
import { UserFacingError } from '@/lib/errors/UserFacingError'
import type { FlowAction } from '@/types/flow'

/** Converts any thrown value into a "failed" action with a user-facing message. */
export function toFailedAction(error: unknown): FlowAction {
  return error instanceof UserFacingError
    ? { type: 'failed', message: error.message, retryable: error.retryable }
    : { type: 'failed', message: MESSAGES.unexpected, retryable: true }
}
