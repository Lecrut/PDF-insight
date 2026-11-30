import { describe, expect, it } from 'vitest'
import { mergeAmounts } from '@/lib/analysis/mergeAmounts'
import { cloneFixture } from '../../support/cloneFixture'

describe('mergeAmounts', () => {
  it('usuwa kwoty o tej samej wartości, walucie i kontekście; zostawia różne waluty', () => {
    const a = cloneFixture({ amounts: [{ value: 100, currency: 'PLN', context: 'Opłata' }] })
    const b = cloneFixture({
      amounts: [
        { value: 100, currency: 'PLN', context: 'opłata' },
        { value: 100, currency: 'EUR', context: 'Opłata' },
      ],
    })

    expect(mergeAmounts([a, b])).toEqual([
      { value: 100, currency: 'PLN', context: 'Opłata' },
      { value: 100, currency: 'EUR', context: 'Opłata' },
    ])
  })
})
