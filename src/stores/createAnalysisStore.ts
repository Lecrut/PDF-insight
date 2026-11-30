import { createStore } from 'zustand/vanilla'
import { runAnalysis } from '@/lib/analysis/runAnalysis'
import { analysisFlowReducer, initialFlowState } from '@/lib/flow/analysisFlowReducer'
import { toFailedAction } from '@/lib/flow/toFailedAction'
import type { FlowAction } from '@/types/flow'
import type { AnalysisStore, AnalysisStoreDeps } from '@/types/stores'

/** Analysis flow store: validate PDF -> extract text -> AI analysis -> result / error. */
export function createAnalysisStore({
  validate,
  extract,
  analyze,
  onSuccess,
  now = () => performance.now(),
}: AnalysisStoreDeps) {
  // Non-reactive runtime state (not part of the rendered state).
  let lastFile: File | null = null
  let controller: AbortController | null = null

  return createStore<AnalysisStore>()((set, get) => {
    const dispatch = (action: FlowAction) =>
      set((state) => ({ flow: analysisFlowReducer(state.flow, action) }))

    return {
      flow: initialFlowState,

      start: async (file) => {
        controller?.abort()
        const current = new AbortController()
        controller = current
        lastFile = file
        const { signal } = current

        const validation = validate(file)
        if (!validation.ok) {
          dispatch({ type: 'failed', message: validation.error, retryable: false })
          return
        }

        dispatch({ type: 'start', fileName: file.name })
        const startedAt = now() // measures what the user waits for: extraction + AI analysis
        try {
          const { text, pages } = await extract(file)
          if (signal.aborted) return
          dispatch({ type: 'extracted' })

          const analysis = await runAnalysis(
            { fileName: file.name, pages, text },
            analyze,
            (progress) => {
              if (!signal.aborted) dispatch({ type: 'progress', progress })
            },
            signal,
          )
          if (signal.aborted) return
          dispatch({ type: 'succeeded', analysis, durationMs: now() - startedAt })
          onSuccess?.(analysis)
        } catch (error) {
          if (!signal.aborted) dispatch(toFailedAction(error))
        }
      },

      retry: () => {
        if (lastFile) void get().start(lastFile)
      },

      show: (analysis) => {
        controller?.abort()
        dispatch({ type: 'succeeded', analysis, durationMs: null })
      },
    }
  })
}
