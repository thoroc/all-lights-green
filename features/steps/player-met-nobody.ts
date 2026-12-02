import { Given } from '@cucumber/cucumber'
import { testGame } from '../../fixtures/games'
import type { PlayerWorld } from '../../fixtures/games'
import { renderScreen } from '../../src/arcade'

Given('a player in the basement who has met nobody', function (this: PlayerWorld) {
  this.played = testGame({ save: { screen: 'room', x: 62, done: {}, q: {}, met: {} } })
  renderScreen(this.played.game)
})
