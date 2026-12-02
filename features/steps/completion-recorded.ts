import { Then } from '@cucumber/cucumber'
import { ok, strictEqual } from 'node:assert'
import type { PlayerWorld } from '../../fixtures/games'
import { RECORD_MESSAGES } from '../../src/arcade'

Then('the completion is recorded in this browser', function (this: PlayerWorld) {
  const { game } = this.played
  const records = JSON.parse(game.storage.read(`${game.config.page}-completions-v1`) ?? '{}')
  ok(records[game.completion.player ?? ''], 'no record for this player')
  strictEqual(document.getElementById('rec')?.textContent, RECORD_MESSAGES.saved)
})
