import { describe, expect, it } from 'bun:test'
import { loadOriginal, originalSnippet } from '../../../../fixtures/oracle'
import { recordingView } from '../../../../fixtures/views'
import { plantX } from '../../../arcade'
import { drawPlant } from './draw-plant'

describe('drawPlant', () => {
  const original = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
  const piece = originalSnippet('basement-bootcamp.html', 'var px = plantX()', 'var dy = (ts / 6)')
  it.each([0, 1, 3])("draws Kevin where the original's draw does, after %i moves", moves => {
    original.inside(`S.reg.plant = ${moves}; cam = 0`)
    original.run.canvasLog.length = 0
    original.inside(piece)
    const { view, log } = recordingView()
    drawPlant(view, plantX(moves, [293, 552, 742, 18]))
    expect(log).toEqual(original.run.canvasLog)
  })
})
