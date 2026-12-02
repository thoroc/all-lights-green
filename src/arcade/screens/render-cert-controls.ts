import { makeElement } from '../dom'
import type { Game } from '../game'
import { saveGame } from '../save'
import { saveCertificate } from './save-certificate'

// The certificate's controls, as the originals': the name field, which updates the certificate and saves as it is
// typed; DOWNLOAD (PNG) with its note; then the link to the next game, if there is one, and the button back.
export const renderCertControls = (game: Game, body: HTMLElement, who: HTMLElement): void => {
  const { doc, save, config } = game
  const row = makeElement(doc, 'div', 'row')
  const name = makeElement(doc, 'input') as HTMLInputElement
  name.id = 'name'
  name.type = 'text'
  name.maxLength = 40
  name.placeholder = 'Type your name for the certificate'
  name.setAttribute('aria-label', 'Your name for the certificate')
  name.value = save.name
  name.addEventListener('input', () => {
    save.name = name.value.trim()
    who.textContent = save.name || 'YOUR NAME HERE'
    saveGame(game)
  })
  row.appendChild(name)
  const back = makeElement(doc, 'button', 'btn', config.cert.back)
  back.setAttribute('type', 'button')
  back.addEventListener('click', game.actions.back)
  const download = makeElement(doc, 'button', 'go', 'DOWNLOAD (PNG)')
  const note = makeElement(doc, 'p', 'note')
  download.setAttribute('type', 'button')
  note.setAttribute('aria-live', 'polite')
  download.addEventListener('click', () => saveCertificate(game, note))
  row.appendChild(download)
  body.appendChild(row)
  body.appendChild(note)
  const links = makeElement(doc, 'div', 'row')
  if (config.cert.next) {
    const next = makeElement(doc, 'a', 'go', config.cert.next.text) as HTMLAnchorElement
    next.href = config.cert.next.href
    next.target = '_blank'
    next.rel = 'noopener'
    links.appendChild(next)
  }
  links.appendChild(back)
  body.appendChild(links)
}
