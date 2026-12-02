import type { View } from '../canvas'
import { drawFigure } from '../people'
import type { Auditor } from '../room'
import { REGULATOR_PALETTE } from './regulator-palette'

// The auditor, as the originals' draw: striding while it walks, facing where it goes, or facing the player while it
// speaks.
export const drawAuditor = (view: View, auditor: Auditor, playerX: number, ts: number): void => {
  const { x, home, tx, st } = auditor
  const towards = tx > x ? 1 : -1
  const facing = st === 2 ? home : st === 1 ? (playerX < x ? -1 : 1) : towards
  drawFigure(view, x, Math.floor(ts / 130) % 2, facing, st !== 1, REGULATOR_PALETTE, 5)
}
