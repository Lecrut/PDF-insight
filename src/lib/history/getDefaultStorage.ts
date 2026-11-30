import type { HistoryStorage } from '@/types/history'

/** localStorage may be missing or throw (private mode, blocked site data). */
export function getDefaultStorage(): HistoryStorage | null {
  try {
    return globalThis.localStorage ?? null
  } catch {
    return null
  }
}
