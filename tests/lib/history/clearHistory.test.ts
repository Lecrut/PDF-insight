import { describe, expect, it } from 'vitest'
import { HISTORY_STORAGE_KEY } from '@/constants/history'
import { clearHistory } from '@/lib/history/clearHistory'
import { memoryStorage } from '../../support/memoryStorage'

describe('clearHistory', () => {
  it('usuwa historię ze storage', () => {
    const storage = memoryStorage({ [HISTORY_STORAGE_KEY]: '[]' })
    clearHistory(storage)
    expect(storage.getItem(HISTORY_STORAGE_KEY)).toBeNull()
  })

  it('nie rzuca, gdy storage jest niedostępny', () => {
    expect(() => clearHistory(null)).not.toThrow()
  })
})
