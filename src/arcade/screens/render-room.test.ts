import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { loadOriginal } from '../../../fixtures/oracle'
import { renderScreen } from './render-screen'

describe('renderRoom', () => {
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
    { done: {}, met: {} },
    { done: { prompt: 100, clear: 59 }, met: { 0: 1, 1: 1 } },
    { done: all, met: { 0: 1, 1: 1, 2: 1, 3: 1, 4: 1 } },
  ])("lists the jobs by level, with each colleague, as the original's room screen: %o", ({ done, met }) => {
    const save = {
      screen: 'room',
      x: 300,
      done,
      q: {},
      met,
      miss: {},
      flag: {},
      ask: {},
      bonus: 0,
      hi: 1,
      snd: false,
      cur: 0,
    }
    const original = loadOriginal({ page: 'basement-bootcamp.html', names: ['render'] })
    original.inside(`S = ${JSON.stringify(save)}`)
    original.exports.render()
    const { game } = testGame({ save })
    renderScreen(game)
    expect(document.getElementById('panel')?.innerHTML).toBe(
      original.inside("document.getElementById('panel').innerHTML"),
    )
  })
  it('walks to a station, a colleague or the door when its button is pressed', () => {
    const all10 = { ...all }
    const { game } = testGame({ save: { screen: 'room', x: 300, done: all10, q: {}, met: { 0: 1 } } })
    renderScreen(game)
    ;(document.querySelector('#panel .go') as HTMLButtonElement).click()
    expect([game.room.target, game.room.auto]).toEqual([940, 10])
    ;(document.querySelector('#panel .host') as HTMLButtonElement).click()
    expect([game.room.target, game.room.auto]).toEqual([40, 100])
    ;(document.querySelectorAll('#panel .jobs li:not(.hostrow) button')[1] as HTMLButtonElement).click()
    expect([game.room.target, game.room.auto]).toEqual([150, 1])
  })
})
