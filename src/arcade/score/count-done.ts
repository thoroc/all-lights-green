import type { Station } from '../stations'

// The number of stations with a score, as the originals' count(): zero counts, the way out never does.
export const countDone = (stations: Station[], done: Record<string, number>): number =>
  stations.filter(station => !station.door && done[String(station.id)] != null).length
