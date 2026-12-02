import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { loadOriginal } from '../../../fixtures/oracle'
import { renderScreen } from './render-screen'

describe('renderTalk', () => {
  const all = {
    prompt: 100,
    clear: 93,
    plan: 80,
    spec: 75,
    allow: 94,
    data: 25,
    trap: 94,
    label: 100,
    reply: 75,
    merge: 60,
  }
  const saveFor = (cur: number, done: Record<string, number>, met: Record<string, number>) => ({
    screen: 'talk',
    x: [40, 255, 470, 685, 900][cur] ?? 0,
    done,
    q: {},
    met,
    miss: { prompt: 1, clear: 2, plan: 1, allow: 1, label: 2, merge: 1 },
    flag: { env: 1 },
    ask: {},
    bonus: 0,
    hi: 1,
    snd: false,
    cur,
  })
  it.each(
    [0, 1, 2, 3, 4].flatMap(cur => [
      { cur, done: {}, met: {} },
      { cur, done: all, met: {} },
      { cur, done: all, met: { [cur]: 1 } },
      { cur, done: { prompt: 100, clear: 59, plan: 80, spec: 75 }, met: { [cur]: 1 } },
    ]),
  )("shows what each colleague says, as the original's talk screen, twice over: %o", ({ cur, done, met }) => {
    const save = saveFor(cur, done, met)
    const original = loadOriginal({ page: 'basement-bootcamp.html', names: ['render'] })
    original.inside(`S = ${JSON.stringify(save)}`)
    const { game } = testGame({ save })
    Object.assign(game.save, save)
    ;[1, 2].forEach(() => {
      original.exports.render()
      renderScreen(game)
      const read = "[document.getElementById('panel').innerHTML, document.getElementById('stage').className, S.met]"
      expect([
        document.getElementById('panel')?.innerHTML,
        document.getElementById('stage')?.className,
        game.save.met,
      ]).toEqual(JSON.parse(JSON.stringify(original.inside(read))))
    })
  })
  it('marks a colleague met on first meeting, saved, with a win sound; and closes back to the room', () => {
    const { game, stored, audioLog } = testGame({ save: { ...saveFor(0, {}, {}), snd: true } })
    Object.assign(game.save, saveFor(0, {}, {}), { snd: true })
    renderScreen(game)
    expect(JSON.parse(stored()).met).toEqual({ 0: 1 })
    expect(audioLog.length).toBeGreaterThan(0)
    ;(document.querySelector('#panel .row .go') as HTMLButtonElement).click()
    expect(game.save.screen).toBe('room')
    game.save.screen = 'talk'
    renderScreen(game)
    ;(document.querySelector('#panel .bar button') as HTMLButtonElement).click()
    expect(game.save.screen).toBe('room')
  })
})
