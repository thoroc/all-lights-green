import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../fixtures/oracle'
import { recordingView } from '../../../fixtures/views'
import { drawFigure } from './draw-figure'

describe('drawFigure', () => {
  const original = loadOriginal({ page: 'basement-bootcamp.html', names: ['P'] })
  const pal = ['#30265e', '#ff6fa8', '#c94f83', '#e2b088', '#3a2418']
  it.each([
    { dr: 1, dy: 0 },
    { dr: -1, dy: 3 },
    { dr: 1, dy: undefined },
  ])("stands a person on their shadow, outlined, as the original's P does: %o", ({ dr, dy }) => {
    original.inside('tick = 1; cam = 0')
    original.run.canvasLog.length = 0
    original.exports.P(62, 0, dr, false, pal, -1, dy)
    const { view, log } = recordingView()
    view.tick = 1
    drawFigure(view, 62, 0, dr, false, pal, -1, dy)
    expect(log).toEqual(original.run.canvasLog)
  })
})
