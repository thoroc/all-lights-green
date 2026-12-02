import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { toggleSound } from './toggle-sound'

describe('toggleSound', () => {
  it('switches the sound on, starting the audio, saves, redraws and plays a note; then off again', () => {
    const { game, stored, audioLog } = testGame({
      save: { screen: 'room', x: 300, done: {}, q: {}, met: {}, snd: false },
    })
    toggleSound(game)
    expect([game.save.snd, game.sound.context?.state, JSON.parse(stored()).snd]).toEqual([true, 'running', true])
    expect(document.getElementById('snd')?.textContent).toBe('Sound on')
    expect(audioLog.some(call => call.endsWith('frequency.value=660'))).toBe(true)
    toggleSound(game)
    expect([game.save.snd, document.getElementById('snd')?.textContent]).toEqual([false, 'Sound off'])
  })
  it('stays silent where the browser has no audio', () => {
    const { game } = testGame({ save: { screen: 'room', x: 300, done: {}, q: {}, met: {}, snd: false } })
    game.host.audio = () => {
      throw new Error('this browser has no audio')
    }
    toggleSound(game)
    expect([game.save.snd, game.sound.context]).toEqual([true, null])
  })
})
