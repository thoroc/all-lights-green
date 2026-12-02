import { describe, expect, it } from 'bun:test'
import { basementConfig } from '../../games'
import { spotX } from './spot-x'

describe('spotX', () => {
  it("walks to the game's special place, where it has one", () => {
    expect(spotX({ ...basementConfig, specialSpot: 14 }, 200)).toBe(14)
  })
  it("is where to walk to: a station's x, or a colleague's (from 100)", () => {
    expect([spotX(basementConfig, 0), spotX(basementConfig, 10), spotX(basementConfig, 101)]).toEqual([85, 940, 215])
  })
})
