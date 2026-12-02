import { Given } from '@cucumber/cucumber'
import { testGame } from '../../fixtures/games'
import type { PlayerWorld } from '../../fixtures/games'
import { renderScreen, setUpCompletions } from '../../src/arcade'

Given(
  'a player with every light green, with completions sent to {string}',
  function (this: PlayerWorld, address: string) {
    const ids = ['prompt', 'clear', 'plan', 'spec', 'allow', 'data', 'trap', 'label', 'reply', 'merge']
    const done = Object.fromEntries(ids.map(id => [id, 90]))
    this.played = testGame({ save: { screen: 'room', x: 930, done, q: {}, met: { 0: 1, 1: 1, 2: 1, 3: 1, 4: 1 } } })
    this.played.game.completion.address = address
    const crypto = { randomUUID: () => 'participant_001', getRandomValues: (target: Uint8Array) => target }
    setUpCompletions(this.played.game, { location: { search: '' } } as Window, crypto)
    renderScreen(this.played.game)
  },
)
