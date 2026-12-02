import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../fixtures/oracle'
import { recordingView } from '../../../fixtures/views'
import { polygon } from './polygon'

describe('polygon', () => {
  it("fills a shape on the room canvas from the camera, as the original's poly does", () => {
    const points = [
      [68, 15],
      [92, 15],
      [132, 132],
      [28, 132],
    ]
    const original = loadOriginal({ page: 'basement-bootcamp.html', names: ['poly'] })
    original.inside('cam = 12')
    original.run.canvasLog.length = 0
    original.exports.poly(points, 'rgba(255,236,170,0.08)')
    const { view, log } = recordingView()
    view.cam = 12
    polygon(view, points, 'rgba(255,236,170,0.08)')
    expect(log).toEqual(original.run.canvasLog)
  })
})
