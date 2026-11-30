import { describe, expect, it } from 'vitest'
import { mergeEntities } from '@/lib/analysis/mergeEntities'
import { cloneFixture } from '../../support/cloneFixture'

describe('mergeEntities', () => {
  it('łączy organizacje i osoby, usuwając duplikaty bez względu na wielkość liter', () => {
    const a = cloneFixture({ entities: { organizations: ['ACME S.A.'], people: ['Jan Kowalski'] } })
    const b = cloneFixture({
      entities: {
        organizations: ['acme s.a.', 'Beta sp. z o.o.'],
        people: ['Jan Kowalski', 'Anna Nowak'],
      },
    })

    expect(mergeEntities([a, b])).toEqual({
      organizations: ['ACME S.A.', 'Beta sp. z o.o.'],
      people: ['Jan Kowalski', 'Anna Nowak'],
    })
  })
})
