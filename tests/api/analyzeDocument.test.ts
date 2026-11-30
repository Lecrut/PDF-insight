import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { analyzeDocument } from '@/api/analyzeDocument'
import { UserFacingError } from '@/lib/errors/UserFacingError'
import type { AnalyzeRequestBody } from '@/types/api'
import { analysisFixture } from '../fixtures/analysisFixture'

const body: AnalyzeRequestBody = { fileName: 'a.pdf', pages: 1, text: 'Tekst', kind: 'full' }

function mockFetch(response: Response | Error) {
  const fetchMock = vi.fn(() =>
    response instanceof Error ? Promise.reject(response) : Promise.resolve(response),
  )
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } })

describe('analyzeDocument', () => {
  beforeEach(() => vi.stubEnv('VITE_API_URL', 'https://proxy.test/'))
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
  })

  it('wysyła POST na /analyze i zwraca zwalidowaną analizę', async () => {
    const fetchMock = mockFetch(json(analysisFixture))
    await expect(analyzeDocument(body)).resolves.toEqual(analysisFixture)
    expect(fetchMock).toHaveBeenCalledWith(
      'https://proxy.test/analyze',
      expect.objectContaining({ method: 'POST', body: JSON.stringify(body) }),
    )
  })

  it('odrzuca odpowiedź niezgodną ze schematem', async () => {
    mockFetch(json({ ...analysisFixture, summary: 'Za krótko.' }))
    await expect(analyzeDocument(body)).rejects.toThrow('niezgodne z oczekiwanym formatem')
  })

  it('mapuje kod błędu proxy na polski komunikat', async () => {
    mockFetch(json({ error: { code: 'RATE_LIMITED', message: 'Too many' } }, 429))
    await expect(analyzeDocument(body)).rejects.toMatchObject({
      message: expect.stringContaining('zbyt wiele zapytań'),
      retryable: true,
    })
  })

  it('obsługuje nieznany błąd HTTP', async () => {
    mockFetch(new Response('oops', { status: 500 }))
    await expect(analyzeDocument(body)).rejects.toThrow('HTTP 500')
  })

  it('zgłasza błąd sieci jako UserFacingError', async () => {
    mockFetch(new TypeError('Failed to fetch'))
    await expect(analyzeDocument(body)).rejects.toBeInstanceOf(UserFacingError)
  })

  it('zgłasza brak konfiguracji VITE_API_URL', async () => {
    vi.stubEnv('VITE_API_URL', '')
    await expect(analyzeDocument(body)).rejects.toThrow('VITE_API_URL')
  })
})
