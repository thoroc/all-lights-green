import { describe, expect, it } from 'bun:test'
import { seededRandom } from './seeded-random'

describe('seededRandom', () => {
  it('gives the same numbers for the same seed', () => {
    const a = seededRandom(42)
    const b = seededRandom(42)
    expect([a(), a(), a()]).toEqual([b(), b(), b()])
  })
  it('gives different numbers for a different seed', () => {
    expect(seededRandom(1)()).not.toBe(seededRandom(2)())
  })
  it('stays in [0, 1), as Math.random does', () => {
    const next = seededRandom(7)
    const draws = Array.from({ length: 1000 }, () => next())
    expect(draws.every(n => n >= 0 && n < 1)).toBe(true)
  })
})
