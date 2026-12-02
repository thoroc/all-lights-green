import type { Game } from '../game'
import { beep } from '../sound'
import { advanceCard } from './advance-card'
import { loseRound } from './lose-round'

// A sort card answered, as the originals' answer; ignored unless a card is showing and waiting for an answer. Right:
// its share of 100 points (half after 7 seconds, unless motion is reduced), the streak up, its reason kept, a note,
// and the next card. Wrong: the streak gone, its reason shown until NEXT, a flag if it was the .env card, and a lost
// coffee.
export const answerCard = (game: Game, side: number): void => {
  const { round, save, room, host } = game
  if (!round?.started || round.wait || round.won != null || round.kettle) return
  const card = round.cards[round.i]
  if (!card) return
  if (side === card[1]) {
    round.pts += (100 / round.cards.length) * (room.view.still || host.dateNow() - round.t0 < 7000 ? 1 : 0.5)
    round.streak += 1
    round.last = card[2]
    beep(game, 660, 0.06)
    advanceCard(game, true)
    return
  }
  round.streak = 0
  round.wait = card[2]
  if (card[0] === 'cat .env') save.flag.env = 1
  loseRound(game)
}
