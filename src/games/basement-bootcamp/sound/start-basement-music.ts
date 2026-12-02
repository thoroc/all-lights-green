import type { Game } from '../../../arcade'
import { playBasementMusic } from './play-basement-music'

// The basement theme set going, as the original does on load: the next step every 150 ms, heard only while the sound
// is on and running.
export const startBasementMusic = (game: Game): void => {
  game.host.setInterval(() => playBasementMusic(game), 150)
}
