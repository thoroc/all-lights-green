import { describe, expect, it } from 'bun:test'
import { groundLock } from '../../../../fixtures/journeys'
import { loadOriginal } from '../../../../fixtures/oracle'
import { recordingView } from '../../../../fixtures/views'
import { drawEvidenceWall } from './draw-evidence-wall'

describe('drawEvidenceWall', () => {
  const original = loadOriginal({ page: 'ground-control.html', names: ['D'], storage: groundLock })
  const cases = [0, 1, 2, 3, 13].flatMap(tick =>
    [true, false].flatMap(done => [0, 1].map(vis => ({ tick, done, vis }))),
  )
  it.each(cases)("draws as the original's drawing 11 does: %o", ({ tick, done, vis }) => {
    original.inside(`tick = ${tick}; cam = 20; S.reg.vis = ${vis}`)
    original.run.canvasLog.length = 0
    original.exports.D[11](85, done)
    const { view, log } = recordingView()
    Object.assign(view, { tick, cam: 20 })
    drawEvidenceWall(view, 85, done)
    expect(log).toEqual(original.run.canvasLog)
  })
})
