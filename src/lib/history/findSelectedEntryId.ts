import type { FlowState } from '@/types/flow'
import type { HistoryEntry } from '@/types/history'

/** Id of the history entry currently displayed (same analysis object), or null. */
export function findSelectedEntryId(entries: HistoryEntry[], flow: FlowState): string | null {
  if (flow.status !== 'success') return null
  return entries.find((entry) => entry.analysis === flow.analysis)?.id ?? null
}
