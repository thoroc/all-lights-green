import { describe, expect, it } from 'bun:test'
import { basementStations } from '../../games'
import { levelDone } from './level-done'

describe('levelDone', () => {
  it('is done once every station of the level has a score, zero included', () => {
    expect(levelDone(basementStations, { prompt: 0, clear: 25 }, 0)).toBe(true)
    expect(levelDone(basementStations, { prompt: 100 }, 0)).toBe(false)
    expect(levelDone(basementStations, {}, 9)).toBe(true)
  })
})
