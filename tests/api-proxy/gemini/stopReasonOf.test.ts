import { describe, expect, it } from 'vitest'
import { stopReasonOf } from '../../../api-proxy/src/gemini/stopReasonOf'

describe('stopReasonOf', () => {
  it('zwraca refusal, gdy prompt został zablokowany', () => {
    expect(stopReasonOf({ promptFeedback: { blockReason: 'SAFETY' } })).toBe('refusal')
  })

  it.each(['SAFETY', 'PROHIBITED_CONTENT', 'BLOCKLIST', 'SPII', 'RECITATION'])(
    'zwraca refusal dla finishReason %s',
    (finishReason) => {
      expect(stopReasonOf({ candidates: [{ finishReason }] })).toBe('refusal')
    },
  )

  it('przekazuje zwykłe powody zakończenia', () => {
    expect(stopReasonOf({ candidates: [{ finishReason: 'STOP' }] })).toBe('STOP')
    expect(stopReasonOf({ candidates: [{ finishReason: 'MAX_TOKENS' }] })).toBe('MAX_TOKENS')
    expect(stopReasonOf({})).toBeNull()
  })
})
