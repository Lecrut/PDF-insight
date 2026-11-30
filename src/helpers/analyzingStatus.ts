import type { AnalyzingStatus } from '@/types/components/analysisPanel'
import type { AnalysisProgress } from '@/types/flow'

/** Text and optional progress bar data for the "AI analysis in progress" view. */
export function analyzingStatus(progress: AnalysisProgress | null): AnalyzingStatus {
  if (progress !== null && progress.total > 1) {
    return {
      description: `Długi dokument – krok ${progress.current} z ${progress.total}`,
      progress,
    }
  }
  return { description: 'To może potrwać do kilkudziesięciu sekund.' }
}
