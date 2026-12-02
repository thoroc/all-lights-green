import { When } from '@cucumber/cucumber'

When('I press the go button {int} times with nothing picked', (times: number) => {
  for (let press = 0; press < times; press++) document.querySelector<HTMLButtonElement>('#panel .row .go')?.click()
})
