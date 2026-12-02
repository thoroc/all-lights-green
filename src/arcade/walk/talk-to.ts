import { byId } from '../dom'
import type { Game } from '../game'
import { renderScreen } from '../screens'

// Talking to a colleague, as the originals' talk: the player stops beside them, facing them, keys let go; then the talk
// screen, scrolled into view.
export const talkTo = (game: Game, colleague: number): void => {
  const { save, room, config } = game
  save.screen = 'talk'
  save.cur = colleague
  save.x = (config.colleagues[colleague]?.x ?? 0) + 14
  room.dir = -1
  room.keys = { l: 0, r: 0 }
  renderScreen(game)
  byId(game.doc, 'stage').scrollIntoView({ block: 'nearest', behavior: room.view.still ? 'auto' : 'smooth' })
}
