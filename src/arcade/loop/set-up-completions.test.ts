import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { renderScreen } from '../screens'
import { setUpCompletions } from './set-up-completions'

describe('setUpCompletions', () => {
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
    merge: 100,
  }
  const crypto = { randomUUID: () => 'participant_001', getRandomValues: (target: Uint8Array) => target }
  it('makes the player id, shows Completions only with ?admin, and records a game already finished', () => {
    const { game } = testGame({ save: { screen: 'room', x: 300, done: all, q: {}, met: {} } })
    setUpCompletions(game, { location: { search: '?admin' } } as Window, crypto)
    expect(game.completion).toEqual({
      player: 'participant_001',
      admin: true,
      ready: true,
      state: 'saved',
      address: '',
    })
    expect(document.getElementById('adm')?.hidden).toBe(false)
    expect(Object.keys(JSON.parse(game.storage.read('basement-bootcamp-completions-v1') ?? '{}'))).toEqual([
      'participant_001',
    ])
  })
  it('keeps Completions hidden without ?admin, and records nothing for an unfinished game', () => {
    const { game } = testGame({ save: { screen: 'room', x: 300, done: {}, q: {}, met: {} } })
    setUpCompletions(game, { location: { search: '' } } as Window, crypto)
    expect([game.completion.admin, document.getElementById('adm')?.hidden, game.completion.state]).toEqual([
      false,
      true,
      '',
    ])
  })
  it('draws the certificate again, as the original does when its downloads arrive, unless the name is being typed', () => {
    const { game } = testGame({ save: { screen: 'cert', x: 940, done: all, q: {}, met: {} } })
    renderScreen(game)
    const first = document.getElementById('name')
    setUpCompletions(game, { location: { search: '' } } as Window, crypto)
    const second = document.getElementById('name')
    second?.focus()
    setUpCompletions(game, { location: { search: '' } } as Window, crypto)
    expect([first === second, document.getElementById('name') === second]).toEqual([false, true])
  })
  it('opens the completions list from its button, except during the intro', () => {
    const { game } = testGame({ save: { screen: 'intro', x: 300, done: {}, q: {}, met: {} } })
    setUpCompletions(game, { location: { search: '?admin' } } as Window, crypto)
    game.save.screen = 'intro'
    document.getElementById('adm')?.click()
    expect(game.save.screen).toBe('intro')
    game.save.screen = 'game'
    game.round = null
    document.getElementById('adm')?.click()
    expect([game.save.screen, game.round]).toEqual(['admin', null])
  })
})
