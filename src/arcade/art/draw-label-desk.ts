import { rect } from '../canvas'
import type { View } from '../canvas'

// Drawing 5: a desk with a pile of paper, a sticky note and a pink label.
export const drawLabelDesk = (view: View, x: number): void => {
  rect(view, x - 24, 112, 48, 5, '#7a5440')
  rect(view, x - 24, 112, 48, 1, '#96694f')
  rect(view, x - 22, 117, 4, 15, '#4f3528')
  rect(view, x + 18, 117, 4, 15, '#4f3528')
  rect(view, x - 18, 105, 16, 7, '#f6eedc')
  rect(view, x - 18, 107, 16, 1, '#8d86b3')
  rect(view, x - 18, 109, 16, 1, '#8d86b3')
  rect(view, x - 15, 102, 9, 3, '#ffd447')
  rect(view, x + 6, 96, 6, 10, '#ff6fa8')
  rect(view, x + 3, 106, 12, 6, '#7a2b55')
}
