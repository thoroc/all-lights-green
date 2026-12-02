import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { nearestPlace } from './nearest-place'

describe('nearestPlace', () => {
  const cases = [
    { x: 62, near: -1 },
    { x: 80, near: 0 },
    { x: 145, near: 1 },
    { x: 41, near: 100 },
    { x: 627, near: 200 },
    { x: 610, near: -1 },
    { x: 940, near: 10 },
  ]
  it.each(cases)(
    "is what the player stands at, as the original's frame works it out (a colleague over a station): %o",
    ({ x, near }) => {
      const { game } = testGame()
      game.save.x = x
      expect(nearestPlace(game)).toBe(near)
    },
  )
})
