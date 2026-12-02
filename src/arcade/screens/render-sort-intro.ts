import { makeElement } from '../dom'
import type { Game } from '../game'
import type { Station } from '../stations'

// How the sort game works, as the originals' before START: the cards and the two buttons (or the arrow keys), then the
// clock (none with reduced motion), and the START button.
export const renderSortIntro = (game: Game, body: HTMLElement, station: Station): void => {
  const { doc, round, room } = game
  const how = makeElement(doc, 'div', 'learned')
  const cards = makeElement(doc, 'p')
  cards.appendChild(makeElement(doc, 'strong', '', `${round?.cards.length} cards, two buttons: `))
  cards.appendChild(
    doc.createTextNode(`${station.left} or ${station.right}. On a keyboard, the left and right arrows do the same.`),
  )
  const clock = makeElement(doc, 'p')
  clock.appendChild(makeElement(doc, 'strong', '', 'The clock: '))
  clock.appendChild(
    doc.createTextNode(
      room.view.still
        ? 'there is none. Take your time.'
        : 'each card has a 7-second bar. Answer before it empties for full points, after it for half. Nothing starts until you press START.',
    ),
  )
  how.appendChild(cards)
  how.appendChild(clock)
  body.appendChild(how)
  const start = makeElement(doc, 'button', 'go', 'START')
  start.setAttribute('type', 'button')
  start.addEventListener('click', game.actions.play.begin)
  const row = makeElement(doc, 'div', 'row')
  row.appendChild(start)
  body.appendChild(row)
}
