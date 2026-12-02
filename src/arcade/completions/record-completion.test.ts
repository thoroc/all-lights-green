import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { recordCompletion } from './record-completion'

describe('recordCompletion', () => {
  const all = {
    prompt: 100,
    clear: 100,
    plan: 100,
    spec: 100,
    allow: 100,
    data: 100,
    trap: 100,
    label: 100,
    reply: 100,
    merge: 75,
  }
  const finished = { screen: 'cert', x: 940, done: all, q: { prompt: 1, spec: 1 }, met: {}, bonus: 25 }
  it('records nothing before every job is done', () => {
    const { game } = testGame({ save: { ...finished, done: { prompt: 100 } } })
    Object.assign(game.completion, { player: 'participant_001', ready: true })
    recordCompletion(game)
    expect([game.completion.state, game.storage.read('basement-bootcamp-completions-v1')]).toEqual(['', null])
  })
  it('says tracking is off once set up without a player id, and nothing before then', () => {
    const { game } = testGame({ save: finished })
    recordCompletion(game)
    expect(game.completion.state).toBe('')
    game.completion.ready = true
    recordCompletion(game)
    expect(game.completion.state).toBe('off')
  })
  it('sends the record it writes to the completions address when one is set, and nothing when it is empty', async () => {
    const { game, network } = testGame({ save: finished })
    Object.assign(game.completion, { player: 'participant_001', ready: true })
    recordCompletion(game)
    expect([network.posts, game.completion.state]).toEqual([[], 'saved'])
    game.save.q = {}
    game.completion.address = 'https://records.test/in'
    recordCompletion(game)
    expect(game.completion.state).toBe('saving')
    await Promise.resolve()
    expect([network.posts.length, game.completion.state]).toEqual([1, 'sent'])
    expect(network.posts[0]).toContain('"player":"participant_001"')
    recordCompletion(game)
    expect([network.posts.length, game.completion.state]).toEqual([1, 'sent'])
    game.save.rec = { s: 1000, q: 0 }
    recordCompletion(game)
    await Promise.resolve()
    expect([network.posts.length, game.completion.state]).toEqual([2, 'sent'])
  })
  it("writes this player's record, keeping the first completion date, and remembers what it recorded", () => {
    const { game, time, stored } = testGame({ save: finished })
    Object.assign(game.completion, { player: 'participant_001', ready: true })
    time.now = Date.UTC(2026, 11, 1, 10)
    recordCompletion(game)
    const first = '2026-12-01T10:00:00.000Z'
    const record = { completedAt: first, updatedAt: first, score: 1000, sideQuests: 2, rank: 'Head of Basement' }
    expect(JSON.parse(game.storage.read('basement-bootcamp-completions-v1') ?? '')).toEqual({ participant_001: record })
    expect([game.completion.state, JSON.parse(stored()).rec]).toEqual(['saved', { s: 1000, q: 2 }])
    game.save.q = { prompt: 1 }
    time.now = Date.UTC(2026, 11, 2, 9)
    recordCompletion(game)
    expect(JSON.parse(game.storage.read('basement-bootcamp-completions-v1') ?? '').participant_001).toEqual({
      ...record,
      updatedAt: '2026-12-02T09:00:00.000Z',
      sideQuests: 1,
    })
  })
  it('writes nothing again when the score and side quests are as recorded', () => {
    const { game } = testGame({ save: { ...finished, rec: { s: 1000, q: 2 } } })
    Object.assign(game.completion, { player: 'participant_001', ready: true })
    recordCompletion(game)
    expect([game.completion.state, game.storage.read('basement-bootcamp-completions-v1')]).toEqual(['saved', null])
  })
  it('says the record failed when the browser will not keep it', () => {
    const { game } = testGame({ save: finished })
    Object.assign(game.completion, { player: 'participant_001', ready: true })
    game.storage.read = () => '{not json'
    recordCompletion(game)
    expect(game.completion.state).toBe('failed')
  })
})
