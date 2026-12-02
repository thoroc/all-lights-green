import type { View } from '../canvas'
import { drawFigure } from '../people'
import { REGULATOR_PALETTE } from './regulator-palette'

// Where the auditor is and what it is doing: walking to its target x (st 0), standing and speaking (st 1), leaving the
// way it came (st 2, home is that direction).
export type Auditor = { x: number; home: number; tx: number; st: number; t: number }

// The auditor, as the originals' draw: striding while it walks, facing where it goes, or facing the player while it
// speaks.
export const drawAuditor = (view: View, auditor: Auditor, playerX: number, ts: number): void => {
  const { x, home, tx, st } = auditor
  const towards = tx > x ? 1 : -1
  const facing = st === 2 ? home : st === 1 ? (playerX < x ? -1 : 1) : towards
  drawFigure(view, x, Math.floor(ts / 130) % 2, facing, st !== 1, REGULATOR_PALETTE, 5)
}
