import { rect } from '../canvas'
import type { View } from '../canvas'
import type { PersonLayout } from './person-layout'

// Accessory 5 (the auditor): glasses, a dark red tie, and a clipboard held in front.
export const drawGlassesTieAndClipboard = (view: View, x: number, { y }: PersonLayout, dr: number): void => {
  const board = dr > 0 ? x + 4 : x - 9
  const sheet = dr > 0 ? x + 5 : x - 8
  rect(view, dr > 0 ? x - 1 : x - 4, y - 29, 5, 1, '#0c0919')
  rect(view, x - 1, y - 22, 2, 7, '#7a2b55')
  rect(view, board, y - 20, 5, 7, '#b08a5a')
  rect(view, sheet, y - 19, 3, 5, '#f6eedc')
}
