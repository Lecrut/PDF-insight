import { describe, expect, it } from 'vitest'
import { countSentences } from '@/lib/text/countSentences'

describe('countSentences', () => {
  it('nie dzieli zdań na skrótach', () => {
    expect(countSentences('Firma ABC Sp. z o.o. dostarcza np. laptopy. To drugie zdanie!')).toBe(2)
  })

  it('zwraca 0 dla pustego tekstu', () => {
    expect(countSentences('   ')).toBe(0)
  })
})
