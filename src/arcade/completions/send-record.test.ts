import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { RECORD_MESSAGES } from './record-messages'
import { sendRecord } from './send-record'

describe('sendRecord', () => {
  const record = { completedAt: 'then', updatedAt: 'now', score: 1000, sideQuests: 2, rank: 'Head of Basement' }
  const certificate = () => {
    const played = testGame({ save: { screen: 'cert', done: {}, q: {}, met: {} } })
    Object.assign(played.game.completion, { player: 'participant_001', address: 'https://records.test/in' })
    document.body.innerHTML = '<p id="rec"></p>'
    return played
  }

  it('posts the game, the player id and the record to the address, then says it was sent', async () => {
    const { game, network } = certificate()
    await sendRecord(game, record)
    expect(network.posts).toEqual([
      'https://records.test/in {"game":"basement-bootcamp","player":"participant_001","completedAt":"then","updatedAt":"now","score":1000,"sideQuests":2,"rank":"Head of Basement"}',
    ])
    expect([game.completion.state, document.getElementById('rec')?.textContent]).toEqual(['sent', RECORD_MESSAGES.sent])
    expect(game.save.rec).toEqual({ sent: true })
  })
  it('says the record is being sent until the address answers, and that it could not be sent when it fails', async () => {
    const { game, network } = certificate()
    network.ok = false
    const sending = sendRecord(game, record)
    expect(game.completion.state).toBe('saving')
    await sending
    expect([game.completion.state, document.getElementById('rec')?.textContent]).toEqual([
      'unsent',
      RECORD_MESSAGES.unsent,
    ])
    expect(game.save.rec).toBeUndefined()
  })
})
