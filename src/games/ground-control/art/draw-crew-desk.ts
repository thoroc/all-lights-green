import { drawTerminalDesk } from '../../../arcade'
import type { View } from '../../../arcade'
import { drawMini } from './draw-mini'

// The crew desk: the terminal desk with three crew members bobbing above it.
export const drawCrewDesk = (view: View, x: number, _done: boolean, reg: Record<string, number>): void => {
  const vis = reg.vis ?? 0
  drawTerminalDesk(view, x)
  drawMini(view, x - 18, 64 + (view.tick % 2), '#5cf08a', vis)
  drawMini(view, x, 62 + ((view.tick + 1) % 2), '#ffd447', vis)
  drawMini(view, x + 18, 64 + (view.tick % 2), '#ff6fa8', vis)
}
