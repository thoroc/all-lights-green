import type { Game } from '../game'
import { saveGame } from '../save'
import { countDone } from '../score'
import { renderScreen } from '../screens'
import { beep } from '../sound'

// Back to the room, as the originals' back: the round put away, near nothing; after a win that brings the jobs done to
// an interruption's threshold not yet answered, the interruption instead, with a flash and a ring. Saved, redrawn.
export const back = (game: Game): void => {
  const { save, room, config } = game
  const won = game.round?.won != null
  const done = countDone(config.stations, save.done)
  const [first = 0, second = 0, third = 0] = config.askAt
  const ask = done >= third ? 2 : done >= second ? 1 : done >= first ? 0 : -1
  game.round = null
  room.near = -2
  if (won && ask >= 0 && save.ask[ask] == null) {
    save.screen = 'ask'
    save.cur = ask
    room.askDone = null
    room.flash = 6
    beep(game, 880, 0.1)
  } else save.screen = 'room'
  saveGame(game)
  renderScreen(game)
}
