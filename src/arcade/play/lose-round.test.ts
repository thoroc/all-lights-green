import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { loadOriginal } from '../../../fixtures/oracle'
import { newRound } from '../round'
import { loseRound } from './lose-round'

describe('loseRound', () => {
  it.each([3, 1])(
    "costs a coffee, counts the mistake, flashes and shakes, as the original's lose, from %i coffees",
    coffee => {
      const save = {
        screen: 'game',
        x: 85,
        done: {},
        q: {},
        met: { 0: 1 },
        miss: { prompt: 2 },
        flag: {},
        ask: {},
        cur: 0,
      }
      const { game } = testGame({ save })
      Object.assign(game.save, save)
      game.round = { ...newRound(game, game.config.stations[0] ?? { x: 0, d: 0, name: '' }), coffee }
      const { cards, order, ...g } = game.round
      const { inside } = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
      const want = inside(
        `S = ${JSON.stringify(save)}; G = ${JSON.stringify({ ...g, deck: null })}; flash = 0; shake = 0; lose();
       [S.miss, G.coffee, G.kettle, flash, shake]`,
      )
      loseRound(game)
      expect([game.save.miss, game.round.coffee, game.round.kettle, game.room.flash, game.room.shake]).toEqual(
        JSON.parse(JSON.stringify(want)),
      )
      expect([cards, order]).toEqual([[], []])
    },
  )
})
