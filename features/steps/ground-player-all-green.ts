import { Given } from '@cucumber/cucumber'
import { testGame } from '../../fixtures/games'
import type { PlayerWorld } from '../../fixtures/games'
import { renderScreen, setUpCompletions } from '../../src/arcade'

Given('a player on the ground floor with every light green', function (this: PlayerWorld) {
  const ids = ['contract', 'crew', 'second', 'gates', 'evidence', 'morning', 'line']
  const done = Object.fromEntries(ids.map(id => [id, 90]))
  const save = { screen: 'room', x: 880, done, q: {}, met: { 0: 1, 1: 1, 2: 1, 3: 1 } }
  this.played = testGame({ page: 'ground-control', save })
  const crypto = { randomUUID: () => 'participant_002', getRandomValues: (target: Uint8Array) => target }
  setUpCompletions(this.played.game, { location: { search: '' } } as Window, crypto)
  renderScreen(this.played.game)
})
