import type { StoragePort } from '../storage'
import { PLAYER_KEY } from './constants'
import type { CryptoPort } from './crypto-port'
import { newPlayerId } from './new-player-id'

// This browser's player id, made and kept the first time a game loads, as the original's user id is fetched on load.
// A store that cannot be used means no id, and the game carries on, as the original does when the id is unavailable.
export const ensurePlayerId = (storage: StoragePort, crypto: CryptoPort): string | null => {
  try {
    const kept = storage.read(PLAYER_KEY)
    if (kept) return kept
    const made = newPlayerId(crypto)
    storage.write(PLAYER_KEY, made)
    return made
  } catch {
    return null
  }
}
