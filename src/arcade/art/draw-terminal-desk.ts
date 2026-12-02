import { rect } from '../canvas'
import type { View } from '../canvas'

// Drawing 0: a terminal on a desk, its cursor blinking, a mug beside it.
export const drawTerminalDesk = (view: View, x: number): void => {
  rect(view, x - 26, 112, 52, 5, '#7a5440')
  rect(view, x - 26, 112, 52, 1, '#96694f')
  rect(view, x - 24, 117, 4, 15, '#4f3528')
  rect(view, x + 20, 117, 4, 15, '#4f3528')
  rect(view, x - 14, 84, 28, 24, '#d6cdb4')
  rect(view, x - 14, 84, 28, 1, '#f0e8d0')
  rect(view, x - 11, 87, 22, 15, '#071618')
  rect(view, x - 5, 108, 10, 4, '#a59c84')
  rect(view, x - 9, 90, 2, 1, '#62e0e6')
  rect(view, x - 8, 91, 2, 1, '#62e0e6')
  rect(view, x - 9, 92, 2, 1, '#62e0e6')
  if (view.tick % 2) rect(view, x - 4, 89, 3, 5, '#62e0e6')
  rect(view, x - 9, 96, 12, 1, '#2b6f72')
  rect(view, x - 9, 99, 8, 1, '#2b6f72')
  rect(view, x + 11, 104, 1, 1, '#5cf08a')
  rect(view, x + 16, 106, 5, 6, '#f6eedc')
  rect(view, x + 21, 108, 2, 3, '#f6eedc')
  rect(view, x - 8, 110, 14, 2, '#30265e')
}
