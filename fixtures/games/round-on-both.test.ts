import { describe, expect, it } from 'bun:test'
import { roundOnBoth } from './round-on-both'

describe('roundOnBoth', () => {
  it("sets one save and round in the port and the original, the original's deck being the cards or the steps' order", () => {
    const sort = roundOnBoth({ place: 1, round: { i: 2 }, save: { bonus: 5 } })
    expect(sort.game.round?.i).toBe(2)
    expect(sort.game.save.bonus).toBe(5)
    expect(sort.inside('[G.i, S.bonus, still]')).toEqual([2, 5, false])
    expect(JSON.parse(JSON.stringify(sort.inside('G.deck')))).toEqual(sort.game.round?.cards)
    const order = roundOnBoth({ place: 2, still: true })
    expect(JSON.parse(JSON.stringify(order.inside('[G.deck, still]')))).toEqual([order.game.round?.order, true])
    expect(order.original()[0]).toContain('WHITEBOARD.EXE')
    expect(order.port()).toHaveLength(2)
    expect([order.game.host.dateNow(), order.downloads, order.timers]).toEqual([Date.UTC(2026, 11, 1, 10), [], []])
  })
})
