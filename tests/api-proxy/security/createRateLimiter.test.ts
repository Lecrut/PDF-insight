import { describe, expect, it } from 'vitest'
import { createRateLimiter } from '../../../api-proxy/src/security/createRateLimiter'

describe('createRateLimiter', () => {
  it('blokuje po przekroczeniu limitu i odblokowuje po oknie czasowym', () => {
    const limiter = createRateLimiter(2, 1000)
    expect(limiter.tryConsume('ip', 0)).toBe(true)
    expect(limiter.tryConsume('ip', 10)).toBe(true)
    expect(limiter.tryConsume('ip', 20)).toBe(false)
    expect(limiter.tryConsume('inne-ip', 20)).toBe(true)
    expect(limiter.tryConsume('ip', 1000)).toBe(true)
  })
})
