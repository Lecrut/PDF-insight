import { ApiError } from '@google/genai'
import { HttpError } from '../http/HttpError'
import { classifyGeminiError } from './classifyGeminiError'

/** Maps errors thrown by the Gemini SDK to HTTP errors returned by the proxy. */
export function toHttpError(error: unknown): HttpError {
  if (error instanceof HttpError) return error
  if (error instanceof ApiError) return classifyGeminiError(error.status, error.message)
  return new HttpError(502, 'LLM_UNAVAILABLE', 'Gemini request failed.')
}
