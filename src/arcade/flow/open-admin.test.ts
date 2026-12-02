import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { newRound } from '../round'
import { openAdmin } from './open-admin'

describe('openAdmin', () => {
  it("opens the completions list, putting any round away, as the original's Completions button; never during the intro", () => {
    const { game } = testGame({ save: { screen: 'intro', x: 300, done: {}, q: {}, met: {} } })
    game.save.screen = 'intro'
    openAdmin(game)
    expect(game.save.screen).toBe('intro')
    game.save.screen = 'game'
    game.round = newRound(game, { x: 0, d: 0, name: '' })
    openAdmin(game)
    expect([game.save.screen, game.round] as unknown[]).toEqual(['admin', null])
  })
})
