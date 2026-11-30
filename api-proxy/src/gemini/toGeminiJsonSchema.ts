import { z } from 'zod'
import { SUPPORTED_SCHEMA_KEYWORDS } from './constants'

function pickSupported(node: unknown): unknown {
  if (Array.isArray(node)) return node.map(pickSupported)
  if (typeof node !== 'object' || node === null) return node

  const result: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(node)) {
    if (!SUPPORTED_SCHEMA_KEYWORDS.has(key)) continue
    if (key === 'properties' && typeof value === 'object' && value !== null) {
      // Property names are data, not keywords – keep all of them.
      result[key] = Object.fromEntries(
        Object.entries(value).map(([name, schema]) => [name, pickSupported(schema)]),
      )
    } else {
      result[key] = key === 'enum' || key === 'required' ? value : pickSupported(value)
    }
  }
  return result
}

/**
 * Converts a Zod schema into a JSON Schema accepted by Gemini (`responseJsonSchema`).
 * Constraints Gemini can't enforce (pattern, minLength, refinements…) are still
 * checked afterwards by Zod in the proxy.
 */
export function toGeminiJsonSchema(schema: z.ZodType): Record<string, unknown> {
  const jsonSchema = z.toJSONSchema(schema, { io: 'output', unrepresentable: 'any' })
  return pickSupported(jsonSchema) as Record<string, unknown>
}
