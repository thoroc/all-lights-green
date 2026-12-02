import { describe, expect, it } from 'bun:test'
import { recordingView } from './recording-view'

describe('recordingView', () => {
  it('gives a view whose canvas calls are recorded under the same names as the original page', () => {
    const { view, log } = recordingView()
    view.main.fillRect(1, 2, 3, 4)
    view.scratch.clearRect(0, 0, 100, 100)
    expect(log).toEqual(['c0.fillRect(1,2,3,4)', 'c1.clearRect(0,0,100,100)'])
    expect(view.still).toBe(false)
    expect(recordingView(true).view.still).toBe(true)
  })
})
