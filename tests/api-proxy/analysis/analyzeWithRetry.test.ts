import { describe, expect, it, vi } from 'vitest'
import { analyzeWithRetry } from '../../../api-proxy/src/analysis/analyzeWithRetry'
import { HttpError } from '../../../api-proxy/src/http/HttpError'
import type { CallModel, ModelReply } from '../../../api-proxy/src/types/model'
import type { AnalyzeRequest } from '../../../api-proxy/src/types/request'
import { analysisFixture } from '../../fixtures/analysisFixture'

const input: AnalyzeRequest = { fileName: 'plik.pdf', pages: 2, text: 'Treść', kind: 'full' }
const valid: ModelReply = { stopReason: 'STOP', text: JSON.stringify(analysisFixture) }
const invalid: ModelReply = { stopReason: 'STOP', text: '{"summary": 1}' }

describe('analyzeWithRetry', () => {
  it('zwraca analizę z nadpisanymi metadanymi pliku', async () => {
    const callModel = vi.fn<CallModel>().mockResolvedValue(valid)
    const result = await analyzeWithRetry(callModel, input)
    expect(callModel).toHaveBeenCalledTimes(1)
    expect(result.document.fileName).toBe('plik.pdf')
    expect(result.document.pages).toBe(2)
  })

  it('ponawia raz po niepoprawnej odpowiedzi i zwraca poprawny wynik', async () => {
    const callModel = vi.fn<CallModel>().mockResolvedValueOnce(invalid).mockResolvedValueOnce(valid)
    await expect(analyzeWithRetry(callModel, input)).resolves.toBeDefined()
    expect(callModel).toHaveBeenCalledTimes(2)
  })

  it('po dwóch błędnych odpowiedziach rzuca 502 LLM_INVALID_OUTPUT', async () => {
    const callModel = vi.fn<CallModel>().mockResolvedValue({ stopReason: 'STOP', text: 'nie json' })
    await expect(analyzeWithRetry(callModel, input)).rejects.toMatchObject({
      status: 502,
      code: 'LLM_INVALID_OUTPUT',
    })
    expect(callModel).toHaveBeenCalledTimes(2)
  })

  it('nie ponawia po odmowie modelu (422)', async () => {
    const callModel = vi.fn<CallModel>().mockResolvedValue({ stopReason: 'refusal', text: '' })
    await expect(analyzeWithRetry(callModel, input)).rejects.toBeInstanceOf(HttpError)
    expect(callModel).toHaveBeenCalledTimes(1)
  })
})
