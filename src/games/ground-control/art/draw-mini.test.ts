import { describe, expect, it } from 'bun:test'
import { groundLock } from '../../../../fixtures/journeys'
import { loadOriginal } from '../../../../fixtures/oracle'
import { recordingView } from '../../../../fixtures/views'
import { drawMini } from './draw-mini'

describe('drawMini', () => {
  it.each([
    { tick: 0, vis: 0, tip: '#5cf08a' },
    { tick: 1, vis: 1, tip: '#ffd447' },
    { tick: 2, vis: 3, tip: '#ff6fa8' },
  ])("draws a member of Pip's crew as the original's mini: %o", ({ tick, vis, tip }) => {
    const { exports, inside, run } = loadOriginal({ page: 'ground-control.html', names: ['mini'], storage: groundLock })
    inside(`tick = ${tick}; cam = 20; S.reg.vis = ${vis}`)
    run.canvasLog.length = 0
    exports.mini(120, 76, tip)
    const { view, log } = recordingView()
    Object.assign(view, { tick, cam: 20 })
    drawMini(view, 120, 76, tip, vis)
    expect(log).toEqual(run.canvasLog)
  })
})
