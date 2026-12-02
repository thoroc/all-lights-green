import { rect } from '../../../arcade'
import type { View } from '../../../arcade'

// The evidence wall: eight panels of checks, one blinking red until the station is done, a trace running under them,
// on a stand.
export const drawEvidenceWall = (view: View, x: number, done: boolean): void => {
  rect(view, x - 26, 62, 52, 36, '#0c0919')
  rect(view, x - 24, 64, 48, 32, '#101a30')
  for (let j = 0; j < 2; j++)
    for (let i = 0; i < 4; i++) {
      const red = view.tick % 2 ? '#ff5a5a' : '#7a2222'
      const colour = i === 2 && j === 1 && !done ? red : (i + j) % 3 === 2 ? '#ffd447' : '#5cf08a'
      rect(view, x - 22 + i * 11, 66 + j * 10, 9, 8, colour)
    }
  rect(view, x - 22, 92, 44, 1, '#2b6f72')
  for (let i = 0; i < 9; i++) rect(view, x - 22 + i * 5, 90 - ((i * 3 + view.tick) % 4), 3, 1, '#62e0e6')
  rect(view, x - 2, 98, 4, 32, '#8d86b3')
  rect(view, x - 2, 98, 1, 32, '#b0a8d2')
  rect(view, x - 12, 130, 24, 2, '#6b6394')
}
