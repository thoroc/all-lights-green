import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { loadOriginal } from '../../../fixtures/oracle'
import { beep } from './beep'

describe('beep', () => {
  it.each([
    { f: 660, d: 0.07, type: undefined, vol: undefined },
    { f: 220, d: 0.17, type: 'triangle', vol: 0.06 },
  ])("plays a note as the original's beep does, the context made on first use: %o", ({ f, d, type, vol }) => {
    const original = loadOriginal({ page: 'basement-bootcamp.html', names: ['beep'] })
    original.inside('S.snd = true')
    original.exports.beep(f, d, type, vol)
    original.exports.beep(f, d, type, vol)
    const { game, audioLog } = testGame({ save: { screen: 'room', done: {}, q: {}, met: {}, snd: true } })
    expect([beep(game, f, d, type, vol), beep(game, f, d, type, vol)]).toEqual([true, true])
    expect(audioLog).toEqual(original.run.audioLog)
  })
  it('stays silent with the sound off', () => {
    const { game, audioLog } = testGame({ save: { screen: 'room', done: {}, q: {}, met: {}, snd: false } })
    expect(beep(game, 660, 0.07)).toBe(false)
    expect(audioLog).toEqual([])
  })
  it('stays silent, as the original does, where the browser has no audio', () => {
    const { game } = testGame({ save: { screen: 'room', done: {}, q: {}, met: {}, snd: true } })
    game.host.audio = () => {
      throw new Error('this browser has no audio')
    }
    expect(beep(game, 660, 0.07)).toBe(false)
  })
})
