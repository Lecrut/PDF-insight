/** Minimal shape of a Gemini response needed to detect blocked answers (SDK-independent). */
export type GeminiFinishInfo = {
  promptFeedback?: { blockReason?: string }
  candidates?: { finishReason?: string }[]
}
