import { describe, expect, it } from 'vitest'
import { normalizeText } from '@/lib/text/normalizeText'

describe('normalizeText', () => {
  it('przycina i zamienia na małe litery (z polskimi znakami)', () => {
    expect(normalizeText('  ŁÓDŹ S.A. ')).toBe('łódź s.a.')
  })
})
