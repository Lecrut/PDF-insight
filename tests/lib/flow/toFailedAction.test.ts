import { describe, expect, it } from 'vitest'
import { MESSAGES } from '@/constants/messages'
import { UserFacingError } from '@/lib/errors/UserFacingError'
import { toFailedAction } from '@/lib/flow/toFailedAction'

describe('toFailedAction', () => {
  it('przenosi komunikat i retryable z UserFacingError', () => {
    expect(toFailedAction(new UserFacingError('Zły plik', false))).toEqual({
      type: 'failed',
      message: 'Zły plik',
      retryable: false,
    })
  })

  it('ukrywa szczegóły nieznanych błędów za ogólnym komunikatem', () => {
    expect(toFailedAction(new Error('stack trace…'))).toEqual({
      type: 'failed',
      message: MESSAGES.unexpected,
      retryable: true,
    })
  })
})
