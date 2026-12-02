import { describe, expect, it } from 'bun:test'
import { groundLock } from '../../../../fixtures/journeys'
import { loadOriginal } from '../../../../fixtures/oracle'
import { groundStations } from './stations'

describe('groundStations', () => {
  it("is the original's station list, field for field", () => {
    const { exports } = loadOriginal({ page: 'ground-control.html', names: ['ST'], storage: groundLock })
    expect(groundStations).toEqual(JSON.parse(JSON.stringify(exports.ST)))
  })
})
