import { describe, expect, it } from 'bun:test'
import { basementConfig } from '../../games'
import { spotX } from './spot-x'

describe('spotX', () => {
  it("is where to walk to: a station's x, or a colleague's (from 100)", () => {
    expect([spotX(basementConfig, 0), spotX(basementConfig, 10), spotX(basementConfig, 101)]).toEqual([85, 940, 215])
  })
})
