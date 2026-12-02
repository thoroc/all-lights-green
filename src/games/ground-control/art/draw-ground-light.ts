import { polygon, rect } from '../../../arcade'
import type { View } from '../../../arcade'

// The light from Ground Control's six panels: a faint cone to the floor and a pool, none under the fifth while it
// flickers.
export const drawGroundLight = (view: View): void => {
  for (let i = 0; i < 6; i++) {
    const lx = 80 + i * 160
    if (i === 4 && view.tick % 9 === 0) continue
    polygon(
      view,
      [
        [lx - 12, 10],
        [lx + 12, 10],
        [lx + 52, 132],
        [lx - 52, 132],
      ],
      'rgba(255,243,200,0.06)',
    )
    rect(view, lx - 46, 133, 92, 4, 'rgba(255,243,200,0.06)')
  }
}
