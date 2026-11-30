import { GoogleGenAI } from '@google/genai'
import { analysisSchema } from '../../../src/lib/schema/analysisSchema'
import { buildUserMessage } from '../prompt/buildUserMessage'
import { SYSTEM_PROMPT } from '../prompt/systemPrompt'
import type { Env } from '../types/env'
import type { CallModel } from '../types/model'
import { DEFAULT_MODEL, MAX_OUTPUT_TOKENS } from './constants'
import { stopReasonOf } from './stopReasonOf'
import { toGeminiJsonSchema } from './toGeminiJsonSchema'
import { toHttpError } from './toHttpError'

const outputSchema = toGeminiJsonSchema(analysisSchema)

/** Creates a model caller backed by the Gemini API with JSON-schema structured output. */
export function createModelCaller(env: Env): CallModel {
  const ai = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY })
  const model = env.MODEL?.trim() || DEFAULT_MODEL

  return async (input) => {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: buildUserMessage(input),
        config: {
          systemInstruction: SYSTEM_PROMPT,
          responseMimeType: 'application/json',
          responseJsonSchema: outputSchema,
          maxOutputTokens: MAX_OUTPUT_TOKENS,
        },
      })
      return { stopReason: stopReasonOf(response), text: response.text ?? '' }
    } catch (error) {
      throw toHttpError(error)
    }
  }
}
