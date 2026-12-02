import { describe, expect, it } from 'bun:test'
import { groundLock } from '../../../../fixtures/journeys'
import { loadOriginal } from '../../../../fixtures/oracle'
import { recordingView } from '../../../../fixtures/views'
import { parallaxRect } from './parallax-rect'

describe('parallaxRect', () => {
  it.each([
    { cam: 0, f: 0.3, x: 100 },
    { cam: 640, f: 0.6, x: 30 },
    { cam: 640, f: 0.1, x: 10 },
    { cam: 0, f: 0.05, x: 900 },
  ])("draws on the room canvas at a fraction of the camera's speed, as the original's RP: %o", ({ cam, f, x }) => {
    const { exports, inside, run } = loadOriginal({ page: 'ground-control.html', names: ['RP'], storage: groundLock })
    inside(`cam = ${cam}`)
    run.canvasLog.length = 0
    exports.RP(f, x, 40, 12, 6, '#5a3a7a')
    const { view, log } = recordingView()
    view.cam = cam
    parallaxRect(view, f, x, 40, 12, 6, '#5a3a7a')
    expect(log).toEqual(run.canvasLog)
  })
})
