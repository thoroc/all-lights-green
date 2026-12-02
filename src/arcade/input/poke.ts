import type { Game } from '../game'
import { beep } from '../sound'
import { say } from '../speech'

// A tap at room point (wx, wy) on something that talks back, as the originals' poke: the auditor (its lines in turn),
// Pip (its lines in turn, with a ping), or a prop (its lines in turn, with a tick). Returns whether something answered.
export const poke = (game: Game, wx: number, wy: number): boolean => {
  const { room, config } = game
  const { reg } = room
  if (reg && Math.abs(wx - reg.x) < 8 && wy > 96 && wy < 134) {
    say(game, 'THE AUDITOR', config.auditorTapped[room.auditorPokes++ % config.auditorTapped.length] ?? '')
    return true
  }
  if (Math.abs(wx - room.ax) < 10 && wy > room.ay0 - 8 && wy < room.ay0 + 18) {
    say(game, 'PIP', config.pipLines[room.pipPokes++ % config.pipLines.length] ?? '')
    beep(game, 990, 0.05)
    return true
  }
  const hit = config.props.findIndex(prop => {
    const x = typeof prop.x === 'function' ? prop.x(game) : prop.x
    return wx >= x - 2 && wx <= x + prop.w + 2 && wy >= prop.y - 2 && wy <= prop.y + prop.h + 2
  })
  const prop = config.props[hit]
  if (!prop) return false
  const said = room.propLines[hit] ?? 0
  room.propLines[hit] = said + 1
  say(game, prop.n, prop.l[said % prop.l.length] ?? '')
  beep(game, 520, 0.04)
  return true
}
