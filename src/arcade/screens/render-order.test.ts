import { describe, expect, it } from 'bun:test'
import { roundOnBoth } from '../../../fixtures/games'

describe('renderOrder', () => {
  it.each([
    { i: 0, msg: '' },
    { i: 3, msg: 'Not yet. Something has to happen before that.' },
    { i: 5, msg: '' },
  ])("shows the order game's message, steps so far and steps left as the original: %o", round => {
    const both = roundOnBoth({ place: 2, round: { ...round, order: [3, 0, 5, 1, 4, 2] } })
    expect(both.port()).toEqual(both.original())
  })
  it('takes a step with its button', () => {
    const both = roundOnBoth({ place: 2, round: { order: [3, 0, 5, 1, 4, 2] } })
    both.port()
    ;(document.querySelectorAll('#panel .pick button')[1] as HTMLButtonElement).click()
    expect(both.game.round?.i).toBe(1)
  })
})
