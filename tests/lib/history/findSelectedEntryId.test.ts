import { describe, expect, it } from 'vitest'
import { createHistoryEntry } from '@/lib/history/createHistoryEntry'
import { findSelectedEntryId } from '@/lib/history/findSelectedEntryId'
import { cloneFixture } from '../../support/cloneFixture'

describe('findSelectedEntryId', () => {
  const first = createHistoryEntry(cloneFixture())
  const second = createHistoryEntry(cloneFixture())
  const entries = [first, second]

  it('zwraca id wpisu, którego analiza jest wyświetlana', () => {
    expect(
      findSelectedEntryId(entries, {
        status: 'success',
        analysis: second.analysis,
        durationMs: null,
      }),
    ).toBe(second.id)
  })

  it('zwraca null dla innej analizy lub stanu innego niż success', () => {
    expect(
      findSelectedEntryId(entries, {
        status: 'success',
        analysis: cloneFixture(),
        durationMs: null,
      }),
    ).toBeNull()
    expect(findSelectedEntryId(entries, { status: 'idle' })).toBeNull()
  })
})
