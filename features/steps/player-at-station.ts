import { Given } from '@cucumber/cucumber'
import { testGame } from '../../fixtures/games'
import type { PlayerWorld } from '../../fixtures/games'
import { openStation } from '../../src/arcade'

Given('a player at the {word} station', function (this: PlayerWorld, id: string) {
  this.played = testGame({ save: { screen: 'room', x: 62, done: {}, q: {}, met: { 0: 1, 1: 1, 2: 1, 3: 1, 4: 1 } } })
  openStation(
    this.played.game,
    this.played.game.config.stations.findIndex(station => station.id === id),
  )
})
