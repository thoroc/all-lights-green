import type { View } from './view'

// The view over the room canvas, as the originals set it up: the room canvas's context first, then the two scratch
// canvases, 100 pixels square, in that order; nothing drawn yet, the camera at 0, a 320 by 164 view at 2 to 1.
export const createView = (doc: Document, canvas: HTMLCanvasElement, still: boolean): View => {
  const main = canvas.getContext('2d') as CanvasRenderingContext2D
  const scratchCanvas = doc.createElement('canvas')
  const scratch = scratchCanvas.getContext('2d') as CanvasRenderingContext2D
  const silhouetteCanvas = doc.createElement('canvas')
  const silhouette = silhouetteCanvas.getContext('2d') as CanvasRenderingContext2D
  for (const scratchpad of [scratchCanvas, silhouetteCanvas]) {
    scratchpad.width = 100
    scratchpad.height = 100
  }
  return {
    main,
    scratch,
    silhouette,
    scratchCanvas,
    silhouetteCanvas,
    target: main,
    cam: 0,
    yo: 0,
    vw: 320,
    vh: 164,
    k: 2,
    tick: 0,
    still,
  }
}
