import { outlined, rect, shadow } from '../../../arcade'
import type { View } from '../../../arcade'

// The coffee machine, its screen's middle line blinking with the tick, and a cup under the spout.
export const drawCoffeeMachine = (view: View): void => {
  shadow(view, 455, 20)
  outlined(view, 446, 95, 19, 37, () => {
    rect(view, 447, 96, 17, 36, '#d6cdb4')
    rect(view, 447, 96, 17, 2, '#f0e8d0')
    rect(view, 447, 130, 17, 2, '#a59c84')
    rect(view, 449, 99, 13, 8, '#071618')
    rect(view, 450, 100, 5, 1, '#62e0e6')
    rect(view, 450, 102, 9, 1, view.tick % 2 ? '#ffd447' : '#2b6f72')
    rect(view, 450, 104, 7, 1, '#2b6f72')
    rect(view, 450, 110, 11, 12, '#30265e')
    rect(view, 453, 116, 5, 6, '#f6eedc')
    rect(view, 458, 118, 2, 3, '#f6eedc')
    rect(view, 455, 110, 1, 4, '#3a2418')
    rect(view, 449, 124, 13, 2, '#8d86b3')
  })
}
