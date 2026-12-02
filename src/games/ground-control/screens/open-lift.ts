import { byId, renderScreen } from '../../../arcade'
import type { Game } from '../../../arcade'

// The lift opened from its station, as Ground Control's door: the player at it, keys let go, the lift screen, scrolled
// into view. Not saved, as the original does not save here.
export const openLift = (game: Game): void => {
  const { save, room, config } = game
  save.screen = 'lift'
  save.x = config.stations.find(station => station.door)?.x ?? save.x
  room.keys = { l: 0, r: 0 }
  renderScreen(game)
  byId(game.doc, 'stage').scrollIntoView({ block: 'nearest' })
}
