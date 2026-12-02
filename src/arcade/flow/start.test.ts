import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { loadOriginal } from '../../../fixtures/oracle'
import { start } from './start'

describe('start', () => {
  it.each([
    { name: 'a new player', done: {}, met: {}, still: false },
    { name: 'a returning player', done: { prompt: 100 }, met: { 0: 1 }, still: false },
    { name: 'a new player with reduced motion', done: {}, met: {}, still: true },
  ])("starts the game as the original's start does: $name", ({ done, met, still }) => {
    const reg = { wall: 0, plant: 0, star: 0, top: 0, label: 0, clock: 0, n: 0 }
    const save = { screen: 'title', x: 62, done, q: {}, met, hi: 0, snd: true, reg }
    const original = loadOriginal({ page: 'basement-bootcamp.html', names: ['start'] })
    original.inside(`S = ${JSON.stringify(save)}; still = ${still}`)
    original.run.clock.advance(100)
    original.exports.start()
    const { game, audioLog, time } = testGame({ save, still })
    time.now = 100
    start(game)
    expect([game.save.screen, game.room.intro0, game.room.icam, game.room.near, game.save.hi]).toEqual([
      original.inside('S.screen'),
      original.inside('intro0'),
      original.inside('icam'),
      original.inside('near'),
      original.inside('S.hi'),
    ])
    expect(document.getElementById('sub')?.textContent).toBe(
      original.inside("document.getElementById('sub').textContent"),
    )
    expect(audioLog.slice(0, 7)).toEqual(original.run.audioLog.slice(0, 7))
  })
})
