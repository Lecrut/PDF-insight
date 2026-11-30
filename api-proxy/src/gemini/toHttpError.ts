import { ApiError } from '@google/genai'
import { HttpError } from '../http/HttpError'

/** Maps Gemini SDK errors to HTTP errors returned by the proxy. */
export function toHttpError(error: unknown): HttpError {
  if (error instanceof HttpError) return error
  if (error instanceof ApiError) {
    if (error.status === 401 || error.status === 403) {
      return new HttpError(500, 'SERVER_MISCONFIGURED', 'LLM provider credentials are invalid.')
    }
    if (error.status === 429) {
      return new HttpError(503, 'LLM_UNAVAILABLE', 'LLM provider is rate limiting requests.')
    }
  }
  return new HttpError(502, 'LLM_UNAVAILABLE', 'LLM provider request failed.')
}
