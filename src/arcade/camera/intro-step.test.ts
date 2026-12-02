import { describe, expect, it } from 'bun:test'
import { loadOriginal, originalSnippet } from '../../../fixtures/oracle'
import { basementColleagues } from '../../games'
import { introStep } from './intro-step'

describe('introStep', () => {
  const original = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
  const piece = originalSnippet('basement-bootcamp.html', 'var ii = -1;', 'if (shake > 0)')
  it.each([
    { ts: 1000, intro0: 1000, icam: 0, vw: 320 },
    { ts: 4500, intro0: 1000, icam: 37.2, vw: 320 },
    { ts: 900, intro0: 1000, icam: 5, vw: 280 },
    { ts: 9600, intro0: 1000, icam: 600, vw: 320 },
  ])("walks the intro's camera along the colleagues as the original's draw does: %o", ({ ts, intro0, icam, vw }) => {
    original.inside(`S.screen = 'intro'; intro0 = ${intro0}; icam = ${icam}; VW = ${vw}; cam = -1`)
    const ii = original.inside(`var ts = ${ts}; ${piece}; ii`)
    const step = introStep(ts, intro0, icam, basementColleagues, vw)
    expect(step).toEqual({ level: ii, ended: original.inside('S.screen') === 'room', icam: original.inside('icam') })
    if (!step.ended) expect(Math.round(step.icam)).toBe(original.inside('cam'))
  })
})
