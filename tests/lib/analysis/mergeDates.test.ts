import { describe, expect, it } from 'vitest'
import { mergeDates } from '@/lib/analysis/mergeDates'
import { cloneFixture } from '../../support/cloneFixture'

describe('mergeDates', () => {
  it('usuwa duplikaty (ta sama data i kontekst), zostawia różne konteksty', () => {
    const a = cloneFixture({ dates: [{ date: '2024-01-01', context: 'Start' }] })
    const b = cloneFixture({
      dates: [
        { date: '2024-01-01', context: 'start' },
        { date: '2024-01-01', context: 'Podpisanie' },
      ],
    })

    expect(mergeDates([a, b])).toEqual([
      { date: '2024-01-01', context: 'Start' },
      { date: '2024-01-01', context: 'Podpisanie' },
    ])
  })
})
