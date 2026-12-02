import type { Game } from '../game'
import type { Auditor } from '../room'
import { saveGame } from '../save'
import { beep } from '../sound'
import { say } from '../speech'

// The auditor walking in at 85 pixels a second; once within 2 pixels of its spot it stands, makes the next change to
// the room (in turn), saves it, and says what it did, as the originals' regTick.
export const auditorWalksIn = (game: Game, auditor: Auditor, ts: number, dt: number): void => {
  if (Math.abs(auditor.x - auditor.tx) >= 2) {
    auditor.x += (auditor.tx > auditor.x ? 1 : -1) * 85 * dt
    return
  }
  auditor.st = 1
  auditor.t = ts
  const { reg } = game.save
  const events = game.config.regulatorEvents
  const line = events[(reg.n ?? 0) % events.length]?.(reg) ?? ''
  reg.n = (reg.n ?? 0) + 1
  saveGame(game)
  say(game, 'THE AUDITOR', line)
  beep(game, 220, 0.12)
}
