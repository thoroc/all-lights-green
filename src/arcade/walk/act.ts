import type { Game } from '../game'
import { openStation } from './open-station'
import { talkTo } from './talk-to'

// Acting on a place, as the originals' act: the special place (200), a colleague (from 100), or a station.
export const act = (game: Game, place: number): void => {
  if (place === 200) game.config.useSpecial(game)
  else if (place >= 100) talkTo(game, place - 100)
  else openStation(game, place)
}
