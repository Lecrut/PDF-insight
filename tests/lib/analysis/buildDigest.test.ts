import { describe, expect, it } from 'vitest'
import { buildDigest } from '@/lib/analysis/buildDigest'
import { analysisFixture } from '../../fixtures/analysisFixture'
import { cloneFixture } from '../../helpers/cloneFixture'

describe('buildDigest', () => {
  it('zawiera podsumowania i punkty wszystkich części', () => {
    const digest = buildDigest([
      cloneFixture({ summary: 'Pierwsza część.' }),
      cloneFixture({ summary: 'Druga część.' }),
    ])
    expect(digest).toContain('Część 1 z 2')
    expect(digest).toContain('Druga część.')
    expect(digest).toContain(`- ${analysisFixture.keyPoints[0]}`)
  })
})
