import { describe, expect, it } from 'vitest'
import { toJsonFileName } from '@/lib/download/toJsonFileName'

describe('toJsonFileName', () => {
  it('zamienia rozszerzenie .pdf na -analiza.json', () => {
    expect(toJsonFileName('Umowa 2024.PDF')).toBe('Umowa 2024-analiza.json')
  })

  it('używa nazwy domyślnej dla pustej nazwy', () => {
    expect(toJsonFileName('.pdf')).toBe('dokument-analiza.json')
  })
})
