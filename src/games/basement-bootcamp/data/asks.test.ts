import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../../fixtures/oracle'
import { BASEMENT_ASKS } from './asks'

describe('BASEMENT_ASKS', () => {
  it("are the original's interruptions", () => {
    const { exports } = loadOriginal({ page: 'basement-bootcamp.html', names: ['ASK'] })
    expect(BASEMENT_ASKS).toEqual(JSON.parse(JSON.stringify(exports.ASK)))
  })
})
