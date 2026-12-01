import { Then } from '@cucumber/cucumber'
import { strictEqual } from 'node:assert'

Then('the Ground Control button reads {string}', (label: string) =>
  strictEqual(document.getElementById('g-ground')?.textContent, label),
)
