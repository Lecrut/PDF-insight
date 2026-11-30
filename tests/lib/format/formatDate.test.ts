import { describe, expect, it } from 'vitest'
import { formatDate } from '@/lib/format/formatDate'

describe('formatDate', () => {
  it('formatuje datę ISO 8601 po polsku', () => {
    expect(formatDate('2024-03-15')).toBe('15 marca 2024')
  })

  it('zwraca surową wartość dla niepoprawnej daty', () => {
    expect(formatDate('nie-data')).toBe('nie-data')
  })
})
