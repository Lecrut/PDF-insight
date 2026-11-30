import { describe, expect, it } from 'vitest'
import { chunkText } from '@/lib/pdf/chunkText'

describe('chunkText', () => {
  it('zwraca pustą tablicę dla pustego tekstu', () => {
    expect(chunkText('   \n ')).toEqual([])
  })

  it('zwraca jeden fragment dla krótkiego tekstu', () => {
    expect(chunkText('  Krótki tekst.  ', 100)).toEqual(['Krótki tekst.'])
  })

  it('łączy akapity, nie przekraczając limitu', () => {
    const text = ['a'.repeat(40), 'b'.repeat(40), 'c'.repeat(40)].join('\n\n')
    expect(chunkText(text, 90)).toEqual([`${'a'.repeat(40)}\n\n${'b'.repeat(40)}`, 'c'.repeat(40)])
  })

  it('zachowuje pojedyncze nowe linie wewnątrz akapitu', () => {
    const chunks = chunkText(`linia 1\nlinia 2\n\n${'x'.repeat(50)}`, 30)
    expect(chunks[0]).toBe('linia 1\nlinia 2')
  })

  it('dzieli zbyt długi akapit, nie przekraczając limitu', () => {
    const words = Array.from({ length: 50 }, (_, i) => `słowo${i}`).join(' ')
    const chunks = chunkText(words, 60)
    expect(chunks.every((c) => c.length <= 60)).toBe(true)
    expect(chunks.join(' ')).toBe(words)
  })
})
