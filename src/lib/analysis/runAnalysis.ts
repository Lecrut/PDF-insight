import { MAX_CHUNKS } from '@/constants/analysis'
import { MESSAGES } from '@/constants/messages'
import { UserFacingError } from '@/lib/errors/UserFacingError'
import { chunkText } from '@/lib/pdf/chunkText'
import type { Analysis } from '@/types/analysis'
import type { AnalyzeFn } from '@/types/api'
import type { AnalysisProgress, RunAnalysisInput } from '@/types/flow'
import { buildDigest } from './buildDigest'
import { combineAnalyses } from './combineAnalyses'

/**
 * Analyzes a document. Short documents use a single call; long ones are split
 * into chunks analyzed sequentially, then combined with a final digest call.
 */
export async function runAnalysis(
  { fileName, pages, text }: RunAnalysisInput,
  analyze: AnalyzeFn,
  onProgress: (progress: AnalysisProgress) => void = () => {},
  signal?: AbortSignal,
): Promise<Analysis> {
  const chunks = chunkText(text)
  if (chunks.length === 0) throw new UserFacingError(MESSAGES.documentEmpty, false)
  if (chunks.length > MAX_CHUNKS) {
    throw new UserFacingError(MESSAGES.documentTooLong(MAX_CHUNKS), false)
  }
  if (chunks.length === 1) {
    onProgress({ current: 1, total: 1 })
    return analyze({ fileName, pages, text: chunks[0], kind: 'full' }, signal)
  }

  const total = chunks.length + 1
  const partials: Analysis[] = []
  for (const [i, chunk] of chunks.entries()) {
    onProgress({ current: i + 1, total })
    const part = { index: i + 1, total: chunks.length }
    partials.push(await analyze({ fileName, pages, text: chunk, kind: 'part', part }, signal))
  }

  onProgress({ current: total, total })
  const digest = await analyze(
    { fileName, pages, text: buildDigest(partials), kind: 'digest' },
    signal,
  )
  return combineAnalyses(digest, partials)
}
