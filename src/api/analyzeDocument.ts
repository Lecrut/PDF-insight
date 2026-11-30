import { analysisSchema } from '@/lib/schema/analysisSchema'
import type { AnalyzeFn } from '@/types/api'
import { apiErrorFromCode, invalidResponseError, networkError } from './apiErrors'
import { getAnalyzeUrl } from './getAnalyzeUrl'
import { readErrorCode } from './readErrorCode'

/** Sends text to the API proxy and validates the response with Zod before returning it. */
export const analyzeDocument: AnalyzeFn = async (body, signal) => {
  const url = getAnalyzeUrl()

  let response: Response
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal,
    })
  } catch (error) {
    if (signal?.aborted) throw error
    throw networkError()
  }

  if (!response.ok) {
    throw apiErrorFromCode(await readErrorCode(response), response.status)
  }

  let json: unknown
  try {
    json = await response.json()
  } catch {
    throw invalidResponseError()
  }

  const result = analysisSchema.safeParse(json)
  if (!result.success) throw invalidResponseError()
  return result.data
}
