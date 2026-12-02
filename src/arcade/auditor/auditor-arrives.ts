import type { Game } from '../game'
import { ROOM_WIDTH } from '../room'
import { beep } from '../sound'

// The auditor turning up, as the originals' regTick: from off the right of the view, or off the left when the player
// is near the far end, heading for a spot 26 pixels from the player on that side (kept 20 from the walls); there at once
// with reduced motion. A low note says it has come.
export const auditorArrives = (game: Game): void => {
  const { room, save } = game
  const { cam, vw, still } = room.view
  const fromLeft = save.x > ROOM_WIDTH - 190
  const tx = Math.max(20, Math.min(ROOM_WIDTH - 20, save.x + (fromLeft ? -26 : 26)))
  room.reg = { x: fromLeft ? cam - 16 : cam + vw + 16, home: fromLeft ? -1 : 1, tx, st: 0, t: 0 }
  if (still) room.reg.x = tx
  beep(game, 330, 0.1)
}
