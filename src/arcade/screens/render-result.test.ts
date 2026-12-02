import { describe, expect, it } from 'bun:test'
import { roundOnBoth } from '../../../fixtures/games'

describe('renderResult', () => {
  const all = {
    prompt: 100,
    clear: 93,
    plan: 80,
    spec: 75,
    allow: 94,
    data: 25,
    trap: 94,
    label: 100,
    reply: 75,
    merge: 60,
  }
  it.each([
    { place: 0, won: 100, done: { prompt: 100 }, q: {} },
    { place: 1, won: 50, done: { prompt: 100, clear: 50 }, q: { clear: 1 } },
    { place: 2, won: 75, done: { prompt: 100, clear: 50, plan: 75 }, q: {} },
    { place: 4, won: 88, done: { allow: 88 }, q: { allow: 0 } },
    { place: 8, won: 25, done: { reply: 25 }, q: {} },
    { place: 9, won: 60, done: all, q: { merge: 1 } },
  ])(
    'shows the station clear, score, rank, lesson, tips and side quest as the original: %o',
    ({ place, won, done, q }) => {
      const both = roundOnBoth({ place, round: { won }, save: { done, q } })
      expect(both.port()).toEqual(both.original())
    },
  )
  it('ticks the side quest, plays again and goes back with its controls', () => {
    const both = roundOnBoth({ place: 0, round: { won: 100 }, save: { done: { prompt: 100 } } })
    both.port()
    const box = document.querySelector('#quest-prompt') as HTMLInputElement
    box.checked = true
    box.dispatchEvent(new Event('change'))
    expect(both.game.save.q).toEqual({ prompt: 1 })
    ;(document.querySelector('#panel .row .btn') as HTMLButtonElement).click()
    expect(both.game.round?.won).toBeNull()
    both.game.round = { ...(both.game.round ?? ({} as never)), won: 100 }
    both.port()
    ;(document.querySelector('#panel .row .go') as HTMLButtonElement).click()
    expect([both.game.save.screen, both.game.round] as unknown[]).toEqual(['room', null])
  })
})
