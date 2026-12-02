import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../fixtures/oracle'
import { recordingView } from '../../../fixtures/views'
import { sign } from './sign'

describe('sign', () => {
  it("frames a sign and centres its lines, as the original's sign does", () => {
    const original = loadOriginal({ page: 'basement-bootcamp.html', names: ['sign'] })
    original.run.canvasLog.length = 0
    original.exports.sign(312, 16, 100, 35, ['DAYS SINCE', 'FORCE PUSH', '0'], '#ff7a6b')
    const { view, log } = recordingView()
    sign(view, 312, 16, 100, 35, ['DAYS SINCE', 'FORCE PUSH', '0'], '#ff7a6b')
    expect(log).toEqual(original.run.canvasLog)
  })
})
