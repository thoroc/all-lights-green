import { describe, expect, it } from 'bun:test'
import { groundLock } from '../../../../fixtures/journeys'
import { loadOriginal, originalSnippet } from '../../../../fixtures/oracle'
import { recordingView } from '../../../../fixtures/views'
import { GROUND_WALLS } from './ground-walls'
import { drawLowerWall } from './draw-lower-wall'

describe('drawLowerWall', () => {
  const original = loadOriginal({ page: 'ground-control.html', names: [], storage: groundLock })
  const piece = originalSnippet('ground-control.html', '/* lower wall', '/* ceiling tiles')
  const cases = [
    { tick: 0, ts: 0, cam: 0, still: false, wall: 0, sky: 0, star: 0, zero: 0, clock: 0 },
    { tick: 9, ts: 2300, cam: 300, still: false, wall: 1, sky: 1, star: 1, zero: 1, clock: 1 },
    { tick: 7, ts: 11000, cam: 640, still: true, wall: 3, sky: 2, star: 0, zero: 2, clock: 2 },
    { tick: 13, ts: 47000, cam: 120, still: false, wall: 2, sky: 4, star: 1, zero: 3, clock: 3 },
  ]
  it.each(cases)("draws as the original's draw does: %o", ({ tick, ts, cam, still, wall, sky, star, zero, clock }) => {
    original.inside(
      `tick = ${tick}; cam = ${cam}; still = ${still}; S.reg.wall = ${wall}; S.reg.sky = ${sky}; S.reg.star = ${star}; S.reg.zero = ${zero}; S.reg.clock = ${clock}`,
    )
    original.run.canvasLog.length = 0
    original.inside(`var i, j, lx, ts = ${ts}, wl = WALLS[S.reg.wall % WALLS.length]; ${piece}`)
    const { view, log } = recordingView(still)
    Object.assign(view, { tick, cam })
    const reg = { wall, sky, star, zero, clock }
    drawLowerWall(view, GROUND_WALLS[wall % 4] ?? [])
    expect(log).toEqual(original.run.canvasLog)
    expect([reg, GROUND_WALLS.length]).toEqual([{ wall, sky, star, zero, clock }, 4])
  })
})
