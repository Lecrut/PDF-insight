import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Stack from '@mui/material/Stack'
import type { AnalysisSummaryCardProps } from '@/types/components/analysisSummaryCard'
import { DocumentMeta } from './DocumentMeta'
import { ResultTabs } from './ResultTabs'

/** Document header (always visible) + result sections as keyboard-navigable tabs. */
export function AnalysisSummaryCard({ analysis }: AnalysisSummaryCardProps) {
  return (
    <Card component="article" aria-label="Wynik analizy dokumentu">
      <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
        <Stack spacing={2}>
          <DocumentMeta document={analysis.document} />
          <ResultTabs analysis={analysis} />
        </Stack>
      </CardContent>
    </Card>
  )
}
