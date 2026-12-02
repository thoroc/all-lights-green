import { describe, expect, it } from 'bun:test'
import { writeSave } from './write-save'

describe('writeSave', () => {
  it('writes the save as JSON under the key, and says it did', () => {
    const written: string[] = []
    const storage = { read: () => null, write: (key: string, value: string) => written.push(`${key} ${value}`) }
    expect(writeSave(storage, 'game-v1', { screen: 'room' })).toBe(true)
    expect(written).toEqual(['game-v1 {"screen":"room"}'])
  })
  it('carries on when the store refuses, as the original does, and says it did not save', () => {
    const storage = {
      read: () => null,
      write: () => {
        throw new Error('full')
      },
    }
    expect(writeSave(storage, 'game-v1', {})).toBe(false)
  })
})
