import { describe, expect, it } from 'bun:test'
import { basementStations } from '../../games'
import { levelOpen } from './level-open'

describe('levelOpen', () => {
  it('opens the first level always, and each next one when the level before is done', () => {
    expect(levelOpen(basementStations, {}, 0)).toBe(true)
    expect(levelOpen(basementStations, { prompt: 100 }, 1)).toBe(false)
    expect(levelOpen(basementStations, { prompt: 100, clear: 90 }, 1)).toBe(true)
  })
})
