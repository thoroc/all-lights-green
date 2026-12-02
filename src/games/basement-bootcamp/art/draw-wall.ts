import { rect, ROOM_WIDTH } from '../../../arcade'
import type { View } from '../../../arcade'

// The back wall in the auditor's colours (base, mortar, shaded brick): filled, bricked, darker towards the ceiling.
export const drawWall = (view: View, wall: string[]): void => {
  const [base = '', mortar = '', shade = ''] = wall
  view.main.fillStyle = base
  view.main.fillRect(0, 0, view.vw, view.vh)
  for (let j = 0; j < 11; j++) {
    rect(view, 0, 16 + j * 8, ROOM_WIDTH, 1, mortar)
    for (let i = 0; i < 49; i++) {
      rect(view, i * 20 + (j % 2) * 10, 16 + j * 8, 1, 8, mortar)
      if ((i * 7 + j * 13) % 11 === 0) rect(view, i * 20 + (j % 2) * 10 + 1, 17 + j * 8, 19, 7, shade)
    }
  }
  rect(view, 0, 11, ROOM_WIDTH, 10, 'rgba(0,0,0,0.3)')
  rect(view, 0, 21, ROOM_WIDTH, 8, 'rgba(0,0,0,0.14)')
}
