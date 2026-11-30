import { useId } from 'react'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import List from '@mui/material/List'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlineOutlined'
import type { HistoryListProps } from '@/types/components/historyList'
import { HistoryListItem } from './HistoryListItem'

export function HistoryList({ entries, selectedId = null, onSelect, onClear }: HistoryListProps) {
  const titleId = useId()

  return (
    <Card component="section" aria-labelledby={titleId}>
      <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
        <Stack
          direction="row"
          spacing={1}
          useFlexGap
          sx={{ alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', mb: 1 }}
        >
          <Typography id={titleId} variant="h3" component="h2">
            Ostatnie analizy
          </Typography>
          {entries.length > 0 && (
            <Button color="error" startIcon={<DeleteOutlineIcon />} onClick={onClear}>
              Wyczyść historię
            </Button>
          )}
        </Stack>

        {entries.length === 0 ? (
          <Typography color="text.secondary">
            Brak zapisanych analiz. Wyniki są przechowywane tylko w tej przeglądarce.
          </Typography>
        ) : (
          <List disablePadding>
            {entries.map((entry) => (
              <HistoryListItem
                key={entry.id}
                entry={entry}
                selected={entry.id === selectedId}
                onSelect={onSelect}
              />
            ))}
          </List>
        )}
      </CardContent>
    </Card>
  )
}
