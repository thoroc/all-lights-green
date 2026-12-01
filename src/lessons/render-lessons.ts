import { el } from '../dom'
import type { Progress } from '../progress'
import type { Station } from '../stations'

// Each station's lesson, with a light that is green once the player has beaten that station.
export const renderLessons = (list: HTMLElement, stations: Station[], progress: Progress): void => {
  list.replaceChildren(
    ...stations.map(station => {
      const done = progress.done.includes(station.id)
      const item = el('li', 'grid grid-cols-[18px_minmax(0,1fr)] items-start gap-3')
      item.setAttribute('data-done', String(done))
      const text = el('div', '')
      text.append(el('span', 'block', station.lesson), el('small', 'block text-[19px] text-dim', station.name))
      item.append(el('i', done ? 'light on mt-[7px] h-3 w-4' : 'light mt-[7px] h-3 w-4'), text)
      return item
    }),
  )
}
