import { createStore } from 'zustand/vanilla'
import { clearHistory } from '@/lib/history/clearHistory'
import { createHistoryEntry } from '@/lib/history/createHistoryEntry'
import { loadHistory } from '@/lib/history/loadHistory'
import { saveHistory } from '@/lib/history/saveHistory'
import type { HistoryStore, HistoryStoreDeps } from '@/types/stores'

/** History of recent analyses, persisted in the given storage (localStorage in the app). */
export function createHistoryStore({ storage }: HistoryStoreDeps) {
  return createStore<HistoryStore>()((set, get) => ({
    entries: loadHistory(storage),

    add: (analysis) => {
      const entry = createHistoryEntry(analysis)
      set({ entries: saveHistory([entry, ...get().entries], storage) })
      return entry
    },

    clear: () => {
      clearHistory(storage)
      set({ entries: [] })
    },
  }))
}
