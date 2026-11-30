import { AnalysisPanel } from '@/components/AnalysisPanel/AnalysisPanel'
import { useAnalysisStore } from '@/stores/analysisStore'

/** Connects the result panel to the analysis store. */
export function AnalysisContainer() {
  const flow = useAnalysisStore((s) => s.flow)
  const retry = useAnalysisStore((s) => s.retry)

  return <AnalysisPanel state={flow} onRetry={retry} />
}
