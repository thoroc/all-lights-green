import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../fixtures/oracle'
import { recordingView } from '../../../fixtures/views'
import { text } from './text'

describe('text', () => {
  it("writes as the original's T does, from the camera and the offset", () => {
    const original = loadOriginal({ page: 'basement-bootcamp.html', names: ['T'] })
    original.inside('cam = 30; yo = 4')
    original.run.canvasLog.length = 0
    original.exports.T('EXIT', 70.6, 68, '#4a3d85')
    const { view, log } = recordingView()
    view.cam = 30
    view.yo = 4
    text(view, 'EXIT', 70.6, 68, '#4a3d85')
    expect(log).toEqual(original.run.canvasLog)
  })
})
