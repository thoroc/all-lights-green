import type { Game } from '../game'
import { saveGame } from '../save'
import { showRecord } from './show-record'

// Sends a completion record to the completions address, as JSON with the game and this browser's player id in front;
// the note says it is being sent, then whether it was, and the save remembers a record that was sent. The record in
// this browser is kept either way.
export const sendRecord = (game: Game, record: object): Promise<void> => {
  const { completion, host, config } = game
  completion.state = 'saving'
  const body = JSON.stringify({ game: config.page, player: completion.player, ...record })
  return host.post(completion.address, body).then(sent => {
    completion.state = sent ? 'sent' : 'unsent'
    if (sent) {
      game.save.rec = { ...(game.save.rec as object | undefined), sent: true }
      saveGame(game)
    }
    showRecord(game)
  })
}
