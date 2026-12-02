import { describe, expect, it } from 'bun:test'
import { roundOnBoth } from '../../../fixtures/games'

describe('renderPick', () => {
  it.each([0, 3, 5, 7, 8, 9])(
    "shows the pick game's message, count, items, reasons and button as the original: %i",
    place => {
      const both = roundOnBoth({
        place,
        round: {
          msg: '1 still to pick.',
          sel: { 1: true, 4: true },
          why: { 2: 'Not that one.', 3: 'Nor that.' },
          miss: 1,
        },
      })
      expect(both.port()).toEqual(both.original())
    },
  )
  it.each([0, 5, 9])('picks an item and updates the count without a redraw, as the original: %i', place => {
    const both = roundOnBoth({ place })
    both.port()
    both.original()
    const panel = "document.getElementById('panel').innerHTML"
    both.inside("document.querySelectorAll('#panel .pick button')[1].click()")
    ;(document.querySelectorAll('#panel .pick button')[1] as HTMLButtonElement).click()
    expect(document.getElementById('panel')?.innerHTML).toBe(both.inside(panel) as string)
    expect(both.game.round?.sel).toEqual(JSON.parse(JSON.stringify(both.inside('G.sel'))))
  })
  it('checks the picks with the go button', () => {
    const both = roundOnBoth({ place: 0 })
    both.port()
    ;(document.querySelector('#panel .row .go') as HTMLButtonElement).click()
    expect(both.game.round?.coffee).toBe(2)
  })
})
