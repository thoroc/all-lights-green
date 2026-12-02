import { describe, expect, it } from 'bun:test'
import { loadOriginal, originalSnippet } from '../../../fixtures/oracle'
import { recordingView } from '../../../fixtures/views'
import { prepareCanvas } from './prepare-canvas'

describe('prepareCanvas', () => {
  it("sets up the room canvas and the scratch canvas as the original's draw does first", () => {
    const original = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
    original.inside('K = 3')
    original.run.canvasLog.length = 0
    original.inside(originalSnippet('basement-bootcamp.html', 'c.setTransform(K', 'cam = Math.max(0, Math.min(W - VW'))
    const { view, log } = recordingView()
    view.k = 3
    prepareCanvas(view)
    expect(log).toEqual(original.run.canvasLog)
  })
})
