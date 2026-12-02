import { When } from '@cucumber/cucumber'
import type { PlayerWorld } from '../../fixtures/games'
import { act } from '../../src/arcade'

When('I talk to {word}', function (this: PlayerWorld, name: string) {
  const { game } = this.played
  act(game, 100 + game.config.colleagues.findIndex(colleague => colleague.name === name))
})
