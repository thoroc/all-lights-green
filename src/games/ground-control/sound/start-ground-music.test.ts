import { describe, expect, it } from 'bun:test'
import { groundLock } from '../../../../fixtures/journeys'
import { testGame } from '../../../../fixtures/games'
import { loadOriginal } from '../../../../fixtures/oracle'
import { startGroundMusic } from './start-ground-music'

describe('startGroundMusic', () => {
  it("plays the ground floor theme step by step, every 125 ms, as the original's music loop once the sound runs", () => {
    const original = loadOriginal({ page: 'ground-control.html', names: [], storage: groundLock })
    original.inside('S.snd = true; AC = new AudioContext(); AC.resume()')
    original.run.audioLog.length = 0
    original.run.clock.advance(125 * 40)
    const { game, audioLog, timers, time } = testGame({
      save: { screen: 'room', done: {}, q: {}, met: {}, snd: false },
    })
    startGroundMusic(game)
    game.save.snd = true
    game.sound.context = game.host.audio()
    void game.sound.context.resume()
    audioLog.length = 0
    for (let step = 1; step <= 40; step++) {
      time.now = step * 125
      timers.at(-1)?.run()
    }
    expect(audioLog).toEqual(original.run.audioLog)
    expect([timers.length, timers[0]?.ms, game.sound.step]).toEqual([41, 125, 40])
  })
  it('stays silent with the page hidden', () => {
    const { game, audioLog, timers } = testGame({ save: { screen: 'room', done: {}, q: {}, met: {}, snd: true } })
    game.sound.context = game.host.audio()
    void game.sound.context.resume()
    Object.defineProperty(document, 'hidden', { configurable: true, value: true })
    startGroundMusic(game)
    Object.defineProperty(document, 'hidden', { configurable: true, value: false })
    expect([audioLog, timers.length]).toEqual([[], 1])
  })
})
