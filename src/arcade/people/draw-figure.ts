import { outlined, shadow } from '../canvas'
import type { View } from '../canvas'
import { drawPerson } from './draw-person'

// A person standing in the room, as the original's P: a shadow on the floor, then the person outlined.
export const drawFigure = (
  view: View,
  x: number,
  f: number,
  dr: number,
  wk: boolean,
  p: string[],
  acc: number,
  dy?: number,
): void => {
  shadow(view, x, 14)
  outlined(view, x - 11, 90 - (dy || 0), 22, 43, () => drawPerson(view, x, f, dr, wk, p, acc, dy))
}
