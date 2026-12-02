import type { Game } from '../game'
import { saveGame } from '../save'
import { renderScreen } from '../screens'
import { boo, yay } from '../sound'

// Picking an answer to an interruption, as the originals' option buttons: right is 25 bonus points and a win sound,
// wrong a red flash and a low note; either way the answer is saved and the screen redrawn with the reason.
export const answerAsk = (game: Game, pick: number): void => {
  const { save, room, config } = game
  room.askDone = pick === config.asks[save.cur]?.right ? 1 : 0
  save.ask[save.cur] = room.askDone
  if (room.askDone) {
    save.bonus += 25
    yay(game)
  } else {
    room.flash = 12
    boo(game)
  }
  saveGame(game)
  renderScreen(game)
}
