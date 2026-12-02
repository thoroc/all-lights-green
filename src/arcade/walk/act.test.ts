import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { act } from './act'

describe('act', () => {
  const room = { screen: 'room', done: {}, q: {}, met: { 0: 1 }, x: 300 }
  it("uses the special place, talks to a colleague, or opens a station, as the original's act", () => {
    const { game } = testGame({ save: room })
    act(game, 200)
    expect(game.room.specialUses).toBe(1)
    act(game, 101)
    expect([game.save.screen, game.save.cur, game.save.x, game.room.dir]).toEqual(['talk', 1, 229, -1])
    game.save.screen = 'room'
    act(game, 0)
    expect([game.save.screen, game.save.cur, game.save.x]).toEqual(['game', 0, 85])
  })
})
