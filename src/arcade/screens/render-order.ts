import { makeElement } from '../dom'
import type { Game } from '../game'
import type { Station } from '../stations'

// The order game, as the originals': the message, the steps taken so far as a numbered list, then the steps left as
// buttons in their shuffled order.
export const renderOrder = (game: Game, body: HTMLElement, station: Station): void => {
  const { doc, round } = game
  if (!round) return
  const steps = station.steps ?? []
  if (round.msg) body.appendChild(makeElement(doc, 'p', 'why', round.msg))
  if (round.i) {
    const taken = makeElement(doc, 'ol', 'steps')
    steps.slice(0, round.i).forEach(step => taken.appendChild(makeElement(doc, 'li', '', step)))
    body.appendChild(taken)
  }
  const left = makeElement(doc, 'div', 'pick lines')
  round.order.forEach(k => {
    if (k < round.i) return
    const button = makeElement(doc, 'button', '', steps[k])
    button.setAttribute('type', 'button')
    button.addEventListener('click', () => game.actions.play.step(k))
    left.appendChild(button)
  })
  body.appendChild(left)
}
