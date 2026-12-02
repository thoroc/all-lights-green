import { recordCompletion } from '../completions'
import type { Game } from '../game'
import { saveGame } from '../save'
import { renderScreen } from '../screens'

// The certificate opened, as the originals do from the way out or the lift: saved, drawn, and the completion recorded.
export const openCertificate = (game: Game): void => {
  game.save.screen = 'cert'
  saveGame(game)
  renderScreen(game)
  recordCompletion(game)
}
