import type { AnalysisProgress } from '@/types/flow'

export type LoadingStateProps = {
  title: string
  description?: string
  /** Optional determinate progress, e.g. { current: 2, total: 5 }. */
  progress?: AnalysisProgress
}

export type EmptyStateProps = {
  title?: string
  description?: string
}

export type ErrorStateProps = {
  message: string
  title?: string
  /** When provided, a "Spróbuj ponownie" button is shown. */
  onRetry?: () => void
}
