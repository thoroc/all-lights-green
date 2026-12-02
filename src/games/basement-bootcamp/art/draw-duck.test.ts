import { describe, expect, it } from 'bun:test'
import { loadOriginal, originalSnippet } from '../../../../fixtures/oracle'
import { recordingView } from '../../../../fixtures/views'
import { drawDuck } from './draw-duck'

describe('drawDuck', () => {
  const original = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
  const piece = originalSnippet('basement-bootcamp.html', 'ol(61, 104, 10, 9', 'shadow(188, 20)')
  it.each([0, 1])("draws as the original's draw does, at tick %i", tick => {
    original.inside(`tick = ${tick}; cam = 0`)
    original.run.canvasLog.length = 0
    original.inside(piece)
    const { view, log } = recordingView()
    Object.assign(view, { tick, cam: 0 })
    drawDuck(view)
    expect(log).toEqual(original.run.canvasLog)
  })
})
