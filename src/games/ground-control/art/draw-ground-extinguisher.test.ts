import { describe, expect, it } from 'bun:test'
import { groundLock } from '../../../../fixtures/journeys'
import { loadOriginal, originalSnippet } from '../../../../fixtures/oracle'
import { recordingView } from '../../../../fixtures/views'
import { drawGroundExtinguisher } from './draw-ground-extinguisher'

describe('drawGroundExtinguisher', () => {
  const original = loadOriginal({ page: 'ground-control.html', names: [], storage: groundLock })
  const piece = originalSnippet('ground-control.html', 'ol(812, 111', 'ol(0, 60, 30, 72')
  const cases = [
    { tick: 0, cam: 0, label: 0, plant: 0 },
    { tick: 1, cam: 300, label: 1, plant: 1 },
    { tick: 7, cam: 640, label: 0, plant: 2 },
    { tick: 2, cam: 120, label: 1, plant: 3 },
  ]
  it.each(cases)("draws as the original's draw does: %o", ({ tick, cam, label, plant }) => {
    original.inside(`tick = ${tick}; cam = ${cam}; S.reg.label = ${label}; S.reg.plant = ${plant}`)
    original.run.canvasLog.length = 0
    original.inside(piece)
    const { view, log } = recordingView()
    Object.assign(view, { tick, cam })
    const px = original.inside('plantX()') as number
    drawGroundExtinguisher(view)
    expect(log).toEqual(original.run.canvasLog)
    expect([label, plant, typeof px]).toEqual([label, plant, 'number'])
  })
})
