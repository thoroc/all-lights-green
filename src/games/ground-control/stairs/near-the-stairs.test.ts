import { describe, expect, it } from 'bun:test'
import { nearTheStairs } from './near-the-stairs'

describe('nearTheStairs', () => {
  it('is left of x 22, as the original', () => {
    expect([0, 21.9, 22].map(nearTheStairs)).toEqual([true, true, false])
  })
})
