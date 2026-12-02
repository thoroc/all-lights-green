import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { loadOriginal } from '../../../fixtures/oracle'
import { newRound } from '../round'
import { answerCard } from './answer-card'

describe('answerCard', () => {
  it.each([
    { place: 1, at: 0, side: 'right', later: 1000, still: false, started: true },
    { place: 1, at: 2, side: 'right', later: 9000, still: false, started: true },
    { place: 1, at: 3, side: 'right', later: 9000, still: true, started: true },
    { place: 1, at: 6, side: 'right', later: 100, still: false, started: true },
    { place: 1, at: 1, side: 'wrong', later: 100, still: false, started: true },
    { place: 4, at: 0, side: 'wrong', later: 100, still: false, started: true },
    { place: 1, at: 0, side: 'right', later: 100, still: false, started: false },
  ])("answers a card as the original's answer: %o", ({ place, at, side, later, still, started }) => {
    const save = {
      screen: 'game',
      x: 85,
      done: {},
      q: {},
      met: { 0: 1, 1: 1 },
      miss: {},
      flag: {},
      ask: {},
      cur: place,
    }
    const { game, time } = testGame({ save, still })
    Object.assign(game.save, save)
    const station = game.config.stations[place] ?? { x: 0, d: 0, name: '' }
    const round = { ...newRound(game, station), started, i: at, pts: 40, streak: 2, t0: 1000, last: 'before' }
    const env = round.cards.filter(card => card[0].endsWith(' .env'))
    const deck = [...env, ...round.cards.filter(card => !card[0].endsWith(' .env'))]
    game.round = { ...round, cards: deck }
    const right = deck[at]?.[1] ?? 0
    const answer = side === 'right' ? right : 1 - right
    const { cards, order, ...g } = game.round
    const { inside } = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
    const want = inside(
      `S = ${JSON.stringify(save)}; G = ${JSON.stringify({ ...g, deck: cards })}; still = ${still};
       flash = 0; Date.now = function () { return ${1000 + later}; }; answer(${answer}); [S.miss, S.flag, S.done, G, flash]`,
    ) as unknown[]
    time.now = 1000 + later
    answerCard(game, answer)
    const [miss, flag, done, wantG, flash] = JSON.parse(JSON.stringify(want)) as [
      unknown,
      unknown,
      unknown,
      Record<string, unknown>,
      number,
    ]
    const { deck: wantDeck, ...wantRound } = wantG
    const { cards: gotCards, order: gotOrder, ...gotRound } = game.round
    expect([game.save.miss, game.save.flag, game.save.done, gotRound, gotCards, game.room.flash] as unknown[]).toEqual([
      miss,
      flag,
      done,
      wantRound,
      wantDeck,
      flash,
    ])
    expect([order, gotOrder]).toEqual([[], []])
  })
})
