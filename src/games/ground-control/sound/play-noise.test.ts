import { describe, expect, it } from 'bun:test'
import { groundLock } from '../../../../fixtures/journeys'
import { testGame } from '../../../../fixtures/games'
import { loadOriginal } from '../../../../fixtures/oracle'
import { playNoise } from './play-noise'

describe('playNoise', () => {
  it("plays a burst of filtered noise, making its buffer of random samples once, as the original's noise", () => {
    const { inside, run } = loadOriginal({ page: 'ground-control.html', names: [], storage: groundLock })
    inside('S.snd = true; AC = new AudioContext()')
    run.audioLog.length = 0
    inside('noise(0.03, 0.018, 6000); noise(0.12, 0.05, 1500)')
    const { game, audioLog } = testGame({ save: { screen: 'room', done: {}, q: {}, met: {}, snd: true } })
    let draws = 0
    game.host.random = () => (draws++, 0.5)
    game.sound.context = game.host.audio()
    audioLog.length = 0
    playNoise(game, 0.03, 0.018, 6000)
    playNoise(game, 0.12, 0.05, 1500)
    expect(audioLog).toEqual(run.audioLog)
    expect(draws).toBe(Math.floor(48000 * 0.3))
  })
  it("carries on silently where the browser's audio fails", () => {
    const { game } = testGame({ save: { screen: 'room', done: {}, q: {}, met: {}, snd: true } })
    game.sound.context = {
      sampleRate: 48000,
      createBuffer: () => {
        throw new Error('no audio')
      },
    } as unknown as AudioContext
    expect(playNoise(game, 0.03, 0.018, 6000)).toBe(false)
  })
  it('is silent with the sound off or no audio yet', () => {
    const { game, audioLog } = testGame({ save: { screen: 'room', done: {}, q: {}, met: {}, snd: false } })
    playNoise(game, 0.03, 0.018, 6000)
    game.save.snd = true
    playNoise(game, 0.03, 0.018, 6000)
    expect(audioLog).toEqual([])
  })
})
