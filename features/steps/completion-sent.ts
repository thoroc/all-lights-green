import { Then } from '@cucumber/cucumber'
import { ok, strictEqual } from 'node:assert'
import type { PlayerWorld } from '../../fixtures/games'
import { RECORD_MESSAGES } from '../../src/arcade'

Then('the completion is sent to {string}', async function (this: PlayerWorld, address: string) {
  await new Promise(resolve => setTimeout(resolve, 0))
  const [post] = this.played.network.posts
  ok(post?.startsWith(`${address} {"game":"basement-bootcamp","player":"participant_001"`), `sent: ${post}`)
  ok(!post?.includes('"name"'), 'the record carries a name')
  strictEqual(document.getElementById('rec')?.textContent, RECORD_MESSAGES.sent)
})
