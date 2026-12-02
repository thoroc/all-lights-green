import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { loadOriginal } from '../../../fixtures/oracle'
import { renderScreen } from './render-screen'

describe('renderIntro', () => {
  it("tells the player how to skip the intro, as the original's intro screen", () => {
    const save = {
      screen: 'intro',
      x: 62,
      done: {},
      q: {},
      met: {},
      miss: {},
      flag: {},
      ask: {},
      bonus: 0,
      hi: 0,
      snd: false,
      cur: 0,
    }
    const original = loadOriginal({ page: 'basement-bootcamp.html', names: ['render'] })
    original.inside(`S = ${JSON.stringify(save)}`)
    original.exports.render()
    const { game } = testGame({ save })
    Object.assign(game.save, save)
    renderScreen(game)
    expect(document.getElementById('panel')?.innerHTML).toBe(
      original.inside("document.getElementById('panel').innerHTML"),
    )
  })
})
