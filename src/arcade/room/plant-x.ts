// Where Kevin the plant stands: the auditor moves it one place along the game's list each time, as the originals.
export const plantX = (moves: number, plants: number[]): number => plants[moves % plants.length] ?? 0
