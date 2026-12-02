import { describe, expect, it } from 'bun:test'
import { groundLock } from '../../../../fixtures/journeys'
import { loadOriginal, originalSnippet } from '../../../../fixtures/oracle'
import { recordingView } from '../../../../fixtures/views'
import { drawGroundLight } from './draw-ground-light'

describe('drawGroundLight', () => {
  const piece = originalSnippet(
    'ground-control.html',
    'for (i = 0; i < 6; i++) { lx = 80 + i * 160; if (i === 4',
    'if (ii >= 0)',
  )
  it.each([0, 9, 4])("draws the light from the panels as the original's draw, at tick %i", tick => {
    const { inside, run } = loadOriginal({ page: 'ground-control.html', names: [], storage: groundLock })
    inside(`tick = ${tick}; cam = 200`)
    run.canvasLog.length = 0
    inside(`var i, lx; ${piece}`)
    const { view, log } = recordingView()
    Object.assign(view, { tick, cam: 200 })
    drawGroundLight(view)
    expect(log).toEqual(run.canvasLog)
  })
})
