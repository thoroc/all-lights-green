import type { Save } from './save'

// A game's saved progress, or null when there is none, it is broken, or storage is blocked.
export const readSave = (storage: Storage, key: string): Save | null => {
  try {
    const value: unknown = JSON.parse(storage.getItem(key) ?? 'null')
    return value !== null && typeof value === 'object' && !Array.isArray(value) ? (value as Save) : null
  } catch {
    return null
  }
}
