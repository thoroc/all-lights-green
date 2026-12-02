import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { onKeyUp } from './on-key-up'

describe('onKeyUp', () => {
  it('stops walking when the arrow or letter is let go', () => {
    const { game } = testGame()
    game.room.keys = { l: 1, r: 1 }
    onKeyUp(game, { key: 'a' } as KeyboardEvent)
    expect(game.room.keys).toEqual({ l: 0, r: 1 })
    onKeyUp(game, { key: 'ArrowRight' } as KeyboardEvent)
    expect(game.room.keys).toEqual({ l: 0, r: 0 })
  })
})
