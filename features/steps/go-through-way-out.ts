import { When } from '@cucumber/cucumber'
import type { PlayerWorld } from '../../fixtures/games'
import { act } from '../../src/arcade'

When('I go through the way out', function (this: PlayerWorld) {
  const { game } = this.played
  act(
    game,
    game.config.stations.findIndex(station => station.door),
  )
})
