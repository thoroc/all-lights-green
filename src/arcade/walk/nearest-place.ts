import type { Game } from '../game'

// What the player stands at, as the originals' frame works it out: the last station within 15 pixels, then the last
// colleague within 13 (from 100), which wins; failing both, the special place (200), or nothing (-1).
export const nearestPlace = ({ save, config }: Game): number => {
  let near = -1
  config.stations.forEach((station, k) => {
    if (Math.abs(save.x - station.x) < 15) near = k
  })
  config.colleagues.forEach((colleague, k) => {
    if (Math.abs(save.x - colleague.x) < 13) near = 100 + k
  })
  if (near < 0 && config.nearSpecial(save.x)) near = 200
  return near
}
