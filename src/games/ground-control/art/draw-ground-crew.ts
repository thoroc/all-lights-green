import { outlined } from '../../../arcade'
import type { Game } from '../../../arcade'
import { drawMini } from './draw-mini'

// Pip's two crew members, following behind it, each bobbing a little after the last, as Ground Control's draw.
export const drawGroundCrew = ({ room, save }: Game, ts: number): void => {
  const { view } = room
  const crew: [number, string, number][] = [
    [14, '#5cf08a', 0.9],
    [26, '#ffd447', 1.7],
  ]
  crew.forEach(([behind, tip, lag]) => {
    const mx = room.ax - room.dir * behind
    const my = 76 + (view.still ? 0 : Math.round(Math.sin(ts / 420 - lag) * 2))
    outlined(view, mx - 5, my - 5, 10, 14, () => drawMini(view, mx, my, tip, save.reg.vis ?? 0))
  })
}
