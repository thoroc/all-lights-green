import type { GameConfig } from '../game'

// The rank for a total score, as the originals' rankName: the first rank in the game's table whose threshold the total
// reaches, the table running from the highest threshold down to 0.
export const rankName = ({ ranks }: GameConfig, total: number): string =>
  `Rank: ${ranks.find(([threshold]) => total >= threshold)?.[1] ?? ''}`
