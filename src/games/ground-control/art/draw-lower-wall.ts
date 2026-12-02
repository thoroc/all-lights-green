import { polygon, rect, ROOM_WIDTH } from '../../../arcade'
import type { View } from '../../../arcade'

// Below the glass, as Ground Control's draw: the lower wall in the wall's dark colour with panel joins, the skirting,
// the carpet in three rows of tiles, and the evening light falling across it.
export const drawLowerWall = (view: View, wall: string[]): void => {
  const [main = '', , dark = ''] = wall
  rect(view, 0, 97, ROOM_WIDTH, 29, dark)
  for (let i = 0; i < 33; i++) {
    rect(view, i * 30 + 10, 100, 1, 23, main)
    rect(view, i * 30 + 11, 100, 1, 23, 'rgba(255,255,255,0.04)')
  }
  rect(view, 0, 126, ROOM_WIDTH, 6, '#0c0919')
  rect(view, 0, 126, ROOM_WIDTH, 1, '#6a5fa0')
  rect(view, 0, 132, ROOM_WIDTH, view.vh - 132, '#252b52')
  ;[
    [132, 8, 16],
    [140, 10, 22],
    [150, 14, 30],
  ].forEach(([top = 0, height = 0, width = 1], k) => {
    for (let i = 0; i * width < ROOM_WIDTH; i++) {
      if ((i + k) % 2) rect(view, i * width, top, width, height, '#2b3260')
      rect(view, i * width, top, 1, height, '#1d2244')
    }
    rect(view, 0, top, ROOM_WIDTH, 1, '#1d2244')
  })
  rect(view, 0, 132, ROOM_WIDTH, 1, '#3d4290')
  for (let i = 0; i < 10; i++)
    polygon(
      view,
      [
        [i * 96 + 20, 132],
        [i * 96 + 90, 132],
        [i * 96 + 70, view.vh],
        [i * 96 - 14, view.vh],
      ],
      'rgba(249,201,107,0.05)',
    )
}
