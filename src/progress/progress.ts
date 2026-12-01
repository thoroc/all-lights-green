// A floor's progress: the station ids done, out of how many, the score with bonus, and whether a save exists.
export type Progress = { done: string[]; of: number; score: number; started: boolean }
