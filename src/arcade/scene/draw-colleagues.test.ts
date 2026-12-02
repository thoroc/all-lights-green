import { describe, expect, it } from 'bun:test'
import { loadOriginal, originalSnippet } from '../../../fixtures/oracle'
import { recordingView } from '../../../fixtures/views'
import { basementColleagues, basementStations } from '../../games'
import { drawColleagues } from './draw-colleagues'

describe('drawColleagues', () => {
  const original = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
  const piece = originalSnippet('basement-bootcamp.html', 'NPC.forEach(function (p, k) { P(', 'if (reg) P(')
  const cases = [
    { tick: 0, cam: 0, x: 62, done: {}, met: {}, ii: -1 },
    { tick: 1, cam: 100, x: 300, done: { prompt: 1, clear: 1 }, met: { 0: 1 }, ii: 1 },
    { tick: 2, cam: 640, x: 900, done: {}, met: { 0: 1 }, ii: 4 },
  ]
  it.each(cases)(
    'draws every colleague, facing the player, with a ! when they have news: %o',
    ({ tick, cam, x, done, met, ii }) => {
      original.inside(
        `tick = ${tick}; cam = ${cam}; S.x = ${x}; S.done = ${JSON.stringify(done)}; S.met = ${JSON.stringify(met)}`,
      )
      original.run.canvasLog.length = 0
      original.inside(`var ii = ${ii}; ${piece}`)
      const { view, log } = recordingView()
      Object.assign(view, { tick, cam })
      drawColleagues(view, basementColleagues, basementStations, { x, done, met }, ii)
      expect(log).toEqual(original.run.canvasLog)
    },
  )
})
