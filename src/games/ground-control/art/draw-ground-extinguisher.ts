import { outlined, rect } from '../../../arcade'
import type { View } from '../../../arcade'

// The fire extinguisher in its blue cabinet.
export const drawGroundExtinguisher = (view: View): void =>
  outlined(view, 812, 111, 11, 21, () => {
    rect(view, 813, 112, 9, 20, '#62a0e6')
    rect(view, 814, 113, 7, 18, '#0c1838')
    rect(view, 815, 118, 5, 12, '#ff3b3b')
    rect(view, 815, 118, 1, 12, '#ff8a8a')
    rect(view, 816, 115, 3, 3, '#8d86b3')
    rect(view, 815, 123, 5, 2, '#f6eedc')
  })
