import { describe, expect, it } from 'vitest'
import { uniqueBy } from '@/lib/utils/uniqueBy'

describe('uniqueBy', () => {
  it('usuwa duplikaty wg klucza, zachowując pierwsze wystąpienie i kolejność', () => {
    const items = [
      { id: 'a', v: 1 },
      { id: 'b', v: 2 },
      { id: 'a', v: 3 },
    ]
    expect(uniqueBy(items, (i) => i.id)).toEqual([
      { id: 'a', v: 1 },
      { id: 'b', v: 2 },
    ])
  })

  it('zwraca pustą tablicę dla pustego wejścia', () => {
    expect(uniqueBy([], String)).toEqual([])
  })
})
