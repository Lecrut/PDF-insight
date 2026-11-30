import { describe, expect, it } from 'vitest'
import { classifyGeminiError } from '../../../api-proxy/src/gemini/classifyGeminiError'

describe('classifyGeminiError', () => {
  it('zły klucz (400 API_KEY_INVALID) -> 500 SERVER_MISCONFIGURED', () => {
    const message =
      '{"error":{"code":400,"message":"API key not valid.","reason":"API_KEY_INVALID"}}'
    expect(classifyGeminiError(400, message)).toMatchObject({
      status: 500,
      code: 'SERVER_MISCONFIGURED',
    })
  })

  it.each([401, 403])('brak uprawnień (%i) -> SERVER_MISCONFIGURED', (status) => {
    expect(classifyGeminiError(status, '')).toMatchObject({ code: 'SERVER_MISCONFIGURED' })
  })

  it('limit zapytań (429) -> 503 LLM_UNAVAILABLE', () => {
    expect(classifyGeminiError(429, '')).toMatchObject({ status: 503, code: 'LLM_UNAVAILABLE' })
  })

  it('inne błędy -> 502 LLM_UNAVAILABLE', () => {
    expect(classifyGeminiError(500, 'boom')).toMatchObject({ status: 502, code: 'LLM_UNAVAILABLE' })
  })
})
