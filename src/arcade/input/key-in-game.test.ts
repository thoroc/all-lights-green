import { describe, expect, it } from 'bun:test'
import { roundOnBoth } from '../../../fixtures/games'
import { keyInGame } from './key-in-game'

describe('keyInGame', () => {
  it('answers a sort card with the left and right arrows, and ignores other keys and other games', () => {
    const sides: number[] = []
    const prevented: string[] = []
    const press = (place: number, key: string) => {
      const both = roundOnBoth({ place, round: { started: true } })
      both.game.actions.play.choose = side => sides.push(side)
      keyInGame(both.game, { key, preventDefault: () => prevented.push(key) } as unknown as KeyboardEvent)
    }
    press(1, 'ArrowLeft')
    press(1, 'ArrowRight')
    press(1, 'Enter')
    press(0, 'ArrowLeft')
    expect([sides, prevented]).toEqual([
      [0, 1],
      ['ArrowLeft', 'ArrowRight'],
    ])
  })
})
