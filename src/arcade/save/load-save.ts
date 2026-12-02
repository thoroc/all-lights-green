import type { StoragePort } from '../storage'
import { freshSave } from './fresh-save'
import { savedGame } from './save'
import type { Save, SaveConfig } from './save'

// The save as the originals load it: unreadable, corrupt or incomplete means a fresh one; a player left on one of the
// game's reset screens returns to the room; fields older saves lack are added in the originals' order, and every field
// the game does not know is kept.
export const loadSave = (storage: StoragePort, config: SaveConfig): Save => {
  let raw: unknown
  try {
    raw = JSON.parse(storage.read(config.key) || 'null')
  } catch {
    raw = null
  }
  const save = (savedGame.safeParse(raw).success ? raw : freshSave(config)) as Save
  if (config.resetScreens.includes(save.screen)) save.screen = 'room'
  const defaults: Partial<Save> = { miss: {}, flag: {}, ask: {}, bonus: 0, reg: freshSave(config).reg }
  for (const [field, value] of Object.entries(defaults)) save[field] = save[field] || value
  for (const field of config.regExtra) save.reg[field] = save.reg[field] || 0
  return save
}
