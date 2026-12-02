import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../fixtures/oracle'
import { rank } from './rank'

describe('rank', () => {
  it("grades a station score A from 90, B from 60, else C, as the original's rank", () => {
    const { exports } = loadOriginal({ page: 'basement-bootcamp.html', names: ['rank'] })
    for (const score of [0, 25, 59, 60, 89, 90, 100]) expect(rank(score)).toBe(exports.rank(score))
  })
})
