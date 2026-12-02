import { makeElement } from '../dom'
import type { Game } from '../game'
import { levelOpen } from '../score'

// A level's row in the jobs list, as the originals': its colleague, and whether to talk to them first or not yet; pressing
// it walks the player to them, and brings the scene into view.
export const renderColleagueRow = (game: Game, level: number): HTMLElement => {
  const { doc, save, config, actions } = game
  const colleague = config.colleagues[level]
  const met = save.met[level] ? '' : levelOpen(config.stations, save.done, level) ? ' (talk first)' : ' (not yet)'
  const row = makeElement(doc, 'li', 'hostrow')
  const host = makeElement(
    doc,
    'button',
    'host',
    `LEVEL ${level + 1}: ${colleague?.name}, ${colleague?.role}${met}`,
  ) as HTMLButtonElement
  host.type = 'button'
  host.addEventListener('click', () => {
    actions.walkTo(100 + level)
    doc.getElementById('scene')?.scrollIntoView({ block: 'nearest' })
  })
  row.appendChild(host)
  return row
}
