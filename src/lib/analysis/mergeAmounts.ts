import { normalizeText } from '@/lib/text/normalizeText'
import { uniqueBy } from '@/lib/utils/uniqueBy'
import type { AmountEntity, Analysis } from '@/types/analysis'

/** Union of amounts from all partial analyses (same value, currency and context = duplicate). */
export function mergeAmounts(partials: Analysis[]): AmountEntity[] {
  return uniqueBy(
    partials.flatMap((p) => p.amounts),
    (a) => `${a.value}|${a.currency}|${normalizeText(a.context)}`,
  )
}
