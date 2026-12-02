import type { View } from '../../../arcade'

// A rectangle on the room canvas that moves at a fraction f of the camera's speed, as Ground Control's RP: the sky
// and the skylines behind the glass. Skipped when wholly off screen.
export const parallaxRect = (
  view: View,
  f: number,
  x: number,
  y: number,
  w: number,
  h: number,
  colour: string,
): void => {
  const left = Math.round(x - view.cam * f)
  if (left > view.vw || left + w < 0) return
  view.main.fillStyle = colour
  view.main.fillRect(left, y, w, h)
}
