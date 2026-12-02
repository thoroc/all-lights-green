import { rect, text } from '../canvas'
import type { View } from '../canvas'
import { drawFigure } from '../people'
import type { Colleague } from '../people'
import { levelOpen } from '../score'
import type { Station } from '../stations'

export type ColleagueSave = { x: number; done: Record<string, number>; met: Record<string, number> }

// Every colleague facing the player, as the originals' draw; the one the intro is showing (ii) bobs, and one whose
// level is open but who has not been met shows a ! on alternate ticks.
export const drawColleagues = (
  view: View,
  colleagues: Colleague[],
  stations: Station[],
  { x, done, met }: ColleagueSave,
  ii: number,
): void => {
  colleagues.forEach((colleague, k) => {
    const bob = k === ii && view.tick % 2 ? 3 : 0
    drawFigure(view, colleague.x, 0, x < colleague.x ? -1 : 1, false, colleague.pal, colleague.acc, bob)
    if (levelOpen(stations, done, k) && !met[k] && view.tick % 2 === 0) {
      rect(view, colleague.x - 5, 78, 10, 13, '#0c0919')
      text(view, '!', colleague.x, 81, '#ffd447')
    }
  })
}
