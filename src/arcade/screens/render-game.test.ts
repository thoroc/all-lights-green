import { describe, expect, it } from 'bun:test'
import { roundOnBoth } from '../../../fixtures/games'

describe('renderGame', () => {
  it.each([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap(place => [false, true].map(still => ({ place, still }))))(
    "opens each station's window, heading, brief and game as the original: %o",
    ({ place, still }) => {
      const both = roundOnBoth({ place, still })
      expect(both.port()).toEqual(both.original())
    },
  )
  it('closes the window by going back', () => {
    const both = roundOnBoth({ place: 0 })
    both.port()
    ;(document.querySelector('#panel .bar button') as HTMLButtonElement).click()
    expect([both.game.save.screen, both.game.round] as unknown[]).toEqual(['room', null])
  })
})
