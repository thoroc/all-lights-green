import type { StoragePort } from '../storage'
import { freshSave } from './fresh-save'
import { repairSave } from './repair-save'
import { storedSave } from './save'
import type { Save, SaveConfig } from './save'

// The save the game starts from: a fresh one when nothing is stored, the store cannot be read, or what it holds is
// not a JSON object; otherwise the stored save, repaired field by field so every valid part is kept.
export const loadSave = (storage: StoragePort, config: SaveConfig): Save => {
  let raw: unknown
  try {
    raw = JSON.parse(storage.read(config.key) || 'null')
  } catch {
    raw = null
  }
  const stored = storedSave.safeParse(raw)
  return stored.success ? repairSave(stored.data, config) : freshSave(config)
}
