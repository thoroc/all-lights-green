import { makeElement } from '../dom'
import type { Game } from '../game'
import { renderColleagueRow } from './render-colleague-row'
import { renderJob } from './render-job'

// The jobs list, as the originals' room screen: each level's colleague row, then its jobs; never the way out.
export const renderJobList = (game: Game): HTMLElement => {
  const { stations } = game.config
  const list = makeElement(game.doc, 'ul', 'jobs')
  stations.forEach((station, k) => {
    if (station.door) return
    const job = renderJob(game, station, k)
    if (k === 0 || stations[k - 1]?.lv !== station.lv) list.appendChild(renderColleagueRow(game, station.lv ?? 0))
    list.appendChild(job)
  })
  return list
}
