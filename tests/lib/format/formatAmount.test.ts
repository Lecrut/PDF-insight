import { describe, expect, it } from 'vitest'
import { formatAmount } from '@/lib/format/formatAmount'

// Intl output uses non-breaking spaces – normalize for readable assertions.
const plain = (value: string) => value.replace(/\s/g, ' ')

describe('formatAmount', () => {
  it('formatuje kwoty z walutą ISO 4217 po polsku', () => {
    expect(plain(formatAmount(125000, 'PLN'))).toBe('125 000,00 zł')
    expect(plain(formatAmount(12.5, 'EUR'))).toBe('12,50 €')
  })
})
