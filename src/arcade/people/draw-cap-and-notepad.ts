import { rect } from '../canvas'
import type { View } from '../canvas'
import type { PersonLayout } from './person-layout'

// Accessory 1: a raised hairline, and a notepad with two lines held in front.
export const drawCapAndNotepad = (view: View, x: number, { y }: PersonLayout, dr: number, p: string[]): void => {
  const pad = dr > 0 ? x + 4 : x - 9
  const line = dr > 0 ? x + 5 : x - 8
  rect(view, x - 5, y - 36, 10, 3, p[4] ?? '')
  rect(view, pad, y - 20, 5, 7, '#f6eedc')
  rect(view, line, y - 18, 3, 1, '#8d86b3')
  rect(view, line, y - 16, 3, 1, '#8d86b3')
}
