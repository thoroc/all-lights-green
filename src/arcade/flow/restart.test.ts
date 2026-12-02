import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { newRound } from '../round'
import { restart } from './restart'

describe('restart', () => {
  it('starts afresh, keeping only the sound setting, with nowhere to walk to', () => {
    const { game, stored } = testGame({
      save: { screen: 'room', x: 300, done: { prompt: 100 }, q: {}, met: { 0: 1 }, snd: true },
    })
    Object.assign(game.room, { target: 400, auto: 3 })
    game.round = { ...newRound(game, { x: 0, d: 0, name: 'Test' }), coffee: 1 }
    restart(game)
    expect([game.save.screen, game.save.done, game.save.snd, game.round, game.room.target, game.room.auto]).toEqual([
      'title',
      {},
      true,
      null,
      null,
      null,
    ])
    expect(JSON.parse(stored()).screen).toBe('title')
  })
})
