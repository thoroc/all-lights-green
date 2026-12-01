import { Then } from '@cucumber/cucumber'
import { strictEqual } from 'node:assert'

Then('the main button opens {string}', (page: string) =>
  strictEqual(document.getElementById('hero-go')?.getAttribute('href'), page),
)
