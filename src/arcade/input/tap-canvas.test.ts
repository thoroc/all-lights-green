import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { loadOriginal } from '../../../fixtures/oracle'
import { tapCanvas } from './tap-canvas'

describe('tapCanvas', () => {
  const cases = [
    { name: 'the floor', screen: 'room', clientX: 500, clientY: 260 },
    { name: 'a station', screen: 'room', clientX: 340, clientY: 200 },
    { name: 'a colleague', screen: 'room', clientX: 230, clientY: 200 },
    { name: 'a prop', screen: 'room', clientX: 360, clientY: 70 },
    { name: 'the intro', screen: 'intro', clientX: 100, clientY: 100 },
    { name: 'the title', screen: 'title', clientX: 100, clientY: 100 },
  ]
  it.each(cases)("acts on a tap as the original's tapCanvas does: $name", ({ screen, clientX, clientY }) => {
    const save = {
      screen,
      x: 260,
      done: {},
      q: {},
      met: {},
      hi: 1,
      reg: { wall: 0, plant: 0, star: 0, top: 0, label: 0, clock: 0, n: 0 },
    }
    const original = loadOriginal({ page: 'basement-bootcamp.html', names: ['tapCanvas'] })
    original.inside(`S = ${JSON.stringify(save)}; cam = 100; ax = 0`)
    original.exports.tapCanvas({ clientX, clientY })
    const { game } = testGame({ save })
    Object.assign(game.save, save)
    game.room.view.cam = 100
    game.room.ax = 0
    tapCanvas(game, { clientX, clientY })
    expect([game.room.target, game.room.auto, game.save.screen]).toEqual([
      original.inside('target'),
      original.inside('auto'),
      original.inside('S.screen'),
    ])
    expect(document.getElementById('sub')?.textContent).toBe(
      original.inside("document.getElementById('sub').textContent"),
    )
  })
})
