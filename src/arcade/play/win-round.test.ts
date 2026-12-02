import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { loadOriginal } from '../../../fixtures/oracle'
import { newRound } from '../round'
import { winRound } from './win-round'

describe('winRound', () => {
  it.each([
    { before: 50, score: 75 },
    { before: 100, score: 25 },
  ])("records the score, keeping the station's best, as the original's win: %o", ({ before, score }) => {
    const save = {
      screen: 'game',
      x: 85,
      done: { prompt: before },
      q: {},
      met: { 0: 1 },
      miss: {},
      flag: {},
      ask: {},
      cur: 0,
    }
    const { game, stored } = testGame({ save })
    Object.assign(game.save, save)
    game.round = newRound(game, game.config.stations[0] ?? { x: 0, d: 0, name: '' })
    const { cards, order, ...g } = game.round
    const { inside } = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
    const want = inside(
      `S = ${JSON.stringify(save)}; G = ${JSON.stringify({ ...g, deck: null })}; win(${score}); [S.done, G.won]`,
    )
    winRound(game, score)
    expect([game.save.done, game.round.won]).toEqual(JSON.parse(JSON.stringify(want)))
    expect(JSON.parse(stored()).done).toEqual(game.save.done)
    expect([cards, order]).toEqual([[], []])
  })
})
