import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import DownloadIcon from '@mui/icons-material/Download'
import { downloadJson } from '@/lib/download/downloadJson'
import { toJsonFileName } from '@/lib/download/toJsonFileName'
import type { JsonPreviewProps } from '@/types/components/jsonPreview'
import { JsonCodeBlock } from './JsonCodeBlock'

/** JSON preview with a download button (shown in the "JSON" result tab). */
export function JsonPreview({ analysis }: JsonPreviewProps) {
  const fileName = toJsonFileName(analysis.document.fileName)

  return (
    <Stack spacing={2}>
      <JsonCodeBlock data={analysis} label="Podgląd danych JSON" />
      <Button
        variant="contained"
        startIcon={<DownloadIcon />}
        onClick={() => downloadJson(analysis, fileName)}
        sx={{ alignSelf: 'flex-start' }}
      >
        Pobierz plik .json
      </Button>
    </Stack>
  )
}
