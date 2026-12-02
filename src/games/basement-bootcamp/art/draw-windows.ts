import { rect } from '../../../arcade'
import type { View } from '../../../arcade'

// The two windows at ankle height: rain falling with the tick, and a pair of legs walking past at time ts (not with
// reduced motion).
export const drawWindows = (view: View, ts: number): void => {
  ;[180, 760].forEach((wx, k) => {
    rect(view, wx - 29, 23, 58, 25, '#0c0919')
    rect(view, wx - 28, 24, 56, 22, '#4a3d85')
    rect(view, wx - 28, 24, 56, 1, '#6a5fa0')
    rect(view, wx - 26, 26, 52, 18, '#0c1838')
    rect(view, wx - 26, 41, 52, 3, '#1a2a4a')
    const a = ((ts / 45 + k * 130) % 260) - 60
    const f2 = Math.floor(ts / 160) % 2
    if (!view.still && a > -24 && a < 18) {
      rect(view, wx + a, 26, 2, 13 - f2, '#30265e')
      rect(view, wx + a + 4, 26, 2, 12 + f2, '#30265e')
      rect(view, wx + a, 39 - f2, 4, 2, '#ff6fa8')
      rect(view, wx + a + 4, 38 + f2, 4, 2, '#ff6fa8')
    }
    for (let i = 0; i < 6; i++)
      rect(view, wx - 24 + i * 8 + ((view.tick * 3 + i * 5) % 6), 27 + ((view.tick * 4 + i * 7) % 13), 1, 3, '#3d6fb0')
    rect(view, wx - 9, 26, 1, 18, '#4a3d85')
    rect(view, wx + 8, 26, 1, 18, '#4a3d85')
    rect(view, wx - 30, 47, 60, 2, '#6a5fa0')
  })
}
