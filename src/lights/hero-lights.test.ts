import { describe, expect, it } from 'bun:test'
import { heroLights } from './hero-lights'

describe('heroLights', () => {
  const floor = (done: number, of: number) => ({
    done: Array.from({ length: done }, (_, i) => `s${i}`),
    of,
    score: 0,
    started: done > 0,
  })

  it('draws ten basement lights, a gap, then seven upstairs', () => {
    const box = document.createElement('div')
    const cells = heroLights(box, floor(0, 10), floor(0, 7))
    expect([cells.length, box.children.length, box.children[10]?.className]).toEqual([17, 18, 'w-3.5 flex-none'])
  })
  it("lights the player's own progress on each floor", () => {
    const box = document.createElement('div')
    const cells = heroLights(box, floor(3, 10), floor(2, 7))
    expect(cells.map(cell => (cell.className === 'light on' ? 1 : 0)).join('')).toBe('11100000001100000')
  })
})
