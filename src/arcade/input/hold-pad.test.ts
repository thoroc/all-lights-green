import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { holdPad } from './hold-pad'

describe('holdPad', () => {
  it("walks while a pad button is held by touch, pointer, Enter or Space, and stops when let go or left, as the original's hold", () => {
    const { game } = testGame()
    holdPad(game, 'right', 'r')
    const pad = document.getElementById('right')!
    const fire = (type: string, init: object = {}) =>
      pad.dispatchEvent(new (type.startsWith('key') ? KeyboardEvent : Event)(type, { cancelable: true, ...init }))
    for (const [down, up] of [
      ['touchstart', 'touchend'],
      ['touchstart', 'touchcancel'],
      ['pointerdown', 'pointerup'],
      ['pointerdown', 'pointerleave'],
      ['pointerdown', 'pointercancel'],
      ['keydown', 'keyup'],
      ['keydown', 'blur'],
    ]) {
      fire(down ?? '', { key: 'Enter' })
      expect(game.room.keys.r).toBe(1)
      fire(up ?? '')
      expect(game.room.keys.r).toBe(0)
    }
    fire('keydown', { key: ' ' })
    expect(game.room.keys.r).toBe(1)
    game.room.keys.r = 0
    fire('keydown', { key: 'x' })
    expect(game.room.keys.r).toBe(0)
  })
})
