import { rect } from '../canvas'
import type { View } from '../canvas'

// Drawing 2: a server rack, its lights blinking, a cable running down the side.
export const drawServerRack = (view: View, x: number): void => {
  rect(view, x - 18, 60, 36, 72, '#0c0919')
  rect(view, x - 16, 62, 32, 68, '#17122b')
  for (let j = 0; j < 7; j++) {
    rect(view, x - 14, 65 + j * 9, 28, 6, '#231b45')
    rect(view, x - 14, 65 + j * 9, 28, 1, '#30265e')
    rect(view, x - 12, 67 + j * 9, 2, 2, (view.tick + j) % 3 ? '#62e0e6' : '#1d4a4d')
    rect(view, x - 8, 67 + j * 9, 2, 2, (view.tick + j * 2) % 5 ? '#ffd447' : '#5a4a14')
    rect(view, x + 2, 67 + j * 9, 10, 2, '#17122b')
  }
  rect(view, x + 18, 90, 6, 1, '#111')
  rect(view, x + 23, 90, 1, 42, '#111')
}
