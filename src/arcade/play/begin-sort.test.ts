import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { newRound } from '../round'
import { beginSort } from './begin-sort'

describe('beginSort', () => {
  it("starts the sort game and its clock, as the original's START button", () => {
    const { game, time } = testGame({ save: { screen: 'game', x: 85, done: {}, q: {}, met: { 0: 1 }, cur: 1 } })
    game.round = newRound(game, game.config.stations[1] ?? { x: 0, d: 0, name: '' })
    time.now = 4321
    beginSort(game)
    expect([game.round.started, game.round.t0]).toEqual([true, 4321])
  })
})
