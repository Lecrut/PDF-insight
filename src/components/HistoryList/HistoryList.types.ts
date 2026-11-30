import type { HistoryEntry } from '@/types/history'

export type HistoryListProps = {
  entries: HistoryEntry[]
  selectedId?: string | null
  onSelect: (entry: HistoryEntry) => void
  onClear: () => void
}

export type HistoryListItemProps = {
  entry: HistoryEntry
  selected: boolean
  onSelect: (entry: HistoryEntry) => void
}
