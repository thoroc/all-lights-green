import { tickRegulator } from '../auditor'
import type { Game } from '../game'
import { drawRoom } from '../scene'
import { showHint } from '../screens'
import { nearestPlace, stepWalk, tickAnimation } from '../walk'

// One frame at time ts, as the originals' frame: the time since the last (at most 0.05 s); the animation tick; in the
// room, a step of walking and, when what the player is near changes, the hint; the auditor; Pip easing to 16 pixels
// behind the player; the room drawn; and the next frame asked for.
export const frame = (game: Game, ts: number): void => {
  const { room, save, host } = game
  const dt = Math.min(0.05, (ts - room.last) / 1000 || 0)
  room.last = ts
  tickAnimation(game, dt)
  let way = 0
  if (save.screen === 'room') {
    way = stepWalk(game, dt)
    const near = nearestPlace(game)
    if (near !== room.near) {
      room.near = near
      showHint(game)
    }
  }
  tickRegulator(game, ts, dt)
  room.walking = Boolean(way)
  room.ax += (save.x - room.dir * 16 - room.ax) * Math.min(1, dt * 5)
  drawRoom(game, ts)
  host.requestFrame(next => frame(game, next))
}
