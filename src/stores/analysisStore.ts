import { useStore } from 'zustand'
import { analyzeDocument } from '@/api/analyzeDocument'
import { extractPdfTextLazy } from '@/lib/pdf/extractPdfTextLazy'
import { validatePdfFile } from '@/lib/pdf/validatePdfFile'
import type { AnalysisStore } from '@/types/stores'
import { createAnalysisStore } from './createAnalysisStore'
import { historyStore } from './historyStore'

/** App-wide analysis store instance; successful analyses are saved to history. */
export const analysisStore = createAnalysisStore({
  validate: validatePdfFile,
  extract: extractPdfTextLazy,
  analyze: analyzeDocument,
  onSuccess: (analysis) => historyStore.getState().add(analysis),
})

export const useAnalysisStore = <T>(selector: (state: AnalysisStore) => T): T =>
  useStore(analysisStore, selector)
