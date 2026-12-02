import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../fixtures/oracle'
import { shuffle } from './shuffle'

describe('shuffle', () => {
  it("shuffles in place, drawing random numbers as the original's shuffle", () => {
    const draws = [0.9, 0.1, 0.5, 0.33, 0.75, 0.2, 0.6]
    const { inside } = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
    const want = inside(
      `var d = ${JSON.stringify(draws)}, n = 0; Math.random = function () { return d[n++]; }; shuffle([0, 1, 2, 3, 4, 5, 6, 7])`,
    )
    let n = 0
    const list = [0, 1, 2, 3, 4, 5, 6, 7]
    expect(shuffle(list, () => draws[n++] ?? 0)).toBe(list)
    expect(list).toEqual(JSON.parse(JSON.stringify(want)))
    expect(n).toBe(7)
  })
})
