import { HISTORY_STORAGE_KEY } from '@/constants/history'
import type { HistoryStorage } from '@/types/history'

export function clearHistory(storage: HistoryStorage | null): void {
  try {
    storage?.removeItem(HISTORY_STORAGE_KEY)
  } catch {
    // ignore – nothing to clear
  }
}
