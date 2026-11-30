import { z } from 'zod'
import { analysisSchema } from '@/lib/schema/analysisSchema'

export const historyEntrySchema = z.object({
  id: z.string().min(1),
  createdAt: z.iso.datetime(),
  analysis: analysisSchema,
})
