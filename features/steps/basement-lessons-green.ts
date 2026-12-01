import { Then } from '@cucumber/cucumber'
import { strictEqual } from 'node:assert'

Then('{int} basement lessons are green', (count: number) =>
  strictEqual(document.querySelectorAll('#learn-basement li[data-done="true"]').length, count),
)
