import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../../fixtures/oracle'
import { BASEMENT_WALLS } from './walls'

describe('BASEMENT_WALLS', () => {
  it("is the original's WALLS", () => {
    const { exports } = loadOriginal({ page: 'basement-bootcamp.html', names: ['WALLS'] })
    expect(BASEMENT_WALLS).toEqual(JSON.parse(JSON.stringify(exports.WALLS)))
  })
})
