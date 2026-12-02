import { describe, expect, it } from 'bun:test'
import { loadOriginal, originalSnippet } from '../../../../fixtures/oracle'
import { recordingView } from '../../../../fixtures/views'
import { drawBucket } from './draw-bucket'

describe('drawBucket', () => {
  const original = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
  const piece = originalSnippet('basement-bootcamp.html', 'var dy = (ts / 6)', 'shadow(800, 26)')
  it.each([
    { ts: 300, still: false, label: 0 },
    { ts: 300, still: true, label: 1 },
    { ts: 700, still: false, label: 1 },
  ])("draws the drip and the bucket as the original's draw does: %o", ({ ts, still, label }) => {
    original.inside(`still = ${still}; S.reg.label = ${label}; cam = 300`)
    original.run.canvasLog.length = 0
    original.inside(`var ts = ${ts}; ${piece}`)
    const { view, log } = recordingView(still)
    view.cam = 300
    drawBucket(view, ts, Boolean(label))
    expect(log).toEqual(original.run.canvasLog)
  })
})
