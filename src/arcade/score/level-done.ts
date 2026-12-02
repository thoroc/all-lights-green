import type { Station } from '../stations'

// Whether every station of level l has a score, as the originals' lvDone.
export const levelDone = (stations: Station[], done: Record<string, number>, level: number): boolean =>
  stations.every(station => station.door || station.lv !== level || done[String(station.id)] != null)
