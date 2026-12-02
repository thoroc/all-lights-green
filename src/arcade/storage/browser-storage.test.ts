import { describe, expect, it } from 'bun:test'
import { browserStorage } from './browser-storage'

describe('browserStorage', () => {
  it("reads and writes the window's localStorage", () => {
    const storage = browserStorage(window)
    storage.write('k', 'v')
    expect(localStorage.getItem('k')).toBe('v')
    expect(storage.read('k')).toBe('v')
    expect(storage.read('missing')).toBeNull()
  })
  it('reaches localStorage only when asked, so a blocked store fails inside the caller', () => {
    const blocked = {
      get localStorage(): Storage {
        throw new Error('blocked')
      },
    } as unknown as Window
    const storage = browserStorage(blocked)
    expect(() => storage.read('k')).toThrow('blocked')
    expect(() => storage.write('k', 'v')).toThrow('blocked')
  })
})
