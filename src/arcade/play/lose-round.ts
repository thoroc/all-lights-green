import type { Game } from '../game'
import { renderScreen } from '../screens'
import { boo } from '../sound'

// A mistake in a round, as the originals' lose: counted against the station, a coffee gone, a red flash, a shake and
// a low note; out of coffee at none. Redrawn, not saved (the original saves only on a win or on leaving).
export const loseRound = (game: Game): void => {
  const { round, save, room, config } = game
  if (!round) return
  const id = config.stations[save.cur]?.id ?? ''
  save.miss[id] = (save.miss[id] || 0) + 1
  round.coffee -= 1
  room.flash = 12
  room.shake = 8
  boo(game)
  if (round.coffee <= 0) round.kettle = true
  renderScreen(game)
}
