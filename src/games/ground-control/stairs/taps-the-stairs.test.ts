import { describe, expect, it } from 'bun:test'
import { tapsTheStairs } from './taps-the-stairs'

describe('tapsTheStairs', () => {
  it('is a tap left of x 30, as the original', () => {
    expect([0, 29.9, 30].map(tapsTheStairs)).toEqual([true, true, false])
  })
})
