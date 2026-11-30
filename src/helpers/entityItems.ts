import { formatAmount } from '@/lib/format/formatAmount'
import { formatDate } from '@/lib/format/formatDate'
import type { AmountEntity, DateEntity } from '@/types/analysis'
import type { EntityItem } from '@/types/components/analysisSummaryCard'

export const amountsToItems = (amounts: AmountEntity[]): EntityItem[] =>
  amounts.map((a, i) => ({
    key: `${i}-${a.value}-${a.currency}`,
    primary: formatAmount(a.value, a.currency),
    secondary: a.context,
  }))

export const datesToItems = (dates: DateEntity[]): EntityItem[] =>
  dates.map((d, i) => ({
    key: `${i}-${d.date}`,
    primary: formatDate(d.date),
    secondary: d.context,
  }))

export const namesToItems = (names: string[]): EntityItem[] =>
  names.map((name, i) => ({ key: `${i}-${name}`, primary: name }))
