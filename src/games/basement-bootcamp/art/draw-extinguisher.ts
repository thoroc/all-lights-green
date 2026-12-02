import { outlined, rect } from '../../../arcade'
import type { View } from '../../../arcade'

// The fire extinguisher by the door.
export const drawExtinguisher = (view: View): void =>
  outlined(view, 903, 114, 9, 18, () => {
    rect(view, 904, 118, 5, 13, '#ff3b3b')
    rect(view, 904, 118, 1, 13, '#ff8a8a')
    rect(view, 905, 115, 3, 3, '#8d86b3')
    rect(view, 908, 116, 3, 1, '#8d86b3')
    rect(view, 904, 123, 5, 2, '#f6eedc')
  })
