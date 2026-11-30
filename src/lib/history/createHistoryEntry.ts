import type { Analysis } from '@/types/analysis'
import type { HistoryEntry } from '@/types/history'

export function createHistoryEntry(analysis: Analysis, now: Date = new Date()): HistoryEntry {
  return {
    id: `${now.getTime()}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: now.toISOString(),
    analysis,
  }
}
