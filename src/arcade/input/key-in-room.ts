import type { Game } from '../game'
import { act } from '../walk'

// A key in the room, as the originals: the left arrow or A, the right arrow or D, walk; the up arrow or E, or Enter or
// Space on the page, use what the player is near.
export const keyInRoom = (game: Game, event: KeyboardEvent, onPage: boolean): void => {
  const { room } = game
  const { key } = event
  if (key === 'ArrowLeft' || key === 'a') {
    room.keys.l = 1
    event.preventDefault()
  } else if (key === 'ArrowRight' || key === 'd') {
    room.keys.r = 1
    event.preventDefault()
  } else if (key === 'ArrowUp' || key === 'e' || (onPage && (key === 'Enter' || key === ' '))) {
    event.preventDefault()
    if (room.near >= 0) act(game, room.near)
  }
}
