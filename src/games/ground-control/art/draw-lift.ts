import { rect } from '../../../arcade'
import type { View } from '../../../arcade'

// The lift: doors shut with a red arrow until every job is done, then open on a lit car with a green arrow.
export const drawLift = (view: View, x: number, done: boolean): void => {
  rect(view, x - 17, 72, 34, 60, '#b0a8d2')
  rect(view, x - 17, 72, 34, 2, '#f6eedc')
  if (done) {
    rect(view, x - 14, 76, 28, 56, '#f9e7b0')
    rect(view, x - 14, 76, 5, 56, '#6a70a0')
    rect(view, x + 9, 76, 5, 56, '#6a70a0')
    rect(view, x - 9, 124, 18, 8, '#e0c98a')
  } else {
    rect(view, x - 14, 76, 28, 56, '#6a70a0')
    rect(view, x - 14, 76, 13, 56, '#7c82b4')
    rect(view, x - 1, 76, 2, 56, '#0c0919')
    rect(view, x - 12, 78, 2, 52, '#9aa0cc')
    rect(view, x + 3, 78, 2, 52, '#8a90c0')
  }
  const arrow = done ? '#5cf08a' : '#ff7a6b'
  rect(view, x - 8, 62, 16, 9, '#0c0919')
  rect(view, x - 1, 64, 2, 5, arrow)
  rect(view, x - 3, 66, 6, 1, arrow)
  rect(view, x + 20, 100, 4, 7, '#0c0919')
  rect(view, x + 21, 101, 2, 2, done ? '#5cf08a' : '#ffd447')
}
