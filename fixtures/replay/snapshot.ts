import { createHash } from 'node:crypto'
import type { PageRun } from './run-page'

export type Snapshot = {
  markup: Record<string, string>
  storage: Record<string, string>
  location: string
  canvas: { calls: number; hash: string }
  sound: string[]
  downloads: string[]
}

// The parts of a game a player sees or keeps, as they stand now: the markup of the HUD, the header buttons and the
// four game areas (empty when absent), storage sorted by key, the address, what was played and downloaded since the
// last snapshot, and what was drawn in the latest frame and after it (see runPage). Canvas calls are many, so they are
// kept as a count and a hash; the logs are then cleared.
export const snapshot = (run: PageRun): Snapshot => {
  const ids = ['hScore', 'hJobs', 'cups', 'hCof', 'adm', 'snd', 'panel', 'over', 'hint', 'sub']
  const markup = Object.fromEntries(ids.map(id => [id, run.win.document.getElementById(id)?.outerHTML ?? '']))
  const storage = Object.fromEntries(Object.entries<string>({ ...run.win.localStorage }).toSorted())
  const shot: Snapshot = {
    markup,
    storage,
    location: `${run.win.location.pathname}${run.win.location.search}`,
    canvas: {
      calls: run.canvasLog.length,
      hash: createHash('sha256').update(run.canvasLog.join('\n')).digest('hex').slice(0, 16),
    },
    sound: [...run.audioLog],
    downloads: [...run.downloads],
  }
  run.canvasLog.length = 0
  run.audioLog.length = 0
  run.downloads.length = 0
  return shot
}
