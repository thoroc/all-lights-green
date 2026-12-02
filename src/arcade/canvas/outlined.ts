import type { View } from './view'

// One object with a one-pixel dark outline, as the originals' ol: paint it on the scratch canvas, stamp its silhouette
// four ways on the room canvas, then the object on top. Skipped when wholly off screen.
export const outlined = (view: View, x0: number, y0: number, w0: number, h0: number, paint: () => void): void => {
  if (x0 - view.cam > view.vw + 2 || x0 + w0 - view.cam < -2) return
  const { main, scratch, silhouette, scratchCanvas, silhouetteCanvas } = view
  const cam = view.cam
  const dx = Math.round(x0 - cam) - 1
  const dy = y0 - 1
  const w = w0 + 2
  const h = h0 + 2
  scratch.clearRect(0, 0, 100, 100)
  Object.assign(view, { target: scratch, cam: x0 - 1, yo: y0 - 1 })
  paint()
  Object.assign(view, { target: main, cam, yo: 0 })
  silhouette.globalCompositeOperation = 'source-over'
  silhouette.clearRect(0, 0, 100, 100)
  silhouette.drawImage(scratchCanvas, 0, 0)
  silhouette.globalCompositeOperation = 'source-in'
  silhouette.fillStyle = '#0c0919'
  silhouette.fillRect(0, 0, 100, 100)
  for (const [ox, oy] of [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ])
    main.drawImage(silhouetteCanvas, 0, 0, w, h, dx + (ox ?? 0), dy + (oy ?? 0), w, h)
  main.drawImage(scratchCanvas, 0, 0, w, h, dx, dy, w, h)
}
