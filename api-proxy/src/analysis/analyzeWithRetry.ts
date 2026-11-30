import type { Analysis } from '../../../src/types/analysis'
import { MAX_MODEL_ATTEMPTS } from '../constants'
import { HttpError } from '../http/HttpError'
import type { CallModel } from '../types/model'
import type { AnalyzeRequest } from '../types/request'
import { parseModelReply } from './parseModelReply'

/** Calls the model and validates with Zod; retries once on invalid output. */
export async function analyzeWithRetry(
  callModel: CallModel,
  input: AnalyzeRequest,
): Promise<Analysis> {
  for (let attempt = 1; attempt <= MAX_MODEL_ATTEMPTS; attempt++) {
    const analysis = parseModelReply(await callModel(input), input)
    if (analysis) return analysis
  }
  throw new HttpError(
    502,
    'LLM_INVALID_OUTPUT',
    'The model returned an invalid analysis twice. Please try again.',
  )
}
