import { makeElement } from '../dom'
import type { Game } from '../game'
import { saveGame } from '../save'
import { levelDone, levelOpen } from '../score'
import { yay } from '../sound'
import { colleagueSays } from './colleague-says'
import { openWindow } from './open-window'

// The talk screen, as the originals': the colleague's window, closed by going back; their level, name and role; what
// they say; met for the first time once their level is open, saved with a win sound; and the button back to work.
export const renderTalk = (game: Game): void => {
  const { doc, save, config } = game
  const colleague = config.colleagues[save.cur]
  const open = levelOpen(config.stations, save.done, save.cur)
  const finished = levelDone(config.stations, save.done, save.cur)
  const body = openWindow(doc, `${colleague?.name.toUpperCase()}.TXT`, game.actions.back)
  body.appendChild(makeElement(doc, 'h2', '', `Level ${save.cur + 1}: ${colleague?.name}, ${colleague?.role}`))
  colleagueSays(game, { open, finished }).forEach(line => body.appendChild(makeElement(doc, 'p', '', line)))
  if (open && !save.met[save.cur]) {
    save.met[save.cur] = 1
    saveGame(game)
    yay(game)
  }
  const button = makeElement(doc, 'button', 'go', open && !finished ? 'RIGHT. ON IT.' : 'OK')
  button.setAttribute('type', 'button')
  button.addEventListener('click', game.actions.back)
  const row = makeElement(doc, 'div', 'row')
  row.appendChild(button)
  body.appendChild(row)
}
