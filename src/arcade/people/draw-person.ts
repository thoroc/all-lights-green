import type { View } from '../canvas'
import { drawPersonBody } from './draw-person-body'
import { personAccessories } from './person-accessories'
import { personLayout } from './person-layout'

// A person, as the original's person: f is the stride frame, dr the way they face (1 right, -1 left), wk whether they
// walk, p their palette, acc their accessory (-1 none), dy how far they are raised.
export const drawPerson = (
  view: View,
  x: number,
  f: number,
  dr: number,
  wk: boolean,
  p: string[],
  acc: number,
  dy?: number,
): void => {
  const at = personLayout(x, f, dr, wk, dy)
  drawPersonBody(view, x, at, p)
  personAccessories[acc]?.(view, x, at, dr, p)
}
