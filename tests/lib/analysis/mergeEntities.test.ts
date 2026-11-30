import { describe, expect, it } from 'vitest'
import { mergeEntities } from '@/lib/analysis/mergeEntities'
import { cloneFixture } from '../../helpers/cloneFixture'

describe('mergeEntities', () => {
  it('łączy encje i usuwa duplikaty (bez względu na wielkość liter)', () => {
    const a = cloneFixture({
      entities: {
        organizations: ['ACME S.A.'],
        people: ['Jan Kowalski'],
        amounts: [{ value: 100, currency: 'PLN', context: 'Opłata' }],
        dates: [{ date: '2024-01-01', context: 'Start' }],
      },
    })
    const b = cloneFixture({
      entities: {
        organizations: ['acme s.a.', 'Beta sp. z o.o.'],
        people: ['Jan Kowalski', 'Anna Nowak'],
        amounts: [
          { value: 100, currency: 'PLN', context: 'opłata' },
          { value: 100, currency: 'EUR', context: 'Opłata' },
        ],
        dates: [{ date: '2024-01-01', context: 'Start' }],
      },
    })

    expect(mergeEntities([a, b])).toEqual({
      organizations: ['ACME S.A.', 'Beta sp. z o.o.'],
      people: ['Jan Kowalski', 'Anna Nowak'],
      amounts: [
        { value: 100, currency: 'PLN', context: 'Opłata' },
        { value: 100, currency: 'EUR', context: 'Opłata' },
      ],
      dates: [{ date: '2024-01-01', context: 'Start' }],
    })
  })
})
