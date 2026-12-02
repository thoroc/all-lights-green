import { describe, expect, it } from 'bun:test'
import { nearTheCloud } from './near-the-cloud'

describe('nearTheCloud', () => {
  it("is within eight pixels either side of the cloud's plug, at 628", () => {
    expect([620.1, 628, 635.9].map(nearTheCloud)).toEqual([true, true, true])
    expect([620, 636].map(nearTheCloud)).toEqual([false, false])
  })
})
