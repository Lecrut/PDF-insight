import { describe, expect, it } from 'vitest'
import { kindInstruction } from '../../../api-proxy/src/prompt/kindInstruction'

const base = { fileName: 'a.pdf', pages: 9, text: 'x' }

describe('kindInstruction', () => {
  it('opisuje fragment długiego dokumentu', () => {
    expect(kindInstruction({ ...base, kind: 'part', part: { index: 2, total: 3 } })).toContain(
      'part 2 of 3',
    )
  })

  it('opisuje digest i pełny dokument', () => {
    expect(kindInstruction({ ...base, kind: 'digest' })).toContain('digest')
    expect(kindInstruction({ ...base, kind: 'full' })).toContain('full document')
  })
})
