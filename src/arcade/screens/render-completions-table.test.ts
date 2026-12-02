import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { renderCompletionsTable } from './render-completions-table'

describe('renderCompletionsTable', () => {
  it('draws a heading row and one row per player, side quests out of the jobs', () => {
    const { game } = testGame()
    const table = renderCompletionsTable(game, [
      {
        id: 'a',
        name: 'Name not available',
        at: '2026-11-25T14:30:00.000Z',
        score: 640,
        rank: 'Basement Engineer',
        q: 3,
      },
    ])
    expect(
      Array.from(table.querySelectorAll('th')).map(cell => [cell.textContent, cell.getAttribute('scope')]),
    ).toEqual(['Name', 'Completed', 'Score', 'Rank', 'Side quests'].map(title => [title, 'col']))
    expect(Array.from(table.querySelectorAll('tbody td')).map(cell => cell.textContent)).toEqual([
      'Name not available',
      '25-11-2026',
      '640',
      'Basement Engineer',
      '3 / 10',
    ])
  })
})
