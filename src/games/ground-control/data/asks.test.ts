import { describe, expect, it } from 'bun:test'
import { groundLock } from '../../../../fixtures/journeys'
import { loadOriginal } from '../../../../fixtures/oracle'
import { GROUND_ASKS } from './asks'

describe('GROUND_ASKS', () => {
  it("is the original's interruptions from upstairs", () => {
    const { exports } = loadOriginal({ page: 'ground-control.html', names: ['ASK'], storage: groundLock })
    expect(GROUND_ASKS).toEqual(JSON.parse(JSON.stringify(exports.ASK)))
  })
})
