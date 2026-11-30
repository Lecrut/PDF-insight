import type { Analysis } from '@/types/analysis'
import type { ResultTab } from '@/types/components/analysisSummaryCard'

const withCount = (label: string, count: number) => `${label} (${count})`

/** Tabs of the result view with item counts, e.g. "Kwoty (27)". */
export function resultTabs(analysis: Analysis): ResultTab[] {
  const { entities, amounts, dates, keywords } = analysis
  return [
    { id: 'summary', label: 'Podsumowanie' },
    { id: 'amounts', label: withCount('Kwoty', amounts.length) },
    { id: 'dates', label: withCount('Daty', dates.length) },
    {
      id: 'parties',
      label: withCount(
        'Organizacje i osoby',
        entities.organizations.length + entities.people.length,
      ),
    },
    { id: 'keywords', label: withCount('Słowa kluczowe', keywords.length) },
    { id: 'json', label: 'JSON' },
  ]
}
