import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { walkTo } from './walk-to'

describe('walkTo', () => {
  it('sets the player walking to a place, to act there on arrival, as the original walkTo', () => {
    const { game } = testGame()
    walkTo(game, 102)
    expect([game.room.target, game.room.auto]).toEqual([400, 102])
  })
})
