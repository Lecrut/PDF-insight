import { MESSAGES } from '@/constants/messages'
import { UserFacingError } from '@/lib/errors/UserFacingError'
import type { ApiErrorCode } from '@/types/api'
import { API_ERROR_MESSAGES } from './errorMessages'

const isKnownCode = (code: string): code is ApiErrorCode => code in API_ERROR_MESSAGES

export function apiErrorFromCode(code: string | undefined, status: number): UserFacingError {
  if (code && isKnownCode(code)) {
    const { message, retryable } = API_ERROR_MESSAGES[code]
    return new UserFacingError(message, retryable)
  }
  return new UserFacingError(MESSAGES.apiHttp(status), true)
}

export const networkError = () => new UserFacingError(MESSAGES.apiNetwork, true)

export const invalidResponseError = () => new UserFacingError(MESSAGES.apiInvalidResponse, true)

export const notConfiguredError = () => new UserFacingError(MESSAGES.apiNotConfigured, false)
