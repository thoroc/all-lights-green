import type { Game } from '../game'
import { saveGame } from '../save'
import { renderScreen } from '../screens'
import { hello } from '../speech'

// The end of the intro, skipped or watched through, as the originals' endIntro: into the room, near nothing, saved,
// redrawn, and Pip says hello.
export const endIntro = (game: Game): void => {
  if (game.save.screen !== 'intro') return
  game.save.screen = 'room'
  game.room.near = -2
  saveGame(game)
  renderScreen(game)
  hello(game)
}
