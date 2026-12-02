import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { talkTo } from './talk-to'

describe('talkTo', () => {
  it("turns the player to a colleague, beside them, keys let go, as the original's talk", () => {
    const { game } = testGame({ save: { screen: 'room', done: {}, q: {}, met: {}, x: 300 } })
    game.room.keys = { l: 0, r: 1 }
    talkTo(game, 2)
    expect([game.save.screen, game.save.cur, game.save.x, game.room.dir, game.room.keys]).toEqual([
      'talk',
      2,
      414,
      -1,
      { l: 0, r: 0 },
    ])
  })
})
