import { describe, expect, it } from 'bun:test'
import { loadOriginal, originalSnippet } from '../../../../fixtures/oracle'
import { recordingView } from '../../../../fixtures/views'
import { drawVendingMachine } from './draw-vending-machine'

describe('drawVendingMachine', () => {
  const original = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
  const piece = originalSnippet('basement-bootcamp.html', 'shadow(800, 26)', 'ol(903, 114')
  it.each([0, 1])("draws as the original's draw does, at tick %i", tick => {
    original.inside(`tick = ${tick}; cam = 640`)
    original.run.canvasLog.length = 0
    original.inside(`var i, j; ${piece}`)
    const { view, log } = recordingView()
    Object.assign(view, { tick, cam: 640 })
    drawVendingMachine(view)
    expect(log).toEqual(original.run.canvasLog)
  })
})
