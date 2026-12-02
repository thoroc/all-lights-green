import { outlined, rect } from '../../../arcade'
import type { View } from '../../../arcade'

// The rubber duck on the first desk.
export const drawDuck = (view: View): void =>
  outlined(view, 61, 104, 10, 9, () => {
    rect(view, 62, 108, 5, 4, '#ffd447')
    rect(view, 64, 105, 4, 4, '#ffd447')
    rect(view, 68, 107, 2, 1, '#ff8a3b')
    rect(view, 66, 106, 1, 1, '#17122b')
    rect(view, 62, 110, 5, 2, '#e0b020')
  })
