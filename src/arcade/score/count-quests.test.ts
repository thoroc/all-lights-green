import { describe, expect, it } from 'bun:test'
import { countQuests } from './count-quests'

describe('countQuests', () => {
  it('counts the side quests ticked, a 0 being unticked', () => {
    expect([countQuests({}), countQuests({ prompt: 1, clear: 0, plan: 1 })]).toEqual([0, 2])
  })
})
