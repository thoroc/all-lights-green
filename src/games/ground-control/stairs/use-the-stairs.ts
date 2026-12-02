import { byId, renderScreen } from '../../../arcade'
import type { Game } from '../../../arcade'

// The stairs used, as Ground Control's stairs: keys let go, the stairs screen, scrolled into view.
export const useTheStairs = (game: Game): void => {
  game.save.screen = 'stairs'
  game.room.keys = { l: 0, r: 0 }
  renderScreen(game)
  byId(game.doc, 'stage').scrollIntoView({ block: 'nearest' })
}
