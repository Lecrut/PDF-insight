// Shared with api-proxy: use relative imports only (no "@/" alias) in this file.
import { z } from 'zod'
import {
  DOCUMENT_TYPES,
  KEY_POINTS_MAX,
  KEY_POINTS_MIN,
  SUMMARY_MAX_SENTENCES,
  SUMMARY_MIN_SENTENCES,
} from '../../constants/analysis'
import { countSentences } from '../text/countSentences'
import { currencyCode, isoDate, languageCode, nonEmptyString } from './primitives'

const documentSchema = z.object({
  fileName: nonEmptyString,
  pages: z.number().int().positive(),
  language: languageCode,
  type: z.enum(DOCUMENT_TYPES),
  title: nonEmptyString.nullable(),
  date: isoDate.nullable(),
})

const summarySchema = nonEmptyString.refine(
  (text) => {
    const count = countSentences(text)
    return count >= SUMMARY_MIN_SENTENCES && count <= SUMMARY_MAX_SENTENCES
  },
  {
    error: `Podsumowanie musi mieć od ${SUMMARY_MIN_SENTENCES} do ${SUMMARY_MAX_SENTENCES} zdań`,
  },
)

const entitiesSchema = z.object({
  organizations: z.array(nonEmptyString),
  people: z.array(nonEmptyString),
})

const amountSchema = z.object({
  value: z.number().finite(),
  currency: currencyCode,
  context: nonEmptyString,
})

const dateEntrySchema = z.object({ date: isoDate, context: nonEmptyString })

/**
 * The analysis contract (brief, section 04) – single source of truth for the
 * frontend and the API proxy. `amounts` and `dates` are top-level fields.
 */
export const analysisSchema = z.object({
  document: documentSchema,
  summary: summarySchema,
  keyPoints: z.array(nonEmptyString).min(KEY_POINTS_MIN).max(KEY_POINTS_MAX),
  entities: entitiesSchema,
  amounts: z.array(amountSchema),
  dates: z.array(dateEntrySchema),
  keywords: z.array(nonEmptyString),
})
