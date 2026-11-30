export const ANALYZE_PATH = '/analyze'

export const MAX_BODY_BYTES = 400 * 1024 // 400 KB
export const MAX_TEXT_CHARS = 80_000
export const MAX_FILE_NAME_LENGTH = 255
export const MAX_PAGES = 10_000

export const RATE_LIMIT_REQUESTS = 20
export const RATE_LIMIT_WINDOW_MS = 60_000
/** Upper bound of tracked clients before the limiter resets (bounds memory). */
export const RATE_LIMIT_MAX_KEYS = 10_000

/** First attempt + 1 automatic retry on invalid model output. */
export const MAX_MODEL_ATTEMPTS = 2
