import { describe, expect, it } from 'bun:test'
import { loadOriginal, originalSnippet } from '../../../fixtures/oracle'
import { recordingView } from '../../../fixtures/views'
import { drawPip } from './draw-pip'
import { drawPipShadow } from './draw-pip-shadow'
import { pipHeight } from './pip-height'

describe('drawPip', () => {
  const original = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
  const pip = originalSnippet('basement-bootcamp.html', 'ay0 = 70 + (still', 'var tp = TOPS')
  it.each([
    { tick: 0, ts: 660, still: false },
    { tick: 1, ts: 1980, still: false },
    { tick: 11, ts: 660, still: true },
  ])("draws Pip as the original's draw does, after its shadow: %o", ({ tick, ts, still }) => {
    original.inside(`tick = ${tick}; still = ${still}; ax = 150.6; cam = 30`)
    original.run.canvasLog.length = 0
    original.inside(`var ts = ${ts}; ${pip}`)
    const { view, log } = recordingView(still)
    Object.assign(view, { tick, cam: 30 })
    drawPipShadow(view, 150.6)
    drawPip(view, 150.6, pipHeight(ts, still))
    expect(log).toEqual(original.run.canvasLog)
  })
})
