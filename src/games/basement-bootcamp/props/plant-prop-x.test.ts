import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../../fixtures/games'
import { plantPropX } from './plant-prop-x'

describe('plantPropX', () => {
  it("starts Kevin's tap box six pixels left of where he stands", () => {
    const { game } = testGame({ save: { screen: 'room', done: {}, q: {}, met: {}, reg: { plant: 1 } } })
    expect(plantPropX(game)).toBe(546)
  })
})
