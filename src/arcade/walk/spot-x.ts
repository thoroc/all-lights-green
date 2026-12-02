import type { GameConfig } from '../game'

// Where to walk to for a place, as the originals' spotX: the game's special place (200) where it has one, a colleague's x (places from
// 100), or a station's.
export const spotX = (config: GameConfig, place: number): number =>
  place === 200 && config.specialSpot != null
    ? config.specialSpot
    : place >= 100
      ? (config.colleagues[place - 100]?.x ?? 0)
      : (config.stations[place]?.x ?? 0)
