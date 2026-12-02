import type { Game } from '../game'
import { countDone, countQuests, totalScore } from '../score'
import { showRecord } from './show-record'
import { writeRecord } from './write-record'

type Recorded = { s?: number; q?: number; sent?: boolean } | undefined

// This player's completion record once every job is done: written (and sent, when the completions address is set)
// unless the score and side quests are as recorded and, with an address, the record was sent. Without a player id it
// says tracking is off. The certificate's note shows the outcome.
export const recordCompletion = (game: Game): void => {
  const { save, config, completion } = game
  if (countDone(config.stations, save.done) < config.jobs) return
  const score = totalScore(config.stations, save.done, save.bonus)
  const sideQuests = countQuests(save.q)
  const recorded = save.rec as Recorded
  if (!completion.player) completion.state = completion.ready ? 'off' : ''
  else if (recorded?.s === score && recorded.q === sideQuests && (!completion.address || recorded.sent))
    completion.state = completion.address ? 'sent' : 'saved'
  else writeRecord(game, completion.player, score, sideQuests)
  showRecord(game)
}
