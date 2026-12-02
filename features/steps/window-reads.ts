import { Then } from '@cucumber/cucumber'
import { strictEqual } from 'node:assert'

Then('the window reads {string}', (title: string) =>
  strictEqual(document.querySelector('#panel .bar span')?.textContent, title),
)
