import { describe, expect, it } from 'bun:test'
import { recordingView } from '../../../fixtures/views'
import { drawPipShadow } from './draw-pip-shadow'

describe('drawPipShadow', () => {
  it("draws Pip's shadow on the floor under it", () => {
    const { view, log } = recordingView()
    drawPipShadow(view, 40)
    expect(log).toEqual(['c0.fillStyle=rgba(0,0,0,0.3)', 'c0.fillRect(35,131,10,1)'])
  })
})
