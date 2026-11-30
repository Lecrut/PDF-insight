import { describe, expect, it } from 'vitest'
import { isBusy } from '@/lib/flow/isBusy'
import { analysisFixture } from '../../fixtures/analysisFixture'

describe('isBusy', () => {
  it('true podczas ekstrakcji i analizy', () => {
    expect(isBusy({ status: 'extracting', fileName: 'a.pdf' })).toBe(true)
    expect(isBusy({ status: 'analyzing', fileName: 'a.pdf', progress: null })).toBe(true)
  })

  it('false w pozostałych stanach', () => {
    expect(isBusy({ status: 'idle' })).toBe(false)
    expect(isBusy({ status: 'success', analysis: analysisFixture, durationMs: null })).toBe(false)
    expect(isBusy({ status: 'error', message: 'x', retryable: true })).toBe(false)
  })
})
