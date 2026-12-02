import type { Game } from '../game'
import { ROOM_WIDTH } from '../room'
import { act } from './act'

// One frame of walking, as the originals' frame: a held key walks that way and forgets any target; otherwise the player
// heads for the target, and on arriving within 2.5 pixels stands on it and acts on what was asked for there. The player
// walks 115 pixels a second and keeps inside the room. Returns the way walked: -1, 0 or 1.
export const stepWalk = (game: Game, dt: number): number => {
  const { room, save } = game
  let way = room.keys.l ? -1 : room.keys.r ? 1 : 0
  if (way) {
    room.target = null
    room.auto = null
  } else if (room.target != null) {
    if (Math.abs(room.target - save.x) < 2.5) {
      save.x = room.target
      room.target = null
      const place = room.auto
      room.auto = null
      if (place != null) act(game, place)
    } else way = room.target > save.x ? 1 : -1
  }
  if (way) {
    room.dir = way
    save.x = Math.max(12, Math.min(ROOM_WIDTH - 10, save.x + way * 115 * dt))
  }
  return way
}
