import { HttpError } from '../http/HttpError'

/** Maps a Gemini API error (HTTP status + message) to the proxy's HTTP error. */
export function classifyGeminiError(status: number, message: string): HttpError {
  const invalidKey = status === 401 || status === 403 || message.includes('API_KEY_INVALID')
  if (invalidKey) {
    return new HttpError(500, 'SERVER_MISCONFIGURED', 'Gemini API key is missing or invalid.')
  }
  if (status === 429) {
    return new HttpError(503, 'LLM_UNAVAILABLE', 'Gemini is rate limiting requests.')
  }
  return new HttpError(502, 'LLM_UNAVAILABLE', 'Gemini request failed.')
}
