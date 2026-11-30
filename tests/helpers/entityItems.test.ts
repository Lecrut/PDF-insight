import { describe, expect, it } from 'vitest'
import { amountsToItems, datesToItems, namesToItems } from '@/helpers/entityItems'

const plain = (value: string) => value.replace(/\s/g, ' ')

describe('entityItems', () => {
  it('mapuje kwoty na sformatowane wiersze z kontekstem', () => {
    const [item] = amountsToItems([{ value: 15000, currency: 'PLN', context: 'Zaliczka' }])
    expect(plain(item.primary)).toBe('15 000,00 zł')
    expect(item.secondary).toBe('Zaliczka')
  })

  it('mapuje daty na polski format', () => {
    const [item] = datesToItems([{ date: '2024-03-15', context: 'Podpisanie' }])
    expect(item).toMatchObject({ primary: '15 marca 2024', secondary: 'Podpisanie' })
  })

  it('mapuje nazwy na unikalne klucze', () => {
    const items = namesToItems(['Anna', 'Anna'])
    expect(items.map((i) => i.primary)).toEqual(['Anna', 'Anna'])
    expect(new Set(items.map((i) => i.key)).size).toBe(2)
  })
})
