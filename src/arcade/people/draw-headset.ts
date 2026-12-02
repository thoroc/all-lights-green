import { rect } from '../canvas'
import type { View } from '../canvas'
import type { PersonLayout } from './person-layout'

// Accessory 3: a headset, its earpiece and microphone, and an orange band over the hair.
export const drawHeadset = (view: View, x: number, { y }: PersonLayout, dr: number): void => {
  rect(view, dr > 0 ? x - 6 : x + 5, y - 31, 1, 5, '#f6eedc')
  rect(view, dr > 0 ? x : x - 3, y - 25, 3, 1, '#f6eedc')
  rect(view, x - 5, y - 34, 10, 1, '#e0703a')
}
