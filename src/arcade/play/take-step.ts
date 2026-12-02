import type { Game } from '../game'
import { renderScreen } from '../screens'
import { beep } from '../sound'
import { loseRound } from './lose-round'
import { winRound } from './win-round'

// A step chosen in the order game, as the originals' step buttons: the next one in order is added with a note, and the
// last wins (100, less 20 a mistake, 25 at least); any other is a mistake, with a message, and costs a coffee.
export const takeStep = (game: Game, step: number): void => {
  const { round, save, config } = game
  if (!round) return
  if (step !== round.i) {
    round.miss += 1
    round.msg = 'Not yet. Something has to happen before that.'
    loseRound(game)
    return
  }
  round.i += 1
  round.msg = ''
  beep(game, 660, 0.06)
  if (round.i >= (config.stations[save.cur]?.steps ?? []).length) winRound(game, Math.max(25, 100 - 20 * round.miss))
  else renderScreen(game)
}
