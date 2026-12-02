import { rect, ROOM_WIDTH } from '../../../arcade'
import type { View } from '../../../arcade'

// The ceiling: a pipe along it with drooping cables between brackets, three pipes down the wall, and six strip lights,
// the fourth flickering every ninth tick.
export const drawCeiling = (view: View): void => {
  rect(view, 0, 0, ROOM_WIDTH, 4, '#0c0919')
  rect(view, 0, 5, ROOM_WIDTH, 6, '#3b3170')
  rect(view, 0, 5, ROOM_WIDTH, 1, '#6a5fa0')
  rect(view, 0, 10, ROOM_WIDTH, 1, '#231b45')
  for (let i = 0; i < 14; i++) {
    for (let j = 0; j < 70; j += 2)
      rect(view, 33 + i * 70 + j, 11 + Math.round(5 * Math.sin((Math.PI * j) / 70)), 2, 1, '#0c0919')
    rect(view, 30 + i * 70, 3, 6, 10, '#4a3d85')
    rect(view, 30 + i * 70, 3, 6, 1, '#6a5fa0')
    rect(view, 31 + i * 70, 3, 1, 10, '#6a5fa0')
  }
  for (const vx of [112, 596, 820]) {
    rect(view, vx, 11, 4, 92, '#3b3170')
    rect(view, vx, 11, 1, 92, '#5a4d99')
    rect(view, vx + 3, 11, 1, 92, '#231b45')
    rect(view, vx - 1, 40, 6, 3, '#4a3d85')
    rect(view, vx - 1, 84, 6, 3, '#4a3d85')
  }
  for (let i = 0; i < 6; i++) {
    const lx = 80 + i * 160
    rect(view, lx - 14, 12, 28, 1, '#0c0919')
    rect(view, lx - 12, 13, 24, 2, i === 3 && view.tick % 9 === 0 ? '#8d86b3' : '#fff3b0')
  }
}
