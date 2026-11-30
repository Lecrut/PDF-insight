/** Splits a block at the last whitespace before `maxChars` (hard cut if there is none). */
export function splitLongBlock(block: string, maxChars: number): string[] {
  const parts: string[] = []
  let rest = block
  while (rest.length > maxChars) {
    const window = rest.slice(0, maxChars)
    const cut = Math.max(window.lastIndexOf(' '), window.lastIndexOf('\n'))
    const index = cut > maxChars / 2 ? cut : maxChars
    parts.push(rest.slice(0, index).trim())
    rest = rest.slice(index).trim()
  }
  if (rest) parts.push(rest)
  return parts
}
