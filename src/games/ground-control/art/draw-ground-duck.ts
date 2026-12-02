import { outlined, rect } from '../../../arcade'
import type { View } from '../../../arcade'

// The rubber duck, promoted upstairs with everyone else.
export const drawGroundDuck = (view: View): void =>
  outlined(view, 164, 104, 10, 9, () => {
    rect(view, 165, 108, 5, 4, '#ffd447')
    rect(view, 167, 105, 4, 4, '#ffd447')
    rect(view, 171, 107, 2, 1, '#ff8a3b')
    rect(view, 169, 106, 1, 1, '#17122b')
    rect(view, 165, 110, 5, 2, '#e0b020')
  })
