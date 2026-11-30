import { describe, expect, it } from 'vitest'
import { formatPages } from '@/lib/format/formatPages'

describe('formatPages', () => {
  it.each([
    [1, '1 strona'],
    [3, '3 strony'],
    [5, '5 stron'],
    [12, '12 stron'],
    [22, '22 strony'],
  ])('%i -> %s', (pages, expected) => {
    expect(formatPages(pages)).toBe(expected)
  })
})
