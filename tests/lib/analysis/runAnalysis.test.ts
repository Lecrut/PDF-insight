import { describe, expect, it, vi } from 'vitest'
import { MAX_CHUNKS } from '@/constants/analysis'
import { CHUNK_SIZE } from '@/constants/pdf'
import { runAnalysis } from '@/lib/analysis/runAnalysis'
import { UserFacingError } from '@/lib/errors/UserFacingError'
import type { AnalyzeFn } from '@/types/api'
import { cloneFixture } from '../../support/cloneFixture'

const meta = { fileName: 'dok.pdf', pages: 3 }
const paragraph = 'a'.repeat(CHUNK_SIZE - 10)

const fakeAnalyze = () => vi.fn<AnalyzeFn>().mockImplementation(async () => cloneFixture())

describe('runAnalysis', () => {
  it('krótki dokument: jedno wywołanie typu full', async () => {
    const analyze = fakeAnalyze()
    const onProgress = vi.fn()
    await runAnalysis({ ...meta, text: 'Krótki tekst' }, analyze, onProgress)

    expect(analyze).toHaveBeenCalledTimes(1)
    expect(analyze.mock.calls[0][0]).toMatchObject({ kind: 'full', text: 'Krótki tekst' })
    expect(onProgress).toHaveBeenCalledWith({ current: 1, total: 1 })
  })

  it('długi dokument: fragmenty + digest z postępem', async () => {
    const analyze = fakeAnalyze()
    const onProgress = vi.fn()
    await runAnalysis(
      { ...meta, text: [paragraph, paragraph, paragraph].join('\n\n') },
      analyze,
      onProgress,
    )

    expect(analyze.mock.calls.map(([body]) => body.kind)).toEqual([
      'part',
      'part',
      'part',
      'digest',
    ])
    expect(analyze.mock.calls[1][0].part).toEqual({ index: 2, total: 3 })
    expect(onProgress).toHaveBeenLastCalledWith({ current: 4, total: 4 })
  })

  it('odrzuca dokument dłuższy niż MAX_CHUNKS fragmentów', async () => {
    const text = Array.from({ length: MAX_CHUNKS + 1 }, () => paragraph).join('\n\n')
    await expect(runAnalysis({ ...meta, text }, fakeAnalyze())).rejects.toBeInstanceOf(
      UserFacingError,
    )
  })

  it('odrzuca pusty tekst', async () => {
    await expect(runAnalysis({ ...meta, text: '  ' }, fakeAnalyze())).rejects.toBeInstanceOf(
      UserFacingError,
    )
  })
})
