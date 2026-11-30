import { describe, expect, it } from 'vitest'
import { MAX_BODY_BYTES } from '../../../api-proxy/src/constants'
import { parseAnalyzeRequest } from '../../../api-proxy/src/request/parseAnalyzeRequest'

function post(body: string, headers: Record<string, string> = {}): Request {
  return new Request('https://proxy.test/analyze', { method: 'POST', body, headers })
}

describe('parseAnalyzeRequest', () => {
  it('akceptuje poprawne żądanie i ustawia domyślny kind', async () => {
    const result = await parseAnalyzeRequest(
      post(JSON.stringify({ fileName: 'a.pdf', pages: 1, text: 'Tekst' })),
    )
    expect(result).toEqual({ fileName: 'a.pdf', pages: 1, text: 'Tekst', kind: 'full' })
  })

  it('odrzuca niepoprawny JSON (400)', async () => {
    await expect(parseAnalyzeRequest(post('{'))).rejects.toMatchObject({ status: 400 })
  })

  it('odrzuca brak tekstu (400)', async () => {
    await expect(
      parseAnalyzeRequest(post(JSON.stringify({ fileName: 'a.pdf', pages: 1, text: '  ' }))),
    ).rejects.toMatchObject({ code: 'INVALID_REQUEST' })
  })

  it('wymaga pola part dla kind=part', async () => {
    const body = JSON.stringify({ fileName: 'a.pdf', pages: 1, text: 'x', kind: 'part' })
    await expect(parseAnalyzeRequest(post(body))).rejects.toMatchObject({ status: 400 })
  })

  it('odrzuca zbyt duży payload po nagłówku Content-Length (413)', async () => {
    const request = post('{}', { 'Content-Length': String(MAX_BODY_BYTES + 1) })
    await expect(parseAnalyzeRequest(request)).rejects.toMatchObject({ status: 413 })
  })

  it('odrzuca zbyt duży payload po faktycznym rozmiarze (413)', async () => {
    const body = JSON.stringify({ fileName: 'a.pdf', pages: 1, text: 'ą'.repeat(MAX_BODY_BYTES) })
    await expect(parseAnalyzeRequest(post(body))).rejects.toMatchObject({
      code: 'PAYLOAD_TOO_LARGE',
    })
  })
})
