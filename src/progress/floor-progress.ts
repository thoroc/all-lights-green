import type { Save } from '../save'
import type { Station } from '../stations'
import type { Progress } from './progress'

// A station counts as done when the save holds a score for it, 0 included.
export const floorProgress = (save: Save | null, stations: Station[]): Progress => {
  const done = save?.done !== null && typeof save?.done === 'object' ? (save.done as Record<string, unknown>) : {}
  const finished = stations.filter(station => done[station.id] !== undefined && done[station.id] !== null)
  const score = finished.reduce((total, station) => total + (Number(done[station.id]) || 0), Number(save?.bonus) || 0)
  return { done: finished.map(station => station.id), of: stations.length, score, started: save !== null }
}
