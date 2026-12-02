import { When } from '@cucumber/cucumber'
import { ok } from 'node:assert'

When('I press {string}', (label: string) => {
  const button = Array.from(document.querySelectorAll('button')).find(each => each.textContent === label)
  ok(button, `no button reads "${label}"`)
  button.click()
})
