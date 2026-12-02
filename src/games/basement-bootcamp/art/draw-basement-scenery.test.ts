import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../../fixtures/games'
import { loadOriginal, originalSnippet } from '../../../../fixtures/oracle'
import { drawBasementScenery } from './draw-basement-scenery'

describe('drawBasementScenery', () => {
  const original = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
  const piece = originalSnippet(
    'basement-bootcamp.html',
    'c.fillStyle = wl[0]',
    'ST.forEach(function (s) { var d = s.door',
  )
  it.each([
    { tick: 0, ts: 0, cam: 0, reg: { wall: 0, plant: 0, star: 0, top: 0, label: 0, clock: 0, n: 0 } },
    { tick: 5, ts: 4200, cam: 330, reg: { wall: 2, plant: 1, star: 1, top: 1, label: 1, clock: 3, n: 4 } },
  ])("draws the basement's backdrop and props as the original's draw does: %o", ({ tick, ts, cam, reg }) => {
    original.inside(`tick = ${tick}; cam = ${cam}; S.reg = ${JSON.stringify(reg)}`)
    original.run.canvasLog.length = 0
    original.inside(`var i, j, lx, ts = ${ts}, wl = WALLS[S.reg.wall % WALLS.length]; ${piece}`)
    const { game, log } = testGame({ save: { screen: 'room', done: {}, q: {}, met: {}, reg } })
    Object.assign(game.room.view, { tick, cam })
    drawBasementScenery(game, ts)
    expect(log).toEqual(original.run.canvasLog)
  })
})
