import { describe, expect, it } from 'bun:test'
import { loadOriginal, originalSnippet } from '../../../fixtures/oracle'
import { recordingView } from '../../../fixtures/views'
import { drawAuditor } from './draw-auditor'

describe('drawAuditor', () => {
  const original = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
  const piece = originalSnippet('basement-bootcamp.html', 'if (reg) P(', '/* Pip */')
  const cases = [
    { reg: { x: 330.5, home: 1, tx: 326, st: 0, t: 0 }, x: 300, ts: 100 },
    { reg: { x: 326, home: 1, tx: 326, st: 1, t: 0 }, x: 300, ts: 260 },
    { reg: { x: 340, home: -1, tx: 274, st: 2, t: 0 }, x: 300, ts: 400 },
  ]
  it.each(cases)(
    "draws the auditor walking in, turned to the player, then leaving, as the original's draw does: %o",
    ({ reg, x, ts }) => {
      original.inside(`tick = 1; cam = 140; S.x = ${x}; reg = ${JSON.stringify(reg)}`)
      original.run.canvasLog.length = 0
      original.inside(`var ts = ${ts}; ${piece}`)
      const { view, log } = recordingView()
      Object.assign(view, { tick: 1, cam: 140 })
      drawAuditor(view, reg, x, ts)
      expect(log).toEqual(original.run.canvasLog)
    },
  )
})
