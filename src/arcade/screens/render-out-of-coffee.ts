import { makeElement } from '../dom'
import type { Game } from '../game'
import type { Station } from '../stations'

// Out of coffee, as the originals' kettle screen: the heading and text, the station's colleague's line on failing,
// the last card's reason if one was showing, and the buttons to start again or go back.
export const renderOutOfCoffee = (game: Game, body: HTMLElement, station: Station): void => {
  const { doc, round, config } = game
  const texts = config.roundTexts
  const colleague = config.colleagues[station.lv ?? 0]
  body.appendChild(makeElement(doc, 'h2', '', texts.outHeading))
  body.appendChild(makeElement(doc, 'p', '', texts.outText))
  body.appendChild(makeElement(doc, 'p', '', `${colleague?.name}: "${colleague?.fail}"`))
  if (round?.wait) body.appendChild(makeElement(doc, 'p', 'why', round.wait))
  const retry = makeElement(doc, 'button', 'go', texts.retry)
  const back = makeElement(doc, 'button', 'btn', texts.outBack)
  retry.setAttribute('type', 'button')
  back.setAttribute('type', 'button')
  retry.addEventListener('click', game.actions.play.retry)
  back.addEventListener('click', game.actions.back)
  const row = makeElement(doc, 'div', 'row')
  row.appendChild(retry)
  row.appendChild(back)
  body.appendChild(row)
}
