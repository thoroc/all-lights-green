import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../fixtures/oracle'
import { recordingView } from '../../../fixtures/views'
import { rect } from './rect'

describe('rect', () => {
  const cases = [
    { cam: 0, x: 60.4, y: 20, w: 3, h: 4 },
    { cam: 40, x: 60.6, y: 20, w: 3, h: 4 },
    { cam: 0, x: 321, y: 1, w: 3, h: 4 },
    { cam: 100, x: 96, y: 1, w: 3, h: 4 },
  ]
  it.each(cases)("draws as the original's R does, or not at all off screen: %o", ({ cam, x, y, w, h }) => {
    const original = loadOriginal({ page: 'basement-bootcamp.html', names: ['R'] })
    original.inside(`cam = ${cam}; yo = 2`)
    original.run.canvasLog.length = 0
    original.exports.R(x, y, w, h, '#abc')
    const { view, log } = recordingView()
    view.cam = cam
    view.yo = 2
    rect(view, x, y, w, h, '#abc')
    expect(log).toEqual(original.run.canvasLog)
  })
})
