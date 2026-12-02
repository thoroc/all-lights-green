import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { openWayOut } from './open-way-out'

describe('openWayOut', () => {
  const all = { prompt: 1, clear: 1, plan: 1, spec: 1, allow: 1, data: 1, trap: 1, label: 1, reply: 1, merge: 1 }
  it('leaves the door shut until every job is done, then opens the certificate and records the completion', () => {
    const { game, stored } = testGame({ save: { screen: 'room', done: {}, q: {}, met: {}, x: 940 } })
    openWayOut(game)
    expect(game.save.screen).toBe('room')
    game.save.done = all
    Object.assign(game.completion, { player: 'participant_001', ready: true })
    openWayOut(game)
    expect(JSON.parse(stored()).screen).toBe('cert')
    expect(game.completion.state).toBe('saved')
  })
})
