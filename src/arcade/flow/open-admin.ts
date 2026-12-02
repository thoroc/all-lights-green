import { byId } from '../dom'
import type { Game } from '../game'
import { renderScreen } from '../screens'

// The completions list opened, as the originals' Completions button: never during the intro; any round put away,
// then the list, scrolled into view.
export const openAdmin = (game: Game): void => {
  if (game.save.screen === 'intro') return
  game.round = null
  game.save.screen = 'admin'
  renderScreen(game)
  byId(game.doc, 'stage').scrollIntoView({ block: 'nearest' })
}
