import { describe, expect, it } from 'bun:test'
import { Window } from 'happy-dom'
import { installMedia } from '../../../fixtures/replay'
import { createView } from './create-view'

describe('createView', () => {
  it('asks for the room canvas first, then the two 100-pixel scratch canvases, as the original does', () => {
    const win: any = new Window()
    const log: string[] = []
    installMedia(win, { canvasLog: log, audioLog: [], now: () => 0 })
    const canvas = win.document.createElement('canvas')
    const view = createView(win.document, canvas, true)
    view.main.fillRect(0, 0, 1, 1)
    view.scratch.fillRect(0, 0, 1, 1)
    view.silhouette.fillRect(0, 0, 1, 1)
    expect(log).toEqual(['c0.fillRect(0,0,1,1)', 'c1.fillRect(0,0,1,1)', 'c2.fillRect(0,0,1,1)'])
    expect([view.scratchCanvas.width, view.scratchCanvas.height, view.silhouetteCanvas.width]).toEqual([100, 100, 100])
    expect(view.target).toBe(view.main)
    expect({
      cam: view.cam,
      yo: view.yo,
      vw: view.vw,
      vh: view.vh,
      k: view.k,
      tick: view.tick,
      still: view.still,
    }).toEqual({ cam: 0, yo: 0, vw: 320, vh: 164, k: 2, tick: 0, still: true })
  })
})
