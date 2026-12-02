import type { Game } from '../game'
import { beep } from '../sound'

// An item picked or unpicked in the pick game, as the originals' pick buttons, with a click; the screen updates the
// button and the count itself, without a redraw.
export const togglePick = (game: Game, item: number): void => {
  if (!game.round) return
  game.round.sel[item] = !game.round.sel[item]
  beep(game, 440, 0.03)
}
