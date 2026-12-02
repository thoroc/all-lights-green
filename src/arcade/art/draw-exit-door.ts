import { rect, text } from '../canvas'
import type { View } from '../canvas'

// Drawing 8: the way out, a wooden door, open onto the night once every job is done, under an EXIT sign.
export const drawExitDoor = (view: View, x: number, done: boolean): void => {
  rect(view, x - 14, 80, 28, 52, '#4a3d85')
  if (done) {
    rect(view, x - 12, 82, 24, 50, '#0c1838')
    rect(view, x - 12, 124, 24, 8, '#30265e')
    rect(view, x - 6, 116, 18, 8, '#231b45')
    rect(view, x, 108, 12, 8, '#1b1536')
  } else {
    rect(view, x - 12, 82, 24, 50, '#6b4a3a')
    rect(view, x - 10, 86, 20, 18, '#7a5440')
    rect(view, x - 10, 108, 20, 20, '#7a5440')
    rect(view, x + 7, 105, 2, 4, '#ffd447')
  }
  text(view, 'EXIT', x, 68, done ? '#5cf08a' : '#4a3d85')
}
