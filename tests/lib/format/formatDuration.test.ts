import { describe, expect, it } from 'vitest'
import { formatDuration } from '@/lib/format/formatDuration'

describe('formatDuration', () => {
  it.each([
    [7400, '7,4 s'],
    [12_000, '12 s'],
    [450, '0,5 s'],
    [59_900, '59,9 s'],
    [65_000, '1 min 05 s'],
    [-5, '0 s'],
  ])('%i ms -> %s', (ms, expected) => {
    expect(formatDuration(ms)).toBe(expected)
  })
})
