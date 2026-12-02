import type { Game } from '../game'
import { freshSave, saveGame } from '../save'
import { renderScreen } from '../screens'

// Start again, as the originals: a fresh save that keeps the sound setting, no round, nowhere to walk to; saved,
// redrawn.
export const restart = (game: Game): void => {
  const { snd } = game.save
  game.save = { ...freshSave(game.config), snd }
  game.round = null
  game.room.target = null
  game.room.auto = null
  saveGame(game)
  renderScreen(game)
}
