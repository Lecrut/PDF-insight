import { MAX_BODY_BYTES } from '../constants'
import { HttpError } from '../http/HttpError'
import type { AnalyzeRequest } from '../types/request'
import { analyzeRequestSchema } from './analyzeRequestSchema'

const tooLarge = () => new HttpError(413, 'PAYLOAD_TOO_LARGE', 'Request body too large.')

/** Reads and validates the request body, enforcing the payload size limit. */
export async function parseAnalyzeRequest(request: Request): Promise<AnalyzeRequest> {
  const declaredLength = Number(request.headers.get('Content-Length') ?? '0')
  if (declaredLength > MAX_BODY_BYTES) throw tooLarge()

  const raw = await request.text()
  if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) throw tooLarge()

  let json: unknown
  try {
    json = JSON.parse(raw)
  } catch {
    throw new HttpError(400, 'INVALID_REQUEST', 'Body must be valid JSON.')
  }

  const result = analyzeRequestSchema.safeParse(json)
  if (!result.success) throw new HttpError(400, 'INVALID_REQUEST', 'Invalid request body.')
  return result.data
}
