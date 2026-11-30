import { analysisSchema } from '../../../src/lib/schema/analysisSchema'
import type { Analysis } from '../../../src/types/analysis'
import { HttpError } from '../http/HttpError'
import type { ModelReply } from '../types/model'
import type { AnalyzeRequest } from '../types/request'

/** Validates the raw model reply. Returns null when the output is not schema-valid. */
export function parseModelReply(reply: ModelReply, input: AnalyzeRequest): Analysis | null {
  if (reply.stopReason === 'refusal') {
    throw new HttpError(422, 'LLM_REFUSED', 'The model declined to analyze this document.')
  }

  let json: unknown
  try {
    json = JSON.parse(reply.text)
  } catch {
    return null
  }

  const result = analysisSchema.safeParse(json)
  if (!result.success) return null

  // Metadata known to the client is authoritative – never trust the model for it.
  return {
    ...result.data,
    document: { ...result.data.document, fileName: input.fileName, pages: input.pages },
  }
}
