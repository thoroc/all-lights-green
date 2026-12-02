import { describe, expect, it } from 'bun:test'
import { countDone } from './count-done'

describe('countDone', () => {
  const stations = [
    { x: 1, d: 0, name: 'a', id: 'a' },
    { x: 2, d: 0, name: 'b', id: 'b' },
    { x: 3, d: 0, name: 'door', door: true },
  ]
  it('counts the stations with a score, zero included, and never the door', () => {
    expect(countDone(stations, { a: 0 })).toBe(1)
    expect(countDone(stations, { a: 25, b: 100, undefined: 5 })).toBe(2)
    expect(countDone(stations, {})).toBe(0)
  })
})
