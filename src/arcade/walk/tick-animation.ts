import type { Game } from '../game'

// The animation tick, as the originals' frame: one more each time 0.18 s have built up; none with reduced motion.
export const tickAnimation = ({ room }: Game, dt: number): void => {
  if (room.view.still) return
  room.tacc += dt
  if (room.tacc > 0.18) {
    room.tacc = 0
    room.view.tick++
  }
}
