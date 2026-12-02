import type { Game } from '../game'
import { saveGame } from '../save'
import { say } from './say'

// Pip's hello the first time a player reaches the room, as the originals' hello: said once, and remembered.
export const hello = (game: Game): void => {
  if (game.save.hi) return
  game.save.hi = 1
  saveGame(game)
  say(game, 'PIP', game.config.hello)
}
