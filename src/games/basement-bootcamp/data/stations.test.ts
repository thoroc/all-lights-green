import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../../fixtures/oracle'
import { basementStations } from './stations'

describe('basementStations', () => {
  it("is the original's station list, field for field", () => {
    const { exports } = loadOriginal({ page: 'basement-bootcamp.html', names: ['ST'] })
    expect(basementStations).toEqual(JSON.parse(JSON.stringify(exports.ST)))
  })
})
