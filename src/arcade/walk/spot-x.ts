import type { GameConfig } from '../game'

// Where to walk to for a place, as the originals' spotX: a colleague's x (places from 100), or a station's.
export const spotX = (config: GameConfig, place: number): number =>
  place >= 100 ? (config.colleagues[place - 100]?.x ?? 0) : (config.stations[place]?.x ?? 0)
