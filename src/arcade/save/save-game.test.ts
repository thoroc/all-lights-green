import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { saveGame } from './save-game'

describe('saveGame', () => {
  it("writes the game's save under its key", () => {
    const { game, stored } = testGame({ save: { screen: 'room', done: {}, q: {}, met: {} } })
    game.save.x = 321
    saveGame(game)
    expect(JSON.parse(stored()).x).toBe(321)
  })
})
