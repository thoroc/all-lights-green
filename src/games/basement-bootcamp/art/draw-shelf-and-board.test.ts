import { describe, expect, it } from 'bun:test'
import { loadOriginal, originalSnippet } from '../../../../fixtures/oracle'
import { recordingView } from '../../../../fixtures/views'
import { drawShelfAndBoard } from './draw-shelf-and-board'

describe('drawShelfAndBoard', () => {
  const original = loadOriginal({ page: 'basement-bootcamp.html', names: ['WALLS'] })
  const piece = originalSnippet('basement-bootcamp.html', '/* a shelf', '/* things that talk back')
  const cases = [
    { tick: 0, ts: 0, cam: 0, still: false, wallN: 0, clock: 0, star: 0 },
    { tick: 9, ts: 2300, cam: 300, still: false, wallN: 1, clock: 1, star: 1 },
    { tick: 7, ts: 11000, cam: 640, still: true, wallN: 3, clock: 2, star: 0 },
  ]
  it.each(cases)("draws as the original's draw does: %o", ({ tick, ts, cam, still, wallN, clock, star }) => {
    original.inside(
      `tick = ${tick}; cam = ${cam}; still = ${still}; S.reg.wall = ${wallN}; S.reg.clock = ${clock}; S.reg.star = ${star}`,
    )
    original.run.canvasLog.length = 0
    original.inside(`var i, j, lx, ts = ${ts}, wl = WALLS[S.reg.wall % WALLS.length]; ${piece}`)
    const { view, log } = recordingView(still)
    Object.assign(view, { tick, cam })
    drawShelfAndBoard(view)
    expect(log).toEqual(original.run.canvasLog)
  })
})
