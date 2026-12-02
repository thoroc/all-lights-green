import { When } from '@cucumber/cucumber'
import type { PlayerWorld } from '../../fixtures/games'
import { act } from '../../src/arcade'

When('I use the stairs', function (this: PlayerWorld) {
  act(this.played.game, 200)
})
