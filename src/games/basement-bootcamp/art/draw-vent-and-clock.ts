import { rect } from '../../../arcade'
import type { View } from '../../../arcade'

// The vent, and the clock stopped at midnight, its hand moved each time the auditor corrects it.
export const drawVentAndClock = (view: View, corrections: number): void => {
  rect(view, 423, 25, 32, 14, '#0c0919')
  rect(view, 424, 26, 30, 12, '#3b3170')
  for (let j = 0; j < 4; j++) rect(view, 426, 28 + j * 3, 26, 1, '#17122b')
  rect(view, 122, 23, 12, 14, '#0c0919')
  rect(view, 121, 24, 14, 12, '#0c0919')
  rect(view, 123, 24, 10, 12, '#f6eedc')
  rect(view, 122, 25, 12, 10, '#f6eedc')
  rect(view, 128, 26, 1, 5, '#241a47')
  if (corrections % 2) rect(view, 128, 30, 4, 1, '#241a47')
  else rect(view, 127, 27, 1, 4, '#241a47')
  rect(view, 128, 30, 1, 1, '#ff3b3b')
}
