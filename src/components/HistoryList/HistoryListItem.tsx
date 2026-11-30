import ListItemButton from '@mui/material/ListItemButton'
import ListItemText from '@mui/material/ListItemText'
import { documentTypeLabel } from '@/lib/format/documentTypeLabel'
import { formatDate } from '@/lib/format/formatDate'
import type { HistoryListItemProps } from '@/types/components/historyList'

export function HistoryListItem({ entry, selected, onSelect }: HistoryListItemProps) {
  const { document } = entry.analysis
  return (
    <ListItemButton selected={selected} onClick={() => onSelect(entry)} sx={{ borderRadius: 1 }}>
      <ListItemText
        primary={document.title ?? document.fileName}
        secondary={`${documentTypeLabel(document.type)} · ${formatDate(entry.createdAt)}`}
        sx={{ overflowWrap: 'anywhere' }}
      />
    </ListItemButton>
  )
}
