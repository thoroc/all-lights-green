import { byId, makeElement } from '../dom'
import type { Game } from '../game'
import { countDone } from '../score'
import { openWindow } from './open-window'

// The title screen, as the originals draw it: the game's name and line over the scene with PRESS START (CONTINUE once
// a station has a score), and the README window in the panel, a
// link in a line opening in a new tab. Pressing it starts the game.
export const renderTitle = (game: Game): void => {
  const { doc, config, save } = game
  const over = byId(doc, 'over')
  over.appendChild(makeElement(doc, 'h2', '', config.title.heading))
  over.appendChild(makeElement(doc, 'p', '', config.title.tagline))
  const start = makeElement(doc, 'button', 'go', countDone(config.stations, save.done) ? 'CONTINUE' : 'PRESS START')
  start.setAttribute('type', 'button')
  start.addEventListener('click', () => game.actions.start())
  over.appendChild(start)
  const readme = openWindow(doc, 'README.TXT')
  for (const { text, cls, link } of config.title.readme) {
    if (!link) {
      readme.appendChild(makeElement(doc, 'p', cls ?? '', text))
      continue
    }
    const line = makeElement(doc, 'p', cls ?? '')
    const anchor = makeElement(doc, 'a', '', link.text) as HTMLAnchorElement
    anchor.href = link.href
    anchor.target = '_blank'
    anchor.rel = 'noopener'
    line.append(doc.createTextNode(text), anchor, doc.createTextNode(link.after))
    readme.appendChild(line)
  }
}
