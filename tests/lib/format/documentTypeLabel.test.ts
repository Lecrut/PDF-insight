import { describe, expect, it } from 'vitest'
import { documentTypeLabel } from '@/lib/format/documentTypeLabel'

describe('documentTypeLabel', () => {
  it('zwraca polskie etykiety typów dokumentów', () => {
    expect(documentTypeLabel('faktura')).toBe('Faktura')
    expect(documentTypeLabel('inne')).toBe('Inny dokument')
  })
})
