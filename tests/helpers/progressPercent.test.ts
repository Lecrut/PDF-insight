import { describe, expect, it } from 'vitest'
import { progressPercent } from '@/helpers/progressPercent'

describe('progressPercent', () => {
  it.each([
    [{ current: 1, total: 4 }, 25],
    [{ current: 2, total: 3 }, 67],
    [{ current: 4, total: 4 }, 100],
    [{ current: 1, total: 0 }, 0],
    [{ current: 5, total: 4 }, 100],
  ])('%o -> %i%%', (progress, expected) => {
    expect(progressPercent(progress)).toBe(expected)
  })
})
