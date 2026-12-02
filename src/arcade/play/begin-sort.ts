import type { Game } from '../game'
import { renderScreen } from '../screens'

// The sort game started, as the originals' START button: the first card's clock starts now. Redrawn.
export const beginSort = (game: Game): void => {
  if (!game.round) return
  game.round.started = true
  game.round.t0 = game.host.dateNow()
  renderScreen(game)
}
