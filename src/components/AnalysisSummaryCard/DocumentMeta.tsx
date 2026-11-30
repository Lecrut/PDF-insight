import Chip from '@mui/material/Chip'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { documentTypeLabel } from '@/lib/format/documentTypeLabel'
import { formatDate } from '@/lib/format/formatDate'
import { formatPages } from '@/lib/format/formatPages'
import type { DocumentMetaProps } from '@/types/components/analysisSummaryCard'

export function DocumentMeta({ document }: DocumentMetaProps) {
  return (
    <Stack spacing={1.5}>
      <Typography variant="h2" component="h2" sx={{ overflowWrap: 'anywhere' }}>
        {document.title ?? document.fileName}
      </Typography>
      {document.title && (
        <Typography color="text.secondary" sx={{ overflowWrap: 'anywhere' }}>
          Plik: {document.fileName}
        </Typography>
      )}
      <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
        <Chip color="primary" label={documentTypeLabel(document.type)} />
        <Chip variant="outlined" label={`Język: ${document.language.toUpperCase()}`} />
        <Chip variant="outlined" label={formatPages(document.pages)} />
        <Chip
          variant="outlined"
          label={document.date ? `Data: ${formatDate(document.date)}` : 'Data: brak'}
        />
      </Stack>
    </Stack>
  )
}
