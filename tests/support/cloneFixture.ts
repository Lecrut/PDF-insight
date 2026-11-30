import type { Analysis } from '@/types/analysis'
import { analysisFixture } from '../fixtures/analysisFixture'

/** Deep copy of the analysis fixture with optional top-level overrides. */
export function cloneFixture(overrides: Partial<Analysis> = {}): Analysis {
  return { ...structuredClone(analysisFixture), ...overrides }
}
