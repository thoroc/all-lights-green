import { rect, text } from '../canvas'
import type { View } from '../canvas'

// Drawing 4: a parcel with a question mark, its red light flashing.
export const drawParcel = (view: View, x: number): void => {
  rect(view, x - 16, 118, 32, 14, '#4f3528')
  rect(view, x - 16, 118, 32, 1, '#6b4a3a')
  rect(view, x - 16, 124, 32, 1, '#3a2418')
  rect(view, x - 12, 98, 24, 20, '#b08a5a')
  rect(view, x - 12, 98, 24, 3, '#c9a472')
  rect(view, x - 2, 98, 4, 20, '#e6d2a8')
  text(view, '?', x - 6, 105, '#241a47')
  if (view.tick % 3) rect(view, x + 6, 109, 3, 3, '#ff3b3b')
}
