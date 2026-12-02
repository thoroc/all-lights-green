import { When } from '@cucumber/cucumber'
import type { PlayerWorld } from '../../fixtures/games'

When('I pick every wanted item and press the go button', function (this: PlayerWorld) {
  const { game } = this.played
  const wanted = (game.config.stations[game.save.cur]?.items ?? []).filter(item => item[0] != null && item[1])
  const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('#panel .pick button'))
  wanted.forEach(item => buttons.find(button => button.textContent === item[0])?.click())
  document.querySelector<HTMLButtonElement>('#panel .row .go')?.click()
})
