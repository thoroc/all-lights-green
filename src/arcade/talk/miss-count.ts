// The mistakes made at the stations named, as the originals' ms.
export const missCount = (miss: Record<string, number>, stations: string[]): number =>
  stations.reduce((sum, station) => sum + (miss[station] || 0), 0)
