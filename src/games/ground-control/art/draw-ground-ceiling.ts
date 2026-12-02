import { rect, ROOM_WIDTH } from '../../../arcade'
import type { View } from '../../../arcade'

// Ground Control's ceiling: tiles, and six panel lights, the fifth flickering every ninth tick.
export const drawGroundCeiling = (view: View): void => {
  rect(view, 0, 0, ROOM_WIDTH, 10, '#1a1740')
  for (let i = 0; i < 41; i++) rect(view, i * 24, 0, 1, 10, '#241f52')
  rect(view, 0, 9, ROOM_WIDTH, 1, '#0c0919')
  for (let i = 0; i < 6; i++) {
    const lx = 80 + i * 160
    rect(view, lx - 14, 6, 28, 4, '#0c0919')
    rect(view, lx - 12, 7, 24, 2, i === 4 && view.tick % 9 === 0 ? '#8d86b3' : '#fff3b0')
  }
}
