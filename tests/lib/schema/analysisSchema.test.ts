import { describe, expect, it } from 'vitest'
import { analysisSchema } from '@/lib/schema/analysisSchema'
import type { Analysis } from '@/types/analysis'
import { cloneFixture as sample } from '../../helpers/cloneFixture'

function issuePaths(input: unknown): string[] {
  const result = analysisSchema.safeParse(input)
  return result.success ? [] : result.error.issues.map((i) => i.path.join('.'))
}

describe('analysisSchema – poprawne dane', () => {
  it('akceptuje kompletny, poprawny obiekt', () => {
    expect(analysisSchema.safeParse(sample()).success).toBe(true)
  })

  it('akceptuje datę ISO 8601 z czasem i strefą', () => {
    const data = sample()
    data.document.date = '2024-03-15T10:30:00+01:00'
    expect(analysisSchema.safeParse(data).success).toBe(true)
  })

  it('akceptuje kwoty ujemne i ułamkowe', () => {
    const data = sample()
    data.entities.amounts = [{ value: -12.5, currency: 'EUR', context: 'Korekta' }]
    expect(analysisSchema.safeParse(data).success).toBe(true)
  })

  it('usuwa nieznane klucze z wyniku', () => {
    const parsed = analysisSchema.parse({ ...sample(), extra: 'x' })
    expect(parsed).not.toHaveProperty('extra')
  })
})

describe('analysisSchema – brakujące dane (null / [])', () => {
  it('akceptuje title i date równe null', () => {
    const data = sample()
    data.document.title = null
    data.document.date = null
    expect(analysisSchema.safeParse(data).success).toBe(true)
  })

  it('akceptuje puste tablice encji i słów kluczowych', () => {
    const data = sample()
    data.entities = { organizations: [], people: [], amounts: [], dates: [] }
    data.keywords = []
    expect(analysisSchema.safeParse(data).success).toBe(true)
  })

  it('odrzuca brak wymaganego pola (summary)', () => {
    const data: Partial<Analysis> = sample()
    delete data.summary
    expect(issuePaths(data)).toContain('summary')
  })

  it('odrzuca brak pola title (null jest wymagany jawnie)', () => {
    const data = sample()
    const document: Partial<Analysis['document']> = data.document
    delete document.title
    expect(issuePaths(data)).toContain('document.title')
  })

  it('odrzuca pusty string zamiast null w title', () => {
    const data = sample()
    data.document.title = '   '
    expect(issuePaths(data)).toContain('document.title')
  })
})

describe('analysisSchema – błędne formaty dat i walut', () => {
  it.each(['15.03.2024', '2024/03/15', '2024-13-01', '2024-02-30', 'wczoraj'])(
    'odrzuca datę dokumentu "%s"',
    (date) => {
      const data = sample()
      data.document.date = date
      expect(issuePaths(data)).toContain('document.date')
    },
  )

  it('odrzuca błędną datę encji', () => {
    const data = sample()
    data.entities.dates[0].date = '15 marca 2024'
    expect(issuePaths(data)).toContain('entities.dates.0.date')
  })

  it.each(['zł', 'pln', 'EURO', 'US'])('odrzuca walutę "%s"', (currency) => {
    const data = sample()
    data.entities.amounts[0].currency = currency
    expect(issuePaths(data)).toContain('entities.amounts.0.currency')
  })

  it.each(['PL', 'pol', 'Polski', 'PL-pl'])('odrzuca kod języka "%s"', (language) => {
    const data = sample()
    data.document.language = language
    expect(issuePaths(data)).toContain('document.language')
  })
})

describe('analysisSchema – niepoprawne typy i ograniczenia', () => {
  it('odrzuca pages jako string', () => {
    expect(issuePaths({ ...sample(), document: { ...sample().document, pages: '4' } })).toContain(
      'document.pages',
    )
  })

  it.each([0, -1, 2.5])('odrzuca pages = %s', (pages) => {
    const data = sample()
    data.document.pages = pages
    expect(issuePaths(data)).toContain('document.pages')
  })

  it('odrzuca nieznany typ dokumentu', () => {
    expect(issuePaths({ ...sample(), document: { ...sample().document, type: 'list' } })).toContain(
      'document.type',
    )
  })

  it('odrzuca kwotę jako string', () => {
    const data = sample()
    const amounts = [{ ...data.entities.amounts[0], value: '125 000' }]
    expect(issuePaths({ ...data, entities: { ...data.entities, amounts } })).toContain(
      'entities.amounts.0.value',
    )
  })

  it('odrzuca keywords jako string zamiast tablicy', () => {
    expect(issuePaths({ ...sample(), keywords: 'umowa, laptopy' })).toContain('keywords')
  })

  it.each([2, 8])('odrzuca keyPoints o długości %i', (length) => {
    const data = sample()
    data.keyPoints = Array.from({ length }, (_, i) => `Punkt ${i + 1}`)
    expect(issuePaths(data)).toContain('keyPoints')
  })

  it.each([
    ['2 zdania', 'Pierwsze zdanie. Drugie zdanie.'],
    ['6 zdań', 'Jeden. Dwa. Trzy. Cztery. Pięć. Sześć.'],
  ])('odrzuca podsumowanie: %s', (_label, summary) => {
    expect(issuePaths({ ...sample(), summary })).toContain('summary')
  })
})
