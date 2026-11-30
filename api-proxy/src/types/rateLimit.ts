export type RateLimiter = {
  /** Returns true when the request is allowed and records it. */
  tryConsume(key: string, now?: number): boolean
}
