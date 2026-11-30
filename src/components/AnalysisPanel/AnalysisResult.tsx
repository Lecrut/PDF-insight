import Stack from '@mui/material/Stack'
import { AnalysisSummaryCard } from '@/components/AnalysisSummaryCard/AnalysisSummaryCard'
import { objectId } from '@/lib/utils/objectId'
import type { AnalysisResultProps } from '@/types/components/analysisPanel'
import { AnalysisDuration } from './AnalysisDuration'

export function AnalysisResult({ analysis, durationMs }: AnalysisResultProps) {
  return (
    <Stack spacing={2}>
      {durationMs !== null && <AnalysisDuration durationMs={durationMs} />}
      {/* key: a new analysis (also from history) starts again on the "Podsumowanie" tab */}
      <AnalysisSummaryCard key={objectId(analysis)} analysis={analysis} />
    </Stack>
  )
}
