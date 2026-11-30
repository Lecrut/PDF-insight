import { analyzeWithRetry } from '../analysis/analyzeWithRetry'
import { createModelCaller } from '../gemini/createModelCaller'
import { HttpError } from '../http/HttpError'
import { errorResponse, jsonResponse } from '../http/responses'
import { parseAnalyzeRequest } from '../request/parseAnalyzeRequest'
import type { Env } from '../types/env'

/** POST /analyze: validate body -> call LLM (with retry) -> JSON response. */
export async function handleAnalyze(
  request: Request,
  env: Env,
  cors: Record<string, string>,
): Promise<Response> {
  if (!env.GEMINI_API_KEY) {
    return errorResponse(500, 'SERVER_MISCONFIGURED', 'Missing API key.', cors)
  }
  try {
    const input = await parseAnalyzeRequest(request)
    const analysis = await analyzeWithRetry(createModelCaller(env), input)
    return jsonResponse(200, analysis, cors)
  } catch (error) {
    if (error instanceof HttpError) {
      return errorResponse(error.status, error.code, error.message, cors)
    }
    return errorResponse(500, 'LLM_UNAVAILABLE', 'Unexpected error.', cors)
  }
}
