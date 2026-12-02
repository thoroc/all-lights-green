import type { View } from './view'

// A filled rectangle in room pixels, as the originals' R: placed from the camera, skipped when wholly off screen,
// drawn on the canvas being painted at a whole pixel across.
export const rect = (view: View, x: number, y: number, w: number, h: number, colour: string): void => {
  const left = x - view.cam
  if (left > view.vw || left + w < 0) return
  view.target.fillStyle = colour
  view.target.fillRect(Math.round(left), y - view.yo, w, h)
}
