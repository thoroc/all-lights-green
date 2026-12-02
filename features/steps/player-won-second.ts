import { Given } from '@cucumber/cucumber'
import { testGame } from '../../fixtures/games'
import type { PlayerWorld } from '../../fixtures/games'
import { openStation } from '../../src/arcade'

Given('a player who has just won their second station', function (this: PlayerWorld) {
  this.played = testGame({ save: { screen: 'room', x: 62, done: { clear: 90 }, q: {}, met: { 0: 1 }, ask: {} } })
  const { game } = this.played
  openStation(game, 0)
  game.config.stations[0]?.items?.forEach((item, k) => {
    if (item[0] != null && item[1]) game.actions.play.toggle(k)
  })
  game.actions.play.check()
})
