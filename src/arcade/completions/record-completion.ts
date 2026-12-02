import type { Game } from '../game'
import { saveGame } from '../save'
import { countDone, countQuests, totalScore } from '../score'
import { rankName } from './rank-name'
import { showRecord } from './show-record'

type Recorded = { s?: number; q?: number } | undefined

// This player's completion record, written in this browser once every job is done, as the originals' record: one
// record per player id under the game's completions key, keeping the first completion date; nothing written again
// while the score and side quests are as recorded. Without a player id it says tracking is off; if the browser will
// not keep the record, that it failed.
export const recordCompletion = (game: Game): void => {
  const { save, config, completion, storage, host } = game
  if (countDone(config.stations, save.done) < config.jobs) return
  const score = totalScore(config.stations, save.done, save.bonus)
  const sideQuests = countQuests(save.q)
  const recorded = save.rec as Recorded
  if (!completion.player) completion.state = completion.ready ? 'off' : ''
  else if (recorded?.s === score && recorded.q === sideQuests) completion.state = 'saved'
  else {
    const key = `${config.page}-completions-v1`
    const now = new Date(host.dateNow()).toISOString()
    try {
      const records = JSON.parse(storage.read(key) ?? '{}') as Record<string, unknown>
      const first = (records[completion.player] as { completedAt?: unknown } | undefined)?.completedAt
      const rank = rankName(config, score).replace('Rank: ', '')
      const completedAt = typeof first === 'string' ? first : now
      records[completion.player] = { completedAt, updatedAt: now, score, sideQuests, rank }
      storage.write(key, JSON.stringify(records))
      save.rec = { s: score, q: sideQuests }
      saveGame(game)
      completion.state = 'saved'
    } catch {
      completion.state = 'failed'
    }
  }
  showRecord(game)
}
