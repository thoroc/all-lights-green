import { makeElement } from '../dom'
import type { Game } from '../game'
import type { Station } from '../stations'
import { renderSortIntro } from './render-sort-intro'

// The sort game, as the originals': before START, how it works; then the card number and streak, the card, and either
// the reason for a wrong answer with NEXT, or the 7-second timer, the two buttons and the last right card's reason.
export const renderSort = (game: Game, body: HTMLElement, station: Station): void => {
  const { doc, round, actions } = game
  if (!round) return
  if (!round.started) return renderSortIntro(game, body, station)
  const card = round.cards[round.i]
  const meta = makeElement(doc, 'div', 'row eyebrow')
  meta.appendChild(makeElement(doc, 'span', '', `Card ${round.i + 1} of ${round.cards.length}`))
  meta.appendChild(makeElement(doc, 'span', '', `Streak ${round.streak}`))
  body.appendChild(meta)
  const shown = makeElement(doc, 'div', 'card')
  if (card?.[3]) shown.appendChild(makeElement(doc, 'div', 'eyebrow', card[3]))
  shown.appendChild(makeElement(doc, 'pre', '', card?.[0]))
  body.appendChild(shown)
  const row = makeElement(doc, 'div', 'row')
  if (round.wait) {
    body.appendChild(makeElement(doc, 'p', 'why', round.wait))
    const next = makeElement(doc, 'button', 'go', 'NEXT')
    next.setAttribute('type', 'button')
    next.addEventListener('click', actions.play.next)
    row.appendChild(next)
    body.appendChild(row)
    return
  }
  const timer = makeElement(doc, 'div', 'timer')
  timer.appendChild(makeElement(doc, 'i'))
  body.appendChild(timer)
  const duo = makeElement(doc, 'div', 'duo')
  ;[makeElement(doc, 'button', 'no', station.left), makeElement(doc, 'button', 'yes', station.right)].forEach(
    (button, side) => {
      button.setAttribute('type', 'button')
      button.addEventListener('click', () => actions.play.choose(side))
      duo.appendChild(button)
    },
  )
  body.appendChild(duo)
  if (round.last) body.appendChild(makeElement(doc, 'p', 'ok', `Right. ${round.last}`))
}
