import { describe, expect, it, vi } from 'vitest'
import { MESSAGES } from '@/constants/messages'
import { PdfExtractionError } from '@/lib/errors/PdfExtractionError'
import { UserFacingError } from '@/lib/errors/UserFacingError'
import { createAnalysisStore } from '@/stores/createAnalysisStore'
import type { AnalyzeFn } from '@/types/api'
import type { AnalysisStoreDeps } from '@/types/stores'
import { analysisFixture } from '../fixtures/analysisFixture'

const file = new File(['%PDF'], 'umowa.pdf', { type: 'application/pdf' })

function setup(overrides: Partial<AnalysisStoreDeps> = {}) {
  let clock = 0
  const deps: AnalysisStoreDeps = {
    now: () => (clock += 1000), // every reading advances the fake clock by 1 s
    validate: () => ({ ok: true }),
    extract: vi.fn(async () => ({ text: 'Treść dokumentu', pages: 2 })),
    analyze: vi.fn<AnalyzeFn>(async () => analysisFixture),
    onSuccess: vi.fn(),
    ...overrides,
  }
  return { store: createAnalysisStore(deps), deps }
}

describe('createAnalysisStore', () => {
  it('startuje w stanie idle', () => {
    expect(setup().store.getState().flow).toEqual({ status: 'idle' })
  })

  it('przechodzi cały przepływ do success i wywołuje onSuccess', async () => {
    const { store, deps } = setup()
    await store.getState().start(file)

    expect(store.getState().flow).toEqual({
      status: 'success',
      analysis: analysisFixture,
      durationMs: 1000,
    })
    expect(deps.analyze).toHaveBeenCalledWith(
      expect.objectContaining({ fileName: 'umowa.pdf', pages: 2, kind: 'full' }),
      expect.any(AbortSignal),
    )
    expect(deps.onSuccess).toHaveBeenCalledWith(analysisFixture)
  })

  it('mierzy czas od startu do wyniku (ekstrakcja + analiza AI)', async () => {
    const readings = [10_000, 17_400]
    const { store } = setup({ now: () => readings.shift() ?? 0 })
    await store.getState().start(file)
    expect(store.getState().flow).toMatchObject({ status: 'success', durationMs: 7400 })
  })

  it('kończy się błędem bez ponowienia, gdy walidacja pliku nie przejdzie', async () => {
    const { store, deps } = setup({ validate: () => ({ ok: false, error: 'Zły plik' }) })
    await store.getState().start(file)

    expect(store.getState().flow).toEqual({
      status: 'error',
      message: 'Zły plik',
      retryable: false,
    })
    expect(deps.extract).not.toHaveBeenCalled()
  })

  it('pokazuje komunikat błędu ekstrakcji', async () => {
    const { store } = setup({
      extract: async () => {
        throw new PdfExtractionError(MESSAGES.pdfNoText)
      },
    })
    await store.getState().start(file)
    expect(store.getState().flow).toMatchObject({ status: 'error', message: MESSAGES.pdfNoText })
  })

  it('retry ponawia analizę tego samego pliku', async () => {
    const analyze = vi
      .fn<AnalyzeFn>()
      .mockRejectedValueOnce(new UserFacingError('Chwilowy błąd', true))
      .mockResolvedValueOnce(analysisFixture)
    const { store } = setup({ analyze })

    await store.getState().start(file)
    expect(store.getState().flow).toMatchObject({ status: 'error', retryable: true })

    store.getState().retry()
    await vi.waitFor(() => expect(store.getState().flow.status).toBe('success'))
    expect(analyze).toHaveBeenCalledTimes(2)
  })

  it('show wyświetla istniejącą analizę bez wywołania API', () => {
    const { store, deps } = setup()
    store.getState().show(analysisFixture)
    expect(store.getState().flow).toEqual({
      status: 'success',
      analysis: analysisFixture,
      durationMs: null,
    })
    expect(deps.analyze).not.toHaveBeenCalled()
  })

  it('nowy plik anuluje poprzednią analizę (wynik starej jest ignorowany)', async () => {
    let resolveFirst: (value: typeof analysisFixture) => void = () => {}
    const second = {
      ...analysisFixture,
      summary: 'Wynik drugiej analizy. Zdanie dwa. Zdanie trzy.',
    }
    const analyze = vi
      .fn<AnalyzeFn>()
      .mockImplementationOnce(() => new Promise((resolve) => (resolveFirst = resolve)))
      .mockResolvedValueOnce(second)
    const { store } = setup({ analyze })

    const firstRun = store.getState().start(file)
    await vi.waitFor(() => expect(analyze).toHaveBeenCalledTimes(1))
    await store.getState().start(file)
    resolveFirst(analysisFixture)
    await firstRun

    expect(store.getState().flow).toEqual({
      status: 'success',
      analysis: second,
      durationMs: expect.any(Number),
    })
  })
})
