import type { Game } from '../game'
import { auditorArrives } from './auditor-arrives'
import { auditorLeaves } from './auditor-leaves'
import { auditorWaits } from './auditor-waits'
import { auditorWalksIn } from './auditor-walks-in'

// The auditor each frame, as the originals' regTick: away from the room it leaves at once and comes back no sooner
// than 20 seconds later; in the room it first comes 22 seconds in, once the first colleague is met, then walks in and
// speaks, waits, and leaves.
export const tickRegulator = (game: Game, ts: number, dt: number): void => {
  const { room, save } = game
  if (save.screen !== 'room') {
    if (room.reg) {
      room.reg = null
      room.regNext = ts + 20000
    }
    return
  }
  if (!room.regNext) room.regNext = ts + 22000
  const auditor = room.reg
  if (!auditor) {
    if (ts >= room.regNext && save.met[0]) auditorArrives(game)
    return
  }
  if (auditor.st === 0) auditorWalksIn(game, auditor, ts, dt)
  else if (auditor.st === 1) auditorWaits(auditor, ts)
  else auditorLeaves(game, auditor, ts, dt)
}
