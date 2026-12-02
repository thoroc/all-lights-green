import { makeElement } from '../dom'
import type { Game } from '../game'
import type { Station } from '../stations'
import { renderPickItem } from './render-pick-item'

// The pick game, as the originals': the message, how many of the wanted items are picked (kept current as items are
// picked), the items in the station's skin with each wrong pick's reason, and the go button that checks them.
export const renderPick = (game: Game, body: HTMLElement, station: Station): void => {
  const { doc, round } = game
  if (!round) return
  const items = station.items ?? []
  if (round.msg) body.appendChild(makeElement(doc, 'p', 'why', round.msg))
  const need = items.filter(item => item[0] != null && item[1]).length
  const count = makeElement(doc, 'p', 'eyebrow')
  const recount = (): void => {
    count.textContent = `${Object.values(round.sel).filter(Boolean).length} of ${need} selected`
  }
  recount()
  count.setAttribute('aria-live', 'polite')
  body.appendChild(count)
  const box = makeElement(doc, 'div', `pick ${station.skin}`)
  items.forEach((item, k) => renderPickItem(game, { box, item, k, log: station.skin === 'log', recount }))
  body.appendChild(box)
  const go = makeElement(doc, 'button', 'go', station.go)
  go.setAttribute('type', 'button')
  go.addEventListener('click', game.actions.play.check)
  const row = makeElement(doc, 'div', 'row')
  row.appendChild(go)
  body.appendChild(row)
}
