import { Given } from '@cucumber/cucumber'
import { testGame } from '../../fixtures/games'
import type { PlayerWorld } from '../../fixtures/games'
import { renderScreen } from '../../src/arcade'

Given('a player on the ground floor who has met nobody', function (this: PlayerWorld) {
  this.played = testGame({ page: 'ground-control', save: { screen: 'room', x: 30, done: {}, q: {}, met: {} } })
  renderScreen(this.played.game)
})
