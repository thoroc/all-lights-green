import { Then } from '@cucumber/cucumber'
import { strictEqual } from 'node:assert'

Then('the lift sign reads {string}', (sign: string) =>
  strictEqual(document.getElementById('shaft-sign')?.textContent, sign),
)
