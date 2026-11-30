import { normalizeText } from '@/lib/text/normalizeText'
import { uniqueBy } from '@/lib/utils/uniqueBy'
import type { Analysis, AnalysisEntities } from '@/types/analysis'

/** Union of entities from all partial analyses, without duplicates. */
export function mergeEntities(partials: Analysis[]): AnalysisEntities {
  const all = partials.map((p) => p.entities)
  return {
    organizations: uniqueBy(
      all.flatMap((e) => e.organizations),
      normalizeText,
    ),
    people: uniqueBy(
      all.flatMap((e) => e.people),
      normalizeText,
    ),
    amounts: uniqueBy(
      all.flatMap((e) => e.amounts),
      (a) => `${a.value}|${a.currency}|${normalizeText(a.context)}`,
    ),
    dates: uniqueBy(
      all.flatMap((e) => e.dates),
      (d) => `${d.date}|${normalizeText(d.context)}`,
    ),
  }
}
