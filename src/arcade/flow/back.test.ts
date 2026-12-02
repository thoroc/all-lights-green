import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { newRound } from '../round'
import { back } from './back'

describe('back', () => {
  it('returns the player to the room, near nothing, saved, with no round in play', () => {
    const { game, stored } = testGame({ save: { screen: 'talk', x: 300, done: {}, q: {}, met: {} } })
    game.save.screen = 'talk'
    game.round = { ...newRound(game, { x: 0, d: 0, name: 'Test' }), coffee: 2 }
    back(game)
    expect([game.save.screen, game.room.near]).toEqual(['room', -2])
    expect(game.round).toBeNull()
    expect(JSON.parse(stored()).screen).toBe('room')
  })
  it('interrupts after a win that brings the jobs done to an unanswered threshold, with a flash and a ring', () => {
    const { game } = testGame({
      save: { screen: 'game', x: 85, done: { prompt: 100, spec: 100 }, q: {}, met: {}, ask: {}, snd: true },
    })
    game.save.screen = 'game'
    game.room.askDone = 1
    game.round = { ...newRound(game, { x: 0, d: 0, name: 'Test' }), coffee: 3, won: 100 }
    back(game)
    expect([game.save.screen, game.save.cur, game.room.flash]).toEqual(['ask', 0, 6])
    expect(game.room.askDone).toBeNull()
    game.save.ask = { 0: 1 }
    game.round = { ...newRound(game, { x: 0, d: 0, name: 'Test' }), coffee: 3, won: 100 }
    back(game)
    expect(game.save.screen).toBe('room')
  })
})
