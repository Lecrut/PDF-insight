import type { Analysis } from './analysis'
import type { AnalyzeFn } from './api'
import type { FlowState } from './flow'
import type { HistoryEntry, HistoryStorage } from './history'
import type { PdfTextResult, PdfValidationResult } from './pdf'

export type AnalysisStoreDeps = {
  validate: (file: File) => PdfValidationResult
  extract: (file: File) => Promise<PdfTextResult>
  analyze: AnalyzeFn
  onSuccess?: (analysis: Analysis) => void
  /** Clock in milliseconds (injectable for tests). Defaults to performance.now. */
  now?: () => number
}

export type AnalysisStore = {
  flow: FlowState
  /** Validate PDF -> extract text -> AI analysis. Cancels a running analysis. */
  start: (file: File) => Promise<void>
  /** Re-runs the last file. */
  retry: () => void
  /** Shows an existing analysis (e.g. from history) without calling the API. */
  show: (analysis: Analysis) => void
}

export type HistoryStoreDeps = {
  storage: HistoryStorage | null
}

export type HistoryStore = {
  entries: HistoryEntry[]
  add: (analysis: Analysis) => HistoryEntry
  clear: () => void
}
