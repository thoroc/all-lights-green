import { outlined, rect } from '../canvas'
import type { View } from '../canvas'
import { PIP_PARTS } from './pip-parts'

// Pip at (ax, ay0), as the originals draw it: its shadow on the floor, then the monitor outlined, its aerial light
// blinking with the tick, its eyes half shut every eleventh tick, and the light under it flickering.
export const drawPip = (view: View, ax: number, ay0: number): void => {
  rect(view, ax - 5, 131, 10, 1, 'rgba(0,0,0,0.3)')
  outlined(view, ax - 10, ay0 - 7, 20, 26, () => {
    PIP_PARTS.forEach(([dx, dy, w, h, colour], k) => {
      const shade = k === 1 ? (view.tick % 2 ? '#ff5a5a' : '#7a2222') : colour
      if ((k === 6 || k === 7) && view.tick % 11 === 0) rect(view, ax + dx, ay0 + dy + 1, w, 1, shade)
      else rect(view, ax + dx, ay0 + dy, w, h, shade)
    })
    rect(view, ax - 1, ay0 + 15, 2, 1 + (view.tick % 2), '#bff6f8')
  })
}
