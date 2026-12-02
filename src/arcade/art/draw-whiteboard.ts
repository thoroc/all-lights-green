import { rect } from '../canvas'
import type { View } from '../canvas'

// Drawing 1: a whiteboard on legs, with sticky notes and a plan scrawled on it.
export const drawWhiteboard = (view: View, x: number): void => {
  rect(view, x - 24, 66, 48, 40, '#8d86b3')
  rect(view, x - 22, 68, 44, 36, '#f6eedc')
  rect(view, x - 20, 106, 2, 26, '#8d86b3')
  rect(view, x + 18, 106, 2, 26, '#8d86b3')
  rect(view, x - 22, 104, 44, 2, '#6b6394')
  rect(view, x - 18, 72, 10, 6, '#62a0e6')
  rect(view, x - 4, 72, 10, 6, '#ff6fa8')
  rect(view, x + 10, 72, 8, 6, '#5cc070')
  rect(view, x - 8, 74, 4, 1, '#241a47')
  rect(view, x + 6, 74, 4, 1, '#241a47')
  rect(view, x - 18, 84, 30, 1, '#241a47')
  rect(view, x - 18, 88, 22, 1, '#241a47')
  rect(view, x - 18, 92, 26, 1, '#241a47')
  rect(view, x - 10, 101, 8, 2, '#ff3b3b')
  rect(view, x + 2, 101, 6, 2, '#62a0e6')
}
