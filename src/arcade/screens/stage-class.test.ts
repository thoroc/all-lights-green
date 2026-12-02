import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { stageClass } from './stage-class'

describe('stageClass', () => {
  it('marks the stage modal when covered, and low while talking, to the left when the player stands right of centre', () => {
    const { game } = testGame({ save: { screen: 'room', x: 62, done: {}, q: {}, met: {} } })
    const at = (screen: string, x: number) => stageClass({ ...game, save: { ...game.save, screen, x } })
    expect([at('room', 62), at('game', 62), at('talk', 62), at('ask', 62)]).toEqual([
      'stage',
      'stage modal',
      'stage modal low',
      'stage modal low',
    ])
    expect(at('talk', 900 + game.room.view.vw)).toBe('stage modal low lft')
    expect(at('ask', 0)).toBe('stage modal low')
  })
})
