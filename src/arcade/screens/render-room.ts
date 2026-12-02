import { makeElement } from '../dom'
import type { Game } from '../game'
import { countDone } from '../score'
import { openWindow } from './open-window'
import { renderJobList } from './render-job-list'

// The room screen's window, as the originals': when every light is green, a button to the way out; otherwise how the
// game works; then the jobs list.
export const renderRoom = (game: Game): void => {
  const { doc, save, config, actions } = game
  const body = openWindow(doc, 'JOBS.TXT')
  if (countDone(config.stations, save.done) >= config.jobs) {
    body.appendChild(makeElement(doc, 'p', '', config.roomTexts.allGreen))
    const door = makeElement(doc, 'button', 'go', config.roomTexts.goToDoor) as HTMLButtonElement
    door.type = 'button'
    door.addEventListener('click', () => actions.walkTo(config.stations.findIndex(station => station.door)))
    const row = makeElement(doc, 'div', 'row')
    row.appendChild(door)
    body.appendChild(row)
  } else body.appendChild(makeElement(doc, 'p', '', config.roomTexts.intro))
  body.appendChild(renderJobList(game))
}
