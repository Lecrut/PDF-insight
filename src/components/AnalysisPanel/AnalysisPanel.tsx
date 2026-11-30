import { EmptyState } from '@/components/StatusStates/EmptyState'
import { ErrorState } from '@/components/StatusStates/ErrorState'
import { LoadingState } from '@/components/StatusStates/LoadingState'
import type { AnalysisPanelProps } from '@/types/components/analysisPanel'
import { AnalysisResult } from './AnalysisResult'
import { AnalyzingState } from './AnalyzingState'

/** Renders the right view for the current flow state. */
export function AnalysisPanel({ state, onRetry }: AnalysisPanelProps) {
  switch (state.status) {
    case 'idle':
      return <EmptyState />
    case 'extracting':
      return <LoadingState title="Odczytywanie tekstu z PDF…" description={state.fileName} />
    case 'analyzing':
      return <AnalyzingState progress={state.progress} />
    case 'error':
      return <ErrorState message={state.message} onRetry={state.retryable ? onRetry : undefined} />
    case 'success':
      return <AnalysisResult analysis={state.analysis} durationMs={state.durationMs} />
  }
}
