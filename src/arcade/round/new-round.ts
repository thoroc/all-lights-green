import type { Game } from '../game'
import type { Station } from '../stations'
import type { Round } from './round'
import { shuffle } from './shuffle'

// A fresh round at a station, as the originals' newG: three coffees, nothing chosen, the clock started now, the sort
// game waiting for START, and its cards (or the order game's steps) shuffled.
export const newRound = ({ host }: Game, station: Station): Round => ({
  coffee: 3,
  miss: 0,
  sel: {},
  why: {},
  msg: '',
  i: 0,
  pts: 0,
  streak: 0,
  t0: host.dateNow(),
  started: station.kind !== 'sort',
  last: null,
  won: null,
  kettle: false,
  wait: null,
  cards: station.kind === 'sort' ? shuffle([...(station.cards ?? [])], host.random) : [],
  order: station.kind === 'order' ? shuffle([...(station.steps ?? []).keys()], host.random) : [],
})
