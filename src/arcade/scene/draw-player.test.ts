import { describe, expect, it } from 'bun:test'
import { loadOriginal, originalSnippet } from '../../../fixtures/oracle'
import { recordingView } from '../../../fixtures/views'
import { drawPlayer } from './draw-player'

describe('drawPlayer', () => {
  const original = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
  const piece = originalSnippet(
    'basement-bootcamp.html',
    'var tp = TOPS',
    'for (i = 0; i < 6; i++) { lx = 80 + i * 160; if (i === 3',
  )
  const cases = [
    { x: 62, top: 0, walking: false, dir: 1, ts: 0 },
    { x: 300.7, top: 1, walking: true, dir: -1, ts: 130 },
    { x: 500, top: 2, walking: true, dir: 1, ts: 260 },
  ]
  it.each(cases)(
    "draws the player in the auditor's choice of top, walking or standing: %o",
    ({ x, top, walking, dir, ts }) => {
      original.inside(`tick = 1; cam = 200; S.x = ${x}; S.reg.top = ${top}; walking = ${walking}; dir = ${dir}`)
      original.run.canvasLog.length = 0
      original.inside(`var ts = ${ts}; ${piece}`)
      const { view, log } = recordingView()
      Object.assign(view, { tick: 1, cam: 200 })
      drawPlayer(view, x, top, walking, dir, ts)
      expect(log).toEqual(original.run.canvasLog)
    },
  )
})
