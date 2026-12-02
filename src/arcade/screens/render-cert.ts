import { showRecord } from '../completions'
import { makeElement } from '../dom'
import type { Game } from '../game'
import { countQuests } from '../score'
import { openWindow } from './open-window'
import { renderCertCard } from './render-cert-card'
import { renderCertControls } from './render-cert-controls'

// The certificate screen, as the originals': its window, closed by going back; the certificate; the name, download,
// next game and back controls; the completion record's note; and how many side quests are left, if any.
export const renderCert = (game: Game): void => {
  const { doc, save, config } = game
  const quests = countQuests(save.q)
  const body = openWindow(doc, 'CERTIFICATE.PRN', game.actions.back)
  const who = renderCertCard(game, body)
  renderCertControls(game, body, who)
  const record = makeElement(doc, 'p', 'note')
  record.id = 'rec'
  record.setAttribute('aria-live', 'polite')
  body.appendChild(record)
  showRecord(game)
  if (quests < config.jobs) {
    const left = `You ticked ${quests} of ${config.jobs} side quests. Go back and replay a station to tick the rest, or to push a rank up.`
    body.appendChild(makeElement(doc, 'p', 'note', left))
  }
}
