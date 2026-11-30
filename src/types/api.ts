import type { Analysis } from './analysis'

/** full = whole document, part = one chunk, digest = combine partial analyses. */
export type AnalyzeKind = 'full' | 'part' | 'digest'

export type AnalyzeRequestBody = {
  fileName: string
  pages: number
  text: string
  kind: AnalyzeKind
  part?: { index: number; total: number }
}

export type AnalyzeFn = (body: AnalyzeRequestBody, signal?: AbortSignal) => Promise<Analysis>

/** Error codes returned by the API proxy. */
export type ApiErrorCode =
  | 'ORIGIN_NOT_ALLOWED'
  | 'INVALID_REQUEST'
  | 'PAYLOAD_TOO_LARGE'
  | 'RATE_LIMITED'
  | 'LLM_REFUSED'
  | 'LLM_INVALID_OUTPUT'
  | 'LLM_UNAVAILABLE'
  | 'SERVER_MISCONFIGURED'

export type ApiErrorMessage = { message: string; retryable: boolean }
