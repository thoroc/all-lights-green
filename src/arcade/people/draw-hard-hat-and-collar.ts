import { rect } from '../canvas'
import type { View } from '../canvas'
import type { PersonLayout } from './person-layout'

// Accessory 4: a yellow hard hat with its brim, and a white collar.
export const drawHardHatAndCollar = (view: View, x: number, { y }: PersonLayout): void => {
  rect(view, x - 5, y - 36, 10, 3, '#ffd447')
  rect(view, x - 6, y - 33, 12, 1, '#ffd447')
  rect(view, x - 5, y - 17, 10, 2, '#f6eedc')
  rect(view, x - 5, y - 20, 10, 1, '#f6eedc')
}
