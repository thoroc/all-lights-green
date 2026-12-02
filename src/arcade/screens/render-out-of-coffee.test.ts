import { describe, expect, it } from 'bun:test'
import { roundOnBoth } from '../../../fixtures/games'

describe('renderOutOfCoffee', () => {
  it.each([
    { place: 0, wait: null },
    { place: 4, wait: 'That one reads your secrets.' },
    { place: 9, wait: null },
  ])("says the coffee is gone, with the colleague's line, as the original: %o", ({ place, wait }) => {
    const both = roundOnBoth({ place, round: { coffee: 0, kettle: true, wait } })
    expect(both.port()).toEqual(both.original())
  })
  it('puts the kettle on, or goes back, with its buttons', () => {
    const both = roundOnBoth({ place: 0, round: { coffee: 0, kettle: true } })
    both.port()
    ;(document.querySelector('#panel .row .go') as HTMLButtonElement).click()
    expect([both.game.round?.coffee, both.game.round?.kettle]).toEqual([3, false])
    both.game.round = { ...(both.game.round ?? ({} as never)), kettle: true }
    both.port()
    ;(document.querySelector('#panel .row .btn') as HTMLButtonElement).click()
    expect(both.game.save.screen).toBe('room')
  })
})
