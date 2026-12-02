import { describe, expect, it } from 'bun:test'
import { newPlayerId } from './new-player-id'

describe('newPlayerId', () => {
  it("uses the browser's random UUID when it has one", () => {
    expect(newPlayerId({ randomUUID: () => 'from-the-browser', getRandomValues: () => new Uint8Array(16) })).toBe(
      'from-the-browser',
    )
  })
  it('makes a version 4 UUID from random bytes where randomUUID is missing', () => {
    const bytes = Uint8Array.from({ length: 16 }, (_, n) => n * 17)
    const id = newPlayerId({ getRandomValues: (target: Uint8Array) => (target.set(bytes), target) })
    expect(id).toBe('00112233-4455-4677-8899-aabbccddeeff')
    expect(id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
  })
})
