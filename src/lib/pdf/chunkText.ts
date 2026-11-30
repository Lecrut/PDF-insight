import { CHUNK_SIZE } from '@/constants/pdf'
import { splitLongBlock } from './splitLongBlock'

/**
 * Splits long text into chunks of at most `maxChars`, keeping paragraphs
 * (separated by blank lines) together whenever possible.
 */
export function chunkText(text: string, maxChars: number = CHUNK_SIZE): string[] {
  const trimmed = text.trim()
  if (!trimmed) return []
  if (trimmed.length <= maxChars) return [trimmed]

  const paragraphs = trimmed
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .flatMap((p) => (p.length > maxChars ? splitLongBlock(p, maxChars) : [p]))

  const chunks: string[] = []
  let current = ''
  for (const paragraph of paragraphs) {
    const candidate = current ? `${current}\n\n${paragraph}` : paragraph
    if (candidate.length > maxChars) {
      chunks.push(current)
      current = paragraph
    } else {
      current = candidate
    }
  }
  if (current) chunks.push(current)
  return chunks
}
