import { describe, expect, it } from 'bun:test'
import { groundLock } from '../../../../fixtures/journeys'
import { testGame } from '../../../../fixtures/games'
import { loadOriginal } from '../../../../fixtures/oracle'
import { playKick } from './play-kick'

describe('playKick', () => {
  it("plays a kick drum, a sine falling from 130 to 45 Hz, as the original's kick", () => {
    const { inside, run } = loadOriginal({ page: 'ground-control.html', names: [], storage: groundLock })
    inside('S.snd = true; AC = new AudioContext()')
    run.audioLog.length = 0
    inside('kick()')
    const { game, audioLog } = testGame({ save: { screen: 'room', done: {}, q: {}, met: {}, snd: true } })
    game.sound.context = game.host.audio()
    audioLog.length = 0
    playKick(game)
    expect(audioLog).toEqual(run.audioLog)
  })
  it("carries on silently where the browser's audio fails", () => {
    const { game } = testGame({ save: { screen: 'room', done: {}, q: {}, met: {}, snd: true } })
    game.sound.context = {
      createOscillator: () => {
        throw new Error('no audio')
      },
    } as unknown as AudioContext
    expect(playKick(game)).toBe(false)
  })
  it('is silent with the sound off or no audio yet', () => {
    const { game, audioLog } = testGame({ save: { screen: 'room', done: {}, q: {}, met: {}, snd: false } })
    playKick(game)
    game.save.snd = true
    playKick(game)
    expect(audioLog).toEqual([])
  })
})
