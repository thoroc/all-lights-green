import { describe, expect, it } from 'bun:test'
import { readSave } from './read-save'

describe('readSave', () => {
  it('reads a saved object', () => {
    localStorage.setItem('k', JSON.stringify({ done: { prompt: 90 }, bonus: 5 }))
    expect(readSave(localStorage, 'k')).toEqual({ done: { prompt: 90 }, bonus: 5 })
  })
  it('gives null when nothing is saved', () => expect(readSave(localStorage, 'k')).toBeNull())
  it('gives null for broken JSON', () => {
    localStorage.setItem('k', '{not json')
    expect(readSave(localStorage, 'k')).toBeNull()
  })
  it('gives null for JSON that is not an object', () => {
    localStorage.setItem('k', '[1, 2]')
    expect(readSave(localStorage, 'k')).toBeNull()
  })
  it('gives null when storage throws', () => {
    const blocked = {
      getItem: () => {
        throw new Error('blocked')
      },
    } as unknown as Storage
    expect(readSave(blocked, 'k')).toBeNull()
  })
})
