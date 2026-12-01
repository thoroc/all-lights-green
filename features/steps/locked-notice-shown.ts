import { Then } from '@cucumber/cucumber'
import { strictEqual } from 'node:assert'

Then('the locked notice is shown', () => strictEqual(document.getElementById('flash')?.hidden, false))
