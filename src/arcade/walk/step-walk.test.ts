import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { stepWalk } from './step-walk'

describe('stepWalk', () => {
  const room = { screen: 'room', done: {}, q: {}, met: {}, x: 300 }
  it("walks left or right while a key is held, forgetting any target, as the original's frame", () => {
    const { game } = testGame({ save: room })
    Object.assign(game.room, { keys: { l: 1, r: 0 }, target: 500, auto: 3 })
    expect(stepWalk(game, 0.05)).toBe(-1)
    expect([game.save.x, game.room.dir, game.room.target, game.room.auto]).toEqual([294.25, -1, null, null])
  })
  it('walks towards a target, and acts on arriving within 2.5 pixels of it', () => {
    const { game } = testGame({ save: room })
    Object.assign(game.room, { target: 303, auto: 200 })
    expect(stepWalk(game, 0.01)).toBe(1)
    expect(game.save.x).toBeCloseTo(301.15)
    expect(stepWalk(game, 0.01)).toBe(0)
    expect([game.save.x, game.room.target, game.room.auto, game.room.specialUses]).toEqual([303, null, null, 1])
  })
  it('stops at a target with nothing to do there, and keeps inside the room', () => {
    const { game } = testGame({ save: { ...room, x: 13 } })
    game.room.target = 13
    expect(stepWalk(game, 0.05)).toBe(0)
    expect(game.room.target).toBeNull()
    game.room.keys.l = 1
    stepWalk(game, 0.05)
    expect(game.save.x).toBe(12)
  })
})
