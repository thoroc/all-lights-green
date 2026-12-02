import { polygon, rect, ROOM_WIDTH } from '../../../arcade'
import type { View } from '../../../arcade'

// The wall of glass, as Ground Control's draw: a reflection, a mullion and a pillar every 96 pixels, the transom, the
// head in the wall's colours, and the sill.
export const drawGlass = (view: View, wall: string[]): void => {
  const [main = '', light = '', dark = ''] = wall
  for (let i = 0; i < 11; i++) {
    polygon(
      view,
      [
        [i * 96 + 60, 18],
        [i * 96 + 72, 18],
        [i * 96 + 36, 96],
        [i * 96 + 24, 96],
      ],
      'rgba(255,255,255,0.05)',
    )
    rect(view, i * 96 + 48, 18, 1, 78, '#241a47')
    rect(view, i * 96, 12, 14, 84, main)
    rect(view, i * 96, 12, 2, 84, light)
    rect(view, i * 96 + 12, 12, 2, 84, dark)
  }
  rect(view, 0, 56, ROOM_WIDTH, 1, '#241a47')
  rect(view, 0, 10, ROOM_WIDTH, 8, main)
  rect(view, 0, 17, ROOM_WIDTH, 1, light)
  rect(view, 0, 94, ROOM_WIDTH, 3, '#8d86b3')
  rect(view, 0, 94, ROOM_WIDTH, 1, '#d6cdb4')
}
