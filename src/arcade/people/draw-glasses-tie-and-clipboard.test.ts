import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../fixtures/oracle'
import { recordingView } from '../../../fixtures/views'
import { personLayout } from './person-layout'
import { drawGlassesTieAndClipboard } from './draw-glasses-tie-and-clipboard'

describe('drawGlassesTieAndClipboard', () => {
  const original = loadOriginal({ page: 'basement-bootcamp.html', names: ['person'] })
  const pal = ['#30265e', '#5cc070', '#3f8f52', '#e8c39e', '#c9c4d6']
  it.each([1, -1])("adds what the original's person adds for accessory 5, facing %i", dr => {
    original.run.canvasLog.length = 0
    original.exports.person(100, 0, dr, false, pal, -1, 0)
    const bare = original.run.canvasLog.length
    original.run.canvasLog.length = 0
    original.exports.person(100, 0, dr, false, pal, 5, 0)
    const { view, log } = recordingView()
    drawGlassesTieAndClipboard(view, 100, personLayout(100, 0, dr, false, 0), dr)
    expect(log).toEqual(original.run.canvasLog.slice(bare))
  })
})
