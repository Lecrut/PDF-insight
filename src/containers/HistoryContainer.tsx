import { HistoryList } from '@/components/HistoryList/HistoryList'
import { findSelectedEntryId } from '@/lib/history/findSelectedEntryId'
import { useAnalysisStore } from '@/stores/analysisStore'
import { useHistoryStore } from '@/stores/historyStore'

/** Connects the history list to the history and analysis stores. */
export function HistoryContainer() {
  const entries = useHistoryStore((s) => s.entries)
  const clear = useHistoryStore((s) => s.clear)
  const flow = useAnalysisStore((s) => s.flow)
  const show = useAnalysisStore((s) => s.show)

  return (
    <HistoryList
      entries={entries}
      selectedId={findSelectedEntryId(entries, flow)}
      onSelect={(entry) => show(entry.analysis)}
      onClear={clear}
    />
  )
}
