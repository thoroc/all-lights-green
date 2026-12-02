import type { Game } from '../game'
import { saveGame } from '../save'
import { renderScreen } from '../screens'

// Back to work after an interruption, as the originals' BACK TO WORK button: the room, near nothing, saved, redrawn.
export const backToWork = (game: Game): void => {
  game.save.screen = 'room'
  game.room.near = -2
  saveGame(game)
  renderScreen(game)
}
