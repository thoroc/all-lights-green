import { outlined, rect, shadow } from '../../../arcade'
import type { View } from '../../../arcade'

// The box of cables (MISC), on its shadow, three cables sticking out.
export const drawCableBox = (view: View): void => {
  shadow(view, 188, 20)
  outlined(view, 179, 113, 18, 19, () => {
    rect(view, 180, 120, 16, 12, '#8a6a4a')
    rect(view, 180, 120, 16, 2, '#b08a5a')
    rect(view, 180, 130, 16, 2, '#6b4a3a')
    rect(view, 184, 116, 1, 4, '#62e0e6')
    rect(view, 188, 114, 1, 6, '#ff6fa8')
    rect(view, 191, 117, 1, 3, '#ffd447')
    rect(view, 183, 125, 10, 3, '#f6eedc')
  })
}
