import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { loadOriginal } from '../../../fixtures/oracle'
import { rankName } from './rank-name'

describe('rankName', () => {
  it.each([0, 275, 699, 700, 899, 900, 1100])("names the rank for a total of %i as the original's rankName", total => {
    const { exports } = loadOriginal({ page: 'basement-bootcamp.html', names: ['rankName'] })
    expect(rankName(testGame().game.config, total)).toBe(exports.rankName(total))
  })
})
