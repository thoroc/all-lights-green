import type { Round } from '../round'
import type { PickItem } from '../stations'

// The pick game's picks marked, as the originals' go button marks them: each wrong pick unpicked with its reason, and
// the wrong picks and the wanted items not picked counted. The reasons start empty each time.
export const markPicks = (round: Round, items: PickItem[]): { wrong: number; missed: number } => {
  let wrong = 0
  let missed = 0
  round.why = {}
  for (const [k, item] of items.entries()) {
    if (item[0] == null) continue
    if (round.sel[k] && !item[1]) {
      wrong += 1
      round.why[k] = item[2] ?? ''
      round.sel[k] = false
    } else if (!round.sel[k] && item[1]) missed += 1
  }
  return { wrong, missed }
}
