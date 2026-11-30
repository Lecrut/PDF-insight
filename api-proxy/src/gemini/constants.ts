/** Fast, cost-efficient model with a free tier (override with the MODEL variable). */
export const DEFAULT_MODEL = 'gemini-3.5-flash-lite'

export const MAX_OUTPUT_TOKENS = 8192

/** Gemini finish reasons meaning the model was blocked from answering. */
export const BLOCKED_FINISH_REASONS: ReadonlySet<string> = new Set([
  'SAFETY',
  'PROHIBITED_CONTENT',
  'BLOCKLIST',
  'SPII',
  'RECITATION',
])

/** JSON Schema keywords supported by Gemini structured output (others are dropped). */
export const SUPPORTED_SCHEMA_KEYWORDS: ReadonlySet<string> = new Set([
  'type',
  'properties',
  'required',
  'additionalProperties',
  'items',
  'enum',
  'anyOf',
  'format',
  'minItems',
  'maxItems',
  'minimum',
  'maximum',
  'description',
  'title',
])
