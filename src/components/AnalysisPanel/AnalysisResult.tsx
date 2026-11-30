import Stack from '@mui/material/Stack'
import { AnalysisSummaryCard } from '@/components/AnalysisSummaryCard/AnalysisSummaryCard'
import { JsonPreviewCard } from '@/components/JsonPreviewCard/JsonPreviewCard'
import type { AnalysisResultProps } from './AnalysisPanel.types'

export function AnalysisResult({ analysis }: AnalysisResultProps) {
  return (
    <Stack spacing={3}>
      <AnalysisSummaryCard analysis={analysis} />
      <JsonPreviewCard analysis={analysis} />
    </Stack>
  )
}
