import { describe, expect, it } from 'bun:test'
import { pipHeight } from './pip-height'

describe('pipHeight', () => {
  it('bobs Pip around 70, and keeps it at 70 with reduced motion', () => {
    expect([0, 660, 1980].map(ts => pipHeight(ts, false))).toEqual([70, 72, 68])
    expect(pipHeight(660, true)).toBe(70)
  })
})
