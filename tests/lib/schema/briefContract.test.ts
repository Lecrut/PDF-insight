import { describe, expect, it } from 'vitest'
import { analysisSchema } from '@/lib/schema/analysisSchema'

/** Structure required by the brief (section 04 – "Format wyniku"). Fields may be added, never removed. */
const BRIEF_EXAMPLE = {
  document: {
    fileName: 'umowa.pdf',
    pages: 4,
    language: 'pl',
    type: 'umowa',
    title: 'Umowa serwisowa',
    date: '2026-09-01',
  },
  summary:
    'Umowa określa zasady serwisu. Obowiązuje przez 12 miesięcy. Wynagrodzenie wynosi 12 500 zł.',
  keyPoints: ['Okres umowy 12 mies.', 'Wynagrodzenie 12 500 zł', 'SLA 99,5%'],
  entities: { organizations: ['Przykład sp. z o.o.'], people: [] },
  amounts: [{ value: 12500.0, currency: 'PLN', context: 'wynagrodzenie' }],
  dates: [{ date: '2026-10-01', context: 'termin płatności' }],
  keywords: ['serwis', 'SLA'],
}

describe('zgodność z kontraktem z briefu (sekcja 04)', () => {
  it('ma dokładnie pola najwyższego poziomu z briefu', () => {
    expect(Object.keys(analysisSchema.shape)).toEqual([
      'document',
      'summary',
      'keyPoints',
      'entities',
      'amounts',
      'dates',
      'keywords',
    ])
  })

  it('akceptuje przykład z briefu i zachowuje amounts/dates na najwyższym poziomie', () => {
    const parsed = analysisSchema.parse(BRIEF_EXAMPLE)
    expect(parsed.amounts).toEqual(BRIEF_EXAMPLE.amounts)
    expect(parsed.dates).toEqual(BRIEF_EXAMPLE.dates)
    expect(parsed.entities).toEqual(BRIEF_EXAMPLE.entities)
  })
})
