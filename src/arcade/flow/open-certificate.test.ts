import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { openCertificate } from './open-certificate'

describe('openCertificate', () => {
  it('opens the certificate, saved, and records the completion', () => {
    const all = { prompt: 1, clear: 1, plan: 1, spec: 1, allow: 1, data: 1, trap: 1, label: 1, reply: 1, merge: 1 }
    const { game, stored } = testGame({ save: { screen: 'lift', done: all, q: {}, met: {}, x: 940 } })
    Object.assign(game.completion, { player: 'participant_001', ready: true })
    openCertificate(game)
    expect([
      JSON.parse(stored()).screen,
      game.completion.state,
      document.querySelector('#panel .bar span')?.textContent,
    ]).toEqual(['cert', 'saved', 'CERTIFICATE.PRN'])
  })
})
