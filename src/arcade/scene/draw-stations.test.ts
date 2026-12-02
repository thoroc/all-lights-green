import { describe, expect, it } from 'bun:test'
import { loadOriginal, originalSnippet } from '../../../fixtures/oracle'
import { recordingView } from '../../../fixtures/views'
import { basementConfig, basementStations } from '../../games'
import { stationDrawings } from '../art'
import { drawStations } from './draw-stations'

describe('drawStations', () => {
  const original = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
  const piece = originalSnippet(
    'basement-bootcamp.html',
    'ST.forEach(function (s) { var d = s.door',
    'NPC.forEach(function (p, k) { P(',
  )
  const cases = [
    { tick: 0, cam: 0, done: {}, met: {}, all: false },
    { tick: 1, cam: 300, done: { allow: 100, data: 25 }, met: { 0: 1, 1: 1, 2: 1 }, all: false },
    { tick: 1, cam: 640, done: { label: 100 }, met: { 3: 1, 4: 1 }, all: true },
  ]
  it.each(cases)(
    "draws every station, its light and the door as the original's draw does: %o",
    ({ tick, cam, done, met, all }) => {
      original.inside(`tick = ${tick}; cam = ${cam}; S.done = ${JSON.stringify(done)}; S.met = ${JSON.stringify(met)}`)
      original.run.canvasLog.length = 0
      original.inside(`var all = ${all}; ${piece}`)
      const { view, log } = recordingView()
      Object.assign(view, { tick, cam })
      drawStations(view, basementStations, stationDrawings, { done, met, reg: {} }, all, basementConfig.stationLamp)
      expect(log).toEqual(original.run.canvasLog)
    },
  )
  it("gives each drawing the auditor's changes, for a drawing that shows them", () => {
    const seen: Record<string, number>[] = []
    const { view } = recordingView()
    drawStations(
      view,
      basementStations.slice(0, 1),
      [(_view, _x, _done, reg) => void seen.push(reg)],
      { done: {}, met: {}, reg: { vis: 1 } },
      false,
      basementConfig.stationLamp,
    )
    expect(seen).toEqual([{ vis: 1 }])
  })
})
