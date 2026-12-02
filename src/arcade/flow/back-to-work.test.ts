import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { backToWork } from './back-to-work'

describe('backToWork', () => {
  it('returns from an answered interruption to the room, near nothing, saved', () => {
    const { game, stored } = testGame({ save: { screen: 'ask', x: 300, done: {}, q: {}, met: {}, cur: 0 } })
    game.save.screen = 'ask'
    backToWork(game)
    expect([game.save.screen, game.room.near, JSON.parse(stored()).screen]).toEqual(['room', -2, 'room'])
  })
})
