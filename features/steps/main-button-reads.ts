import { Then } from '@cucumber/cucumber'
import { strictEqual } from 'node:assert'

Then('the main button reads {string}', (label: string) =>
  strictEqual(document.getElementById('hero-label')?.textContent, label),
)
