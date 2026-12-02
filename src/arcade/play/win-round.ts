import type { Game } from '../game'
import { saveGame } from '../save'
import { renderScreen } from '../screens'
import { yay } from '../sound'

// A round won, as the originals' win: its score kept, the station's best score saved, a win sound, redrawn.
export const winRound = (game: Game, score: number): void => {
  const { round, save, config } = game
  if (!round) return
  const id = config.stations[save.cur]?.id ?? ''
  round.won = score
  save.done[id] = Math.max(save.done[id] || 0, score)
  saveGame(game)
  yay(game)
  renderScreen(game)
}
