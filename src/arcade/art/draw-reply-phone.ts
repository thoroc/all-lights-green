import { rect } from '../canvas'
import type { View } from '../canvas'

// Drawing 6: a pink handset with a keypad and a cord, a speech bubble blinking over it until the job is done.
export const drawReplyPhone = (view: View, x: number, done: boolean): void => {
  rect(view, x - 9, 74, 18, 30, '#30265e')
  rect(view, x - 7, 76, 14, 26, '#ff6fa8')
  rect(view, x - 7, 76, 14, 1, '#ffa0c6')
  rect(view, x - 5, 79, 10, 5, '#071618')
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) rect(view, x - 4 + i * 3, 88 + j * 4, 2, 2, '#7a2b55')
  rect(view, x - 14, 74, 4, 30, '#f6eedc')
  for (let k = 0; k < 6; k++) {
    rect(view, x - 13, 104 + k * 4, 2, 2, '#f6eedc')
    rect(view, x - 11, 106 + k * 4, 2, 2, '#f6eedc')
  }
  if (!done && view.tick % 2) {
    rect(view, x + 12, 60, 24, 12, '#f6eedc')
    rect(view, x + 12, 72, 3, 3, '#f6eedc')
    for (let i = 0; i < 3; i++) rect(view, x + 17 + i * 5, 65, 2, 2, '#241a47')
  }
}
