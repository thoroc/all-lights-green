import { describe, expect, it } from 'bun:test'
import { groundLock } from '../../../../fixtures/journeys'
import { loadOriginal } from '../../../../fixtures/oracle'
import { GROUND_WALLS } from './ground-walls'

describe('GROUND_WALLS', () => {
  it("are the original's wall colours", () => {
    const { exports } = loadOriginal({ page: 'ground-control.html', names: ['WALLS'], storage: groundLock })
    expect(GROUND_WALLS).toEqual(JSON.parse(JSON.stringify(exports.WALLS)))
  })
})
