import { outlined, rect } from '../../../arcade'
import type { View } from '../../../arcade'

// The leak: a drop falling from the ceiling at time ts (not with reduced motion), a puddle, and the bucket under it,
// labelled while the auditor's label is on.
export const drawBucket = (view: View, ts: number, labelled: boolean): void => {
  const dy = (ts / 6) % 150
  if (!view.still && dy < 108) rect(view, 373, 12 + dy, 1, 3, '#62a0e6')
  rect(view, 380, 131, 6, 1, '#3d6fb0')
  outlined(view, 366, 121, 14, 11, () => {
    rect(view, 368, 123, 10, 9, '#8d86b3')
    rect(view, 367, 122, 12, 2, '#b0a8d2')
    rect(view, 369, 124, 8, 1, '#62a0e6')
    rect(view, 368, 130, 10, 2, '#6b6394')
    if (labelled) {
      rect(view, 369, 126, 8, 4, '#f6eedc')
      rect(view, 370, 127, 6, 1, '#241a47')
    }
  })
}
