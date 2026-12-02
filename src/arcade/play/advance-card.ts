import type { Game } from '../game'
import { renderScreen } from '../screens'
import { winRound } from './win-round'

// The next sort card, as the originals' advance: the last card's reason cleared unless kept, the wait over, the clock
// restarted; after the last card, the round won with its points rounded (25 at least), otherwise redrawn.
export const advanceCard = (game: Game, keep = false): void => {
  const { round, host } = game
  if (!round) return
  if (keep !== true) round.last = null
  round.wait = null
  round.i += 1
  round.t0 = host.dateNow()
  if (round.i >= round.cards.length) winRound(game, Math.max(25, Math.round(round.pts)))
  else renderScreen(game)
}
