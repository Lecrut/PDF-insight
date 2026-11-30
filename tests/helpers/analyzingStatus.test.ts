import { describe, expect, it } from 'vitest'
import { analyzingStatus } from '@/helpers/analyzingStatus'

describe('analyzingStatus', () => {
  it('dla długiego dokumentu pokazuje krok i pasek postępu', () => {
    expect(analyzingStatus({ current: 2, total: 4 })).toEqual({
      description: 'Długi dokument – krok 2 z 4',
      progress: { current: 2, total: 4 },
    })
  })

  it('dla jednego kroku lub braku postępu – sam opis, bez paska', () => {
    expect(analyzingStatus(null).progress).toBeUndefined()
    expect(analyzingStatus({ current: 1, total: 1 }).progress).toBeUndefined()
  })
})
