import { describe, expect, it } from 'bun:test'
import { recordingView } from '../../../fixtures/views'
import { drawStationLight } from './draw-station-light'

describe('drawStationLight', () => {
  const basement = { cable: false, lit: 'rgba(255,90,90,0.25)', green: 'rgba(92,240,138,0.2)' }
  it.each([
    { done: true, met: true, tick: 1, lamp: '#5cf08a', glow: 'rgba(92,240,138,0.2)', shine: '#fff' },
    { done: false, met: false, tick: 1, lamp: '#4a3d85', glow: undefined, shine: '#6a5fa0' },
    { done: false, met: true, tick: 1, lamp: '#ff5a5a', glow: 'rgba(255,90,90,0.25)', shine: '#fff' },
    { done: false, met: true, tick: 2, lamp: '#7a2222', glow: undefined, shine: '#6a5fa0' },
  ])('shows green when done, dark until met, then blinking red: %o', ({ done, met, tick, lamp, glow, shine }) => {
    const { view, log } = recordingView()
    view.tick = tick
    drawStationLight(view, 100, { done, met }, basement)
    const colours = log.filter(call => call.startsWith('c0.fillStyle=')).map(call => call.slice(13))
    expect(colours).toEqual([...(glow ? [glow] : []), '#0c0919', '#231b45', lamp, shine])
  })
  it("hangs the lamp on a cable from the ceiling, with the game's own glows, where the game has them", () => {
    const { view, log } = recordingView()
    view.tick = 1
    drawStationLight(view, 100, { done: false, met: true }, { cable: true, lit: 'rgba(255,90,90,0.3)', green: 'x' })
    expect(log.slice(0, 4)).toEqual([
      'c0.fillStyle=#0c0919',
      'c0.fillRect(100,10,1,42)',
      'c0.fillStyle=rgba(255,90,90,0.3)',
      'c0.fillRect(93,50,14,11)',
    ])
  })
})
