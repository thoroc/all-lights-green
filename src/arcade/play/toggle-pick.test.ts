import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { newRound } from '../round'
import { togglePick } from './toggle-pick'

describe('togglePick', () => {
  it("picks and unpicks an item with a click, as the original's pick buttons", () => {
    const { game, audioLog } = testGame({
      save: { screen: 'game', x: 85, done: {}, q: {}, met: { 0: 1 }, snd: true, cur: 0 },
    })
    Object.assign(game.save, { screen: 'game', snd: true, cur: 0 })
    game.round = newRound(game, game.config.stations[0] ?? { x: 0, d: 0, name: '' })
    togglePick(game, 2)
    expect(game.round.sel).toEqual({ 2: true })
    togglePick(game, 2)
    expect(game.round.sel).toEqual({ 2: false })
    expect(audioLog.some(line => line.includes('440'))).toBe(true)
  })
})
