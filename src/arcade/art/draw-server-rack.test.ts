import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../fixtures/oracle'
import { recordingView } from '../../../fixtures/views'
import { drawServerRack } from './draw-server-rack'

describe('drawServerRack', () => {
  const original = loadOriginal({ page: 'basement-bootcamp.html', names: ['D'] })
  const cases = [0, 1, 2, 3, 13].flatMap(tick => [true, false].map(done => ({ tick, done })))
  it.each(cases)("draws as the original's drawing 2 does: %o", ({ tick, done }) => {
    original.inside(`tick = ${tick}; cam = 20`)
    original.run.canvasLog.length = 0
    original.exports.D[2](85, done)
    const { view, log } = recordingView()
    Object.assign(view, { tick, cam: 20 })
    drawServerRack(view, 85)
    expect(log).toEqual(original.run.canvasLog)
  })
})
