import { byId, makeElement } from '../dom'
import type { Game } from '../game'

// A line under the scene, as the originals' say: who says it in bold (if anyone), then the line; cleared after 70 ms a
// character, never less than 3.8 seconds, the previous line's clearing cancelled.
export const say = ({ doc, host, room }: Game, who: string, line: string): void => {
  const sub = byId(doc, 'sub')
  sub.textContent = ''
  if (who) sub.appendChild(makeElement(doc, 'b', '', who))
  sub.appendChild(doc.createTextNode(line))
  if (room.subTimer !== null) host.clearTimeout(room.subTimer)
  room.subTimer = host.setTimeout(
    () => {
      sub.textContent = ''
    },
    Math.max(3800, line.length * 70),
  )
}
