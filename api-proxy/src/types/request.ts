import type { z } from 'zod'
import type { analyzeRequestSchema } from '../request/analyzeRequestSchema'

export type AnalyzeRequest = z.infer<typeof analyzeRequestSchema>
