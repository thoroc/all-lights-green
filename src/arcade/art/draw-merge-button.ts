import { rect, text } from '../canvas'
import type { View } from '../canvas'

// Drawing 7: the big red merge button on its plinth, under a MERGE sign.
export const drawMergeButton = (view: View, x: number): void => {
  rect(view, x - 12, 108, 24, 24, '#4a3d85')
  rect(view, x - 12, 108, 24, 1, '#6a5fa0')
  rect(view, x - 13, 103, 26, 5, '#ffd447')
  for (let i = 0; i < 4; i++) rect(view, x - 12 + i * 7, 103, 3, 5, '#17122b')
  rect(view, x - 7, 96, 14, 7, '#ff3b3b')
  rect(view, x - 5, 96, 6, 2, '#ff9a9a')
  text(view, 'MERGE', x, 80, '#ff7a6b')
}
