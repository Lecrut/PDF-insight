import { describe, expect, it } from 'vitest'
import { toGeminiJsonSchema } from '../../../api-proxy/src/gemini/toGeminiJsonSchema'
import { analysisSchema } from '@/lib/schema/analysisSchema'

function collectKeys(node: unknown, keys = new Set<string>()): Set<string> {
  if (Array.isArray(node)) node.forEach((n) => collectKeys(n, keys))
  else if (typeof node === 'object' && node !== null) {
    for (const [key, value] of Object.entries(node)) {
      keys.add(key)
      if (key === 'properties') Object.values(value as object).forEach((v) => collectKeys(v, keys))
      else collectKeys(value, keys)
    }
  }
  return keys
}

describe('toGeminiJsonSchema', () => {
  const schema = toGeminiJsonSchema(analysisSchema)

  it('usuwa słowa kluczowe nieobsługiwane przez Gemini', () => {
    const keys = collectKeys(schema)
    for (const unsupported of ['$schema', 'pattern', 'minLength', 'exclusiveMinimum', '$ref']) {
      expect(keys).not.toContain(unsupported)
    }
  })

  it('zachowuje strukturę kontraktu (wymagane pola, enum typu dokumentu)', () => {
    expect(schema.required).toEqual([
      'document',
      'summary',
      'keyPoints',
      'entities',
      'amounts',
      'dates',
      'keywords',
    ])
    expect(schema).toMatchObject({
      properties: {
        document: {
          properties: { type: { enum: ['faktura', 'umowa', 'oferta', 'raport', 'inne'] } },
        },
        keyPoints: { type: 'array', minItems: 3, maxItems: 7 },
      },
    })
  })
})
