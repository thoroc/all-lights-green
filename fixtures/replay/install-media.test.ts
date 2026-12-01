import { describe, expect, it } from 'bun:test'
import { Window } from 'happy-dom'
import { installMedia } from './install-media'

describe('installMedia', () => {
  it('gives each canvas a recording context, named in the order they are asked for', () => {
    const win: any = new Window()
    const canvasLog: string[] = []
    installMedia(win, { canvasLog, audioLog: [], now: () => 0 })
    const first = win.document.createElement('canvas').getContext('2d')
    const second = win.document.createElement('canvas').getContext('2d')
    first.fillRect(0, 0, 1, 1)
    second.fillStyle = '#000'
    expect(canvasLog).toEqual(['c0.fillRect(0,0,1,1)', 'c1.fillStyle=#000'])
    expect(first.canvas.tagName).toBe('CANVAS')
  })
  it('turns a canvas into a fixed image', () => {
    const win: any = new Window()
    installMedia(win, { canvasLog: [], audioLog: [], now: () => 0 })
    expect(win.document.createElement('canvas').toDataURL('image/png')).toBe('data:image/png;base64,RkFLRQ==')
  })
  it('offers a recording AudioContext on the clock', () => {
    const win: any = new Window()
    const audioLog: string[] = []
    installMedia(win, { canvasLog: [], audioLog, now: () => 500 })
    const ac = new win.AudioContext()
    ac.createGain()
    expect(audioLog).toEqual(['ac.createGain()'])
    expect(ac.currentTime).toBe(0.5)
  })
})
