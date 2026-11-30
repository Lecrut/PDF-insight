import { useId } from 'react'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardActions from '@mui/material/CardActions'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import DownloadIcon from '@mui/icons-material/Download'
import { downloadJson } from '@/lib/download/downloadJson'
import { toJsonFileName } from '@/lib/download/toJsonFileName'
import { JsonCodeBlock } from './JsonCodeBlock'
import type { JsonPreviewCardProps } from '@/types/components/jsonPreviewCard'

export function JsonPreviewCard({ analysis }: JsonPreviewCardProps) {
  const titleId = useId()
  const fileName = toJsonFileName(analysis.document.fileName)

  return (
    <Card component="section" aria-labelledby={titleId}>
      <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
        <Typography id={titleId} variant="h3" component="h2" gutterBottom>
          Dane JSON
        </Typography>
        <JsonCodeBlock data={analysis} label="Podgląd danych JSON" />
      </CardContent>
      <CardActions sx={{ px: { xs: 2, sm: 3 }, pb: { xs: 2, sm: 3 } }}>
        <Button
          variant="contained"
          startIcon={<DownloadIcon />}
          onClick={() => downloadJson(analysis, fileName)}
        >
          Pobierz plik .json
        </Button>
      </CardActions>
    </Card>
  )
}
