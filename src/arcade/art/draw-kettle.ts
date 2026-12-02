import { rect } from '../canvas'
import type { View } from '../canvas'

// Drawing 9: the kettle on a table between two mugs, steam rising.
export const drawKettle = (view: View, x: number): void => {
  rect(view, x - 18, 114, 36, 4, '#7a5440')
  rect(view, x - 18, 114, 36, 1, '#96694f')
  rect(view, x - 16, 118, 3, 14, '#4f3528')
  rect(view, x + 13, 118, 3, 14, '#4f3528')
  rect(view, x - 7, 100, 14, 14, '#d6cdb4')
  rect(view, x - 7, 100, 14, 2, '#a59c84')
  rect(view, x + 7, 103, 4, 3, '#d6cdb4')
  rect(view, x - 10, 103, 3, 8, '#a59c84')
  rect(view, x - 16, 108, 5, 6, '#ff6fa8')
  rect(view, x + 12, 108, 5, 6, '#62e0e6')
  if (view.tick % 2) {
    rect(view, x + 11, 97, 1, 4, '#6b6394')
    rect(view, x + 13, 94, 1, 4, '#6b6394')
  } else {
    rect(view, x + 12, 96, 1, 4, '#6b6394')
  }
}
