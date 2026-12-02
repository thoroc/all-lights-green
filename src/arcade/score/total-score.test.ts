import { describe, expect, it } from 'bun:test'
import { totalScore } from './total-score'

describe('totalScore', () => {
  const stations = [
    { x: 1, d: 0, name: 'a', id: 'a' },
    { x: 2, d: 0, name: 'b', id: 'b' },
    { x: 3, d: 0, name: 'door', door: true },
  ]
  it('adds the bonus to every station score, counting missing scores as nothing', () => {
    expect(totalScore(stations, { a: 90 }, 25)).toBe(115)
    expect(totalScore(stations, {}, 0)).toBe(0)
    expect(totalScore(stations, { b: 75 }, undefined)).toBe(75)
  })
})
