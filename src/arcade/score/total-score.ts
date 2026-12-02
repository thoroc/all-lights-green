import type { Station } from '../stations'

// The score shown at the top, as the originals' total(): the interruption bonus plus every station's best score.
export const totalScore = (stations: Station[], done: Record<string, number>, bonus: number | undefined): number =>
  stations.reduce((sum, station) => (station.door ? sum : sum + (done[String(station.id)] || 0)), bonus || 0)
