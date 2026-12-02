import type { StoragePort } from '../../../arcade'

// The ten Basement Bootcamp stations, as the original's gate lists them.
const basementIds = ['prompt', 'clear', 'plan', 'spec', 'allow', 'data', 'trap', 'label', 'reply', 'merge']

// Whether Ground Control is open, as its original's gate: every Basement Bootcamp station has a score (0 counts) in
// the basement's save. No save, a broken one, or storage that cannot be read keeps it shut.
export const basementFinished = (storage: StoragePort): boolean => {
  try {
    const saved = JSON.parse(storage.read('basement-bootcamp-v3') || 'null') as { done?: Record<string, number> } | null
    const done = saved?.done || {}
    return basementIds.every(id => done[id] != null)
  } catch {
    return false
  }
}
