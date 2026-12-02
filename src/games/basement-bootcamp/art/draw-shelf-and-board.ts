import { rect } from '../../../arcade'
import type { View } from '../../../arcade'

// A shelf of laminated specs, a board of sticky notes, and the faint glow of the first desk's screen.
export const drawShelfAndBoard = (view: View): void => {
  rect(view, 309, 79, 42, 4, '#0c0919')
  rect(view, 310, 80, 40, 2, '#7a5440')
  rect(view, 312, 82, 2, 3, '#4f3528')
  rect(view, 346, 82, 2, 3, '#4f3528')
  const covers = ['#62a0e6', '#ff6fa8', '#5cc070', '#ffd447']
  for (let i = 0; i < 7; i++) {
    rect(view, 313 + i * 5, 68 + (i % 3), 4, 12 - (i % 3), covers[i % 4] ?? '')
    rect(view, 314 + i * 5, 71 + (i % 3), 2, 3, '#f6eedc')
  }
  rect(view, 667, 61, 38, 28, '#0c0919')
  rect(view, 668, 62, 36, 26, '#7a5440')
  rect(view, 670, 64, 32, 22, '#b08a5a')
  rect(view, 672, 66, 7, 7, '#ffd447')
  rect(view, 682, 67, 7, 7, '#ff6fa8')
  rect(view, 692, 65, 7, 7, '#62e0e6')
  rect(view, 675, 76, 7, 7, '#5cf08a')
  rect(view, 688, 77, 9, 6, '#f6eedc')
  rect(view, 675, 66, 1, 1, '#ff3b3b')
  rect(view, 685, 67, 1, 1, '#ff3b3b')
  rect(view, 695, 65, 1, 1, '#ff3b3b')
  rect(view, 60, 78, 50, 36, 'rgba(98,224,230,0.07)')
}
