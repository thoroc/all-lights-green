import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../../fixtures/games'
import { groundLock } from '../../../../fixtures/journeys'
import { loadOriginal } from '../../../../fixtures/oracle'
import { renderScreen } from '../../../arcade'

describe('renderStairs', () => {
  it("offers the way down to the basement, or to stay, as the original's stairs", () => {
    const save = {
      screen: 'stairs',
      x: 14,
      done: {},
      q: {},
      met: {},
      miss: {},
      flag: {},
      ask: {},
      bonus: 0,
      hi: 1,
      snd: false,
      cur: 0,
    }
    const { inside } = loadOriginal({ page: 'ground-control.html', names: [], storage: groundLock })
    const want = inside(`S = ${JSON.stringify(save)}; render(); document.getElementById('panel').innerHTML`)
    const { game } = testGame({ page: 'ground-control', save })
    Object.assign(game.save, save)
    renderScreen(game)
    expect(document.getElementById('panel')?.innerHTML).toBe(want as string)
    ;(document.querySelector('#panel .row .btn') as HTMLButtonElement).click()
    expect(game.save.screen).toBe('room')
  })
})
