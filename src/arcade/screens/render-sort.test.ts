import { describe, expect, it } from 'bun:test'
import { roundOnBoth } from '../../../fixtures/games'

describe('renderSort', () => {
  it.each([
    { place: 1, round: { started: true, i: 0 } },
    { place: 1, round: { started: true, i: 3, streak: 2, last: 'Because it is.' } },
    { place: 4, round: { started: true, i: 5, wait: 'That one reads your secrets.' } },
    { place: 6, round: { started: true, i: 7, streak: 4 } },
    { place: 6, round: { started: true, i: 2, last: 'Kept.' }, still: true },
  ])("shows the sort game's card, streak, timer, buttons and reason as the original: %o", ({ place, round, still }) => {
    const both = roundOnBoth({ place, round, still: still ?? false })
    expect(both.port()).toEqual(both.original())
  })
  it('starts, answers and moves on with its buttons', () => {
    const both = roundOnBoth({ place: 1 })
    both.port()
    ;(document.querySelector('#panel .row .go') as HTMLButtonElement).click()
    expect(both.game.round?.started).toBe(true)
    const right = both.game.round?.cards[0]?.[1] ?? 0
    ;(document.querySelector(right ? '#panel .duo .no' : '#panel .duo .yes') as HTMLButtonElement).click()
    expect(both.game.round?.wait).not.toBeNull()
    ;(document.querySelector('#panel .row .go') as HTMLButtonElement).click()
    expect([both.game.round?.i, both.game.round?.wait]).toEqual([1, null])
    const next = both.game.round?.cards[1]?.[1] ?? 0
    ;(document.querySelector(next ? '#panel .duo .yes' : '#panel .duo .no') as HTMLButtonElement).click()
    expect(both.game.round?.i).toBe(2)
  })
})
