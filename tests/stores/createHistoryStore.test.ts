import { describe, expect, it } from 'vitest'
import { loadHistory } from '@/lib/history/loadHistory'
import { createHistoryStore } from '@/stores/createHistoryStore'
import { analysisFixture } from '../fixtures/analysisFixture'
import { memoryStorage } from '../support/memoryStorage'

describe('createHistoryStore', () => {
  it('wczytuje istniejącą historię przy tworzeniu', () => {
    const storage = memoryStorage()
    createHistoryStore({ storage }).getState().add(analysisFixture)
    expect(createHistoryStore({ storage }).getState().entries).toHaveLength(1)
  })

  it('add dodaje wpis na początek i zapisuje go w storage', () => {
    const storage = memoryStorage()
    const store = createHistoryStore({ storage })
    store.getState().add(analysisFixture)
    const latest = store.getState().add(analysisFixture)

    expect(store.getState().entries[0]).toBe(latest)
    expect(store.getState().entries).toHaveLength(2)
    expect(loadHistory(storage)).toHaveLength(2)
  })

  it('clear czyści stan i storage', () => {
    const storage = memoryStorage()
    const store = createHistoryStore({ storage })
    store.getState().add(analysisFixture)
    store.getState().clear()

    expect(store.getState().entries).toEqual([])
    expect(loadHistory(storage)).toEqual([])
  })

  it('działa bez storage (tylko w pamięci)', () => {
    const store = createHistoryStore({ storage: null })
    store.getState().add(analysisFixture)
    expect(store.getState().entries).toHaveLength(1)
  })
})
