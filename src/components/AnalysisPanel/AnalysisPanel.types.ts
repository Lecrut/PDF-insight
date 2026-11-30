import type { Analysis } from '@/types/analysis'
import type { AnalysisProgress, FlowState } from '@/types/flow'

export type AnalysisPanelProps = {
  state: FlowState
  onRetry: () => void
}

export type AnalyzingStateProps = {
  progress: AnalysisProgress | null
}

export type AnalysisResultProps = {
  analysis: Analysis
}
