import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { loadOriginal } from '../../../fixtures/oracle'
import { renderScreen } from './render-screen'

describe('renderAsk', () => {
  it.each([0, 1, 2].flatMap(cur => [0, 1, 2, 3].map(pick => ({ cur, pick }))))(
    "asks, answers and teaches the etiquette point, as the original's interruption: %o",
    ({ cur, pick }) => {
      const save = {
        screen: 'ask',
        x: 300,
        done: { prompt: 100, clear: 93 },
        q: {},
        met: { 0: 1 },
        miss: {},
        flag: {},
        ask: {},
        bonus: 10,
        hi: 1,
        snd: false,
        cur,
      }
      const original = loadOriginal({ page: 'basement-bootcamp.html', names: ['render'] })
      original.inside(`S = ${JSON.stringify(save)}; askDone = null; flash = 0`)
      const { game, stored } = testGame({ save })
      Object.assign(game.save, save)
      const read =
        "[document.getElementById('panel').innerHTML, document.getElementById('stage').className, S.ask, S.bonus, flash]"
      const port = () => [
        document.getElementById('panel')?.innerHTML,
        document.getElementById('stage')?.className,
        game.save.ask,
        game.save.bonus,
        game.room.flash,
      ]
      original.exports.render()
      renderScreen(game)
      expect(port()).toEqual(JSON.parse(JSON.stringify(original.inside(read))))
      const option = `document.querySelectorAll('#panel .pick button')[${pick}]`
      if (!original.inside(option)) return
      original.inside(`${option}.click()`)
      ;(document.querySelectorAll('#panel .pick button')[pick] as HTMLButtonElement | undefined)?.click()
      expect(port()).toEqual(JSON.parse(JSON.stringify(original.inside(read))))
      expect(JSON.parse(stored()).ask).toEqual(game.save.ask)
      original.inside("document.querySelector('#panel .row .go').click()")
      ;(document.querySelector('#panel .row .go') as HTMLButtonElement).click()
      expect([game.save.screen, game.room.near]).toEqual(
        JSON.parse(JSON.stringify(original.inside('[S.screen, near]'))),
      )
    },
  )
})
