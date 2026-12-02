import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { newRound } from '../round'
import { retryRound } from './retry-round'

describe('retryRound', () => {
  it("starts the station's round again, as the original's kettle and Play again buttons", () => {
    const { game } = testGame({ save: { screen: 'game', x: 85, done: {}, q: {}, met: { 0: 1 }, cur: 0 } })
    Object.assign(game.save, { screen: 'game', cur: 0 })
    const station = game.config.stations[0] ?? { x: 0, d: 0, name: '' }
    game.round = { ...newRound(game, station), coffee: 0, kettle: true, miss: 3 }
    retryRound(game)
    expect(game.round).toEqual(newRound(game, station))
  })
})
