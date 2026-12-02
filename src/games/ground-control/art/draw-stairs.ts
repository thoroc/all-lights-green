import { outlined, rect } from '../../../arcade'
import type { View } from '../../../arcade'

// The stairs down to the basement, at the far left: a doorway with steps going down and a yellow arrow over it.
export const drawStairs = (view: View): void =>
  outlined(view, 0, 60, 30, 72, () => {
    rect(view, 0, 72, 28, 60, '#b0a8d2')
    rect(view, 0, 72, 28, 2, '#f6eedc')
    rect(view, 2, 75, 24, 57, '#0c0919')
    rect(view, 2, 124, 24, 8, '#3d4290')
    rect(view, 8, 116, 18, 8, '#2c2f66')
    rect(view, 14, 108, 12, 8, '#20234c')
    rect(view, 20, 100, 6, 8, '#17122b')
    rect(view, 2, 124, 24, 1, '#6a70a0')
    rect(view, 8, 116, 18, 1, '#4a5078')
    rect(view, 14, 108, 12, 1, '#3a4070')
    rect(view, 3, 61, 22, 10, '#0c0919')
    rect(view, 13, 63, 2, 4, '#ffd447')
    rect(view, 11, 66, 6, 1, '#ffd447')
    rect(view, 12, 67, 4, 1, '#ffd447')
    rect(view, 13, 68, 2, 1, '#ffd447')
  })
