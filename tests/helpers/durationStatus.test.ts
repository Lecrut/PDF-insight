import { describe, expect, it } from 'vitest'
import { ANALYSIS_TIME_TARGET_MS } from '@/constants/analysis'
import { durationStatus } from '@/helpers/durationStatus'

describe('durationStatus', () => {
  it('w limicie 30 s – etykieta z czasem i withinTarget', () => {
    expect(durationStatus(7400)).toEqual({ label: 'Czas analizy: 7,4 s', withinTarget: true })
    expect(durationStatus(ANALYSIS_TIME_TARGET_MS).withinTarget).toBe(true)
  })

  it('powyżej 30 s – withinTarget = false', () => {
    expect(durationStatus(ANALYSIS_TIME_TARGET_MS + 1).withinTarget).toBe(false)
  })
})
