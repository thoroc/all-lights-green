import { makeElement } from '../dom'
import type { Game } from '../game'
import type { Station } from '../stations'

// A cleared station's side quest, as the originals': a checkbox, ticked if saved so, that saves itself when changed.
export const renderQuest = (game: Game, body: HTMLElement, station: Station): void => {
  const { doc, save } = game
  const id = station.id ?? ''
  const quest = makeElement(doc, 'label', 'quest')
  const box = makeElement(doc, 'input') as HTMLInputElement
  box.setAttribute('type', 'checkbox')
  box.id = `quest-${id}`
  box.checked = Boolean(save.q[id])
  box.addEventListener('change', () => game.actions.play.quest(box.checked))
  const text = makeElement(doc, 'span')
  text.appendChild(makeElement(doc, 'em', '', 'Side quest, in the real tool'))
  text.appendChild(doc.createTextNode(station.quest ?? ''))
  quest.appendChild(box)
  quest.appendChild(text)
  body.appendChild(quest)
}
