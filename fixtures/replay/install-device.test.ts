import { describe, expect, it } from 'bun:test'
import { Window } from 'happy-dom'
import { installDevice } from './install-device'

describe('installDevice', () => {
  it('answers the reduced-motion query as asked, and no other query', () => {
    const win: any = new Window()
    installDevice(win, { reducedMotion: true, sceneWidth: 0 })
    expect(win.matchMedia('(prefers-reduced-motion: reduce)').matches).toBe(true)
    expect(win.matchMedia('(pointer: coarse)').matches).toBe(false)
    const query = win.matchMedia('(x)')
    expect(() => (query.addEventListener('change', () => undefined), query.addListener(() => undefined))).not.toThrow()
  })
  it('gives the scene its width and one device pixel per pixel', () => {
    const win: any = new Window()
    installDevice(win, { reducedMotion: false, sceneWidth: 375 })
    const scene = win.document.createElement('div')
    scene.id = 'scene'
    expect(scene.clientWidth).toBe(375)
    expect(win.document.createElement('div').clientWidth).toBe(0)
    expect(win.devicePixelRatio).toBe(1)
  })
  it('places each canvas at the top left, as big as its pixels, so taps can be placed', () => {
    const win: any = new Window()
    installDevice(win, { reducedMotion: false, sceneWidth: 0 })
    const canvas = win.document.createElement('canvas')
    canvas.width = 640
    canvas.height = 328
    expect(canvas.getBoundingClientRect()).toEqual({
      x: 0,
      y: 0,
      left: 0,
      top: 0,
      right: 640,
      bottom: 328,
      width: 640,
      height: 328,
    })
  })
  it('offers a ResizeObserver that never fires', () => {
    const win: any = new Window()
    installDevice(win, { reducedMotion: false, sceneWidth: 0 })
    const observer = new win.ResizeObserver(() => {
      throw new Error('fired')
    })
    expect(() => (observer.observe(win.document.body), observer.disconnect())).not.toThrow()
  })
})
