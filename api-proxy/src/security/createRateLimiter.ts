import { RATE_LIMIT_MAX_KEYS } from '../constants'
import type { RateLimiter } from '../types/rateLimit'

/**
 * Basic fixed-window, in-memory rate limiter.
 * Note: state lives per Worker isolate, so this is a best-effort guard –
 * for production add a Cloudflare WAF rate limiting rule as well.
 */
export function createRateLimiter(limit: number, windowMs: number): RateLimiter {
  const windows = new Map<string, { start: number; count: number }>()

  return {
    tryConsume(key, now = Date.now()) {
      const current = windows.get(key)
      if (!current || now - current.start >= windowMs) {
        if (windows.size >= RATE_LIMIT_MAX_KEYS) windows.clear()
        windows.set(key, { start: now, count: 1 })
        return true
      }
      if (current.count >= limit) return false
      current.count++
      return true
    },
  }
}
