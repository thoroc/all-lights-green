import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { loadOriginal } from '../../../fixtures/oracle'
import { newRound } from '../round'
import { takeStep } from './take-step'

describe('takeStep', () => {
  it.each([
    { at: 0, step: 0 },
    { at: 2, step: 4 },
    { at: 5, step: 5 },
  ])("takes a step as the original's order buttons: %o", ({ at, step }) => {
    const save = { screen: 'game', x: 85, done: {}, q: {}, met: { 0: 1, 1: 1 }, miss: {}, flag: {}, ask: {}, cur: 2 }
    const { game } = testGame({ save })
    Object.assign(game.save, save)
    const station = game.config.stations[2] ?? { x: 0, d: 0, name: '' }
    game.round = { ...newRound(game, station), order: [3, 0, 5, 1, 4, 2], i: at, miss: 1, msg: 'old' }
    const { cards, order, ...g } = game.round
    const { inside } = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
    const text = JSON.stringify(station.steps?.[step])
    const want = inside(
      `S = ${JSON.stringify(save)}; G = ${JSON.stringify({ ...g, deck: order })}; flash = 0; render();
       Array.from(document.querySelectorAll('#panel .pick button')).find(function (b) { return b.textContent === ${text}; }).click();
       var g = Object.assign({}, G); delete g.deck; [S.miss, S.done, g, flash]`,
    )
    takeStep(game, step)
    const { cards: gotCards, order: gotOrder, ...gotRound } = game.round
    expect([game.save.miss, game.save.done, gotRound, game.room.flash] as unknown[]).toEqual(
      JSON.parse(JSON.stringify(want)),
    )
    expect([cards, gotCards, gotOrder]).toEqual([[], [], order])
  })
})
