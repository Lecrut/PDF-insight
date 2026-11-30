// Shared with api-proxy: use relative imports only (no "@/" alias) in this file.
export const DOCUMENT_TYPES = ['faktura', 'umowa', 'oferta', 'raport', 'inne'] as const

export const SUMMARY_MIN_SENTENCES = 3
export const SUMMARY_MAX_SENTENCES = 5

export const KEY_POINTS_MIN = 3
export const KEY_POINTS_MAX = 7

/** Upper bound on chunks for one document (each chunk = one API call, plus one digest call). */
export const MAX_CHUNKS = 8

/** Brief "definition of done": result visible in under 30 seconds. */
export const ANALYSIS_TIME_TARGET_MS = 30_000

/** Max keywords kept after merging partial analyses. */
export const MAX_MERGED_KEYWORDS = 15
