import type { GeminiFinishInfo } from '../types/gemini'
import { BLOCKED_FINISH_REASONS } from './constants'

/** Normalizes Gemini's finish state: blocked answers become 'refusal'. */
export function stopReasonOf(response: GeminiFinishInfo): string | null {
  if (response.promptFeedback?.blockReason) return 'refusal'
  const finishReason = response.candidates?.[0]?.finishReason ?? null
  return finishReason && BLOCKED_FINISH_REASONS.has(finishReason) ? 'refusal' : finishReason
}
