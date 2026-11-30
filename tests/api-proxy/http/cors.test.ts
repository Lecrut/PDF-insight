import { describe, expect, it } from 'vitest'
import { corsHeaders, isOriginAllowed, parseAllowedOrigins } from '../../../api-proxy/src/http/cors'

describe('CORS', () => {
  const allowed = parseAllowedOrigins(' https://user.github.io/ , http://localhost:5173')

  it('parsuje listę originów i usuwa końcowe ukośniki', () => {
    expect(allowed).toEqual(['https://user.github.io', 'http://localhost:5173'])
  })

  it('wpuszcza tylko dozwolone originy', () => {
    expect(isOriginAllowed('https://user.github.io', allowed)).toBe(true)
    expect(isOriginAllowed('https://evil.example', allowed)).toBe(false)
    expect(isOriginAllowed(null, allowed)).toBe(false)
  })

  it('nigdy nie zwraca wildcard *', () => {
    expect(corsHeaders('https://user.github.io')['Access-Control-Allow-Origin']).toBe(
      'https://user.github.io',
    )
  })
})
