import type { Station } from '../stations'
import { levelDone } from './level-done'

// Whether level l's colleague will talk to you yet, as the originals' lvOpen: the first always; then once the level
// before is done.
export const levelOpen = (stations: Station[], done: Record<string, number>, level: number): boolean =>
  level === 0 || levelDone(stations, done, level - 1)
