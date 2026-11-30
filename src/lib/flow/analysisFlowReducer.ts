import type { FlowAction, FlowState } from '@/types/flow'

export const initialFlowState: FlowState = { status: 'idle' }

/** Pure state machine: idle -> extracting -> analyzing -> success | error. */
export function analysisFlowReducer(state: FlowState, action: FlowAction): FlowState {
  switch (action.type) {
    case 'start':
      return { status: 'extracting', fileName: action.fileName }
    case 'extracted':
      return state.status === 'extracting'
        ? { status: 'analyzing', fileName: state.fileName, progress: null }
        : state
    case 'progress':
      return state.status === 'analyzing' ? { ...state, progress: action.progress } : state
    case 'succeeded':
      return { status: 'success', analysis: action.analysis, durationMs: action.durationMs }
    case 'failed':
      return { status: 'error', message: action.message, retryable: action.retryable }
    case 'reset':
      return initialFlowState
  }
}
