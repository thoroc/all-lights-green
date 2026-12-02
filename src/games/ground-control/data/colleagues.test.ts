import { describe, expect, it } from 'bun:test'
import { groundLock } from '../../../../fixtures/journeys'
import { loadOriginal } from '../../../../fixtures/oracle'
import { groundColleagues } from './colleagues'

describe('groundColleagues', () => {
  it("is the original's colleague list, field for field, without the reactions", () => {
    const { exports } = loadOriginal({ page: 'ground-control.html', names: ['NPC'], storage: groundLock })
    expect(groundColleagues).toEqual(JSON.parse(JSON.stringify(exports.NPC)))
  })
})
