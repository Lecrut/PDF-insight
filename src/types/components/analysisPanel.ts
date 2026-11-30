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
  /** Time from upload to result; null when the result comes from history. */
  durationMs: number | null
}

export type AnalysisDurationProps = {
  durationMs: number
}

/** View data for the analysis time badge. */
export type DurationStatus = {
  label: string
  withinTarget: boolean
}

/** View data for the "AI analysis in progress" state. */
export type AnalyzingStatus = {
  description: string
  /** Defined only for multi-step (chunked) analyses. */
  progress?: AnalysisProgress
}
