import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../../fixtures/games'
import { groundLock } from '../../../../fixtures/journeys'
import { loadOriginal } from '../../../../fixtures/oracle'
import { renderScreen } from '../../../arcade'

describe('renderLift', () => {
  const ids = ['contract', 'crew', 'second', 'gates', 'evidence', 'morning', 'line']
  it.each([{}, { contract: 90, crew: 80 }, Object.fromEntries(ids.map(id => [id, 90]))])(
    "asks which floor, the certificate only with every light green, as the original's lift: %o",
    done => {
      const save = {
        screen: 'lift',
        x: 900,
        done,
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
    },
  )
  it('opens the certificate from the lift, and closes back to the floor', () => {
    const done = Object.fromEntries(ids.map(id => [id, 90]))
    const { game } = testGame({ page: 'ground-control', save: { screen: 'lift', x: 900, done, q: {}, met: {} } })
    Object.assign(game.save, { screen: 'lift', done })
    renderScreen(game)
    ;(document.querySelector('#panel button.go') as HTMLButtonElement).click()
    expect(game.save.screen).toBe('cert')
    game.save.screen = 'lift'
    renderScreen(game)
    ;(document.querySelector('#panel .bar button') as HTMLButtonElement).click()
    expect(game.save.screen).toBe('room')
  })
})
