import { polygon, rect } from '../../../arcade'
import type { View } from '../../../arcade'

// The light falling from each strip light to the floor, as the originals' draw: two cones and a pool; none under the
// fourth light while it flickers.
export const drawBasementLight = (view: View): void => {
  for (let i = 0; i < 6; i++) {
    const lx = 80 + i * 160
    if (i === 3 && view.tick % 9 === 0) continue
    polygon(
      view,
      [
        [lx - 12, 15],
        [lx + 12, 15],
        [lx + 52, 132],
        [lx - 52, 132],
      ],
      'rgba(255,236,170,0.08)',
    )
    polygon(
      view,
      [
        [lx - 8, 15],
        [lx + 8, 15],
        [lx + 26, 132],
        [lx - 26, 132],
      ],
      'rgba(255,236,170,0.05)',
    )
    rect(view, lx - 46, 133, 92, 4, 'rgba(255,236,170,0.07)')
  }
}
