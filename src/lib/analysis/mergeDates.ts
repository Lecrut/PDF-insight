import { normalizeText } from '@/lib/text/normalizeText'
import { uniqueBy } from '@/lib/utils/uniqueBy'
import type { Analysis, DateEntity } from '@/types/analysis'

/** Union of dates from all partial analyses (same date and context = duplicate). */
export function mergeDates(partials: Analysis[]): DateEntity[] {
  return uniqueBy(
    partials.flatMap((p) => p.dates),
    (d) => `${d.date}|${normalizeText(d.context)}`,
  )
}
