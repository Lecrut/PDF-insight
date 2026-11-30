// Shared with api-proxy: use relative imports only (no "@/" alias) in this file.
import type { z } from 'zod'
import type { analysisSchema } from '../lib/schema/analysisSchema'

export type Analysis = z.infer<typeof analysisSchema>
export type AnalysisDocument = Analysis['document']
export type DocumentType = AnalysisDocument['type']
export type AnalysisEntities = Analysis['entities']
export type AmountEntity = AnalysisEntities['amounts'][number]
export type DateEntity = AnalysisEntities['dates'][number]
