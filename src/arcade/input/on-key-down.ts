import { back, endIntro, start } from '../flow'
import type { Game } from '../game'
import { keyInGame } from './key-in-game'
import { keyInRoom } from './key-in-room'

// A key pressed, as the originals' keydown: nothing while typing into a field; any key skips the intro; Escape goes
// back from the screens that allow it; Enter or Space on the page starts from the title; in the room, walk or use; in the sort game, answer with the arrows.
export const onKeyDown = (game: Game, event: KeyboardEvent): void => {
  const target = event.target as HTMLElement | null
  if (target?.tagName === 'INPUT') return
  const { screen } = game.save
  const onPage = target === game.doc.body || target === game.room.view.main.canvas
  if (screen === 'intro') {
    event.preventDefault()
    endIntro(game)
  } else if (event.key === 'Escape' && game.config.escapeScreens.includes(screen)) {
    event.preventDefault()
    back(game)
  } else if (screen === 'title') {
    if (onPage && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault()
      start(game)
    }
  } else if (screen === 'room') keyInRoom(game, event, onPage)
  else if (screen === 'game') keyInGame(game, event)
}
