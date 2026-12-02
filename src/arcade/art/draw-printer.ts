import { rect } from '../canvas'
import type { View } from '../canvas'

// Drawing 3: a printer on a table, a sheet of paper bobbing out of it.
export const drawPrinter = (view: View, x: number): void => {
  rect(view, x - 18, 116, 36, 4, '#7a5440')
  rect(view, x - 18, 116, 36, 1, '#96694f')
  rect(view, x - 16, 120, 3, 12, '#4f3528')
  rect(view, x + 13, 120, 3, 12, '#4f3528')
  rect(view, x - 8, 86 + (view.tick % 2), 16, 16, '#f6eedc')
  rect(view, x - 6, 90, 12, 1, '#8d86b3')
  rect(view, x - 6, 93, 5, 1, '#241a47')
  rect(view, x, 93, 6, 1, '#8d86b3')
  rect(view, x - 6, 96, 11, 1, '#8d86b3')
  rect(view, x - 14, 102, 28, 14, '#d6cdb4')
  rect(view, x - 14, 102, 28, 1, '#f0e8d0')
  rect(view, x - 14, 112, 28, 2, '#a59c84')
  rect(view, x + 9, 105, 2, 2, view.tick % 2 ? '#5cf08a' : '#1d4a2a')
}
