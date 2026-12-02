import { Given } from '@cucumber/cucumber'
import { testGame } from '../../fixtures/games'
import type { PlayerWorld } from '../../fixtures/games'
import { renderScreen } from '../../src/arcade'

Given('a new player in Basement Bootcamp', function (this: PlayerWorld) {
  this.played = testGame()
  renderScreen(this.played.game)
})
