import { describe, expect, it } from 'vitest'
import { splitLongBlock } from '@/lib/pdf/splitLongBlock'

describe('splitLongBlock', () => {
  it('tnie na ostatniej spacji przed limitem', () => {
    expect(splitLongBlock('aaaa bbbb cccc', 10)).toEqual(['aaaa bbbb', 'cccc'])
  })

  it('tnie na znaku nowej linii', () => {
    expect(splitLongBlock('aaaaaa\nbbbbbb', 10)).toEqual(['aaaaaa', 'bbbbbb'])
  })

  it('tnie twardo tekst bez białych znaków', () => {
    expect(splitLongBlock('x'.repeat(250), 100).map((p) => p.length)).toEqual([100, 100, 50])
  })
})
