import { describe, expect, it } from 'vitest'
import { readErrorCode } from '@/api/readErrorCode'

describe('readErrorCode', () => {
  it('odczytuje kod z ciała błędu proxy', async () => {
    const response = new Response(JSON.stringify({ error: { code: 'LLM_REFUSED', message: 'x' } }))
    await expect(readErrorCode(response)).resolves.toBe('LLM_REFUSED')
  })

  it.each(['nie json', '{"error":"tekst"}', '{"error":{"code":5}}', 'null'])(
    'zwraca undefined dla %s',
    async (raw) => {
      await expect(readErrorCode(new Response(raw))).resolves.toBeUndefined()
    },
  )
})
