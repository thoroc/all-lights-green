import { beep, boo, byId } from '../../../arcade'
import type { Game } from '../../../arcade'

const CLOUD = [
  'You reach for the plug. Priya is suddenly behind you. "Do not."',
  'You touch the plug. Upstairs, somebody shouts "IS THE WIFI DOWN?"',
  'You pull it. The lights flicker. Somewhere a dashboard goes red. You push it back in. Nobody saw.',
  'The cloud is fine. Leave the cloud alone.',
]

// Using the cloud, as the original's cloud: each try at the plug gets the next line, the last one from then on; the
// third, the one that pulls it, flashes red and shakes the room.
export const useTheCloud = (game: Game): void => {
  const { room } = game
  const line = Math.min(room.specialUses++, CLOUD.length - 1)
  byId(game.doc, 'hint').textContent = CLOUD[line] ?? ''
  if (line === 2) {
    room.flash = 14
    room.shake = 10
    boo(game)
  } else beep(game, 440, 0.05)
}
