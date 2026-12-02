import { Then } from '@cucumber/cucumber'
import { strictEqual } from 'node:assert'
import type { PlayerWorld } from '../../fixtures/games'

Then('{word} has been met', function (this: PlayerWorld, name: string) {
  const { game } = this.played
  strictEqual(game.save.met[game.config.colleagues.findIndex(colleague => colleague.name === name)], 1)
})
