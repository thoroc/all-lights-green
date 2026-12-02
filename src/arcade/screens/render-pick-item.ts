import { makeElement } from '../dom'
import type { Game } from '../game'
import type { PickItem } from '../stations'

export type PickItemPlace = { box: HTMLElement; item: PickItem; k: number; log: boolean; recount: () => void }

// One item of the pick game, as the originals': in the log skin, a row with its prefix; a context line (a file name
// or a removed line, in a diff) where there is nothing to pick; otherwise a button pressed when picked, which toggles
// and recounts on a click, and the reason if it was a wrong pick.
export const renderPickItem = (game: Game, { box, item, k, log, recount }: PickItemPlace): void => {
  const { doc, round } = game
  const [text, , , prefix = ''] = item
  let row = box
  if (log) {
    row = makeElement(doc, 'div', 'lrow')
    row.appendChild(makeElement(doc, 'span', '', prefix))
    box.appendChild(row)
  }
  if (text == null) {
    const kind = prefix.startsWith('#') ? ' file' : prefix.startsWith('-') ? ' del' : ''
    if (!log) box.appendChild(makeElement(doc, 'div', `ctx${kind}`, prefix.replace(/^# /, '')))
    return
  }
  const button = makeElement(doc, 'button', '', text)
  const press = (): void => button.setAttribute('aria-pressed', round?.sel[k] ? 'true' : 'false')
  button.setAttribute('type', 'button')
  press()
  button.addEventListener('click', () => {
    game.actions.play.toggle(k)
    press()
    recount()
  })
  row.appendChild(button)
  if (round?.why[k]) box.appendChild(makeElement(doc, 'p', 'why', round.why[k]))
}
