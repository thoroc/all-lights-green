import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { renderCertControls } from './render-cert-controls'

describe('renderCertControls', () => {
  it('links to the next game only when the game has one, and keeps the name it was given', () => {
    const { game } = testGame({ save: { screen: 'cert', x: 940, done: {}, q: {}, met: {}, name: 'participant_001' } })
    const body = document.createElement('div')
    renderCertControls(game, body, document.createElement('div'))
    const { next, ...last } = game.config.cert
    renderCertControls({ ...game, config: { ...game.config, cert: last } }, body, document.createElement('div'))
    expect([body.querySelectorAll('a.go').length, (body.querySelector('#name') as HTMLInputElement).value]).toEqual([
      1,
      'participant_001',
    ])
    expect(next?.href).toBe('ground-control.html')
  })
})
