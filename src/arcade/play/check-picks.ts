import type { Game } from '../game'
import { loseRound } from './lose-round'
import { markPicks } from './mark-picks'
import { winRound } from './win-round'

// The pick game's go button, as the originals': every wanted item picked and nothing else wins (100, less 25 a
// mistake, 25 at least); otherwise each wrong pick is unpicked with its reason, the message says how many are still to
// pick and how many were wrong, and it costs a coffee.
export const checkPicks = (game: Game): void => {
  const { round, save, config } = game
  const station = config.stations[save.cur]
  if (!round || !station) return
  const { wrong, missed } = markPicks(round, station.items ?? [])
  if (!wrong && !missed) return winRound(game, Math.max(25, 100 - 25 * round.miss))
  const parts = []
  if (missed) parts.push(`${missed} still to ${station.verb}.`)
  if (wrong) parts.push(`${wrong}${wrong > 1 ? ' of your picks were' : ' of your picks was'} wrong. See below.`)
  round.miss += 1
  round.msg = parts.join(' ')
  loseRound(game)
}
