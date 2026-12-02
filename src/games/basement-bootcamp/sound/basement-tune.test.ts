import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../../fixtures/oracle'
import { BASEMENT_BASS, BASEMENT_LEAD } from './basement-tune'

describe('the basement theme', () => {
  it("is the original's lead and bass", () => {
    const { inside } = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
    expect([BASEMENT_LEAD, BASEMENT_BASS]).toEqual(JSON.parse(JSON.stringify(inside('[LEAD, BASS]'))))
  })
})
