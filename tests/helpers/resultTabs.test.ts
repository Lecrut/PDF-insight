import { describe, expect, it } from 'vitest'
import { resultTabs } from '@/helpers/resultTabs'
import { cloneFixture } from '../support/cloneFixture'

describe('resultTabs', () => {
  it('zwraca zakładki w ustalonej kolejności z liczbą elementów', () => {
    expect(resultTabs(cloneFixture())).toEqual([
      { id: 'summary', label: 'Podsumowanie' },
      { id: 'amounts', label: 'Kwoty (2)' },
      { id: 'dates', label: 'Daty (2)' },
      { id: 'parties', label: 'Organizacje i osoby (4)' },
      { id: 'keywords', label: 'Słowa kluczowe (4)' },
      { id: 'json', label: 'JSON' },
    ])
  })

  it('pokazuje (0) dla pustych sekcji', () => {
    const tabs = resultTabs(
      cloneFixture({
        amounts: [],
        dates: [],
        entities: { organizations: [], people: [] },
        keywords: [],
      }),
    )
    expect(tabs.map((t) => t.label)).toEqual([
      'Podsumowanie',
      'Kwoty (0)',
      'Daty (0)',
      'Organizacje i osoby (0)',
      'Słowa kluczowe (0)',
      'JSON',
    ])
  })
})
