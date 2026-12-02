import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { renderFinePrint } from './render-fine-print'

describe('renderFinePrint', () => {
  it('starts the small print at 7 pixels, or at the size its clicks have grown it to, with Pip hidden', () => {
    const { game } = testGame()
    const card = document.createElement('div')
    renderFinePrint(game, card)
    game.room.fine = 9
    renderFinePrint(game, card)
    const sizes = Array.from(card.querySelectorAll('.fine')).map(fine => (fine as HTMLElement).style.fontSize)
    expect([sizes, card.querySelectorAll('.peek canvas').length]).toEqual([['7px', '23px'], 2])
  })
})
