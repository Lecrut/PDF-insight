import { LoadingState } from '@/components/StatusStates/LoadingState'
import type { AnalyzingStateProps } from './AnalysisPanel.types'

/** Loading view for the AI step; shows step progress for long (chunked) documents. */
export function AnalyzingState({ progress }: AnalyzingStateProps) {
  const multiStep = progress !== null && progress.total > 1
  return (
    <LoadingState
      title="Analiza AI w toku…"
      description={
        multiStep
          ? `Długi dokument – krok ${progress.current} z ${progress.total}`
          : 'To może potrwać do kilkudziesięciu sekund.'
      }
      progress={multiStep ? progress : undefined}
    />
  )
}
