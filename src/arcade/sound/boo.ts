import type { Game } from '../game'
import { beep } from './beep'

// A mistake, as the originals' boo: one low note.
export const boo = (game: Game): void => {
  beep(game, 140, 0.22)
}
