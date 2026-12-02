import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { writeRecord } from './write-record'

describe('writeRecord', () => {
  const finished = { screen: 'cert', done: {}, q: {}, met: {} }

  it("writes the player's record in this browser, remembers it in the save, and sends it only when there is an address", async () => {
    const { game, time, network, stored } = testGame({ save: finished })
    time.now = Date.UTC(2026, 11, 1, 10)
    writeRecord(game, 'participant_001', 1000, 2)
    const at = '2026-12-01T10:00:00.000Z'
    const record = { completedAt: at, updatedAt: at, score: 1000, sideQuests: 2, rank: 'Head of Basement' }
    expect(JSON.parse(game.storage.read('basement-bootcamp-completions-v1') ?? '')).toEqual({ participant_001: record })
    expect([game.completion.state, JSON.parse(stored()).rec, network.posts]).toEqual(['saved', { s: 1000, q: 2 }, []])
    game.completion.address = 'https://records.test/in'
    writeRecord(game, 'participant_001', 1000, 2)
    await Promise.resolve()
    expect([game.completion.state, network.posts.length]).toEqual(['sent', 1])
  })
  it('says it failed when the browser will not keep the record', () => {
    const { game } = testGame({ save: finished })
    game.storage.write = () => {
      throw new Error('full')
    }
    writeRecord(game, 'participant_001', 1000, 2)
    expect(game.completion.state).toBe('failed')
  })
})
