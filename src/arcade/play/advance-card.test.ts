import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { loadOriginal } from '../../../fixtures/oracle'
import { newRound } from '../round'
import { advanceCard } from './advance-card'

describe('advanceCard', () => {
  it.each([
    { at: 2, keep: false, pts: 30 },
    { at: 2, keep: true, pts: 30 },
    { at: 6, keep: false, pts: 13.4 },
    { at: 6, keep: false, pts: 88.6 },
  ])("moves to the next card, or wins on the last, as the original's advance: %o", ({ at, keep, pts }) => {
    const save = { screen: 'game', x: 85, done: {}, q: {}, met: { 0: 1 }, miss: {}, flag: {}, ask: {}, cur: 1 }
    const { game, time } = testGame({ save })
    Object.assign(game.save, save)
    const round = newRound(game, game.config.stations[1] ?? { x: 0, d: 0, name: '' })
    game.round = { ...round, started: true, i: at, pts, last: 'kept', wait: 'why' }
    const { cards, order, ...g } = game.round
    const { inside } = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
    const want = inside(
      `S = ${JSON.stringify(save)}; G = ${JSON.stringify({ ...g, deck: cards })}; Date.now = function () { return 777; };
       advance(${keep}); var g = Object.assign({}, G); delete g.deck; [S.done, g]`,
    )
    time.now = 777
    advanceCard(game, keep)
    const { cards: gotCards, order: gotOrder, ...gotRound } = game.round
    expect([game.save.done, gotRound]).toEqual(JSON.parse(JSON.stringify(want)))
    expect([gotCards, gotOrder, order]).toEqual([cards, [], []])
  })
})
