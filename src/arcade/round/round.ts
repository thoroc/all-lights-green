import type { SortCard } from '../stations'

// A round of a mini-game in play, as the originals' G: coffee left, mistakes, the pick game's choices and reasons, the
// message above the game, the card or step reached, the sort game's points and streak and when the card was shown,
// whether the sort game has started, the last card's reason, the score once won (null until then), out of coffee,
// the reason shown while waiting after a wrong card, and the shuffled cards (sort) or step order (order).
export type Round = {
  coffee: number
  miss: number
  sel: Record<number, boolean>
  why: Record<number, string>
  msg: string
  i: number
  pts: number
  streak: number
  t0: number
  started: boolean
  last: string | null
  won: number | null
  kettle: boolean
  wait: string | null
  cards: SortCard[]
  order: number[]
}
