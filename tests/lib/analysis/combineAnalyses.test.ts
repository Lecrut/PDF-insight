import { describe, expect, it } from 'vitest'
import { MAX_MERGED_KEYWORDS } from '@/constants/analysis'
import { combineAnalyses } from '@/lib/analysis/combineAnalyses'
import { analysisFixture } from '../../fixtures/analysisFixture'
import { cloneFixture } from '../../support/cloneFixture'

const withoutTitleAndDate = { ...analysisFixture.document, title: null, date: null }

describe('combineAnalyses', () => {
  it('bierze podsumowanie z digestu, a tytuł/datę z pierwszej części, która je ma', () => {
    const digest = cloneFixture({ summary: 'Podsumowanie całości.', document: withoutTitleAndDate })
    const p1 = cloneFixture({ document: withoutTitleAndDate })
    const p2 = cloneFixture({
      document: { ...analysisFixture.document, title: 'Tytuł z części 2', date: '2024-02-02' },
    })

    const result = combineAnalyses(digest, [p1, p2])
    expect(result.summary).toBe('Podsumowanie całości.')
    expect(result.document.title).toBe('Tytuł z części 2')
    expect(result.document.date).toBe('2024-02-02')
  })

  it(`ogranicza słowa kluczowe do ${MAX_MERGED_KEYWORDS} i usuwa duplikaty`, () => {
    const many = Array.from({ length: 20 }, (_, i) => `słowo ${i}`)
    const result = combineAnalyses(cloneFixture({ keywords: ['Słowo 0'] }), [
      cloneFixture({ keywords: many }),
    ])
    expect(result.keywords).toHaveLength(MAX_MERGED_KEYWORDS)
    expect(result.keywords[0]).toBe('Słowo 0')
    expect(result.keywords.filter((k) => k.toLowerCase() === 'słowo 0')).toHaveLength(1)
  })
})
