import { freshSave } from './fresh-save'
import { keepNumbers } from './keep-numbers'
import { engineScreens, fieldTypes, saveFields } from './save'
import type { Save, SaveConfig } from './save'

// A stored save made whole, field by field, in place so its fields keep their order: a field of the wrong type takes
// its fresh value where it stands, a missing one is added after the rest in a fresh save's order, a map keeps only its
// numbers, the regulator gains the fields it lacks, and a player on an unknown screen or one of the game's reset
// screens goes to the room. Fields the game does not know are kept.
export const repairSave = (stored: Record<string, unknown>, config: SaveConfig): Save => {
  const fresh = freshSave(config)
  const screens = [...engineScreens, ...Object.keys(config.screens ?? {})]
  const { screen } = stored
  const known = typeof screen === 'string' && screens.includes(screen) && !config.resetScreens.includes(screen)
  stored.screen = known ? screen : 'room'
  for (const [field, kind] of Object.entries(saveFields)) {
    const kept = kind === 'map' ? keepNumbers(stored[field]) : fieldTypes[kind].safeParse(stored[field]).data
    stored[field] = kept ?? fresh[field]
  }
  const reg = stored.reg as Record<string, number>
  for (const [field, value] of Object.entries(fresh.reg)) if (!(field in reg)) reg[field] = value
  return stored as Save
}
