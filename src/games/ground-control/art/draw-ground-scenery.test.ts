import { describe, expect, it } from 'bun:test'
import { groundLock } from '../../../../fixtures/journeys'
import { testGame } from '../../../../fixtures/games'
import { loadOriginal, originalSnippet } from '../../../../fixtures/oracle'
import { drawGroundScenery } from './draw-ground-scenery'

describe('drawGroundScenery', () => {
  const piece = originalSnippet('ground-control.html', '/* sunset through', 'ST.forEach(function (s) { var d = s.door')
  it.each([
    {
      tick: 0,
      ts: 1000,
      cam: 0,
      still: false,
      reg: { wall: 0, plant: 0, star: 0, top: 0, label: 0, clock: 0, n: 0, sky: 0, zero: 0, vis: 0 },
    },
    {
      tick: 9,
      ts: 5200,
      cam: 320,
      still: false,
      reg: { wall: 2, plant: 1, star: 1, top: 1, label: 1, clock: 1, n: 2, sky: 1, zero: 1, vis: 1 },
    },
    {
      tick: 4,
      ts: 9100,
      cam: 640,
      still: true,
      reg: { wall: 3, plant: 3, star: 0, top: 0, label: 1, clock: 2, n: 4, sky: 2, zero: 2, vis: 0 },
    },
  ])("draws everything behind the stations as the original's draw does: %o", ({ tick, ts, cam, still, reg }) => {
    const { inside, run } = loadOriginal({ page: 'ground-control.html', names: [], storage: groundLock })
    inside(`tick = ${tick}; cam = ${cam}; still = ${still}; S.reg = ${JSON.stringify(reg)}`)
    run.canvasLog.length = 0
    inside(`var i, j, lx, ts = ${ts}, wl = WALLS[S.reg.wall % WALLS.length]; ${piece}`)
    const { game, log } = testGame({ still, config: { plants: [240, 478, 716, 846] } })
    Object.assign(game.room.view, { tick, cam })
    game.save.reg = reg
    drawGroundScenery(game, ts)
    expect(log).toEqual(run.canvasLog)
  })
})
