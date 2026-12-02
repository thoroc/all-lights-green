import { Given } from '@cucumber/cucumber'
import { testGame } from '../../fixtures/games'
import type { PlayerWorld } from '../../fixtures/games'
import { openStation } from '../../src/arcade'

Given('a player at the {word} station on the ground floor', function (this: PlayerWorld, id: string) {
  const save = { screen: 'room', x: 30, done: {}, q: {}, met: { 0: 1, 1: 1, 2: 1, 3: 1 } }
  this.played = testGame({ page: 'ground-control', save })
  openStation(
    this.played.game,
    this.played.game.config.stations.findIndex(station => station.id === id),
  )
})
