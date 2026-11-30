import { normalizeText } from '@/lib/text/normalizeText'
import { uniqueBy } from '@/lib/utils/uniqueBy'
import type { Analysis, AnalysisEntities } from '@/types/analysis'

/** Union of organizations and people from all partial analyses, without duplicates. */
export function mergeEntities(partials: Analysis[]): AnalysisEntities {
  return {
    organizations: uniqueBy(
      partials.flatMap((p) => p.entities.organizations),
      normalizeText,
    ),
    people: uniqueBy(
      partials.flatMap((p) => p.entities.people),
      normalizeText,
    ),
  }
}
