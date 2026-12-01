import { describe, expect, it } from 'bun:test'
import { seedFloor } from './seed-floor'

describe('seedFloor', () => {
  it('saves the stations as done, in the format the games use', () => {
    seedFloor(localStorage, 'basement-bootcamp-v3', ['prompt', 'clear'], 90)
    expect(JSON.parse(localStorage.getItem('basement-bootcamp-v3') ?? 'null')).toEqual({
      screen: 'room',
      done: { prompt: 90, clear: 90 },
      q: {},
      met: {},
    })
  })
})
