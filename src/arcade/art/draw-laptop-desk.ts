import { rect } from '../canvas'
import type { View } from '../canvas'

// Drawing 10: a laptop on a desk with a sheet of notes and a cup.
export const drawLaptopDesk = (view: View, x: number): void => {
  rect(view, x - 18, 114, 36, 4, '#7a5440')
  rect(view, x - 18, 114, 36, 1, '#96694f')
  rect(view, x - 16, 118, 3, 14, '#4f3528')
  rect(view, x + 13, 118, 3, 14, '#4f3528')
  rect(view, x - 7, 94 + (view.tick % 2), 14, 12, '#f6eedc')
  rect(view, x - 5, 97, 10, 1, '#8d86b3')
  rect(view, x - 5, 100, 7, 1, '#8d86b3')
  rect(view, x - 14, 104, 28, 10, '#62a0e6')
  rect(view, x - 14, 104, 28, 1, '#8fc0ff')
  rect(view, x - 10, 106, 20, 2, '#17122b')
  rect(view, x + 9, 110, 2, 2, '#5cf08a')
  rect(view, x - 26, 128, 12, 2, '#f6eedc')
  rect(view, x - 25, 126, 12, 2, '#d6cdb4')
}
