export const MAX_PDF_SIZE_BYTES = 10 * 1024 * 1024 // 10 MB

/** Empty MIME is allowed: some OS/browser combos (e.g. Windows) don't report it. */
export const ALLOWED_PDF_MIME_TYPES: ReadonlySet<string> = new Set([
  'application/pdf',
  'application/x-pdf',
  '',
])

/** Max characters per chunk sent to the API (proxy accepts up to 80 000). */
export const CHUNK_SIZE = 60_000
