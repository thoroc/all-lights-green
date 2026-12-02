import type { View } from '../canvas'
import { drawFigure } from '../people'
import { PLAYER_TOPS } from './player-tops'

// The player at x, as the originals' draw: in the top the auditor last chose, striding while walking, facing dir.
export const drawPlayer = (
  view: View,
  x: number,
  topChanges: number,
  walking: boolean,
  dir: number,
  ts: number,
): void => {
  const [top = '', shade = ''] = PLAYER_TOPS[topChanges % 2] ?? []
  const stride = walking ? Math.floor(ts / 130) % 2 : 0
  drawFigure(view, x, stride, dir, walking, ['#30265e', top, shade, '#e2b088', '#3a2418'], -1)
}
