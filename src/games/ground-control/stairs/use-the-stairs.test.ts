import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../../fixtures/games'
import { useTheStairs } from './use-the-stairs'

describe('useTheStairs', () => {
  it("open the stairs screen with the keys let go, as the original's", () => {
    const { game } = testGame({ page: 'ground-control', save: { screen: 'room', x: 14, done: {}, q: {}, met: {} } })
    game.room.keys = { l: 0, r: 1 }
    useTheStairs(game)
    expect([game.save.screen, game.room.keys, document.querySelector('#panel .bar span')?.textContent]).toEqual([
      'stairs',
      { l: 0, r: 0 },
      'STAIRS.TXT',
    ])
  })
})
