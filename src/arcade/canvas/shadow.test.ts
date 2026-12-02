import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../fixtures/oracle'
import { recordingView } from '../../../fixtures/views'
import { shadow } from './shadow'

describe('shadow', () => {
  it("lays a shadow on the floor as the original's shadow does", () => {
    const original = loadOriginal({ page: 'basement-bootcamp.html', names: ['shadow'] })
    original.run.canvasLog.length = 0
    original.exports.shadow(188, 20)
    const { view, log } = recordingView()
    shadow(view, 188, 20)
    expect(log).toEqual(original.run.canvasLog)
  })
})
