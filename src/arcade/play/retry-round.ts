import type { Game } from '../game'
import { newRound } from '../round'
import { renderScreen } from '../screens'

// The station's round started again, as the originals' kettle and Play again buttons. Redrawn.
export const retryRound = (game: Game): void => {
  const station = game.config.stations[game.save.cur]
  if (!station) return
  game.round = newRound(game, station)
  renderScreen(game)
}
