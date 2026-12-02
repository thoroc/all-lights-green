import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { loadOriginal } from '../../../fixtures/oracle'
import { newRound } from '../round'
import { checkPicks } from './check-picks'

describe('checkPicks', () => {
  it.each([0, 5, 9].flatMap(place => ['right', 'wrong', 'missed', 'both'].map(how => ({ place, how }))))(
    "checks the picks as the original's go button: %o",
    ({ place, how }) => {
      const save = {
        screen: 'game',
        x: 85,
        done: {},
        q: {},
        met: { 0: 1, 1: 1, 2: 1, 3: 1, 4: 1 },
        miss: {},
        flag: {},
        ask: {},
        cur: place,
      }
      const { game } = testGame({ save })
      Object.assign(game.save, save)
      const station = game.config.stations[place] ?? { x: 0, d: 0, name: '' }
      const items = station.items ?? []
      const wanted = items.flatMap((item, k) => (item[0] != null && item[1] ? [k] : []))
      const unwanted = items.flatMap((item, k) => (item[0] != null && !item[1] ? [k] : []))
      const chosen =
        {
          right: wanted,
          wrong: [...wanted, unwanted[0] ?? -1],
          missed: wanted.slice(1),
          both: [...wanted.slice(1), ...unwanted.slice(0, 2)],
        }[how] ?? []
      const sel = Object.fromEntries(chosen.map(k => [k, true]))
      game.round = { ...newRound(game, station), sel, miss: 1, why: { 2: 'old' }, msg: 'old' }
      const { cards, order, ...g } = game.round
      const { inside } = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
      const want = inside(
        `S = ${JSON.stringify(save)}; G = ${JSON.stringify({ ...g, deck: null })}; flash = 0; render();
         document.querySelector('#panel .row .go').click(); var g = Object.assign({}, G); delete g.deck;
         [S.miss, S.done, g, flash]`,
      )
      checkPicks(game)
      const { cards: gotCards, order: gotOrder, ...gotRound } = game.round
      expect([game.save.miss, game.save.done, gotRound, game.room.flash] as unknown[]).toEqual(
        JSON.parse(JSON.stringify(want)),
      )
      expect([cards, order, gotCards, gotOrder]).toEqual([[], [], [], []])
    },
  )
})
