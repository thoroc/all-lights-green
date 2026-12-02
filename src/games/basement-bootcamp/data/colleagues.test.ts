import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../../fixtures/oracle'
import { basementColleagues } from './colleagues'

describe('basementColleagues', () => {
  it("is the original's colleague list, field for field, without the reactions", () => {
    const { exports } = loadOriginal({ page: 'basement-bootcamp.html', names: ['NPC'] })
    expect(basementColleagues).toEqual(JSON.parse(JSON.stringify(exports.NPC)))
  })
})
