import { ANALYSIS_TIME_TARGET_MS } from '@/constants/analysis'
import { formatDuration } from '@/lib/format/formatDuration'
import type { DurationStatus } from '@/types/components/analysisPanel'

/** Label and color for the analysis time badge (green within the 30 s target). */
export function durationStatus(durationMs: number): DurationStatus {
  return {
    label: `Czas analizy: ${formatDuration(durationMs)}`,
    withinTarget: durationMs <= ANALYSIS_TIME_TARGET_MS,
  }
}
