import type { FlowState } from '@/types/flow'

/** True while a file is being extracted or analyzed. */
export const isBusy = (state: FlowState): boolean =>
  state.status === 'extracting' || state.status === 'analyzing'
