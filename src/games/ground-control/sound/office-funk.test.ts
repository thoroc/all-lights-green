import { describe, expect, it } from 'bun:test'
import { groundLock } from '../../../../fixtures/journeys'
import { loadOriginal } from '../../../../fixtures/oracle'
import { OFFICE_FUNK } from './office-funk'

describe('OFFICE_FUNK', () => {
  it("is the original's ground floor theme, field for field", () => {
    const { exports } = loadOriginal({ page: 'ground-control.html', names: ['TUNES'], storage: groundLock })
    const { style, ...tune } = OFFICE_FUNK
    expect([tune, typeof style]).toEqual([JSON.parse(JSON.stringify(exports.TUNES[0])), 'function'])
  })
})
