import { describe, expect, it } from 'vitest'
import { createHistoryEntry } from '@/lib/history/createHistoryEntry'
import { historyEntrySchema } from '@/lib/history/historyEntrySchema'
import { analysisFixture } from '../../fixtures/analysisFixture'

describe('createHistoryEntry', () => {
  it('tworzy poprawny wpis z datą ISO i unikalnym id', () => {
    const now = new Date('2024-01-02T10:00:00Z')
    const a = createHistoryEntry(analysisFixture, now)
    const b = createHistoryEntry(analysisFixture, now)

    expect(a.createdAt).toBe('2024-01-02T10:00:00.000Z')
    expect(a.analysis).toBe(analysisFixture)
    expect(a.id).not.toBe(b.id)
    expect(historyEntrySchema.safeParse(a).success).toBe(true)
  })
})
