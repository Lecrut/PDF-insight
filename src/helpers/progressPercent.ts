import type { AnalysisProgress } from '@/types/flow'

/** Progress as an integer percentage (0–100). */
export function progressPercent({ current, total }: AnalysisProgress): number {
  if (total <= 0) return 0
  return Math.min(100, Math.max(0, Math.round((current / total) * 100)))
}
