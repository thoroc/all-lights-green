import type { Game } from '../game'
import { saveGame } from '../save'
import { countDone } from '../score'
import { renderScreen } from '../screens'
import { yay } from '../sound'
import { hello } from '../speech'

// PRESS START, as the originals' start: a new player (nothing done, nobody met, motion allowed) watches the intro;
// anyone else goes straight to the room, where Pip says hello. The intro's clock and camera start now; saved, a happy
// note, redrawn.
export const start = (game: Game): void => {
  const { save, room, config, host } = game
  const first = !countDone(config.stations, save.done) && !save.met[0] && !room.view.still
  save.screen = first ? 'intro' : 'room'
  room.intro0 = host.now()
  room.icam = 0
  room.near = -2
  saveGame(game)
  yay(game)
  renderScreen(game)
  if (save.screen === 'room') hello(game)
}
