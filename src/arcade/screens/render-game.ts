import { makeElement } from '../dom'
import type { Game } from '../game'
import { openWindow } from './open-window'
import { renderOrder } from './render-order'
import { renderOutOfCoffee } from './render-out-of-coffee'
import { renderPick } from './render-pick'
import { renderResult } from './render-result'
import { renderSort } from './render-sort'

// A station's window, as the originals' game screen: named after the station (THE_PRINTER.EXE for The Printer) and
// closed by going back; out of coffee, the result once won, or the station's heading, brief and mini-game.
export const renderGame = (game: Game): void => {
  const { doc, save, round, config } = game
  const station = config.stations[save.cur]
  if (!station || !round) return
  const title = `${station.name.replace('The ', '').replace(/ /g, '_').toUpperCase()}.EXE`
  const body = openWindow(doc, title, game.actions.back)
  if (round.kettle) return renderOutOfCoffee(game, body, station)
  if (round.won != null) return renderResult(game, body, station)
  body.appendChild(makeElement(doc, 'h2', '', station.tag))
  body.appendChild(makeElement(doc, 'p', '', station.brief))
  if (station.kind === 'pick') renderPick(game, body, station)
  else if (station.kind === 'sort') renderSort(game, body, station)
  else renderOrder(game, body, station)
}
