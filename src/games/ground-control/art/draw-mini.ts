import { rect } from '../../../arcade'
import type { View } from '../../../arcade'

// A member of Pip's crew at (x, y), as Ground Control's mini: a small monitor with an aerial tipped in its own colour,
// two eyes and a flickering light under it; in a high-visibility vest while the auditor has put them in one (vis odd).
export const drawMini = (view: View, x: number, y: number, tip: string, vis: number): void => {
  const vest = vis % 2
  rect(view, x, y - 3, 1, 3, '#8d86b3')
  rect(view, x - 1, y - 4, 3, 1, tip)
  rect(view, x - 4, y, 8, 6, vest ? '#ffd447' : '#d6cdb4')
  rect(view, x - 4, y, 8, 1, vest ? '#fff3b0' : '#f0e8d0')
  if (vest) rect(view, x - 4, y + 5, 8, 1, '#f6eedc')
  rect(view, x - 3, y + 1, 6, 4, '#071618')
  rect(view, x - 2, y + 2, 1, 2, '#62e0e6')
  rect(view, x + 1, y + 2, 1, 2, '#62e0e6')
  rect(view, x - 1, y + 6, 2, 1 + (view.tick % 2), '#62e0e6')
}
