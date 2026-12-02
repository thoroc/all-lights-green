import { rect } from '../canvas'
import type { View } from '../canvas'
import type { PersonLayout } from './person-layout'

// Accessory 0 (Agnes): a bun on top, and a mug held out in front.
export const drawBunAndMug = (view: View, x: number, { y }: PersonLayout, dr: number, p: string[]): void => {
  rect(view, x - 2, y - 37, 5, 3, p[4] ?? '')
  rect(view, x + dr * 6 - 1, y - 18, 3, 6, '#d6cdb4')
  rect(view, x + dr * 6 - 1, y - 19, 3, 1, '#ff3b3b')
}
