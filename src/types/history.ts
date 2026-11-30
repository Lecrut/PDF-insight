import type { z } from 'zod'
import type { historyEntrySchema } from '@/lib/history/historyEntrySchema'

export type HistoryEntry = z.infer<typeof historyEntrySchema>

/** Subset of the Web Storage API used by the history (injectable for tests). */
export type HistoryStorage = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>
