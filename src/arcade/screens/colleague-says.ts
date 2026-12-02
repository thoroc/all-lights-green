import type { Game } from '../game'
import { reactFromLines } from '../talk'

// What the colleague being talked to says, as the originals' talk screen: when their level is done, the done line and
// their reaction to the player's mistakes (the game's, or one made from their own lines); before it opens, the wait; once met, the next idle line in turn (counted
// across all colleagues); on first meeting, the intro.
export const colleagueSays = (game: Game, { open, finished }: { open: boolean; finished: boolean }): string[] => {
  const { save, room, config } = game
  const colleague = config.colleagues[save.cur]
  if (!colleague) return []
  if (finished) return [colleague.done, config.reactions[save.cur]?.(save) ?? reactFromLines(colleague, save)]
  if (!open) return [colleague.wait]
  if (!save.met[save.cur]) return colleague.intro
  const line = colleague.idle[room.talkLines % colleague.idle.length] ?? ''
  room.talkLines += 1
  return [line]
}
