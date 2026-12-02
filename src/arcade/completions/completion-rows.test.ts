import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { completionRows } from './completion-rows'

describe('completionRows', () => {
  it("lists this browser's records newest first, with no names known and missing fields filled as the original fills them", () => {
    const { game } = testGame()
    game.storage.write(
      'basement-bootcamp-completions-v1',
      JSON.stringify({
        participant_001: {
          completedAt: '2026-11-20T09:00:00.000Z',
          score: 981,
          sideQuests: 3,
          rank: 'Head of Basement',
        },
        participant_002: { completedAt: '2026-11-25T14:30:00.000Z', score: '640', rank: 'Basement Engineer' },
        participant_003: {},
      }),
    )
    expect(completionRows(game)).toEqual([
      {
        id: 'participant_002',
        name: 'Name not available',
        at: '2026-11-25T14:30:00.000Z',
        score: 640,
        rank: 'Basement Engineer',
        q: 0,
      },
      {
        id: 'participant_001',
        name: 'Name not available',
        at: '2026-11-20T09:00:00.000Z',
        score: 981,
        rank: 'Head of Basement',
        q: 3,
      },
      { id: 'participant_003', name: 'Name not available', at: '', score: 0, rank: '', q: 0 },
    ])
  })
  it('gives an empty list when nothing is kept', () => {
    expect(completionRows(testGame().game)).toEqual([])
  })
})
