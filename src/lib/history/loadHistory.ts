import { HISTORY_STORAGE_KEY } from '@/constants/history'
import type { HistoryEntry, HistoryStorage } from '@/types/history'
import { historyEntrySchema } from './historyEntrySchema'

/** Reads history; invalid or corrupted entries are skipped. */
export function loadHistory(storage: HistoryStorage | null): HistoryEntry[] {
  try {
    const raw = storage?.getItem(HISTORY_STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.flatMap((item) => {
      const result = historyEntrySchema.safeParse(item)
      return result.success ? [result.data] : []
    })
  } catch {
    return []
  }
}
