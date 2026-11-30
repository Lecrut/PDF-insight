import { LoadingState } from '@/components/StatusStates/LoadingState'
import { analyzingStatus } from '@/helpers/analyzingStatus'
import type { AnalyzingStateProps } from '@/types/components/analysisPanel'

/** Loading view for the AI step; shows step progress for long (chunked) documents. */
export function AnalyzingState({ progress }: AnalyzingStateProps) {
  const status = analyzingStatus(progress)
  return (
    <LoadingState
      title="Analiza AI w toku…"
      description={status.description}
      progress={status.progress}
    />
  )
}
