import { rect, ROOM_WIDTH } from '../../../arcade'
import type { View } from '../../../arcade'

// Panelling under the wall, the skirting board, and the floor in three rows of tiles that get wider towards the front.
export const drawPanelling = (view: View, wall: string[]): void => {
  const [base = '', mortar = '', shade = ''] = wall
  rect(view, 0, 103, ROOM_WIDTH, 29, shade)
  rect(view, 0, 102, ROOM_WIDTH, 2, mortar)
  for (let i = 0; i < 33; i++) {
    rect(view, i * 30 + 10, 106, 1, 20, base)
    rect(view, i * 30 + 11, 106, 1, 20, 'rgba(255,255,255,0.03)')
  }
  rect(view, 0, 126, ROOM_WIDTH, 6, '#0c0919')
  rect(view, 0, 126, ROOM_WIDTH, 1, '#4a3d85')
  rect(view, 0, 132, ROOM_WIDTH, view.vh - 132, '#130e26')
  const rows = [
    [132, 8, 20],
    [140, 10, 26],
    [150, 14, 34],
  ]
  rows.forEach(([top = 0, height = 0, width = 1], k) => {
    for (let i = 0; i * width < ROOM_WIDTH; i++) if ((i + k) % 2) rect(view, i * width, top, width, height, '#1c1639')
    rect(view, 0, top, ROOM_WIDTH, 1, 'rgba(0,0,0,0.25)')
  })
  rect(view, 0, 132, ROOM_WIDTH, 1, '#2e2560')
}
