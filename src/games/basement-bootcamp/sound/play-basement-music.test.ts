import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../../fixtures/games'
import { loadOriginal } from '../../../../fixtures/oracle'
import { playBasementMusic } from './play-basement-music'

describe('playBasementMusic', () => {
  it("plays the theme step by step, as the original's music loop does once the sound is running", () => {
    const original = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
    original.inside('S.snd = true; AC = new AudioContext(); AC.resume()')
    original.run.clock.advance(150 * 10)
    const { game, audioLog, time } = testGame({ save: { screen: 'room', done: {}, q: {}, met: {}, snd: true } })
    game.sound.context = game.host.audio()
    void game.sound.context.resume()
    for (let step = 1; step <= 10; step++) {
      time.now = step * 150
      playBasementMusic(game)
    }
    expect(audioLog).toEqual(original.run.audioLog)
    expect(game.sound.step).toBe(10)
  })
  it('stays silent with the sound off, the page hidden, or no running audio yet', () => {
    const { game, audioLog } = testGame({ save: { screen: 'room', done: {}, q: {}, met: {}, snd: false } })
    playBasementMusic(game)
    game.save.snd = true
    playBasementMusic(game)
    game.sound.context = game.host.audio()
    playBasementMusic(game)
    void game.sound.context.resume()
    Object.defineProperty(document, 'hidden', { configurable: true, value: true })
    playBasementMusic(game)
    Object.defineProperty(document, 'hidden', { configurable: true, value: false })
    expect(audioLog).toEqual([])
    expect(game.sound.step).toBe(0)
  })
})
