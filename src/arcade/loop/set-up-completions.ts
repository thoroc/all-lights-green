import { ensurePlayerId, recordCompletion } from '../completions'
import type { CryptoPort } from '../completions'
import { byId } from '../dom'
import { openAdmin } from '../flow'
import type { Game } from '../game'
import { renderScreen } from '../screens'

// The completion record set up on a page, as the originals do once the Artifact answers: the Completions button
// opens the list; the certificate, if showing, is drawn again (unless its name is being typed), as the originals redraw
// it when downloads become available; the button shows only when the page was opened with ?admin; this browser's
// player id is made or read; and a game already finished is recorded.
export const setUpCompletions = (game: Game, win: Window, crypto: CryptoPort): void => {
  const { completion, doc } = game
  byId(doc, 'adm').addEventListener('click', () => openAdmin(game))
  if (game.save.screen === 'cert' && doc.activeElement !== doc.getElementById('name')) renderScreen(game)
  completion.player = ensurePlayerId(game.storage, crypto)
  completion.admin = new URLSearchParams(win.location.search).has('admin')
  completion.ready = true
  byId(doc, 'adm').hidden = !completion.admin
  recordCompletion(game)
}
