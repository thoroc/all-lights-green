import { describe, expect, it } from 'bun:test'
import { loadOriginal, originalSnippet } from '../../../../fixtures/oracle'
import { recordingView } from '../../../../fixtures/views'
import { drawExtinguisher } from './draw-extinguisher'

describe('drawExtinguisher', () => {
  const original = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
  const piece = originalSnippet('basement-bootcamp.html', 'ol(903, 114', 'ST.forEach(')
  it.each([0, 1])("draws as the original's draw does, at tick %i", tick => {
    original.inside(`tick = ${tick}; cam = 640`)
    original.run.canvasLog.length = 0
    original.inside(piece)
    const { view, log } = recordingView()
    Object.assign(view, { tick, cam: 640 })
    drawExtinguisher(view)
    expect(log).toEqual(original.run.canvasLog)
  })
})
