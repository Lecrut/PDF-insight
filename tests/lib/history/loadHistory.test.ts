import { describe, expect, it } from 'vitest'
import { HISTORY_STORAGE_KEY } from '@/constants/history'
import { loadHistory } from '@/lib/history/loadHistory'
import { analysisFixture } from '../../fixtures/analysisFixture'
import { memoryStorage } from '../../support/memoryStorage'

const valid = { id: '1', createdAt: '2024-01-01T00:00:00.000Z', analysis: analysisFixture }

describe('loadHistory', () => {
  it('zwraca pustą historię, gdy nic nie zapisano lub storage jest niedostępny', () => {
    expect(loadHistory(memoryStorage())).toEqual([])
    expect(loadHistory(null)).toEqual([])
  })

  it('pomija uszkodzone wpisy', () => {
    const storage = memoryStorage({
      [HISTORY_STORAGE_KEY]: JSON.stringify([valid, { id: 2 }, 'śmieci']),
    })
    expect(loadHistory(storage)).toEqual([valid])
  })

  it('zwraca pustą historię dla niepoprawnego JSON lub nie-tablicy', () => {
    expect(loadHistory(memoryStorage({ [HISTORY_STORAGE_KEY]: '{nie json' }))).toEqual([])
    expect(loadHistory(memoryStorage({ [HISTORY_STORAGE_KEY]: '{"a":1}' }))).toEqual([])
  })
})
