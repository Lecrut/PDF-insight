import { describe, expect, it } from 'vitest'
import { analysisFlowReducer, initialFlowState } from '@/lib/flow/analysisFlowReducer'
import type { FlowState } from '@/types/flow'
import { analysisFixture } from '../../fixtures/analysisFixture'

describe('analysisFlowReducer', () => {
  it('przechodzi idle -> extracting -> analyzing -> success', () => {
    let state: FlowState = initialFlowState
    state = analysisFlowReducer(state, { type: 'start', fileName: 'a.pdf' })
    expect(state).toEqual({ status: 'extracting', fileName: 'a.pdf' })

    state = analysisFlowReducer(state, { type: 'extracted' })
    expect(state).toEqual({ status: 'analyzing', fileName: 'a.pdf', progress: null })

    state = analysisFlowReducer(state, { type: 'progress', progress: { current: 1, total: 3 } })
    expect(state).toMatchObject({ progress: { current: 1, total: 3 } })

    state = analysisFlowReducer(state, {
      type: 'succeeded',
      analysis: analysisFixture,
      durationMs: 4200,
    })
    expect(state).toEqual({ status: 'success', analysis: analysisFixture, durationMs: 4200 })
  })

  it('ignoruje postęp i "extracted" poza właściwym stanem', () => {
    const progress = { type: 'progress', progress: { current: 1, total: 2 } } as const
    expect(analysisFlowReducer(initialFlowState, progress)).toBe(initialFlowState)
    expect(analysisFlowReducer(initialFlowState, { type: 'extracted' })).toBe(initialFlowState)
  })

  it('zapisuje błąd i wraca do idle po reset', () => {
    const state = analysisFlowReducer(initialFlowState, {
      type: 'failed',
      message: 'Błąd',
      retryable: true,
    })
    expect(state).toEqual({ status: 'error', message: 'Błąd', retryable: true })
    expect(analysisFlowReducer(state, { type: 'reset' })).toEqual(initialFlowState)
  })
})
