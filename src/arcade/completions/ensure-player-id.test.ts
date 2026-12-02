import { describe, expect, it } from 'bun:test'
import { ensurePlayerId } from './ensure-player-id'

describe('ensurePlayerId', () => {
  const crypto = { randomUUID: () => 'new-id', getRandomValues: (target: Uint8Array) => target }

  it("creates this browser's player id the first time and keeps it under the shared key", () => {
    const store = new Map<string, string>()
    const storage = {
      read: (key: string) => store.get(key) ?? null,
      write: (key: string, value: string) => store.set(key, value),
    }
    expect(ensurePlayerId(storage, crypto)).toBe('new-id')
    expect(store.get('all-lights-green-player-v1')).toBe('new-id')
  })
  it('returns the id already kept', () => {
    const storage = { read: () => 'kept-id', write: () => undefined }
    expect(ensurePlayerId(storage, crypto)).toBe('kept-id')
  })
  it('gives no id when the store cannot be used, as the original carries on without one', () => {
    const storage = {
      read: () => {
        throw new Error('blocked')
      },
      write: () => undefined,
    }
    expect(ensurePlayerId(storage, crypto)).toBeNull()
  })
})
