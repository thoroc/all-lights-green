import { describe, expect, it } from 'bun:test'
import { loadOriginal, originalSnippet } from '../../../fixtures/oracle'
import { roomCamera } from './room-camera'

describe('roomCamera', () => {
  const original = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
  const piece = originalSnippet('basement-bootcamp.html', 'cam = Math.max(0, Math.min(W - VW', 'var ii = -1;')
  const cases = ['room', 'talk', 'ask', 'title', 'game'].flatMap(screen =>
    [
      { x: 62, vw: 320, still: false, ts: 3000 },
      { x: 500.5, vw: 320, still: true, ts: 9000 },
      { x: 930, vw: 280, still: false, ts: 20000 },
    ].map(state => ({ screen, ...state })),
  )
  it.each(cases)("places the camera as the original's draw does: %o", ({ screen, x, vw, still, ts }) => {
    original.inside(`S.screen = '${screen}'; S.x = ${x}; VW = ${vw}; still = ${still}`)
    original.inside(`var ts = ${ts}; ${piece}`)
    expect(roomCamera(screen, x, vw, still, ts)).toBe(original.inside('cam'))
  })
})
