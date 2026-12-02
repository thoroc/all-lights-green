import type { Game } from '../game'
import { beep } from './beep'

// A win, as the originals' yay: a note, then a higher one 80 ms later.
export const yay = (game: Game): void => {
  beep(game, 660, 0.07)
  game.host.setTimeout(() => beep(game, 880, 0.1), 80)
}
