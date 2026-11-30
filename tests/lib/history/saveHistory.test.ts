import { describe, expect, it } from 'vitest'
import { MAX_HISTORY_ENTRIES } from '@/constants/history'
import { createHistoryEntry } from '@/lib/history/createHistoryEntry'
import { loadHistory } from '@/lib/history/loadHistory'
import { saveHistory } from '@/lib/history/saveHistory'
import type { HistoryStorage } from '@/types/history'
import { analysisFixture } from '../../fixtures/analysisFixture'
import { memoryStorage } from '../../helpers/memoryStorage'

const entries = (count: number) =>
  Array.from({ length: count }, () => createHistoryEntry(analysisFixture))

describe('saveHistory', () => {
  it('zapisuje wpisy, które da się odczytać', () => {
    const storage = memoryStorage()
    const saved = saveHistory(entries(2), storage)
    expect(loadHistory(storage)).toEqual(saved)
  })

  it(`przechowuje maksymalnie ${MAX_HISTORY_ENTRIES} najnowszych wpisów`, () => {
    const all = entries(MAX_HISTORY_ENTRIES + 3)
    const saved = saveHistory(all, memoryStorage())
    expect(saved).toEqual(all.slice(0, MAX_HISTORY_ENTRIES))
  })

  it('nie rzuca, gdy zapis się nie powiedzie (np. brak miejsca)', () => {
    const storage: HistoryStorage = {
      ...memoryStorage(),
      setItem: () => {
        throw new Error('QuotaExceededError')
      },
    }
    expect(saveHistory(entries(1), storage)).toHaveLength(1)
  })
})
