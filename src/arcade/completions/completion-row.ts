// One row of the completions list: the player id, a name (never known: names are not stored), the first completion
// date as stored, the score, the rank and the side quests.
export type CompletionRow = { id: string; name: string; at: string; score: number; rank: string; q: number }
