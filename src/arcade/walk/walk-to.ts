import type { Game } from '../game'
import { spotX } from './spot-x'

// Sets the player walking to a place, to act there on arrival, as the originals' walkTo.
export const walkTo = (game: Game, place: number): void => {
  game.room.target = spotX(game.config, place)
  game.room.auto = place
}
