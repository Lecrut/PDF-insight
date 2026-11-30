import { useStore } from 'zustand'
import { getDefaultStorage } from '@/lib/history/getDefaultStorage'
import type { HistoryStore } from '@/types/stores'
import { createHistoryStore } from './createHistoryStore'

/** App-wide history store instance (localStorage). */
export const historyStore = createHistoryStore({ storage: getDefaultStorage() })

export const useHistoryStore = <T>(selector: (state: HistoryStore) => T): T =>
  useStore(historyStore, selector)
