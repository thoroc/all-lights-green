import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { keyInRoom } from './key-in-room'

describe('keyInRoom', () => {
  const key = (name: string) => ({ key: name, preventDefault: () => undefined }) as KeyboardEvent
  it('walks with the arrows or A and D, and uses what is near with Up, E, or Enter and Space on the page', () => {
    const { game } = testGame({ save: { screen: 'room', x: 628, done: {}, q: {}, met: {} } })
    keyInRoom(game, key('a'), true)
    keyInRoom(game, key('ArrowRight'), true)
    expect(game.room.keys).toEqual({ l: 1, r: 1 })
    game.room.near = 200
    keyInRoom(game, key(' '), true)
    keyInRoom(game, key('Enter'), false)
    keyInRoom(game, key('x'), true)
    expect(game.room.specialUses).toBe(1)
    game.room.near = -1
    keyInRoom(game, key('e'), true)
    expect(game.room.specialUses).toBe(1)
  })
})
