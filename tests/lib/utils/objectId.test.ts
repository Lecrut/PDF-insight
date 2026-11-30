import { describe, expect, it } from 'vitest'
import { objectId } from '@/lib/utils/objectId'

describe('objectId', () => {
  it('zwraca to samo id dla tego samego obiektu', () => {
    const value = {}
    expect(objectId(value)).toBe(objectId(value))
  })

  it('zwraca różne id dla różnych obiektów (nawet o tej samej treści)', () => {
    expect(objectId({ a: 1 })).not.toBe(objectId({ a: 1 }))
  })
})
