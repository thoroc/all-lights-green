import type { Game } from '../game'
import type { CompletionRow } from './completion-row'

// This browser's completion records as the list's rows, newest first, as the originals' adminUI reads them: missing
// fields as empty or 0, and no names. Throws when the records cannot be read.
export const completionRows = ({ storage, config }: Game): CompletionRow[] => {
  const kept = JSON.parse(storage.read(`${config.page}-completions-v1`) ?? '{}') as Record<string, unknown>
  return Object.entries(kept)
    .map(([id, record]) => {
      const fields = (record || {}) as Record<string, unknown>
      return {
        id,
        name: 'Name not available',
        at: String(fields.completedAt || ''),
        score: Number(fields.score) || 0,
        rank: String(fields.rank || ''),
        q: Number(fields.sideQuests) || 0,
      }
    })
    .toSorted((a, z) => (a.at < z.at ? 1 : -1))
}
