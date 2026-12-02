import { rect } from '../canvas'
import type { View } from '../canvas'
import type { PersonLayout } from './person-layout'

// Accessory 2: long hair down both sides, dark glasses, and a red tie with a white knot.
export const drawShadesAndTie = (view: View, x: number, { y }: PersonLayout, _dr: number, p: string[]): void => {
  rect(view, x - 5, y - 30, 2, 11, p[4] ?? '')
  rect(view, x + 3, y - 30, 2, 11, p[4] ?? '')
  rect(view, x - 4, y - 29, 8, 2, '#071618')
  rect(view, x - 1, y - 22, 2, 7, '#ff3b3b')
  rect(view, x - 1, y - 16, 2, 2, '#f6eedc')
}
