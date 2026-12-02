import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { renderColleagueRow } from './render-colleague-row'

describe('renderColleagueRow', () => {
  it('names the colleague, to talk to first once their level is open, and walks to them when pressed', () => {
    const { game } = testGame({ save: { screen: 'room', x: 300, done: { prompt: 1, clear: 1 }, q: {}, met: { 0: 1 } } })
    expect(renderColleagueRow(game, 0).textContent).toBe('LEVEL 1: Agnes, on call since forever')
    const row = renderColleagueRow(game, 1)
    expect(row.outerHTML).toBe(
      '<li class="hostrow"><button class="host" type="button">LEVEL 2: Bartek, keeper of the spec (talk first)</button></li>',
    )
    ;(row.querySelector('button') as HTMLButtonElement).click()
    expect([game.room.target, game.room.auto]).toEqual([215, 101])
  })
})
