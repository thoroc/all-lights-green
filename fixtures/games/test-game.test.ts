import { describe, expect, it } from 'bun:test'
import { testGame } from './test-game'

describe('testGame', () => {
  it("builds Basement Bootcamp on its real page, with a recording view, and records the host's timers and frames", () => {
    const { game, log, audioLog, downloads, time, timers, frames, stored } = testGame({
      save: { screen: 'room', done: {}, q: {}, met: {}, x: 300 },
    })
    expect(document.getElementById('cv')).not.toBeNull()
    expect(game.save.x).toBe(300)
    game.room.view.main.fillRect(0, 0, 1, 1)
    expect(log).toEqual(['c0.fillRect(0,0,1,1)'])
    const id = game.host.setTimeout(() => undefined, 50)
    game.host.clearTimeout(id)
    game.host.setInterval(() => undefined, 150)
    game.host.requestFrame(() => undefined)
    expect(timers.map(timer => [timer.ms, timer.every, timer.cleared])).toEqual([
      [50, false, []],
      [150, true, [1]],
    ])
    expect(frames).toHaveLength(1)
    expect([game.host.now(), game.host.dateNow()]).toEqual([0, 0])
    time.now = 25
    expect([game.host.now(), game.host.dateNow()]).toEqual([25, 25])
    time.random = 0.5
    expect(game.host.random()).toBe(0.5)
    game.host.audio().createOscillator()
    expect(audioLog).toEqual(['ac.createOscillator()'])
    game.host.download('list.csv', 'Name')
    expect(downloads).toEqual(['list.csv Name'])
    expect(stored()).toBe(JSON.stringify({ screen: 'room', done: {}, q: {}, met: {}, x: 300 }))
    expect(testGame({ still: true }).game.room.view.still).toBe(true)
    expect(game.room.view.main.canvas.getBoundingClientRect()).toMatchObject({ width: 640, height: 328 })
    expect(testGame().stored()).toBe('')
  })
  it('builds Ground Control on its own page when asked', () => {
    const { game, stored } = testGame({
      page: 'ground-control',
      save: { screen: 'room', x: 30, done: {}, q: {}, met: {} },
    })
    game.save.x = 31
    game.storage.write(game.config.key, JSON.stringify(game.save))
    expect([game.config.key, document.querySelector('h1')?.textContent, JSON.parse(stored()).x]).toEqual([
      'ground-control-v1',
      'Ground Control',
      31,
    ])
  })
  it('records each post to an address, and answers as the test sets the network', async () => {
    const { game, network } = testGame()
    expect(await game.host.post('https://records.test/in', '{}')).toBe(true)
    network.ok = false
    expect(await game.host.post('https://records.test/in', '[]')).toBe(false)
    expect(network.posts).toEqual(['https://records.test/in {}', 'https://records.test/in []'])
  })
})
