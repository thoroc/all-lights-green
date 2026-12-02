import type { Game } from '../game'
import { saveGame } from '../save'
import { rankName } from './rank-name'
import { sendRecord } from './send-record'

// Writes this player's completion record in this browser, as the originals' record: one record per player id under
// the game's completions key, keeping the first completion date, and remembered in the save. It is also sent when the
// completions address is set. If the browser will not keep the record, the state says it failed.
export const writeRecord = (game: Game, player: string, score: number, sideQuests: number): void => {
  const { save, config, completion, storage, host } = game
  const key = `${config.page}-completions-v1`
  const now = new Date(host.dateNow()).toISOString()
  try {
    const records = JSON.parse(storage.read(key) ?? '{}') as Record<string, unknown>
    const first = (records[player] as { completedAt?: unknown } | undefined)?.completedAt
    const rank = rankName(config, score).replace('Rank: ', '')
    const record = { completedAt: typeof first === 'string' ? first : now, updatedAt: now, score, sideQuests, rank }
    records[player] = record
    storage.write(key, JSON.stringify(records))
    save.rec = { s: score, q: sideQuests }
    saveGame(game)
    completion.state = 'saved'
    if (completion.address) void sendRecord(game, record)
  } catch {
    completion.state = 'failed'
  }
}
