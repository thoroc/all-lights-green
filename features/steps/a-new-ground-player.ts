import { Given } from '@cucumber/cucumber'
import { testGame } from '../../fixtures/games'
import type { PlayerWorld } from '../../fixtures/games'
import { renderScreen } from '../../src/arcade'

Given('a new player in Ground Control', function (this: PlayerWorld) {
  this.played = testGame({ page: 'ground-control' })
  renderScreen(this.played.game)
})
