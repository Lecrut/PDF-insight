import type { Analysis } from './analysis'

export type AnalysisProgress = { current: number; total: number }

export type FlowState =
  | { status: 'idle' }
  | { status: 'extracting'; fileName: string }
  | { status: 'analyzing'; fileName: string; progress: AnalysisProgress | null }
  /** durationMs: time from upload to result; null when shown from history. */
  | { status: 'success'; analysis: Analysis; durationMs: number | null }
  | { status: 'error'; message: string; retryable: boolean }

export type FlowStatus = FlowState['status']

export type FlowAction =
  | { type: 'start'; fileName: string }
  | { type: 'extracted' }
  | { type: 'progress'; progress: AnalysisProgress }
  | { type: 'succeeded'; analysis: Analysis; durationMs: number | null }
  | { type: 'failed'; message: string; retryable: boolean }
  | { type: 'reset' }

export type RunAnalysisInput = {
  fileName: string
  pages: number
  text: string
}
