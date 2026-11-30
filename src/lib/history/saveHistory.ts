import { HISTORY_STORAGE_KEY, MAX_HISTORY_ENTRIES } from '@/constants/history'
import type { HistoryEntry, HistoryStorage } from '@/types/history'

/** Persists the newest MAX_HISTORY_ENTRIES entries; returns what was kept. */
export function saveHistory(
  entries: HistoryEntry[],
  storage: HistoryStorage | null,
): HistoryEntry[] {
  const kept = entries.slice(0, MAX_HISTORY_ENTRIES)
  try {
    storage?.setItem(HISTORY_STORAGE_KEY, JSON.stringify(kept))
  } catch {
    // quota exceeded / storage blocked – history stays in memory only
  }
  return kept
}
