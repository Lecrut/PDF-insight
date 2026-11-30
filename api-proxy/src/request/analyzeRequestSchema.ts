import { z } from 'zod'
import { MAX_FILE_NAME_LENGTH, MAX_PAGES, MAX_TEXT_CHARS } from '../constants'

const partSchema = z
  .object({ index: z.number().int().positive(), total: z.number().int().positive() })
  .refine((p) => p.index <= p.total)

export const analyzeRequestSchema = z
  .object({
    fileName: z.string().trim().min(1).max(MAX_FILE_NAME_LENGTH),
    pages: z.number().int().positive().max(MAX_PAGES),
    text: z.string().trim().min(1).max(MAX_TEXT_CHARS),
    /** full = whole document, part = one chunk, digest = combine partial summaries. */
    kind: z.enum(['full', 'part', 'digest']).default('full'),
    part: partSchema.optional(),
  })
  .refine((r) => r.kind !== 'part' || r.part !== undefined, { path: ['part'] })
