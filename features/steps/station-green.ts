import { Then } from '@cucumber/cucumber'
import { ok } from 'node:assert'
import type { PlayerWorld } from '../../fixtures/games'

Then("the {word} station's light is green", function (this: PlayerWorld, id: string) {
  ok(this.played.game.save.done[id] != null, `the ${id} station has no score`)
})
