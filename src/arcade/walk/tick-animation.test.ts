import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { tickAnimation } from './tick-animation'

describe('tickAnimation', () => {
  it("advances the animation tick each time 0.18 s have built up, as the original's frame", () => {
    const { game } = testGame()
    for (let frame = 0; frame < 12; frame++) tickAnimation(game, 0.016)
    expect([game.room.view.tick, game.room.tacc]).toEqual([1, 0])
    tickAnimation(game, 0.05)
    expect(game.room.tacc).toBeCloseTo(0.05)
  })
  it('stands still with reduced motion', () => {
    const { game } = testGame({ still: true })
    tickAnimation(game, 0.5)
    expect([game.room.view.tick, game.room.tacc]).toEqual([0, 0])
  })
})
