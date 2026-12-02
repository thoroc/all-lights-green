import { describe, expect, it } from 'bun:test'
import { loadOriginal, originalSnippet } from '../../../fixtures/oracle'
import { recordingView } from '../../../fixtures/views'
import { drawFlash } from './draw-flash'

describe('drawFlash', () => {
  it("washes the view red, as the original's draw does while a mistake flashes", () => {
    const original = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
    original.inside('flash = 2; VW = 300')
    original.run.canvasLog.length = 0
    original.inside(originalSnippet('basement-bootcamp.html', 'if (flash > 0)', '\n}\nfunction frame'))
    const { view, log } = recordingView()
    view.vw = 300
    drawFlash(view)
    expect(log).toEqual(original.run.canvasLog)
    expect(original.inside('flash')).toBe(1)
  })
})
