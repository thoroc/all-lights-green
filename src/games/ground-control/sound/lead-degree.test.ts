import { describe, expect, it } from 'bun:test'
import { leadDegree } from './lead-degree'

describe('leadDegree', () => {
  it('reads a lead character as a scale degree and an octave: 1-7, then q-u above, a-j below; anything else is none', () => {
    expect(['1', '7', 'q', 'u', 'a', 'j', '-', '.'].map(leadDegree)).toEqual([
      [0, 0],
      [6, 0],
      [0, 1],
      [6, 1],
      [0, -1],
      [6, -1],
      null,
      null,
    ])
  })
})
