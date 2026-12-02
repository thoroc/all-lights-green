import type { Game } from '../game'
import { saveGame } from '../save'
import { renderScreen } from '../screens'
import { beep } from './beep'

// The sound button, as the originals': sound on or off; switching it on makes the audio context if need be and starts
// it (no sound if the browser has none); saved, redrawn, and a note to hear it by.
export const toggleSound = (game: Game): void => {
  game.save.snd = !game.save.snd
  if (game.save.snd) {
    try {
      const context = game.sound.context ?? game.host.audio()
      game.sound.context = context
      void context.resume()
    } catch {
      game.sound.context = null
    }
  }
  saveGame(game)
  renderScreen(game)
  beep(game, 660, 0.08)
}
