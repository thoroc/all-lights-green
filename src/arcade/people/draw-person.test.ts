import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../fixtures/oracle'
import { recordingView } from '../../../fixtures/views'
import { drawPerson } from './draw-person'

describe('drawPerson', () => {
  const original = loadOriginal({ page: 'basement-bootcamp.html', names: ['person'] })
  const pal = ['#30265e', '#5cc070', '#3f8f52', '#e8c39e', '#c9c4d6']
  const cases = [-1, 0, 1, 2, 3, 4, 5].flatMap(acc =>
    [
      { f: 0, dr: 1, wk: false, dy: 0, tick: 0 },
      { f: 1, dr: -1, wk: true, dy: 3, tick: 13 },
      { f: 0, dr: -1, wk: true, dy: 0, tick: 2 },
    ].map(pose => ({ acc, ...pose })),
  )
  it.each(cases)("draws as the original's person does: %o", ({ acc, f, dr, wk, dy, tick }) => {
    original.inside(`tick = ${tick}; cam = 10`)
    original.run.canvasLog.length = 0
    original.exports.person(100.4, f, dr, wk, pal, acc, dy)
    const { view, log } = recordingView()
    Object.assign(view, { tick, cam: 10 })
    drawPerson(view, 100.4, f, dr, wk, pal, acc, dy)
    expect(log).toEqual(original.run.canvasLog)
  })
})
