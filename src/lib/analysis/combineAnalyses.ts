import { MAX_MERGED_KEYWORDS } from '@/constants/analysis'
import { normalizeText } from '@/lib/text/normalizeText'
import { uniqueBy } from '@/lib/utils/uniqueBy'
import type { Analysis } from '@/types/analysis'
import { mergeAmounts } from './mergeAmounts'
import { mergeDates } from './mergeDates'
import { mergeEntities } from './mergeEntities'

/**
 * Combines the digest analysis (summary, key points, type) with facts collected
 * from the partial analyses (title, date, entities, amounts, dates, keywords).
 */
export function combineAnalyses(digest: Analysis, partials: Analysis[]): Analysis {
  const firstWith = <K extends 'title' | 'date'>(key: K) =>
    partials.map((p) => p.document[key]).find((v) => v !== null) ?? digest.document[key]

  return {
    document: { ...digest.document, title: firstWith('title'), date: firstWith('date') },
    summary: digest.summary,
    keyPoints: digest.keyPoints,
    entities: mergeEntities(partials),
    amounts: mergeAmounts(partials),
    dates: mergeDates(partials),
    keywords: uniqueBy(
      [...digest.keywords, ...partials.flatMap((p) => p.keywords)],
      normalizeText,
    ).slice(0, MAX_MERGED_KEYWORDS),
  }
}
