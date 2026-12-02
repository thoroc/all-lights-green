import type { Game } from '../game'

// Something in the room that talks back when tapped: its box (x may move, as Kevin the plant does), its name, and its
// lines, said in turn.
export type Prop = { x: number | ((game: Game) => number); y: number; w: number; h: number; n: string; l: string[] }
