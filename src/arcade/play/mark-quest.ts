import type { Game } from '../game'
import { saveGame } from '../save'

// The station's side quest ticked or not, as the originals' checkbox: 1 or 0 against the station, saved.
export const markQuest = (game: Game, done: boolean): void => {
  game.save.q[game.config.stations[game.save.cur]?.id ?? ''] = done ? 1 : 0
  saveGame(game)
}
