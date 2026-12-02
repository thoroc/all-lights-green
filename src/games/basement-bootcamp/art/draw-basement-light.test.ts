import { describe, expect, it } from 'bun:test'
import { loadOriginal, originalSnippet } from '../../../../fixtures/oracle'
import { recordingView } from '../../../../fixtures/views'
import { drawBasementLight } from './draw-basement-light'

describe('drawBasementLight', () => {
  const original = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
  const piece = originalSnippet(
    'basement-bootcamp.html',
    'for (i = 0; i < 6; i++) { lx = 80 + i * 160; if (i === 3',
    'if (ii >= 0) {',
  )
  it.each([0, 1, 9])('lights the floor under each strip light, the fourth out when it flickers, at tick %i', tick => {
    original.inside(`tick = ${tick}; cam = 250`)
    original.run.canvasLog.length = 0
    original.inside(`var i, lx; ${piece}`)
    const { view, log } = recordingView()
    Object.assign(view, { tick, cam: 250 })
    drawBasementLight(view)
    expect(log).toEqual(original.run.canvasLog)
  })
})
