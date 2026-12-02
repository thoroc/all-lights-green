import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { markQuest } from './mark-quest'

describe('markQuest', () => {
  it("saves the station's side quest ticked or not, as the original's checkbox", () => {
    const { game, stored } = testGame({ save: { screen: 'game', x: 85, done: {}, q: {}, met: {}, cur: 3 } })
    Object.assign(game.save, { cur: 3, q: {} })
    markQuest(game, true)
    expect(JSON.parse(stored()).q).toEqual({ spec: 1 })
    markQuest(game, false)
    expect(JSON.parse(stored()).q).toEqual({ spec: 0 })
  })
})
