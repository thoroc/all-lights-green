import { Then } from '@cucumber/cucumber'
import { ok } from 'node:assert'

Then('the window shows {string}', (text: string) =>
  ok(document.getElementById('panel')?.textContent?.includes(text), `the window does not show "${text}"`),
)
