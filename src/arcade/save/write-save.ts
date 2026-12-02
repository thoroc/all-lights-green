import type { StoragePort } from '../storage'

// Writes the save as JSON. A store that refuses (full, or blocked) is not an error to the originals: they carry on
// without saving. The result says whether it was saved.
export const writeSave = (storage: StoragePort, key: string, save: object): boolean => {
  try {
    storage.write(key, JSON.stringify(save))
    return true
  } catch {
    return false
  }
}
