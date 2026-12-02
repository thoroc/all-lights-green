import { Given } from '@cucumber/cucumber'
import { testGame } from '../../fixtures/games'
import type { PlayerWorld } from '../../fixtures/games'
import { renderScreen } from '../../src/arcade'

Given('a player whose save is damaged but has the prompt station green', function (this: PlayerWorld) {
  this.played = testGame({
    save: { screen: 'room', x: 'far', done: { prompt: 90, mcp: 'eighty' }, q: 5, met: null, snd: 'loud' },
  })
  renderScreen(this.played.game)
})
