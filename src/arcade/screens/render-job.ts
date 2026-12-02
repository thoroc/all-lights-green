import { makeElement } from '../dom'
import type { Game } from '../game'
import { rank } from '../score'
import type { Station } from '../stations'

// A job in the jobs list, as the originals': its name, then its rank and best score, LOCKED until its colleague is met,
// or TO DO, then what it is about; pressing it walks the player there, and brings the scene into view.
export const renderJob = (game: Game, station: Station, place: number): HTMLElement => {
  const { doc, save, actions } = game
  const score = save.done[String(station.id)]
  const locked = !save.met[station.lv ?? 0]
  const item = makeElement(doc, 'li')
  const job = makeElement(doc, 'button', score != null ? 'done' : '') as HTMLButtonElement
  job.type = 'button'
  job.disabled = locked
  job.appendChild(makeElement(doc, 'span', '', station.name))
  job.appendChild(
    makeElement(doc, 'span', 'st', score != null ? `RANK ${rank(score)} · ${score}` : locked ? 'LOCKED' : 'TO DO'),
  )
  job.appendChild(makeElement(doc, 'small', '', station.tag))
  job.addEventListener('click', () => {
    actions.walkTo(place)
    doc.getElementById('scene')?.scrollIntoView({ block: 'nearest' })
  })
  item.appendChild(job)
  return item
}
