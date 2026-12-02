import { countDone, makeElement, openCertificate, openWindow } from '../../../arcade'
import type { Game } from '../../../arcade'

// The lift, as Ground Control's: which floor; G for the certificate, which works once every light is green; B down to
// the basement in a new tab; and a note on how many lights are green.
export const renderLift = (game: Game): void => {
  const { doc, save, config } = game
  const done = countDone(config.stations, save.done)
  const body = openWindow(doc, 'LIFT.TXT', game.actions.back)
  body.appendChild(makeElement(doc, 'h2', '', 'Which floor?'))
  const certificate = makeElement(doc, 'button', 'go', 'G: COLLECT YOUR CERTIFICATE') as HTMLButtonElement
  const down = makeElement(doc, 'a', 'go', 'B: DOWN TO THE BASEMENT') as HTMLAnchorElement
  const row = makeElement(doc, 'div', 'row')
  certificate.type = 'button'
  certificate.disabled = done < config.jobs
  certificate.addEventListener('click', () => openCertificate(game))
  down.href = 'basement-bootcamp.html'
  down.target = '_blank'
  down.rel = 'noopener'
  row.append(certificate, down)
  body.appendChild(row)
  const note =
    done < config.jobs
      ? `The certificate button works once all seven station lights are green. You have ${done} of 7. The basement is always open, and your progress up here is kept.`
      : 'All seven lights are green. Your certificate is ready.'
  body.appendChild(makeElement(doc, 'p', 'note', note))
}
