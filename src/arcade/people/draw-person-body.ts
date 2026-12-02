import { rect } from '../canvas'
import type { View } from '../canvas'
import type { PersonLayout } from './person-layout'

// A person without accessories, part by part in the original's order: legs and boots, back arm, body, front arm and
// hand, neck, face, hair, then the eye (shut on every thirteenth tick) and the mouth. The palette is legs, top, arm,
// skin, hair.
export const drawPersonBody = (view: View, x: number, at: PersonLayout, p: string[]): void => {
  const { y, l1, l2, sw, bx, toe, backArm, frontArm, hairSide, pupil } = at
  const [legs = '', top = '', arm = '', skin = '', hair = ''] = p
  const outline = '#0c0919'
  rect(view, x - 4, y - 10, 3, l1, legs)
  rect(view, x + 1, y - 10, 3, l2, legs)
  rect(view, x - 4 + bx + toe, y - 12 + l1, 4, 2, outline)
  rect(view, x + 1 + bx + toe, y - 12 + l2, 4, 2, outline)
  rect(view, backArm, y - 21, 2, 8 - sw, arm)
  rect(view, x - 5, y - 22, 10, 12, top)
  rect(view, x - 5, y - 12, 10, 2, arm)
  rect(view, x - 5, y - 22, 10, 1, arm)
  rect(view, frontArm, y - 21, 2, 8 + sw, arm)
  rect(view, frontArm, y - 13 + sw, 2, 2, skin)
  rect(view, x - 1, y - 23, 2, 1, skin)
  rect(view, x - 4, y - 32, 8, 9, skin)
  rect(view, x - 5, y - 34, 10, 4, hair)
  rect(view, hairSide, y - 31, 2, 5, hair)
  if (view.tick % 13 === 0) rect(view, frontArm, y - 27, 2, 1, outline)
  else {
    rect(view, frontArm, y - 28, 2, 2, '#fff')
    rect(view, pupil, y - 28, 1, 2, outline)
  }
  rect(view, frontArm, y - 25, 2, 1, '#b06a55')
}
