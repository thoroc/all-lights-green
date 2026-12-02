import type { Game } from '../game'
import type { Auditor } from '../room'
import { say } from '../speech'

// The auditor walking back the way it came; once 20 pixels out of view (at once with reduced motion) it is gone, its
// next visit set 45 to 70 seconds on, and Pip says the next of its lines, as the originals' regTick.
export const auditorLeaves = (game: Game, auditor: Auditor, ts: number, dt: number): void => {
  const { room, config, host } = game
  const { cam, vw, still } = room.view
  auditor.x += auditor.home * 85 * dt
  if (!still && auditor.x >= cam - 20 && auditor.x <= cam + vw + 20) return
  room.reg = null
  room.regNext = ts + 45000 + host.random() * 25000
  say(game, 'PIP', config.pipAfterAuditor[room.pipLines++ % config.pipAfterAuditor.length] ?? '')
}
